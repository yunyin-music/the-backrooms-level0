// 联机网络层（双通道）
//
// 通道 A · P2P（首选）：PeerJS 云信令 + WebRTC DataChannel 直连
//   - 房主用房间号推导的固定 PeerJS ID（brl0-<CODE>）占位
//   - 客户端随机 ID，先连房主的控制通道报到，再由新加入者向所有已有成员发起直连
//   - 只有在双方 NAT 都允许打洞时才连得上
//
// 通道 B · 中继（兜底）：公共 MQTT broker（wss://broker.emqx.io:8084/mqtt）
//   - 房主同时订阅 hub 主题，客户端 P2P 超时后自动改走中继，房间号不变
//   - 星型拓扑：所有流量经房主转发；语音无法中继（会给出提示）
//
// 两条通道对外接口完全一致：link.dc.send / sendAll / sendTo / sendToHost / onData。

import { MqttClient, connectAny, brokerList } from './mqtt.js';

const ID_PREFIX = 'brl0-';
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const MAX_PLAYERS = 4;

// 中继主题前缀（版本号避免与旧客户端串台）
const TOPIC_ROOT = 'brl0v1/';

// 只保留实测可用的 STUN（公共 TURN 中继普遍不可达）
const ICE_CONFIG = {
  iceServers: [
    { urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] },
    { urls: 'stun:stun.miwifi.com:3478' },
    { urls: 'stun:stun.chat.bilibili.com:3478' },
    { urls: 'stun:stun.hitv.com:3478' },
    { urls: 'stun:stun.nextcloud.com:3478' },
    { urls: 'stun:stun.voip.blackberry.com:3478' },
  ],
};

const P2P_JOIN_TIMEOUT = 7000;
const RELAY_HELLO_TIMEOUT = 12000;
const RELAY_PING_MS = 8000;
const RELAY_DEAD_MS = 26000;

// 调试开关：URL 带 ?relay=1 时跳过 P2P，强制走中继（排查打洞失败用）
function forceRelay() {
  return typeof location !== 'undefined' && /[?&]relay=1/.test(location.search);
}

function randomCode() {
  let code = '';
  for (let i = 0; i < 4; i++) code += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
  return code;
}

function randomId(prefix) {
  let s = '';
  for (let i = 0; i < 8; i++) s += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)].toLowerCase();
  return (prefix || '') + s;
}

function hasPeerJS() {
  return typeof window !== 'undefined' && typeof window.Peer === 'function';
}

function safeParse(raw) {
  if (typeof raw !== 'string') return raw;
  try {
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
}

export class Net {
  constructor() {
    this.ws = null; // PeerJS Peer 实例
    this.active = false;
    this.inGame = false;
    this.roomCode = '';
    this.selfId = '';
    this.hostId = '';
    this.isHost = false;
    this.name = '调查员';
    this.peers = new Map(); // id -> link
    this.voiceEnabled = true;
    this.localStream = null;
    this.voiceError = '';
    this.entitySnap = null;
    this.transport = ''; // 'p2p' | 'relay'
    this.onStatus = () => {};
    this.onRoom = () => {};
    this.onPeersChanged = () => {};
    this.onData = () => {};
    this.onClosed = () => {};
    this.onVoice = () => {};
    this._ctrl = null;
    this._busy = false;

    // 中继状态
    this._mqtt = null;
    this._relayCode = '';
    this._relaySeen = new Map(); // id -> lastSeen ms（房主维护）
    this._relayWatch = 0;
    this._relayHostSeen = 0;
    this._relayJoined = false;
  }

  // -------------------------------------------------------------------------
  // 语音
  // -------------------------------------------------------------------------

  async initVoice() {
    if (this.localStream) return true;
    if (!this.voiceEnabled) return false;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      this.voiceError = '当前页面无法使用麦克风（请用 HTTPS 打开）';
      this.voiceEnabled = false;
      this.onVoice();
      return false;
    }
    try {
      this.localStream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
        video: false,
      });
      this.voiceError = '';
      this.onVoice();
      return true;
    } catch (e) {
      this.voiceError = '未获得麦克风权限，语音已关闭';
      this.voiceEnabled = false;
      this.onVoice();
      return false;
    }
  }

  // 带超时的语音初始化：麦克风权限弹窗无人响应时不能卡住开房/进房流程
  async initVoiceSafe(ms = 3500) {
    if (this.localStream) return true;
    if (!this.voiceEnabled) return false;
    let timer = null;
    const timeout = new Promise((resolve) => {
      timer = setTimeout(() => resolve('__timeout__'), ms);
    });
    let res;
    try {
      res = await Promise.race([this.initVoice(), timeout]);
    } finally {
      if (timer) clearTimeout(timer);
    }
    if (res === '__timeout__') {
      this.voiceError = '等待麦克风权限超时，语音暂不可用（可稍后在大厅重开）';
      this.onVoice();
      return false;
    }
    return !!res;
  }

  // -------------------------------------------------------------------------
  // PeerJS 基础
  // -------------------------------------------------------------------------

  _makePeer(id) {
    return new window.Peer(id || undefined, {
      host: '0.peerjs.com',
      port: 443,
      secure: true,
      path: '/',
      key: 'peerjs',
      config: ICE_CONFIG,
      debug: 0,
    });
  }

  _waitOpen(peer, ms) {
    return new Promise((resolve, reject) => {
      let settled = false;
      const finish = (fn, arg) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        fn(arg);
      };
      const timer = setTimeout(() => finish(reject, new Error('信令服务器连接超时，请检查网络')), ms || 12000);
      peer.on('open', () => finish(resolve));
      peer.on('error', (err) => {
        const type = err && err.type ? err.type : '';
        if (type === 'unavailable-id') finish(reject, new Error('unavailable-id'));
        else if (type === 'network' || type === 'server-error' || type === 'socket-error' || type === 'socket-closed') {
          finish(reject, new Error('无法连接信令服务器（' + type + '），请检查网络'));
        }
      });
    });
  }

  _bindPeer(peer) {
    peer.on('error', (err) => {
      const type = err && err.type ? err.type : '';
      if (type === 'peer-unavailable') return;
      if (!this.active) return;
      if (this.transport === 'relay') return; // 中继模式下信令异常不影响游戏
      this.onStatus('信令异常：' + (err && err.message ? err.message : type));
    });
    peer.on('disconnected', () => {
      if (!this.active) return;
      try {
        peer.reconnect();
      } catch (e) {}
    });
    peer.on('connection', (conn) => this._onIncomingConn(conn));
    peer.on('call', (call) => this._onIncomingCall(call));
  }

  // -------------------------------------------------------------------------
  // 开房
  // -------------------------------------------------------------------------

  async hostRoom(name) {
    if (this._busy) return;
    this._busy = true;
    this.name = String(name || '').trim().slice(0, 12) || '调查员';
    try {
      await this.initVoiceSafe();

      let peer = null;
      let code = '';
      let lastErr = null;
      if (hasPeerJS() && !forceRelay()) {
        for (let attempt = 0; attempt < 8; attempt++) {
          code = randomCode();
          const candidate = this._makePeer(ID_PREFIX + code);
          try {
            await this._waitOpen(candidate, 12000);
            peer = candidate;
            break;
          } catch (e) {
            lastErr = e;
            try {
              candidate.destroy();
            } catch (err) {}
            if (!/unavailable-id/.test(String(e && e.message))) break;
          }
        }
      }

      if (!code) code = randomCode();

      this.ws = peer;
      this.active = true;
      this.inGame = false;
      this.roomCode = code;
      this.selfId = peer ? peer.id : 'rh-' + code.toLowerCase();
      this.hostId = this.selfId;
      this.isHost = true;
      this.transport = peer ? 'p2p' : 'relay';
      if (peer) this._bindPeer(peer);

      // 房主永远同时挂中继，保证打洞失败的玩家也能进来
      try {
        await this._relayHostStart(code);
      } catch (e) {
        // 中继不可用时，只有 P2P 可用；若 P2P 也失败则报错
        if (!peer) throw new Error('联机服务器不可用，请检查网络后重试');
      }

      this.onStatus('');
      this.onRoom();
    } catch (e) {
      this._teardown();
      throw e;
    } finally {
      this._busy = false;
    }
  }

  // -------------------------------------------------------------------------
  // 加入
  // -------------------------------------------------------------------------

  async joinRoom(code, name) {
    if (this._busy) return;
    this._busy = true;
    this.name = String(name || '').trim().slice(0, 12) || '调查员';
    const room = String(code || '').trim().toUpperCase();
    try {
      if (room.length !== 4) throw new Error('房间号应为 4 位字母或数字');
      await this.initVoiceSafe();

      // 先尝试 P2P 直连
      if (hasPeerJS() && !forceRelay()) {
        let peer = null;
        try {
          peer = this._makePeer(null);
          await this._waitOpen(peer, 9000);
        } catch (e) {
          peer = null;
        }
        if (peer) {
          try {
            await this._joinP2P(peer, room);
            this.onStatus('');
            this.onRoom();
            return;
          } catch (e) {
            try {
              peer.destroy();
            } catch (err) {}
            this.ws = null;
            this._ctrl = null;
            this.peers.clear();
          }
        }
      }

      // 打洞失败 / 信令不可用 -> 走中继
      await this._joinRelay(room);
      this.onStatus('');
      this.onRoom();
    } catch (e) {
      this._teardown();
      throw e;
    } finally {
      this._busy = false;
    }
  }

  async _joinP2P(peer, room) {
    this.ws = peer;
    this.transport = 'p2p';
    this._bindPeer(peer);

    const ctrl = peer.connect(ID_PREFIX + room, { reliable: true, metadata: { kind: 'ctrl' } });
    this._ctrl = ctrl;

    const welcome = await new Promise((resolve, reject) => {
      let settled = false;
      const done = (fn, arg) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        fn(arg);
      };
      const timer = setTimeout(() => done(reject, new Error('直连超时')), P2P_JOIN_TIMEOUT);
      ctrl.on('open', () => {
        try {
          ctrl.send(JSON.stringify({ t: 'hello', name: this.name }));
        } catch (e) {}
      });
      ctrl.on('data', (raw) => {
        const msg = safeParse(raw);
        if (!msg) return;
        if (msg.t === 'welcome') done(resolve, msg);
        else if (msg.t === 'error') done(reject, new Error(msg.msg || '无法加入房间'));
      });
      ctrl.on('close', () => done(reject, new Error('直连中断')));
      ctrl.on('error', () => done(reject, new Error('直连失败')));
    });

    this.roomCode = welcome.code || room;
    this.selfId = peer.id;
    this.hostId = welcome.hostId || ID_PREFIX + room;
    this.isHost = this.hostId === this.selfId;
    this.active = true;
    this.inGame = false;

    const others = (welcome.peers || []).filter((p) => p && p.id && p.id !== this.selfId);
    for (const p of others) this.peers.set(p.id, this._newLink(p));
    for (const p of others) this._initiate(p.id);
  }

  // -------------------------------------------------------------------------
  // 中继 · 房主
  // -------------------------------------------------------------------------

  async _relayHostStart(code) {
    const client = await this._openMqtt();
    this._mqtt = client;
    this._relayCode = code;
    client.onClose = () => {
      if (!this.active || !this.isHost) return;
      this._relayReconnectHost();
    };
    client.subscribe(this._hubTopic(), (t, m) => this._onRelayHub(t, m));
    this._relayWatch = setInterval(() => this._relayHousekeeping(), 2000);
  }

  _hubTopic() {
    return TOPIC_ROOT + this._relayCode + '/hub';
  }

  _bcTopic() {
    return TOPIC_ROOT + this._relayCode + '/bc';
  }

  _dmTopic(id) {
    return TOPIC_ROOT + this._relayCode + '/b/' + id;
  }

  _onRelayHub(topic, text) {
    const env = safeParse(text);
    if (!env || !env.f) return;
    const from = env.f;
    if (from === this.selfId) return;
    const d = env.d;
    if (!d || typeof d !== 'object') return;

    if (d.t === 'hello') {
      this._relayRegister(from, d.name);
      return;
    }
    this._relaySeen.set(from, Date.now());
    const to = env.to || this.selfId;
    if (to === '*') {
      for (const link of this.peers.values()) {
        if (link.id === from) continue;
        this._relayDeliver(link.id, d, from);
      }
    } else if (to === this.selfId) {
      this.onData(d, from);
    } else {
      this._relayDeliver(to, d, from);
    }
  }

  _relayDeliver(id, d, from) {
    const client = this._mqtt;
    if (!client) return;
    client.publish(this._dmTopic(id), JSON.stringify({ f: from || this.selfId, d }));
  }

  _relayRegister(id, name) {
    const clean = String(name || '').slice(0, 12) || '调查员';
    this._relaySeen.set(id, Date.now());
    const existing = this.peers.get(id);
    // 房主自己也算一个人：已有 peers + 房主 + 新来者 不能超过上限
    if (!existing && this.peers.size + 2 > MAX_PLAYERS) {
      this._relayDeliver(id, { t: 'error', msg: `房间已满（最多 ${MAX_PLAYERS} 人）。` }, this.selfId);
      return;
    }
    if (existing) {
      existing.name = clean;
      // 重发 welcome，让重试的客户端能拿到名单
      this._relayDeliver(
        id,
        {
          t: 'welcome',
          code: this.roomCode,
          hostId: this.hostId,
          peers: [
            { id: this.selfId, name: this.name },
            ...[...this.peers.values()].map((l) => ({ id: l.id, name: l.name })),
          ],
        },
        this.selfId,
      );
      this.onPeersChanged();
      return;
    }

    const link = this._newLink({ id, name: clean });
    link.connected = true;
    link.dc = {
      send: (raw) => {
        const msg = safeParse(raw);
        if (msg) this._relayDeliver(id, msg, this.selfId);
      },
      close: () => {},
      get readyState() {
        return 'open';
      },
    };
    this.peers.set(id, link);

    this._relayDeliver(
      id,
      {
        t: 'welcome',
        code: this.roomCode,
        hostId: this.hostId,
        peers: [
          { id: this.selfId, name: this.name },
          ...[...this.peers.values()].map((l) => ({ id: l.id, name: l.name })),
        ],
      },
      this.selfId,
    );

    for (const other of this.peers.values()) {
      if (other.id === id) continue;
      this._relayDeliver(other.id, { t: 'peer-joined', peer: { id, name: clean } }, this.selfId);
    }
    this.onPeersChanged();
  }

  _relayHousekeeping() {
    if (!this.active || !this.isHost || !this._relayCode) return;
    const now = Date.now();
    for (const [id, seen] of [...this._relaySeen.entries()]) {
      if (now - seen < RELAY_DEAD_MS) continue;
      this._relaySeen.delete(id);
      if (this.peers.has(id)) this._dropPeer(id, true);
    }
  }

  async _relayReconnectHost() {
    if (!this.active || !this.isHost || !this._relayCode) return;
    try {
      const client = await this._openMqtt();
      this._mqtt = client;
      client.subscribe(this._hubTopic(), (t, m) => this._onRelayHub(t, m));
    } catch (e) {
      setTimeout(() => this._relayReconnectHost(), 3000);
    }
  }

  // -------------------------------------------------------------------------
  // 中继 · 客户端
  // -------------------------------------------------------------------------

  async _joinRelay(room) {
    const client = await this._openMqtt();
    this._mqtt = client;
    this._relayCode = room;
    this.transport = 'relay';
    this.roomCode = room;
    this.isHost = false;
    this.selfId = randomId('rc-');
    this._relayJoined = false;

    client.onClose = () => {
      if (!this.active) return;
      this._handleClosed('中继连接已断开');
    };

    let welcome = null;
    const waitWelcome = new Promise((resolve) => {
      const timer = setTimeout(() => resolve(null), RELAY_HELLO_TIMEOUT);
      const done = (w) => {
        if (welcome) return;
        welcome = w;
        clearTimeout(timer);
        resolve(w);
      };
      client.subscribe(this._dmTopic(this.selfId), (t, m) => {
        const env = safeParse(m);
        if (!env || !env.d) return;
        const d = env.d;
        this._relayHostSeen = Date.now();
        if (d.t === 'welcome') {
          if (d.hostId) this.hostId = d.hostId;
          done(d);
          return;
        }
        if (d.t === 'error') {
          done({ error: d.msg || '无法加入房间' });
          return;
        }
        this._onRelayIncoming(env.f || this.hostId, d);
      });
      client.subscribe(this._bcTopic(), (t, m) => {
        const env = safeParse(m);
        if (!env || !env.d) return;
        this._relayHostSeen = Date.now();
        this._onRelayIncoming(env.f || this.hostId, env.d);
      });
    });

    // 订阅生效需要一点时间，先等一下再喊 hello；没回应就重试
    await new Promise((r) => setTimeout(r, 350));
    const helloLoop = setInterval(() => {
      if (welcome) {
        clearInterval(helloLoop);
        return;
      }
      client.publish(this._hubTopic(), JSON.stringify({ f: this.selfId, to: this.hostId || '*', d: { t: 'hello', name: this.name } }));
    }, 1600);
    client.publish(this._hubTopic(), JSON.stringify({ f: this.selfId, to: '*', d: { t: 'hello', name: this.name } }));

    const result = await waitWelcome;
    clearInterval(helloLoop);
    if (!result) throw new Error('房间没有响应（房间号是否正确？房主是否已创建房间？）');
    if (result.error) throw new Error(result.error);

    this.hostId = result.hostId || this.hostId || 'rh-' + room.toLowerCase();
    this.active = true;
    this.inGame = false;
    this._relayJoined = true;

    const others = (result.peers || []).filter((p) => p && p.id && p.id !== this.selfId);
    for (const p of others) this.peers.set(p.id, this._newLink(p));

    // 给房主建一条虚拟链路（sendAll/sendTo 都经由它）
    const hostLink = this.peers.get(this.hostId) || this._newLink({ id: this.hostId, name: '房主' });
    hostLink.connected = true;
    hostLink.dc = this._relayShim((msg) => this._relayPublishTo(this.hostId, msg));
    this.peers.set(this.hostId, hostLink);

    for (const p of others) {
      const link = this.peers.get(p.id);
      if (!link) continue;
      link.connected = true;
      link.dc = this._relayShim((msg) => this._relayPublishTo(p.id, msg));
    }

    if (this.voiceError) this.voiceError = this.voiceError;
    else this.voiceError = '中继模式不支持语音，请用文字/语音软件配合';
    this.onVoice();

    this._relayWatch = setInterval(() => this._relayClientTick(), RELAY_PING_MS);
  }

  _relayShim(sendFn) {
    return {
      send: (raw) => {
        const msg = safeParse(raw);
        if (msg) sendFn(msg);
      },
      close: () => {},
      get readyState() {
        return 'open';
      },
    };
  }

  _relayPublishTo(toId, msg) {
    const client = this._mqtt;
    if (!client) return;
    client.publish(this._hubTopic(), JSON.stringify({ f: this.selfId, to: toId, d: msg }));
  }

  _onRelayIncoming(fromId, d) {
    if (!d || typeof d !== 'object') return;
    if (fromId === this.hostId || fromId === this.selfId) {
      if (d.t === 'peer-joined') {
        if (d.peer && d.peer.id && d.peer.id !== this.selfId) {
          const link = this._ensureLink(d.peer.id, d.peer.name);
          link.connected = true;
          if (!link.dc) link.dc = this._relayShim((msg) => this._relayPublishTo(d.peer.id, msg));
        }
        return;
      }
      if (d.t === 'peer-left') {
        if (d.id) this._dropPeer(d.id, false);
        return;
      }
      if (d.t === 'room-closed') {
        this._handleClosed('房主已离开，房间关闭');
        return;
      }
    }
    this.onData(d, fromId);
  }

  _relayClientTick() {
    if (!this.active || this.isHost || !this._mqtt) return;
    const now = Date.now();
    if (now - this._relayHostSeen > RELAY_DEAD_MS) {
      this._handleClosed('与房主的连接已断开');
      return;
    }
    this._mqtt.publish(
      this._hubTopic(),
      JSON.stringify({ f: this.selfId, to: this.hostId, d: { t: 'ping', at: now } }),
    );
  }

  async _openMqtt() {
    const urls = brokerList();
    const client = new MqttClient(urls[0]);
    try {
      await client.connect(10000);
      return client;
    } catch (e) {
      client.close();
    }
    // 备用：逐个尝试
    return await connectAny(urls.slice(1), 8000);
  }

  // -------------------------------------------------------------------------
  // 入向连接（P2P）
  // -------------------------------------------------------------------------

  _ensureLink(id, name) {
    let link = this.peers.get(id);
    if (link) {
      if (!link.name && name) link.name = name;
      return link;
    }
    link = this._newLink({ id, name: name || '调查员' });
    this.peers.set(id, link);
    this.onPeersChanged();
    return link;
  }

  _onIncomingConn(conn) {
    const kind = conn.metadata && conn.metadata.kind;
    if (kind === 'ctrl') {
      if (!this.isHost) return;
      this._onCtrlFrom(conn);
      return;
    }
    const name = (conn.metadata && conn.metadata.name) || '调查员';
    const attach = () => {
      if (!this.active) {
        try {
          conn.close();
        } catch (e) {}
        return;
      }
      const link = this._ensureLink(conn.peer, name);
      this._bindDataConn(link, conn);
    };
    if (conn.open) attach();
    else conn.on('open', attach);
  }

  _onCtrlFrom(conn) {
    let greeted = false;
    conn.on('data', (raw) => {
      const msg = safeParse(raw);
      if (!msg) return;
      if (msg.t === 'hello' && !greeted) {
        greeted = true;
        const id = conn.peer;
        const name = String(msg.name || '').slice(0, 12) || '调查员';
        if (this.peers.size + 2 > MAX_PLAYERS) {
          try {
            conn.send(JSON.stringify({ t: 'error', msg: `房间已满（最多 ${MAX_PLAYERS} 人）。` }));
          } catch (e) {}
          setTimeout(() => {
            try {
              conn.close();
            } catch (e) {}
          }, 150);
          return;
        }
        if (this.peers.has(id)) {
          this._cleanupLink(this.peers.get(id));
          this.peers.delete(id);
        }
        const link = this._newLink({ id, name });
        link.ctrl = conn;
        this.peers.set(id, link);

        const roster = [
          { id: this.selfId, name: this.name },
          ...[...this.peers.values()].map((l) => ({ id: l.id, name: l.name })),
        ];
        try {
          conn.send(JSON.stringify({ t: 'welcome', code: this.roomCode, hostId: this.hostId, peers: roster }));
        } catch (e) {}

        const notice = JSON.stringify({ t: 'peer-joined', peer: { id, name } });
        for (const other of this.peers.values()) {
          if (other.id === id) continue;
          if (other.dc && other.dc.readyState === 'open') {
            try {
              other.dc.send(notice);
            } catch (e) {}
          }
        }
        this.onPeersChanged();
      } else if (msg.t === 'leave') {
        this._dropPeer(conn.peer, true);
      }
    });
    conn.on('close', () => this._dropPeer(conn.peer, true));
    conn.on('error', () => {});
  }

  _onIncomingCall(call) {
    const name = (call.metadata && call.metadata.name) || '调查员';
    const link = this._ensureLink(call.peer, name);
    link.call = call;
    try {
      call.answer(this.localStream || undefined);
    } catch (e) {
      try {
        call.answer();
      } catch (err) {}
    }
    call.on('stream', (stream) => this._attachRemoteStream(link, stream));
    call.on('error', () => {});
  }

  _attachRemoteStream(link, stream) {
    if (!stream) return;
    link.stream = stream;
    if (!link.audioEl) {
      const el = document.createElement('audio');
      el.autoplay = true;
      el.playsInline = true;
      el.volume = 0;
      el.srcObject = stream;
      document.body.appendChild(el);
      link.audioEl = el;
    } else {
      link.audioEl.srcObject = stream;
    }
    const pr = link.audioEl.play();
    if (pr && pr.catch) pr.catch(() => {});
  }

  // -------------------------------------------------------------------------
  // 出向连接（P2P 数据 + 语音）
  // -------------------------------------------------------------------------

  _newLink(p) {
    return {
      id: p.id,
      name: p.name,
      pc: null,
      dc: null,
      conn: null,
      ctrl: null,
      call: null,
      stream: null,
      audioEl: null,
      state: null,
      connected: false,
      lateSent: false,
      ready: false,
      _vol: 0,
    };
  }

  _bindDataConn(link, conn) {
    if (link.conn === conn && link.connected) return;
    link.conn = conn;
    link.dc = {
      send: (raw) => {
        try {
          conn.send(raw);
        } catch (e) {}
      },
      close: () => {
        try {
          conn.close();
        } catch (e) {}
      },
      get readyState() {
        return conn.open ? 'open' : 'connecting';
      },
    };
    link.connected = true;
    conn.on('data', (raw) => {
      const msg = safeParse(raw);
      if (!msg) return;
      if (msg.t === 'peer-joined') {
        if (msg.peer && msg.peer.id && msg.peer.id !== this.selfId) this._ensureLink(msg.peer.id, msg.peer.name);
        return;
      }
      if (msg.t === 'peer-left') {
        if (msg.id) this._dropPeer(msg.id, false);
        return;
      }
      if (msg.t === 'room-closed') {
        this._handleClosed('房主已离开，房间关闭');
        return;
      }
      this.onData(msg, link.id);
    });
    conn.on('close', () => {
      link.connected = false;
      if (!this.active) return;
      if (!this.isHost && link.id === this.hostId) {
        this._handleClosed('与房主的连接已断开');
        return;
      }
      this._dropPeer(link.id, this.isHost);
    });
    conn.on('error', () => {});
    this.onPeersChanged();
  }

  _initiate(peerId) {
    const peer = this.ws;
    const link = this.peers.get(peerId);
    if (!peer || !link || link.conn) return;
    let conn = null;
    try {
      conn = peer.connect(peerId, { reliable: true, metadata: { kind: 'data', name: this.name } });
    } catch (e) {
      return;
    }
    const attach = () => this._bindDataConn(link, conn);
    if (conn.open) attach();
    else conn.on('open', attach);
    conn.on('error', () => {});

    if (this.localStream) {
      try {
        const call = peer.call(peerId, this.localStream, { metadata: { name: this.name } });
        if (call) {
          link.call = call;
          call.on('stream', (stream) => this._attachRemoteStream(link, stream));
          call.on('error', () => {});
        }
      } catch (e) {}
    }
  }

  // -------------------------------------------------------------------------
  // 数据发送
  // -------------------------------------------------------------------------

  sendAll(msg, exceptId = null) {
    if (this.transport === 'relay') {
      const client = this._mqtt;
      if (!client) return;
      if (this.isHost) {
        client.publish(this._bcTopic(), JSON.stringify({ f: this.selfId, d: msg }));
      } else {
        client.publish(this._hubTopic(), JSON.stringify({ f: this.selfId, to: '*', d: msg }));
      }
      return;
    }
    const raw = JSON.stringify(msg);
    for (const link of this.peers.values()) {
      if (link.id === exceptId) continue;
      if (link.dc && link.dc.readyState === 'open') {
        try {
          link.dc.send(raw);
        } catch (e) {}
      }
    }
  }

  sendTo(peerId, msg) {
    if (this.transport === 'relay') {
      const client = this._mqtt;
      if (!client) return;
      if (this.isHost) {
        client.publish(this._dmTopic(peerId), JSON.stringify({ f: this.selfId, d: msg }));
      } else {
        client.publish(this._hubTopic(), JSON.stringify({ f: this.selfId, to: peerId, d: msg }));
      }
      return;
    }
    const link = this.peers.get(peerId);
    if (link && link.dc && link.dc.readyState === 'open') {
      try {
        link.dc.send(JSON.stringify(msg));
      } catch (e) {}
    }
  }

  sendToHost(msg) {
    if (this.isHost) return;
    this.sendTo(this.hostId, msg);
  }

  peerName(id) {
    if (id === this.selfId) return this.name;
    const link = this.peers.get(id);
    return link ? link.name : '队友';
  }

  // 根据与本地玩家的距离调整每条远端语音音量
  updateVoice(dt, pos, listening) {
    for (const link of this.peers.values()) {
      if (!link.audioEl) continue;
      let vol = 0;
      if (listening && link.state && !link.state.dead && typeof link.state.x === 'number') {
        const d = Math.hypot(link.state.x - pos.x, link.state.z - pos.z);
        if (d < 3) vol = 1;
        else if (d < 11) vol = (11 - d) / 8;
        else vol = 0;
        vol = vol * vol * 0.95;
      }
      link._vol += (vol - link._vol) * Math.min(1, dt * 8);
      link.audioEl.volume = Math.max(0, Math.min(1, link._vol));
    }
  }

  setLocalMuted(muted) {
    if (!this.localStream) return;
    for (const track of this.localStream.getAudioTracks()) track.enabled = !muted;
  }

  // -------------------------------------------------------------------------
  // 清理
  // -------------------------------------------------------------------------

  _dropPeer(id, notifyOthers) {
    const link = this.peers.get(id);
    if (!link) return;
    this.peers.delete(id);
    this._cleanupLink(link);
    this._relaySeen.delete(id);
    if (notifyOthers && this.isHost) {
      if (this.transport === 'relay' || this._mqtt) {
        for (const other of this.peers.values()) {
          this._relayDeliver(other.id, { t: 'peer-left', id }, this.selfId);
        }
      }
      const raw = JSON.stringify({ t: 'peer-left', id });
      for (const other of this.peers.values()) {
        if (other.dc && other.dc.readyState === 'open') {
          try {
            other.dc.send(raw);
          } catch (e) {}
        }
      }
    }
    this.onPeersChanged();
  }

  _cleanupLink(link) {
    try {
      if (link.call) link.call.close();
    } catch (e) {}
    try {
      if (link.conn) link.conn.close();
    } catch (e) {}
    try {
      if (link.ctrl) link.ctrl.close();
    } catch (e) {}
    if (link.audioEl) {
      try {
        link.audioEl.pause();
        link.audioEl.srcObject = null;
        link.audioEl.remove();
      } catch (e) {}
    }
  }

  _teardown() {
    const peer = this.ws;
    this.ws = null;
    this._ctrl = null;
    if (peer) {
      try {
        peer.destroy();
      } catch (e) {}
    }
    if (this._mqtt) {
      try {
        this._mqtt.close();
      } catch (e) {}
      this._mqtt = null;
    }
    if (this._relayWatch) {
      clearInterval(this._relayWatch);
      this._relayWatch = 0;
    }
  }

  leave() {
    const peer = this.ws;
    if (this.isHost && this.active) {
      const raw = JSON.stringify({ t: 'room-closed' });
      for (const link of this.peers.values()) {
        if (link.dc && link.dc.readyState === 'open') {
          try {
            link.dc.send(raw);
          } catch (e) {}
        }
      }
      if (this._mqtt && this._relayCode) {
        this._mqtt.publish(this._bcTopic(), JSON.stringify({ f: this.selfId, d: { t: 'room-closed' } }));
        for (const id of this.peers.keys()) {
          this._mqtt.publish(this._dmTopic(id), JSON.stringify({ f: this.selfId, d: { t: 'room-closed' } }));
        }
      }
    }
    if (this._ctrl && this._ctrl.open) {
      try {
        this._ctrl.send(JSON.stringify({ t: 'leave' }));
      } catch (e) {}
    }
    this._ctrl = null;
    this.ws = null;
    this.active = false;
    this.inGame = false;
    this.transport = '';
    this._relayJoined = false;
    for (const link of this.peers.values()) this._cleanupLink(link);
    this.peers.clear();
    this._relaySeen.clear();
    if (peer) {
      try {
        peer.destroy();
      } catch (e) {}
    }
    if (this._mqtt) {
      try {
        this._mqtt.close();
      } catch (e) {}
      this._mqtt = null;
    }
    if (this._relayWatch) {
      clearInterval(this._relayWatch);
      this._relayWatch = 0;
    }
    if (this.localStream) {
      for (const track of this.localStream.getTracks()) track.stop();
      this.localStream = null;
    }
    this.roomCode = '';
    this.selfId = '';
    this.hostId = '';
    this.isHost = false;
    this.entitySnap = null;
    this.voiceError = '';
  }

  _handleClosed(reason) {
    const wasActive = this.active;
    this.leave();
    if (wasActive) this.onClosed(reason);
  }
}

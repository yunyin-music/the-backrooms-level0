// 联机网络层（公网可用，纯静态托管也能开房）：
// - 信令走 PeerJS 公共云（wss://0.peerjs.com），所以 GitHub Pages / 任何静态空间都能联机
// - 游戏数据走 WebRTC DataChannel 全网状直连；语音走 WebRTC 音频轨（按距离衰减）
// - 房主 = 房间权威：房主用一个由房间号推导的固定 PeerJS ID 占位（brl0-<CODE>）
//   其他人随机 ID，先连房主的“控制通道”报到，再由新加入者向所有已有成员发起直连
//
// 拓扑说明：任意两人之间只由“后加入的一方”发起连接，避免 glare。

const ID_PREFIX = 'brl0-';
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const MAX_PLAYERS = 4;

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

function randomCode() {
  let code = '';
  for (let i = 0; i < 4; i++) code += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
  return code;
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
    this.ws = null; // PeerJS Peer 实例（沿用旧字段名）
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
    this.onStatus = () => {};
    this.onRoom = () => {};
    this.onPeersChanged = () => {};
    this.onData = () => {};
    this.onClosed = () => {};
    this.onVoice = () => {};
    this._ctrl = null; // 客户端 -> 房主的控制连接
    this._busy = false;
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
  // 开房 / 加入
  // -------------------------------------------------------------------------

  async hostRoom(name) {
    if (this._busy) return;
    this._busy = true;
    this.name = String(name || '').trim().slice(0, 12) || '调查员';
    try {
      if (!hasPeerJS()) throw new Error('联机组件未加载（vendor/peerjs.min.js）');
      await this.initVoiceSafe();

      let peer = null;
      let code = '';
      let lastErr = null;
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
          // 房间号被占用 -> 换一个再试；其他错误直接放弃
          if (!/unavailable-id/.test(String(e && e.message))) throw e;
        }
      }
      if (!peer) throw lastErr || new Error('无法创建房间，请稍后重试');

      this.ws = peer;
      this.active = true;
      this.inGame = false;
      this.roomCode = code;
      this.selfId = peer.id;
      this.hostId = peer.id;
      this.isHost = true;
      this._bindPeer(peer);
      this.onStatus('');
      this.onRoom();
    } finally {
      this._busy = false;
    }
  }

  async joinRoom(code, name) {
    if (this._busy) return;
    this._busy = true;
    this.name = String(name || '').trim().slice(0, 12) || '调查员';
    const room = String(code || '').trim().toUpperCase();
    try {
      if (!hasPeerJS()) throw new Error('联机组件未加载（vendor/peerjs.min.js）');
      if (room.length !== 4) throw new Error('房间号应为 4 位字母或数字');
      await this.initVoiceSafe();

      const peer = this._makePeer(null);
      await this._waitOpen(peer, 12000);
      this.ws = peer;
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
        const timer = setTimeout(() => done(reject, new Error('加入房间超时，请重试')), 12000);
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
        ctrl.on('close', () => done(reject, new Error('房间不存在或房主已离开，请检查房间号')));
        ctrl.on('error', () => done(reject, new Error('房间不存在或房主已离开，请检查房间号')));
      });

      this.roomCode = welcome.code || room;
      this.selfId = peer.id;
      this.hostId = welcome.hostId || ID_PREFIX + room;
      this.isHost = this.hostId === this.selfId;
      this.active = true;
      this.inGame = false;

      const others = (welcome.peers || []).filter((p) => p && p.id && p.id !== this.selfId);
      for (const p of others) this.peers.set(p.id, this._newLink(p));

      this.onStatus('');
      this.onRoom();

      // 新加入者向所有已有成员发起数据与语音直连
      for (const p of others) this._initiate(p.id);
    } catch (e) {
      this._destroyPeer();
      throw e;
    } finally {
      this._busy = false;
    }
  }

  // -------------------------------------------------------------------------
  // 入向连接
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
        if (this.peers.size + 1 > MAX_PLAYERS) {
          try {
            conn.send(JSON.stringify({ t: 'error', msg: '房间已满（最多 4 人）。' }));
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

        // 房主把新成员告诉其他人（他们只登记名字，连接由新成员发起）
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
  // 出向连接（数据 + 语音）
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
    if (notifyOthers && this.isHost) {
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

  _destroyPeer() {
    const peer = this.ws;
    this.ws = null;
    this._ctrl = null;
    if (peer) {
      try {
        peer.destroy();
      } catch (e) {}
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
    for (const link of this.peers.values()) this._cleanupLink(link);
    this.peers.clear();
    if (peer) {
      try {
        peer.destroy();
      } catch (e) {}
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

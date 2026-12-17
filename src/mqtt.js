// 极简 MQTT 3.1.1 over WebSocket 客户端（QoS 0）
// 用途：公共 MQTT broker 做房间信令与游戏数据中继。
// 只实现游戏需要的部分：CONNECT / SUBSCRIBE / PUBLISH(QoS0) / PINGREQ / DISCONNECT。

const CONNECT = 1;
const CONNACK = 2;
const PUBLISH = 3;
const SUBSCRIBE = 8;
const SUBACK = 9;
const PINGREQ = 12;
const DISCONNECT = 14;

const enc = new TextEncoder();
const dec = new TextDecoder();

function utf8(str) {
  return enc.encode(str);
}

function mqttString(str) {
  const b = utf8(str);
  const out = new Uint8Array(2 + b.length);
  out[0] = (b.length >> 8) & 0xff;
  out[1] = b.length & 0xff;
  out.set(b, 2);
  return out;
}

function remainingLength(n) {
  const out = [];
  do {
    let d = n % 128;
    n = Math.floor(n / 128);
    if (n > 0) d |= 0x80;
    out.push(d);
  } while (n > 0);
  return new Uint8Array(out);
}

function packet(type, flags, parts) {
  let len = 0;
  for (const p of parts) len += p.length;
  const rl = remainingLength(len);
  const out = new Uint8Array(1 + rl.length + len);
  out[0] = (type << 4) | flags;
  out.set(rl, 1);
  let off = 1 + rl.length;
  for (const p of parts) {
    out.set(p, off);
    off += p.length;
  }
  return out;
}

function parsePackets(buf) {
  const out = [];
  let i = 0;
  while (i < buf.length) {
    if (i + 2 > buf.length) break;
    const header = buf[i];
    let mul = 1;
    let len = 0;
    let p = i + 1;
    let ok = false;
    for (let k = 0; k < 4; k++) {
      if (p >= buf.length) break;
      const b = buf[p++];
      len += (b & 0x7f) * mul;
      mul *= 128;
      if (!(b & 0x80)) {
        ok = true;
        break;
      }
    }
    if (!ok) break;
    if (p + len > buf.length) break;
    const body = buf.subarray(p, p + len);
    const type = header >> 4;
    const flags = header & 0x0f;
    let topic = null;
    let payload = body;
    if (type === PUBLISH) {
      const tl = (body[0] << 8) | body[1];
      topic = dec.decode(body.subarray(2, 2 + tl));
      payload = body.subarray(2 + tl);
    }
    out.push({ type, flags, topic, payload });
    i = p + len;
  }
  return { packets: out, rest: buf.subarray(i) };
}

export class MqttClient {
  constructor(url, options = {}) {
    this.url = url;
    this.clientId = options.clientId || 'brl0' + Math.random().toString(36).slice(2, 12);
    this.keepAlive = options.keepAlive || 45;
    this.ws = null;
    this.connected = false;
    this._buf = new Uint8Array(0);
    this._subs = new Map(); // topic -> [handler]
    this._pendingSubs = [];
    this._subId = 1;
    this.onClose = () => {};
    this._pingTimer = null;
    this._closedByUs = false;
  }

  connect(ms = 12000) {
    return new Promise((resolve, reject) => {
      let settled = false;
      const finish = (fn, arg) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        fn(arg);
      };
      const timer = setTimeout(() => {
        finish(reject, new Error('MQTT 连接超时'));
        try {
          this.ws && this.ws.close();
        } catch (e) {}
      }, ms);

      let ws;
      try {
        ws = new WebSocket(this.url, ['mqtt']);
      } catch (e) {
        finish(reject, new Error('无法创建 MQTT 连接：' + e.message));
        return;
      }
      ws.binaryType = 'arraybuffer';
      this.ws = ws;
      this._buf = new Uint8Array(0);

      ws.onopen = () => {
        const flags = 0x02; // clean session
        const ka = new Uint8Array([(this.keepAlive >> 8) & 0xff, this.keepAlive & 0xff]);
        const body = [mqttString('MQTT'), new Uint8Array([0x04, flags]), ka, mqttString(this.clientId)];
        try {
          ws.send(packet(CONNECT, 0, body));
        } catch (e) {
          finish(reject, new Error('MQTT 握手发送失败'));
        }
      };

      ws.onerror = () => {
        finish(reject, new Error('MQTT 连接失败'));
      };

      ws.onclose = () => {
        this.connected = false;
        this._stopPing();
        if (!settled) finish(reject, new Error('MQTT 连接被关闭'));
        else if (!this._closedByUs) this.onClose();
      };

      ws.onmessage = (ev) => {
        const chunk = new Uint8Array(ev.data);
        const merged = new Uint8Array(this._buf.length + chunk.length);
        merged.set(this._buf, 0);
        merged.set(chunk, this._buf.length);
        const { packets, rest } = parsePackets(merged);
        this._buf = rest;
        for (const pk of packets) {
          if (pk.type === CONNACK) {
            const rc = pk.payload[1];
            if (rc !== 0) {
              finish(reject, new Error('MQTT 认证被拒绝（rc=' + rc + '）'));
              return;
            }
            this.connected = true;
            this._startPing();
            // 补发在握手期间登记的订阅
            for (const t of this._pendingSubs) this._rawSubscribe(t);
            this._pendingSubs = [];
            finish(resolve, true);
          } else if (pk.type === PUBLISH) {
            const hs = this._subs.get(pk.topic);
            if (hs) {
              const text = dec.decode(pk.payload);
              for (const h of hs) {
                try {
                  h(pk.topic, text);
                } catch (e) {}
              }
            }
          }
        }
      };
    });
  }

  _rawSubscribe(topic) {
    if (!this.connected) return;
    try {
      this.ws.send(
        packet(SUBSCRIBE, 0x02, [
          new Uint8Array([(this._subId >> 8) & 0xff, this._subId & 0xff]),
          mqttString(topic),
          new Uint8Array([0x00]),
        ]),
      );
      this._subId = (this._subId % 65535) + 1;
    } catch (e) {}
  }

  _startPing() {
    this._stopPing();
    this._pingTimer = setInterval(() => {
      if (!this.connected) return;
      try {
        this.ws.send(packet(PINGREQ, 0, []));
      } catch (e) {}
    }, Math.max(10, this.keepAlive * 0.6) * 1000);
  }

  _stopPing() {
    if (this._pingTimer) {
      clearInterval(this._pingTimer);
      this._pingTimer = null;
    }
  }

  subscribe(topic, handler) {
    let arr = this._subs.get(topic);
    const fresh = !arr;
    if (!arr) {
      arr = [];
      this._subs.set(topic, arr);
    }
    arr.push(handler);
    if (fresh) {
      if (this.connected) this._rawSubscribe(topic);
      else this._pendingSubs.push(topic);
    }
  }

  publish(topic, text) {
    if (!this.connected) return false;
    try {
      this.ws.send(packet(PUBLISH, 0x00, [mqttString(topic), utf8(text)]));
      return true;
    } catch (e) {
      return false;
    }
  }

  close() {
    this._closedByUs = true;
    this._stopPing();
    this.connected = false;
    try {
      if (this.ws && this.ws.readyState === WebSocket.OPEN) {
        this.ws.send(packet(DISCONNECT, 0, []));
        this.ws.close();
      }
    } catch (e) {}
    this.ws = null;
  }
}

// 按顺序尝试 broker，返回第一个连通的客户端
export async function connectAny(urls, ms = 9000) {
  let lastErr = null;
  for (const url of urls) {
    const client = new MqttClient(url);
    try {
      await client.connect(ms);
      return client;
    } catch (e) {
      lastErr = e;
      client.close();
    }
  }
  throw lastErr || new Error('没有可用的中继服务器');
}

// https 页面只能用 wss，http 页面才允许 ws 回退
export function brokerList() {
  const secure = typeof location !== 'undefined' && location.protocol === 'https:';
  const list = ['wss://broker.emqx.io:8084/mqtt'];
  if (!secure) list.push('ws://broker.emqx.io:8083/mqtt');
  return list;
}

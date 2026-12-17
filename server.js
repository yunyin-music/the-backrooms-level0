// 局域网联机服务器：静态文件托管 + WebRTC 信令（不转发游戏数据，只交换连接信息）
const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const os = require('os');
const { WebSocketServer } = require('ws');

const ROOT = __dirname;
const HTTP_PORT = Number(process.env.PORT) || 8765;
const HTTPS_PORT = Number(process.env.SECURE_PORT) || 8443;
const AUTO_OPEN = process.argv.includes('--open') || process.env.OPEN_BROWSER === '1';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.map': 'application/json',
};

function handleStatic(req, res) {
  try {
    let urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
    if (urlPath === '/') urlPath = '/index.html';
    if (urlPath.startsWith('/node_modules') || urlPath.startsWith('/src') || urlPath.startsWith('/.')) {
      res.writeHead(403);
      res.end('Forbidden');
      return;
    }
    const filePath = path.normalize(path.join(ROOT, urlPath));
    if (!filePath.startsWith(ROOT)) {
      res.writeHead(403);
      res.end('Forbidden');
      return;
    }
    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      res.writeHead(200, {
        'Content-Type': MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream',
        'Cache-Control': 'no-store',
        'X-Backrooms-Server': 'lan',
      });
      res.end(data);
    });
  } catch (e) {
    res.writeHead(500);
    res.end('Server error');
  }
}

// ---------------------------------------------------------------------------
// 房间与信令（最多 4 人；主机离开则房间关闭）
// ---------------------------------------------------------------------------
const rooms = new Map();
let peerSeq = 1;

function cleanName(name) {
  const s = String(name || '').trim().slice(0, 12);
  return s || `调查员${peerSeq}`;
}

function makeRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  for (let tries = 0; tries < 50; tries++) {
    let code = '';
    for (let i = 0; i < 4; i++) code += chars[Math.floor(Math.random() * chars.length)];
    if (!rooms.has(code)) return code;
  }
  return 'R' + Math.floor(1000 + Math.random() * 9000);
}

function peerList(room) {
  return [...room.peers.values()].map((p) => ({ id: p.id, name: p.name }));
}

function sendTo(peer, obj) {
  if (peer && peer.ws.readyState === 1) peer.ws.send(JSON.stringify(obj));
}

function leaveRoom(ws) {
  const meta = ws.meta;
  if (!meta || !meta.room) return;
  const code = meta.room;
  meta.room = null;
  const room = rooms.get(code);
  if (!room) return;
  const wasHost = room.hostId === meta.id;
  room.peers.delete(meta.id);
  if (wasHost) {
    for (const peer of room.peers.values()) sendTo(peer, { t: 'room-closed' });
    rooms.delete(code);
  } else {
    for (const peer of room.peers.values()) sendTo(peer, { t: 'peer-left', id: meta.id });
  }
}

const wss = new WebSocketServer({ noServer: true });
wss.on('connection', (ws) => {
  ws.meta = { id: null, room: null };
  ws.on('error', () => {});
  ws.on('message', (raw) => {
    let msg;
    try {
      msg = JSON.parse(raw.toString());
    } catch (e) {
      return;
    }
    const reply = (obj) => sendTo({ ws }, obj);
    if (msg.t === 'create') {
      leaveRoom(ws);
      const code = makeRoomCode();
      const id = 'p' + peerSeq++;
      const name = cleanName(msg.name);
      const room = { code, hostId: id, peers: new Map() };
      room.peers.set(id, { id, name, ws });
      rooms.set(code, room);
      ws.meta = { id, room: code };
      reply({ t: 'room', code, selfId: id, hostId: id, peers: peerList(room) });
    } else if (msg.t === 'join') {
      const code = String(msg.code || '').trim().toUpperCase();
      const room = rooms.get(code);
      if (!room) {
        reply({ t: 'error', msg: '房间不存在，请检查房间号。' });
        return;
      }
      if (room.peers.size >= 4) {
        reply({ t: 'error', msg: '房间已满（最多 4 人）。' });
        return;
      }
      leaveRoom(ws);
      const id = 'p' + peerSeq++;
      const name = cleanName(msg.name);
      room.peers.set(id, { id, name, ws });
      ws.meta = { id, room: code };
      reply({ t: 'room', code, selfId: id, hostId: room.hostId, peers: peerList(room) });
      for (const peer of room.peers.values()) {
        if (peer.id !== id) sendTo(peer, { t: 'peer-joined', peer: { id, name } });
      }
    } else if (msg.t === 'signal') {
      if (!ws.meta.room) return;
      const room = rooms.get(ws.meta.room);
      if (!room) return;
      const target = room.peers.get(msg.to);
      if (target) sendTo(target, { t: 'signal', from: ws.meta.id, data: msg.data });
    } else if (msg.t === 'leave') {
      leaveRoom(ws);
    }
  });
  ws.on('close', () => leaveRoom(ws));
});

function attachUpgrade(server) {
  server.on('upgrade', (req, socket, head) => {
    wss.handleUpgrade(req, socket, head, (ws) => wss.emit('connection', ws, req));
  });
}

function lanAddresses() {
  const out = [];
  const nets = os.networkInterfaces();
  for (const key of Object.keys(nets)) {
    for (const net of nets[key] || []) {
      if (net.family === 'IPv4' && !net.internal) out.push(net.address);
    }
  }
  return out;
}

function printInfo(httpsReady) {
  const ips = lanAddresses();
  console.log('\n===== THE BACKROOMS · 局域网联机服务器 =====');
  console.log('本机地址：');
  console.log(`  http://localhost:${HTTP_PORT}/?debug=1   （本机测试）`);
  if (httpsReady) {
    console.log(`  https://localhost:${HTTPS_PORT}/        （本机 + 语音）`);
  }
  if (ips.length) {
    console.log('同一局域网的其他设备请打开：');
    for (const ip of ips) {
      console.log(`  ${httpsReady ? `https://${ip}:${HTTPS_PORT}/` : `http://${ip}:${HTTP_PORT}/`}`);
    }
    if (httpsReady) {
      console.log('  ※ HTTPS 使用自签名证书，首次打开需在浏览器点击「高级 → 继续前往」；');
      console.log('    语音通话需要 HTTPS，联机玩法用 http 也可运行但无法开麦。');
    } else {
      console.log('  ※ 当前未启用 HTTPS，局域网其他设备无法使用麦克风（语音需 HTTPS）。');
    }
  }
  console.log('步骤：主机点「局域网联机」→ 创建房间；其他人在同一页面输入房间号加入。最多 4 人。');
  console.log('关闭此窗口或按 Ctrl+C 可停止服务器。');
  console.log('===========================================\n');
}

function listen(server, port) {
  return new Promise((resolve, reject) => {
    const onError = (err) => {
      server.removeListener('error', onError);
      reject(err);
    };
    server.once('error', onError);
    server.listen(port, '0.0.0.0', () => {
      server.removeListener('error', onError);
      resolve();
    });
  });
}

// 判断占用端口的是不是已经在运行的同一服务器（避免重复双击启动时报错）
function probeExisting(isHttps) {
  return new Promise((resolve) => {
    const lib = isHttps ? https : http;
    const req = lib.get(
      {
        host: '127.0.0.1',
        port: isHttps ? HTTPS_PORT : HTTP_PORT,
        path: '/index.html',
        rejectUnauthorized: false,
        timeout: 1500,
      },
      (res) => {
        const ok = res.headers['x-backrooms-server'] === 'lan';
        res.resume();
        resolve(ok);
      }
    );
    req.on('error', () => resolve(false));
    req.on('timeout', () => {
      req.destroy();
      resolve(false);
    });
  });
}

function openBrowser(url) {
  if (process.env.BACKROOMS_NO_OPEN === '1') return;
  const { exec } = require('child_process');
  let cmd;
  if (process.platform === 'win32') cmd = `start "" "${url}"`;
  else if (process.platform === 'darwin') cmd = `open "${url}"`;
  else cmd = `xdg-open "${url}"`;
  try {
    exec(cmd, () => {});
  } catch (e) {
    /* 打不开浏览器时用户可手动复制终端里的地址 */
  }
}

async function main() {
  let httpsReady = false;
  let alreadyRunning = false;
  try {
    const selfsigned = require('selfsigned');
    const pems = await selfsigned.generate([{ name: 'commonName', value: 'backrooms-lan' }], { days: 365, keySize: 2048 });
    const secure = https.createServer({ key: pems.private, cert: pems.cert }, handleStatic);
    attachUpgrade(secure);
    secure.on('tlsClientError', () => {});
    await listen(secure, HTTPS_PORT);
    httpsReady = true;
  } catch (e) {
    if (e && e.code === 'EADDRINUSE' && (await probeExisting(true))) {
      httpsReady = true;
      alreadyRunning = true;
    } else if (e && e.code === 'EADDRINUSE') {
      console.warn(`[提示] HTTPS 端口 ${HTTPS_PORT} 被其他程序占用，将尝试仅用 HTTP 启动（语音不可用）。`);
    } else {
      console.warn('[提示] HTTPS 启动失败，语音不可用：', e.message);
    }
  }
  if (!alreadyRunning) {
    const plain = http.createServer(handleStatic);
    attachUpgrade(plain);
    try {
      await listen(plain, HTTP_PORT);
    } catch (e) {
      if (e && e.code === 'EADDRINUSE' && (await probeExisting(false))) {
        alreadyRunning = true;
      } else {
        throw e;
      }
    }
  }
  if (alreadyRunning) {
    console.log('\n===== THE BACKROOMS 局域网联机服务器已在运行 =====');
    console.log(`本机地址：${httpsReady ? `https://localhost:${HTTPS_PORT}/` : `http://localhost:${HTTP_PORT}/`}`);
    console.log('无需重复启动，直接把地址发给同一局域网的朋友即可。');
    console.log('================================================\n');
  } else {
    printInfo(httpsReady);
  }
  if (AUTO_OPEN) {
    const url = httpsReady ? `https://localhost:${HTTPS_PORT}/` : `http://localhost:${HTTP_PORT}/`;
    console.log(`正在打开浏览器：${url}`);
    openBrowser(url);
  }
}

process.on('SIGINT', () => {
  console.log('\n服务器已停止。');
  process.exit(0);
});

main().catch((e) => {
  console.error('服务器启动失败：', e);
  process.exit(1);
});

// 后室实体「笑魇」：高大瘦长的黑影、发光的眼与笑口，具备巡逻 / 调查 / 追猎状态机

import * as THREE from 'three';
import { CELL, GRID } from './config.js';
import { clamp, damp, lerp } from './rng.js';

function makeFaceTexture() {
  const S = 512;
  const c = document.createElement('canvas');
  c.width = S;
  c.height = S;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, S, S);
  const TAU = Math.PI * 2;

  // 眼窝周围的焦黑阴影
  ctx.save();
  ctx.fillStyle = 'rgba(4, 3, 3, 0.62)';
  ctx.beginPath();
  ctx.ellipse(176, 186, 86, 48, -0.24, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(336, 186, 86, 48, 0.24, 0, TAU);
  ctx.fill();
  ctx.restore();

  // 发光的斜吊眼（杏仁形，外眼角上挑）
  ctx.save();
  ctx.shadowColor = 'rgba(255,255,255,0.8)';
  ctx.shadowBlur = 16;
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(98, 206);
  ctx.bezierCurveTo(140, 146, 206, 130, 246, 166);
  ctx.bezierCurveTo(206, 210, 150, 222, 98, 206);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(414, 206);
  ctx.bezierCurveTo(372, 146, 306, 130, 266, 166);
  ctx.bezierCurveTo(306, 210, 362, 222, 414, 206);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // 细小的黑色瞳孔
  ctx.fillStyle = 'rgba(2, 2, 2, 0.97)';
  for (const [ex, ey, rot] of [
    [180, 180, -0.18],
    [332, 180, 0.18],
  ]) {
    ctx.beginPath();
    ctx.ellipse(ex, ey, 9, 15, rot, 0, TAU);
    ctx.fill();
  }

  // 巨大的裂口：黑色口腔 + 白色唇线 + 两排尖牙
  const smile = new Path2D();
  smile.moveTo(50, 254);
  smile.quadraticCurveTo(256, 298, 462, 254);
  smile.quadraticCurveTo(396, 498, 256, 492);
  smile.quadraticCurveTo(116, 498, 50, 254);
  smile.closePath();

  const X = (t) => 50 + 412 * t;
  const topY = (t) => (1 - t) * (1 - t) * 254 + 2 * (1 - t) * t * 298 + t * t * 254;
  const botY = (t) => {
    const s = 1 - Math.abs(2 * t - 1);
    return (1 - s) * (1 - s) * 254 + 2 * (1 - s) * s * 496 + s * s * 492;
  };

  ctx.save();
  ctx.fillStyle = '#060504';
  ctx.fill(smile);
  ctx.clip(smile);

  // 内唇线
  ctx.strokeStyle = 'rgba(255,255,255,0.92)';
  ctx.lineWidth = 11;
  ctx.stroke(smile);

  // 上排尖牙
  ctx.fillStyle = '#ffffff';
  ctx.shadowColor = 'rgba(255,255,255,0.45)';
  ctx.shadowBlur = 6;
  const N1 = 9;
  for (let i = 0; i < N1; i++) {
    const t0 = i / N1 + 0.008;
    const t1 = (i + 1) / N1 - 0.008;
    const tc = (t0 + t1) / 2;
    const depth = (botY(tc) - topY(tc)) * (0.42 + 0.15 * Math.sin(i * 2.2 + 0.6));
    ctx.beginPath();
    ctx.moveTo(X(t0) - 5, topY(t0) - 3);
    ctx.lineTo(X(t1) + 5, topY(t1) - 3);
    ctx.lineTo(X(tc) + 7 * Math.sin(i * 1.7), topY(tc) + depth);
    ctx.closePath();
    ctx.fill();
  }
  // 下排尖牙
  const N2 = 8;
  for (let i = 0; i < N2; i++) {
    const t0 = i / N2 + 0.008;
    const t1 = (i + 1) / N2 - 0.008;
    const tc = (t0 + t1) / 2;
    const depth = (botY(tc) - topY(tc)) * (0.3 + 0.1 * Math.cos(i * 1.9));
    ctx.beginPath();
    ctx.moveTo(X(t0) - 5, botY(t0) + 3);
    ctx.lineTo(X(t1) + 5, botY(t1) + 3);
    ctx.lineTo(X(tc) + 6 * Math.cos(i * 1.3), botY(tc) - depth);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // 嘴角向脸颊延伸的裂痕
  ctx.save();
  ctx.strokeStyle = 'rgba(3, 3, 2, 0.94)';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(52, 255);
  ctx.lineTo(17, 234);
  ctx.lineTo(3, 212);
  ctx.moveTo(460, 255);
  ctx.lineTo(495, 232);
  ctx.lineTo(509, 208);
  ctx.stroke();
  ctx.restore();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function makeMimicFaceTexture() {
  const S = 512;
  const c = document.createElement('canvas');
  c.width = S;
  c.height = S;
  const ctx = c.getContext('2d');
  const TAU = Math.PI * 2;
  ctx.clearRect(0, 0, S, S);

  // 苍白的人偶面具
  const mask = ctx.createRadialGradient(256, 236, 20, 256, 256, 240);
  mask.addColorStop(0, 'rgba(212,208,194,0.96)');
  mask.addColorStop(0.6, 'rgba(154,152,142,0.88)');
  mask.addColorStop(0.9, 'rgba(62,60,56,0.46)');
  mask.addColorStop(1, 'rgba(20,20,18,0)');
  ctx.fillStyle = mask;
  ctx.beginPath();
  ctx.ellipse(256, 256, 196, 244, 0, 0, TAU);
  ctx.fill();

  // 颧骨阴影
  ctx.fillStyle = 'rgba(40,38,34,0.22)';
  ctx.beginPath();
  ctx.ellipse(256, 300, 34, 88, 0, 0, TAU);
  ctx.fill();

  // 深陷的空眼窝与针尖瞳孔
  for (const [ex, ey, rot] of [
    [176, 190, -0.18],
    [336, 190, 0.18],
  ]) {
    const eg = ctx.createRadialGradient(ex, ey, 4, ex, ey, 62);
    eg.addColorStop(0, 'rgba(2,2,2,0.98)');
    eg.addColorStop(0.62, 'rgba(6,5,5,0.9)');
    eg.addColorStop(1, 'rgba(10,9,8,0)');
    ctx.fillStyle = eg;
    ctx.beginPath();
    ctx.ellipse(ex, ey, 62, 48, rot, 0, TAU);
    ctx.fill();
    ctx.fillStyle = 'rgba(236,238,230,0.95)';
    ctx.beginPath();
    ctx.arc(ex + (ex < 256 ? 4 : -4), ey + 2, 4.5, 0, TAU);
    ctx.fill();
  }

  // 鼻腔
  ctx.fillStyle = 'rgba(8,7,7,0.9)';
  ctx.beginPath();
  ctx.moveTo(256, 236);
  ctx.lineTo(240, 292);
  ctx.lineTo(272, 292);
  ctx.closePath();
  ctx.fill();

  // 被缝合的长嘴
  ctx.strokeStyle = 'rgba(10,8,7,0.95)';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(120, 352);
  ctx.quadraticCurveTo(256, 372, 392, 352);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(12,10,9,0.9)';
  ctx.lineWidth = 5;
  for (let i = 0; i < 11; i++) {
    const x = 134 + i * 24.4;
    ctx.beginPath();
    ctx.moveTo(x, 338 - (i % 2) * 5);
    ctx.lineTo(x + (i % 2 ? 5 : -5), 372);
    ctx.stroke();
  }
  // 稀疏的外露牙齿
  ctx.fillStyle = 'rgba(228,224,208,0.95)';
  for (const [tx, w, h] of [
    [168, 16, 22],
    [236, 14, 18],
    [296, 18, 24],
    [348, 13, 16],
  ]) {
    ctx.beginPath();
    ctx.moveTo(tx - w / 2, 360);
    ctx.lineTo(tx + w / 2, 360);
    ctx.lineTo(tx + 2, 360 + h);
    ctx.closePath();
    ctx.fill();
  }

  // 面具裂纹
  ctx.strokeStyle = 'rgba(18,16,14,0.8)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(92, 150);
  ctx.lineTo(58, 118);
  ctx.lineTo(44, 88);
  ctx.moveTo(430, 300);
  ctx.lineTo(470, 330);
  ctx.lineTo(486, 372);
  ctx.moveTo(126, 420);
  ctx.lineTo(98, 456);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function makeCrawlerFaceTexture() {
  const S = 512;
  const c = document.createElement('canvas');
  c.width = S;
  c.height = S;
  const ctx = c.getContext('2d');
  const TAU = Math.PI * 2;
  ctx.clearRect(0, 0, S, S);

  // 四只反光小眼
  ctx.fillStyle = 'rgba(240,236,214,0.95)';
  for (const [ex, ey, r] of [
    [156, 150, 13],
    [356, 150, 13],
    [196, 108, 8],
    [316, 108, 8],
  ]) {
    ctx.beginPath();
    ctx.arc(ex, ey, r, 0, TAU);
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(4,4,4,0.98)';
  for (const [ex, ey, r] of [
    [156, 150, 5],
    [356, 150, 5],
    [196, 108, 3],
    [316, 108, 3],
  ]) {
    ctx.beginPath();
    ctx.arc(ex, ey, r, 0, TAU);
    ctx.fill();
  }

  // 占据下半张脸的巨口
  const maw = new Path2D();
  maw.ellipse(256, 336, 190, 172, 0, 0, TAU);
  ctx.save();
  ctx.fillStyle = '#070504';
  ctx.fill(maw);
  ctx.clip(maw);
  // 深喉
  const throat = ctx.createRadialGradient(256, 340, 6, 256, 340, 96);
  throat.addColorStop(0, 'rgba(96,22,14,0.75)');
  throat.addColorStop(1, 'rgba(6,4,3,0)');
  ctx.fillStyle = throat;
  ctx.fillRect(120, 200, 272, 272);
  // 内外两圈针牙
  ctx.fillStyle = 'rgba(246,240,224,0.96)';
  for (let ring = 0; ring < 2; ring++) {
    const rx = 186 - ring * 52;
    const ry = 168 - ring * 46;
    const n = 18 - ring * 5;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU + (ring ? 0.17 : 0);
      const bx = 256 + Math.cos(a) * rx;
      const by = 336 + Math.sin(a) * ry;
      const len = 44 - ring * 12;
      const inx = 256 + Math.cos(a) * (rx - len);
      const iny = 336 + Math.sin(a) * (ry - len);
      const tx = -Math.sin(a) * 11 * (ring ? 0.75 : 1);
      const ty = Math.cos(a) * 11 * (ring ? 0.75 : 1);
      ctx.beginPath();
      ctx.moveTo(bx + tx, by + ty);
      ctx.lineTo(bx - tx, by - ty);
      ctx.lineTo(inx + tx * 0.2, iny + ty * 0.2);
      ctx.closePath();
      ctx.fill();
    }
  }
  ctx.restore();
  // 外唇
  ctx.strokeStyle = 'rgba(190,182,160,0.35)';
  ctx.lineWidth = 6;
  ctx.stroke(maw);

  // 面部裂纹
  ctx.strokeStyle = 'rgba(28,24,20,0.8)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(94, 250);
  ctx.lineTo(46, 292);
  ctx.lineTo(22, 330);
  ctx.moveTo(424, 236);
  ctx.lineTo(476, 262);
  ctx.lineTo(498, 302);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

const FACE_TEXTURES = {};
function getFaceTexture(kind) {
  if (!FACE_TEXTURES[kind]) {
    let tex;
    if (kind === 'mimic') tex = makeMimicFaceTexture();
    else if (kind === 'crawler') tex = makeCrawlerFaceTexture();
    else tex = makeFaceTexture();
    FACE_TEXTURES[kind] = tex;
  }
  return FACE_TEXTURES[kind];
}

// 三种实体变体：共用状态机，但外观、速度、感官与习性不同
const VARIANTS = {
  smiler: {
    name: '笑魇',
    face: 'smiler',
    scale: 1.0,
    huntSpeed: 3.32,
    patrolSpeed: 1.38,
    sight: 11.5,
    huntSight: 17,
    noiseMul: 1.0,
    feintRate: 0.32,
    idleExtra: 0,
    jerkMin: 2.8,
    jerkSpread: 4.2,
    jerkPause: 0.24,
    jerkPauseSpread: 0.3,
    burstMul: 1.34,
    faceGlow: [1.12, 1.12, 1.04],
    eyeGlow: [1.45, 1.45, 1.34],
    attackGlow: [1.3, 1.26, 1.17],
    skin: 0x070707,
    skinMatte: 0x050505,
    mannequin: false,
    crawl: false,
  },
  mimic: {
    name: '模仿者',
    face: 'mimic',
    scale: 1.02,
    huntSpeed: 3.52,
    patrolSpeed: 1.26,
    sight: 10.2,
    huntSight: 15.5,
    noiseMul: 1.32,
    feintRate: 0.22,
    idleExtra: 3.8,
    jerkMin: 4.5,
    jerkSpread: 5.5,
    jerkPause: 0.16,
    jerkPauseSpread: 0.26,
    burstMul: 1.28,
    faceGlow: [0.86, 0.9, 0.92],
    eyeGlow: [0.52, 0.6, 0.64],
    attackGlow: [1.05, 1.08, 1.08],
    skin: 0x0b0c0e,
    skinMatte: 0x08090a,
    mannequin: true,
    crawl: false,
  },
  crawler: {
    name: '爬行者',
    face: 'crawler',
    scale: 0.94,
    huntSpeed: 3.88,
    patrolSpeed: 1.62,
    sight: 9.6,
    huntSight: 14,
    noiseMul: 1.42,
    feintRate: 0.4,
    idleExtra: 0,
    jerkMin: 2.4,
    jerkSpread: 3.6,
    jerkPause: 0.15,
    jerkPauseSpread: 0.22,
    burstMul: 1.23,
    faceGlow: [1.0, 0.94, 0.82],
    eyeGlow: [1.2, 1.05, 0.8],
    attackGlow: [1.25, 1.15, 1.0],
    skin: 0x060606,
    skinMatte: 0x040404,
    mannequin: false,
    crawl: true,
  },
};

function angleDelta(from, to) {
  let d = (to - from) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}

export class Entity {
  constructor(scene, assets) {
    this.scene = scene;
    this.assets = assets;
    this.variant = 'smiler';
    this.cfg = VARIANTS.smiler;
    this.maxHuntSpeed = 3.32;
    this.aggression = 0;
    this.feintCooldown = 0;
    this.jerkPauseT = 0;
    this.jerkNext = 3.2;
    this.jerkYaw = 0;
    this.jerkPose = false;
    this.burstT = 0;
    this.twitchT = 0;
    this.twitchNext = 3;
    this.twitchDir = 1;
    this.active = false;
    this.state = 'dormant';
    this._buildModel();
  }

  setVariant(kind) {
    const key = VARIANTS[kind] ? kind : 'smiler';
    const cfg = VARIANTS[key];
    this.variant = key;
    this.cfg = cfg;
    this.maxHuntSpeed = cfg.huntSpeed;
    this.faceMat.map = getFaceTexture(cfg.face);
    this.faceMat.color.setRGB(cfg.faceGlow[0], cfg.faceGlow[1], cfg.faceGlow[2]);
    this.faceMat.needsUpdate = true;
    this.eyeGlowMat.color.setRGB(cfg.eyeGlow[0], cfg.eyeGlow[1], cfg.eyeGlow[2]);
    this.skin.color.setHex(cfg.skin);
    this.skinMatte.color.setHex(cfg.skinMatte);
    this.eyeMeshes.forEach((eye, i) => {
      if (cfg.crawl) {
        eye.scale.setScalar(0.62);
        eye.position.set((i === 0 ? -1 : 1) * 0.105, 0.062, 0.156);
      } else {
        eye.scale.setScalar(1);
        eye.position.set((i === 0 ? -1 : 1) * 0.068, 0.07, 0.16);
      }
    });
    if (this.aura) {
      this.aura.scale.set(cfg.crawl ? 2.5 : 2.5, cfg.crawl ? 2.2 : 3.3, 1);
      this.aura.position.set(0, cfg.crawl ? 0.85 : 1.45, -0.12);
    }
  }

  _buildModel() {
    const skin = new THREE.MeshStandardMaterial({ color: 0x070707, roughness: 0.36, metalness: 0.18 });
    const skinMatte = new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 0.85, metalness: 0.02 });
    this.skin = skin;
    this.skinMatte = skinMatte;
    this.faceMat = new THREE.MeshBasicMaterial({
      map: getFaceTexture('smiler'),
      transparent: true,
      depthWrite: false,
      color: new THREE.Color(1.12, 1.12, 1.04),
    });

    const root = new THREE.Group();
    root.name = 'entity';
    root.visible = false;
    this.root = root;

    // 双腿（挂在根节点，保持落地）
    this.legs = [];
    for (const sx of [-1, 1]) {
      const pivot = new THREE.Group();
      pivot.position.set(sx * 0.13, 1.04, 0);
      const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.82, 4, 8), skinMatte);
      leg.position.y = -0.5;
      leg.castShadow = true;
      pivot.add(leg);
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.06, 0.28), skinMatte);
      foot.position.set(0, -0.965, 0.08);
      pivot.add(foot);
      root.add(pivot);
      this.legs.push(pivot);
    }

    // 上半身
    const body = new THREE.Group();
    this.body = body;
    root.add(body);

    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.7, 6, 12), skin);
    torso.scale.set(1.05, 1, 0.68);
    torso.position.y = 1.5;
    torso.castShadow = true;
    body.add(torso);
    this.torso = torso;

    const pelvis = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 8), skinMatte);
    pelvis.scale.set(1.05, 0.7, 0.72);
    pelvis.position.y = 1.03;
    body.add(pelvis);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.07, 0.22, 8), skinMatte);
    neck.position.set(0, 2.08, 0.02);
    body.add(neck);

    // 头
    const head = new THREE.Group();
    head.position.set(0, 2.24, 0.05);
    this.head = head;
    body.add(head);
    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.185, 22, 18), skin);
    skull.scale.set(0.86, 1.14, 0.92);
    skull.castShadow = true;
    head.add(skull);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.48), this.faceMat);
    face.position.set(0, -0.005, 0.172);
    face.renderOrder = 4;
    head.add(face);
    // 眼窝的立体微光（从侧面也能看到眼睛）
    const eyeGlowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.45, 1.45, 1.34) });
    this.eyeGlowMat = eyeGlowMat;
    this.eyeMeshes = [];
    for (const sx of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 8), eyeGlowMat);
      eye.position.set(sx * 0.068, 0.07, 0.16);
      head.add(eye);
      this.eyeMeshes.push(eye);
    }

    // 长臂
    this.arms = [];
    for (const sx of [-1, 1]) {
      const shoulder = new THREE.Group();
      shoulder.position.set(sx * 0.27, 1.88, 0);
      const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.043, 1.18, 4, 8), skin);
      arm.position.y = -0.6;
      arm.castShadow = true;
      shoulder.add(arm);
      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), skinMatte);
      hand.scale.set(0.85, 1.35, 0.7);
      hand.position.y = -1.23;
      shoulder.add(hand);
      body.add(shoulder);
      this.arms.push(shoulder);
    }

    // 黑色雾状气场
    const auraMat = new THREE.SpriteMaterial({
      map: this.assets.glow,
      color: 0x000000,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
    });
    const aura = new THREE.Sprite(auraMat);
    aura.scale.set(2.5, 3.3, 1);
    aura.position.set(0, 1.45, -0.12);
    root.add(aura);
    this.aura = aura;

    // 被手电筒照到时投下影子
    root.traverse((o) => {
      if (o.isMesh) {
        o.castShadow = true;
        o.receiveShadow = false;
      }
    });
    face.castShadow = false;

    this.scene.add(root);
  }

  reset(maze, spawnCell, startPos) {
    this.maze = maze;
    // 缓存所有可选格子
    this.openCells = [];
    for (let j = 1; j < GRID - 1; j++) {
      for (let i = 1; i < GRID - 1; i++) {
        if (maze.isOpen(i, j) && !maze.pillarCells.has(`${i},${j}`)) {
          this.openCells.push({ i, j, x: i * CELL + CELL * 0.5, z: j * CELL + CELL * 0.5 });
        }
      }
    }
    const c = maze.cellCenter(spawnCell.i, spawnCell.j);
    this.x = c.x;
    this.z = c.z;
    this.yaw = 0;
    this.targetYaw = 0;
    this.speed = 0;
    this.animPhase = 0;
    this.stepAccum = 0;
    this.path = [];
    this.pathIndex = 0;
    this.goal = null;
    this.state = 'dormant';
    this.active = false;
    this.stateTimer = 0;
    this.lastKnown = null;
    this.lastSeenTime = -999;
    this.lastHeardTime = -999;
    this.replanTimer = 0;
    this.attackT = 0;
    this.attacking = false;
    this.lostPlayer = false;
    this.spottedEvent = false;
    this.feintCooldown = 0;
    this.jerkPauseT = 0;
    this.jerkNext = this.cfg.jerkMin + Math.random() * this.cfg.jerkSpread;
    this.jerkYaw = 0;
    this.jerkPose = false;
    this.burstT = 0;
    this.aggression = 0;
    this.twitchT = 0;
    this.twitchNext = 2.5 + Math.random() * 4;
    this.lingerT = 0;
    this.pacifyUntil = 0;
    this.lastSeenTime = -999;
    this.lastHeardTime = -999;
    // 规则 / 坚守阶段使用的临时倍率
    this.overdrive = 1;
    this.sightMul = 1;

    this.root.parent && this.root.parent.remove(this.root);
    this.scene.add(this.root);
    this.root.visible = false;
    this.root.scale.setScalar(this.cfg.scale);
    this.root.position.set(this.x, 0, this.z);
    this.root.rotation.set(0, 0, 0);
    this.body.position.set(0, 0, 0);
    this.body.rotation.set(0, 0, 0);
    this.head.rotation.set(0, 0, 0.18);
    for (const l of this.legs) l.rotation.set(0, 0, 0);
    for (const a of this.arms) a.rotation.set(0, 0, 0);
  }

  activate() {
    if (!this.maze) return;
    this.active = true;
    this.root.visible = true;
    this.state = 'patrol';
    this.stateTimer = 0;
    this._pickPatrolGoal();
  }

  deactivate() {
    this.active = false;
    this.state = 'dormant';
    this.root.visible = false;
  }

  _randomCell() {
    return this.openCells[Math.floor(Math.random() * this.openCells.length)];
  }

  _pickPatrolGoal() {
    const px = this.playerX ?? this.x;
    const pz = this.playerZ ?? this.z;
    let best = null;
    let bestScore = -Infinity;
    for (let t = 0; t < 18; t++) {
      const c = this._randomCell();
      const dSelf = Math.hypot(c.x - this.x, c.z - this.z);
      const dPlayer = Math.hypot(c.x - px, c.z - pz);
      if (dSelf < 7) continue;
      let score = Math.min(dSelf, 18) + Math.min(dPlayer, 16) * 0.8 + Math.random() * 5;
      // 如果已经追了很久还没找到，稍微向玩家附近靠拢
      if (dPlayer < 9) score -= 8;
      if (score > bestScore) {
        bestScore = score;
        best = c;
      }
    }
    if (!best) best = this._randomCell();
    this._setPathTo(best.x, best.z);
  }

  _pickSearchGoal() {
    const lk = this.lastKnown || { x: this.x, z: this.z };
    let best = null;
    let bestScore = -Infinity;
    for (let t = 0; t < 14; t++) {
      const c = this._randomCell();
      const d = Math.hypot(c.x - lk.x, c.z - lk.z);
      if (d < 1.5 || d > 12) continue;
      const score = -Math.abs(d - 5) + Math.random() * 4;
      if (score > bestScore) {
        bestScore = score;
        best = c;
      }
    }
    if (!best) best = this._randomCell();
    this._setPathTo(best.x, best.z);
  }

  _setPathTo(tx, tz) {
    const maze = this.maze;
    const a = maze.worldToCell(this.x, this.z);
    const b = maze.worldToCell(tx, tz);
    const pts = maze.findPathPoints(a.i, a.j, b.i, b.j);
    if (!pts.length) {
      this.path = [{ x: tx, z: tz }];
      this.pathIndex = 0;
    } else {
      const last = pts[pts.length - 1];
      if (Math.hypot(last.x - tx, last.z - tz) > 0.05 && maze.lineOfSight(last.x, last.z, tx, tz)) {
        pts.push({ x: tx, z: tz });
      }
      this.path = pts;
      this.pathIndex = pts.length > 1 ? 1 : 0;
    }
    this.goal = { x: tx, z: tz };
  }

  _startHunt(time, audio) {
    this.state = 'hunt';
    this.jerkPauseT = 0;
    this.jerkPose = false;
    this.burstT = 0.56;
    this.lastSeenTime = time;
    this.lostPlayer = false;
    this.replanTimer = 0;
    if (audio) audio.stinger();
    this.spottedEvent = true;
  }

  _startInvestigate(px, pz, time) {
    this.state = 'investigate';
    this.lastKnown = { x: px, z: pz };
    this.lastHeardTime = time;
    this.stateTimer = 14;
    this._setPathTo(px, pz);
  }

  _startSearch(time) {
    this.state = 'search';
    this.stateTimer = 8 + Math.random() * 5;
    this._pickSearchGoal();
  }

  // 附近保险丝通电、诱饵落地等突发声响会把它引过来
  hearDisturbance(x, z, time) {
    if (!this.active || this.state === 'attack') return false;
    if (this.state === 'hunt' || this.state === 'feint') {
      // 正在追猎但近期没看到人时，会被新的声源引开
      if (time - this.lastSeenTime < 1.2) return false;
      this.state = 'investigate';
      this.lastKnown = { x, z };
      this.lastHeardTime = time;
      this.stateTimer = 12;
      this.pacifyUntil = 0;
      this.lingerT = 0;
      this._setPathTo(x, z);
      return true;
    }
    this._startInvestigate(x, z, time);
    return true;
  }

  // 玩家倒地挣脱 / 被救起后，实体暂时失去兴趣并走向远处，给玩家喘息窗口
  backOff(time, px, pz) {
    if (!this.active) return;
    this.pacifyUntil = time + 8.5;
    this.feintCooldown = time + 12;
    this.lastSeenTime = -999;
    this.lastHeardTime = -999;
    this.lastKnown = null;
    this.lingerT = 0;
    this.lostPlayer = false;
    let best = null;
    let bestScore = -Infinity;
    for (let t = 0; t < 26; t++) {
      const c = this._randomCell();
      const dPlayer = Math.hypot(c.x - px, c.z - pz);
      const dSelf = Math.hypot(c.x - this.x, c.z - this.z);
      if (dPlayer < 13) continue;
      const score = Math.min(dPlayer, 26) + Math.min(dSelf, 14) * 0.4 + Math.random() * 5;
      if (score > bestScore) {
        bestScore = score;
        best = c;
      }
    }
    if (!best) best = this._randomCell();
    this.state = 'investigate';
    this.stateTimer = 11;
    this.speed = 0;
    this.path = [];
    this.pathIndex = 0;
    this._setPathTo(best.x, best.z);
  }

  // 佯装退走：走向一个离玩家不远、但被墙挡住的格子，随后再折返最后已知位置
  _startFeint(time) {
    this.state = 'feint';
    this.stateTimer = 2.8 + Math.random() * 1.9;
    this.feintCooldown = time + 19;
    this.lostPlayer = true;
    let best = null;
    let bestScore = -Infinity;
    const px = this.playerX ?? this.x;
    const pz = this.playerZ ?? this.z;
    for (let t = 0; t < 22; t++) {
      const c = this._randomCell();
      const dPlayer = Math.hypot(c.x - px, c.z - pz);
      if (dPlayer < 4.5 || dPlayer > 10.5) continue;
      const dSelf = Math.hypot(c.x - this.x, c.z - this.z);
      if (dSelf < 3.5) continue;
      const hidden = !this.maze.lineOfSight(c.x, c.z, px, pz);
      const score = Math.min(dSelf, 12) + (hidden ? 6 : 0) - Math.abs(dPlayer - 7) * 0.5 + Math.random() * 3;
      if (score > bestScore) {
        bestScore = score;
        best = c;
      }
    }
    if (!best) best = this._randomCell();
    this._setPathTo(best.x, best.z);
  }

  // 主 AI 更新；由游戏在 playing 状态下调用
  update(dt, time, player, senses, audio) {
    this.playerX = player.x;
    this.playerZ = player.z;
    if (!this.active || this.state === 'attack') {
      return { active: this.active, state: this.state, dist: Infinity, los: false, spotted: false, attack: false };
    }
    const maze = this.maze;
    const cfg = this.cfg;
    this.burstT = Math.max(0, this.burstT - dt);
    const px = player.x;
    const pz = player.z;
    const dx = px - this.x;
    const dz = pz - this.z;
    const dist = Math.hypot(dx, dz);
    const los = maze.lineOfSight(this.x, this.z, px, pz);
    const hidden = !!(player.hidden || senses.hidden);
    const pacified = time < (this.pacifyUntil || 0);
    const noiseRadius = (senses.noiseRadius ?? 3) * cfg.noiseMul;
    let heard = dist < noiseRadius;
    const facingDot = dist > 0.001 ? Math.sin(this.yaw) * (dx / dist) + Math.cos(this.yaw) * (dz / dist) : 1;

    const vision = this.sightMul || 1;
    let sightRange = (cfg.sight + this.aggression * 1.2) * vision;
    if (this.state === 'hunt') sightRange = (cfg.huntSight + this.aggression * 1.5) * vision;
    else if (this.state === 'investigate' || this.state === 'search' || this.state === 'feint') {
      sightRange = Math.max(12, cfg.huntSight - 4) * vision;
    }
    let sees = los && dist < sightRange && (facingDot > 0.12 || dist < 5.2);
    // 手电筒直射会暴露自己
    if (!sees && senses.flashlightOn && los && dist < 13 && senses.flashOnEntity > 0.45) sees = true;
    // 躲在储物柜里不会被看见或听见；刚从倒地中恢复的短暂冷静期同理
    if (hidden || pacified) {
      sees = false;
      heard = false;
    }

    // 躲藏判定：若实体就在柜子附近徘徊，超过一定时间会察觉并把人拖出来
    if (hidden) {
      const canLinger = this.state === 'hunt' || this.state === 'investigate' || this.state === 'search' || this.state === 'feint';
      if (canLinger && dist < 1.95) this.lingerT = (this.lingerT || 0) + dt;
      else if (dist > 2.8) this.lingerT = Math.max(0, (this.lingerT || 0) - dt * 2);
      const needLinger = this.state === 'hunt' || this.state === 'feint' ? 2.2 : 1.9;
      if (canLinger && this.lingerT > needLinger) {
        this.spottedEvent = true;
        return {
          active: true,
          state: this.state,
          variant: this.variant,
          dist,
          los,
          spotted: true,
          attack: true,
          foundHidden: true,
          x: this.x,
          z: this.z,
          yaw: this.yaw,
          speed: 0,
        };
      }
    } else {
      this.lingerT = 0;
    }

    this.spottedEvent = false;
    let stepMoved = 0;

    if (this.state === 'patrol' || this.state === 'idle') {
      if (sees) {
        this.lastKnown = { x: px, z: pz };
        this._startHunt(time, audio);
      } else if (heard) {
        this._startInvestigate(px, pz, time);
      }
    }
    if (this.state === 'investigate' || this.state === 'search' || this.state === 'feint') {
      if (sees) {
        this.lastKnown = { x: px, z: pz };
        this._startHunt(time, audio);
      } else if (heard) {
        this.lastKnown = { x: px, z: pz };
        this.lastHeardTime = time;
        if (this.state === 'feint') this._startHunt(time, audio);
        else this.stateTimer = Math.max(this.stateTimer, 9);
      }
    }

    const lowAlert = ['patrol', 'idle', 'investigate', 'search', 'feint'].includes(this.state);
    let eeriePause = false;
    if (lowAlert && !hidden && !sees && !heard) {
      if (this.jerkPauseT > 0) {
        this.jerkPauseT = Math.max(0, this.jerkPauseT - dt);
        eeriePause = true;
      } else {
        this.jerkNext -= dt;
        if (this.jerkNext <= 0) {
          this.jerkPauseT = cfg.jerkPause + Math.random() * cfg.jerkPauseSpread;
          this.jerkNext = cfg.jerkMin + Math.random() * cfg.jerkSpread;
          this.jerkYaw = Math.atan2(px - this.x, pz - this.z) + (Math.random() - 0.5) * 0.24;
          eeriePause = true;
        }
      }
    } else {
      this.jerkPauseT = 0;
      this.jerkNext = Math.max(this.jerkNext, 1.5);
    }
    this.jerkPose = eeriePause;

    if (this.state === 'patrol') {
      if (this.pathIndex >= this.path.length) {
        this.state = 'idle';
        this.stateTimer = 1.2 + Math.random() * 2.6 + cfg.idleExtra;
      } else if (eeriePause) {
        this.speed = damp(this.speed, 0, 18, dt);
      } else {
        stepMoved = this._moveAlongPath(dt, cfg.patrolSpeed);
      }
    } else if (this.state === 'idle') {
      this.stateTimer -= dt;
      // 原地缓慢扫视；模仿者则完全静止，假装是一具人偶
      if (!cfg.mannequin) this.targetYaw = this.yaw + Math.sin(time * 0.9 + 1.7) * 0.008;
      if (this.stateTimer <= 0) {
        this.state = 'patrol';
        this._pickPatrolGoal();
      }
    } else if (this.state === 'investigate') {
      this.stateTimer -= dt;
      const go = this.goal;
      const arrived = this.pathIndex >= this.path.length || (go && Math.hypot(go.x - this.x, go.z - this.z) < 0.9);
      if (arrived) {
        this.stateTimer -= dt * 1.4;
        // 到达声源后原地张望
        this.targetYaw = this.yaw + Math.sin(time * 1.5 + this.x) * 0.025;
        if (this.stateTimer <= 0) this._startSearch(time);
      } else if (eeriePause) {
        this.speed = damp(this.speed, 0, 18, dt);
      } else {
        stepMoved = this._moveAlongPath(dt, 2.25 * (cfg.crawl ? 1.08 : 1));
      }
      if (this.stateTimer <= 0) this._startSearch(time);
    } else if (this.state === 'search') {
      this.stateTimer -= dt;
      if (this.pathIndex >= this.path.length) {
        this.targetYaw = this.yaw + Math.sin(time * 1.3 + this.z) * 0.022;
        if (Math.random() < dt * 0.9) this._pickSearchGoal();
      } else if (eeriePause) {
        this.speed = damp(this.speed, 0, 18, dt);
      } else {
        stepMoved = this._moveAlongPath(dt, 1.55 * (cfg.crawl ? 1.12 : 1));
      }
      if (this.stateTimer <= 0) {
        this.state = 'patrol';
        this._pickPatrolGoal();
      }
    } else if (this.state === 'feint') {
      this.stateTimer -= dt;
      if (eeriePause) {
        this.speed = damp(this.speed, 0, 18, dt);
      } else if (this.pathIndex < this.path.length) {
        stepMoved = this._moveAlongPath(dt, 2.05 * (cfg.crawl ? 1.1 : 1));
      } else {
        this.targetYaw = this.yaw + Math.sin(time * 1.1 + this.x) * 0.03;
      }
      if (this.stateTimer <= 0) {
        // 折返：前往玩家最后暴露的位置
        this.lastKnown = { x: px, z: pz };
        this.lastSeenTime = time - 4.4;
        this.state = 'investigate';
        this.stateTimer = 16;
        this._setPathTo(px, pz);
      }
    } else if (this.state === 'hunt') {
      // 追猎：看到或听到就刷新最后已知位置
      if (sees || heard) {
        this.lastKnown = { x: px, z: pz };
        this.lastSeenTime = time;
        if (heard) this.lastHeardTime = time;
      }
      this.replanTimer -= dt;
      if (this.replanTimer <= 0 && this.lastKnown) {
        this.replanTimer = 0.32;
        this._setPathTo(this.lastKnown.x, this.lastKnown.z);
      }
      stepMoved = this._moveAlongPath(dt, this.maxHuntSpeed * (1 + 0.09 * this.aggression));
      const sinceSeen = time - this.lastSeenTime;
      const arrived = this.pathIndex >= this.path.length;
      if (
        time > this.feintCooldown &&
        sinceSeen > 2.3 &&
        !los &&
        dist > 8.5 &&
        Math.random() < dt * (cfg.feintRate + 0.42 * this.aggression)
      ) {
        this._startFeint(time);
      } else if (sinceSeen > 5.5 && arrived) {
        this._startSearch(time);
      } else if (sinceSeen > 9 && !arrived) {
        // 长时间没有新线索，保留最后位置继续找
        this._startSearch(time);
      }
      if (!hidden && this.lastKnown && dist < 1.82) {
        return {
          active: true,
          state: this.state,
          dist,
          los,
          spotted: this.spottedEvent,
          attack: true,
          x: this.x,
          z: this.z,
          yaw: this.yaw,
        };
      }
    }

    if (eeriePause) {
      this.targetYaw = this.jerkYaw;
      this.yaw += angleDelta(this.yaw, this.jerkYaw) * Math.min(1, dt * 18);
    }

    // 移动动画与脚步
    this._updatePose(dt, time, stepMoved, dist, los);

    // 实体脚步
    if (stepMoved > 0) {
      this.stepAccum += stepMoved;
      const stride = this.state === 'hunt' ? (cfg.crawl ? 0.78 : 0.98) : cfg.crawl ? 1.0 : 1.18;
      if (this.stepAccum >= stride) {
        this.stepAccum = 0;
        if (audio) {
          const dirX = this.x - px;
          const dirZ = this.z - pz;
          const inv = dist > 0.01 ? 1 / dist : 0;
          const pan = clamp(((dirX * (senses.rightX ?? 1)) + (dirZ * (senses.rightZ ?? 0))) * inv, -1, 1);
          const vol = Math.pow(clamp(1 - dist / 20, 0, 1), 1.4) * (this.state === 'hunt' ? 1 : 0.62);
          audio.entityStep(vol, pan, this.state === 'hunt');
        }
      }
    }

    return {
      active: true,
      state: this.state,
      variant: this.variant,
      dist,
      los,
      spotted: this.spottedEvent,
      attack: false,
      x: this.x,
      z: this.z,
      yaw: this.yaw,
      speed: this.speed,
    };
  }

  _moveAlongPath(dt, targetSpeed) {
    targetSpeed *= (this.overdrive || 1) * (this.burstT > 0 ? this.cfg.burstMul : 1);
    this.speed = damp(this.speed, targetSpeed, 5.5, dt);
    let remaining = this.speed * dt;
    let moved = 0;
    let guard = 0;
    while (remaining > 0.0001 && this.pathIndex < this.path.length && guard++ < 6) {
      const target = this.path[this.pathIndex];
      const dx = target.x - this.x;
      const dz = target.z - this.z;
      const d = Math.hypot(dx, dz);
      if (d < 0.08) {
        this.pathIndex++;
        continue;
      }
      const step = Math.min(remaining, d);
      this.x += (dx / d) * step;
      this.z += (dz / d) * step;
      moved += step;
      remaining -= step;
      this.targetYaw = Math.atan2(dx, dz);
      if (step >= d - 0.0005) this.pathIndex++;
    }
    this.yaw += angleDelta(this.yaw, this.targetYaw) * Math.min(1, dt * 8.5);
    return moved;
  }

  _updatePose(dt, time, moved, dist, los) {
    const cfg = this.cfg;
    const hunting = this.state === 'hunt';
    const crouch = cfg.crawl;
    const mannequinIdle = cfg.mannequin && this.state === 'idle';
    const moving = this.speed > 0.15 ? clamp(this.speed / 1.4, 0, 1.3) : 0;
    this.animPhase += moved * (crouch ? 3.3 : 2.35);
    const sw = Math.sin(this.animPhase);
    const legSwing = (hunting ? 0.62 : 0.48) * moving;

    // 抽搐计时：模仿者抽搐幅度更大、更像人偶故障
    this.twitchNext -= dt;
    if (this.twitchNext <= 0) {
      this.twitchNext = 2.2 + Math.random() * (cfg.mannequin ? 2.6 : 4.2);
      this.twitchT = 0.18;
      this.twitchDir = Math.random() < 0.5 ? -1 : 1;
    }
    this.twitchT = Math.max(0, this.twitchT - dt);
    const twitchPulse = this.twitchT > 0 ? Math.sin((this.twitchT / 0.18) * Math.PI) : 0;

    // 呼吸起伏
    const breath = Math.sin(time * 1.55 + this.x * 0.7) * 0.5 + 0.5;
    if (this.torso) this.torso.scale.set(1.05 + breath * 0.015, 1 + breath * 0.02, 0.68 + breath * 0.01);

    if (mannequinIdle) {
      // 人偶伪装：四肢僵直，纹丝不动
      this.legs[0].rotation.x = damp(this.legs[0].rotation.x, 0, 18, dt);
      this.legs[1].rotation.x = damp(this.legs[1].rotation.x, 0, 18, dt);
      this.body.position.y = damp(this.body.position.y, 0, 18, dt);
      this.body.rotation.x = damp(this.body.rotation.x, 0.02, 10, dt);
      this.arms[0].rotation.x = damp(this.arms[0].rotation.x, 0.02, 14, dt);
      this.arms[1].rotation.x = damp(this.arms[1].rotation.x, -0.02, 14, dt);
      this.arms[0].rotation.z = damp(this.arms[0].rotation.z, 0.02, 14, dt);
      this.arms[1].rotation.z = damp(this.arms[1].rotation.z, -0.02, 14, dt);
      this.head.rotation.y = damp(this.head.rotation.y, 0, 6, dt);
      this.head.rotation.x = damp(this.head.rotation.x, 0.06, 6, dt);
      this.head.rotation.z = damp(this.head.rotation.z, 0.42, 4, dt);
      this.root.position.set(this.x, 0, this.z);
      this.root.rotation.y = this.yaw;
      return;
    }

    this.legs[0].rotation.x = damp(this.legs[0].rotation.x, sw * legSwing * (crouch ? 0.85 : 1), 14, dt);
    this.legs[1].rotation.x = damp(this.legs[1].rotation.x, -sw * legSwing * (crouch ? 0.85 : 1), 14, dt);

    const bob = Math.abs(Math.cos(this.animPhase)) * (hunting ? 0.08 : 0.05) * Math.min(1, moving);
    const baseBodyY = crouch ? (hunting ? -0.32 : -0.24) : 0;
    this.body.position.y = damp(this.body.position.y, bob + baseBodyY, 10, dt);
    let leanTarget;
    if (crouch) leanTarget = (hunting ? 0.86 : 0.56) + Math.sin(time * 1.4) * 0.02;
    else leanTarget = hunting ? 0.34 : 0.15 + Math.sin(time * 0.9) * 0.025;
    this.body.rotation.x = damp(this.body.rotation.x, leanTarget, 5, dt);

    let armL, armR;
    if (crouch) {
      if (hunting) {
        armL = -1.25 + Math.sin(time * 10.5) * 0.22 + sw * 0.25 * moving;
        armR = -1.25 - Math.sin(time * 10.5) * 0.22 - sw * 0.25 * moving;
      } else {
        armL = -0.95 + sw * 0.42 * moving + Math.sin(time * 1.6) * 0.05;
        armR = -0.95 - sw * 0.42 * moving - Math.sin(time * 1.6) * 0.05;
      }
    } else if (hunting) {
      const tilt = cfg.mannequin ? 1.05 : 1.28;
      armL = -tilt + Math.sin(time * 8.3) * 0.09;
      armR = -tilt + 0.2 + Math.cos(time * 7.1) * 0.09;
    } else {
      armL = 0.08 + sw * 0.2 * moving + Math.sin(time * 1.2) * 0.04;
      armR = 0.08 - sw * 0.2 * moving + Math.cos(time * 1.05) * 0.04;
    }
    this.arms[0].rotation.x = damp(this.arms[0].rotation.x, armL, 7, dt);
    this.arms[1].rotation.x = damp(this.arms[1].rotation.x, armR, 7, dt);
    const armSpread = crouch ? 0.24 : 0.08;
    this.arms[0].rotation.z = armSpread + Math.sin(time * 0.8) * 0.02 + twitchPulse * 0.1;
    this.arms[1].rotation.z = -armSpread - Math.cos(time * 0.75) * 0.02 - twitchPulse * 0.08;
    this.arms[0].position.y = 1.88 + breath * 0.02;
    this.arms[1].position.y = 1.88 + breath * 0.02;

    // 头部：追猎时死死盯着玩家，其余时候缓慢张望
    const headLift = crouch ? -0.4 : 0;
    if (hunting && dist < 16) {
      const lookYaw = clamp(angleDelta(this.yaw, Math.atan2(this.playerX - this.x, this.playerZ - this.z)), -0.9, 0.9);
      this.head.rotation.y = damp(this.head.rotation.y, lookYaw, 8, dt);
      this.head.rotation.x = damp(this.head.rotation.x, 0.08 + headLift, 6, dt);
      this.head.rotation.z = damp(this.head.rotation.z, (cfg.mannequin ? 0.46 : 0.3) + Math.sin(time * 3.3) * 0.05, 6, dt);
    } else {
      const scanning = this.state === 'idle' || this.state === 'search' || this.state === 'investigate';
      const jerkLook = this.jerkPose
        ? clamp(angleDelta(this.yaw, Math.atan2(this.playerX - this.x, this.playerZ - this.z)), -1.2, 1.2)
        : 0;
      const targetHeadY = this.jerkPose
        ? jerkLook
        : scanning
          ? Math.sin(time * 1.7 + this.x * 0.3) * (cfg.mannequin ? 0.3 : 0.55)
          : Math.sin(time * 0.6 + this.z) * 0.14;
      this.head.rotation.y = damp(this.head.rotation.y, targetHeadY, this.jerkPose ? 18 : 2.4, dt);
      this.head.rotation.x = damp(this.head.rotation.x, 0.03 + headLift, 3, dt);
      this.head.rotation.z = damp(this.head.rotation.z, 0.2 + Math.sin(time * 0.8) * 0.05, 3, dt);
    }
    // 抽搐：头部猛地一歪
    if (twitchPulse > 0) {
      this.head.rotation.z += this.twitchDir * (cfg.mannequin ? 0.55 : 0.38) * twitchPulse;
      this.head.rotation.y += this.twitchDir * 0.16 * twitchPulse;
    }

    const twitch = Math.sin(time * 13.0 + this.x * 2.0) * 0.006;
    this.root.position.set(this.x, 0, this.z);
    this.root.rotation.y = this.yaw + twitch;
  }

  // -------------------------------------------------------------------------
  // 扑杀演出（由游戏接管镜头）
  // -------------------------------------------------------------------------

  startAttack(playerPos, cameraYaw, camFwd) {
    this.state = 'attack';
    this.attackT = 0;
    // 站在玩家前方约 2.9m，身体前倾，把巨大的脸探到镜头前（面朝玩家）
    const bx = playerPos.x + camFwd.x * 2.92;
    const bz = playerPos.z + camFwd.z * 2.92;
    this.root.position.set(bx, 0, bz);
    this.root.rotation.set(0, cameraYaw, 0);
    this.root.scale.setScalar(1.5 * (this.cfg.crawl ? 0.86 : 1));
    this.root.visible = true;
    this.head.rotation.set(-0.06, 0, this.cfg.mannequin ? 0.42 : 0.3);
    this.arms[0].rotation.set(-1.35, 0, 0.32);
    this.arms[1].rotation.set(-1.2, 0, -0.32);
  }

  updateAttack(dt, time) {
    this.attackT += dt;
    const sh = Math.sin(time * 42.0) * 0.012;
    this.body.position.set(Math.sin(time * 53) * 0.012, -0.6 + sh, Math.cos(time * 47) * 0.012);
    this.body.rotation.x = 0.55 + Math.sin(time * 31) * 0.03;
    this.head.rotation.z = 0.28 + Math.sin(time * 22) * 0.09;
    this.head.rotation.y = Math.sin(time * 17) * 0.08;
    this.head.rotation.x = -0.05 + Math.sin(time * 27) * 0.04;
    this.arms[0].rotation.x = -1.45 + Math.sin(time * 36) * 0.16;
    this.arms[1].rotation.x = -1.25 + Math.cos(time * 33) * 0.16;
    const g = this.cfg.attackGlow;
    const pulse = Math.sin(time * 50) * 0.2;
    this.faceMat.color.setRGB(g[0] + pulse, g[1] + pulse * 0.25, g[2] + pulse * 0.2);
  }

  // 主机在多人模式被扑倒后，实体要恢复常态继续追猎其他存活队友
  recoverFromAttack() {
    const cfg = this.cfg;
    this.state = 'patrol';
    this.stateTimer = 0;
    this.attackT = 0;
    this.speed = 0;
    this.path = [];
    this.pathIndex = 0;
    this.root.scale.setScalar(cfg.scale || 1);
    this.body.position.set(0, 0, 0);
    this.body.rotation.set(0, 0, 0);
    this.head.rotation.set(0, 0, cfg.mannequin ? 0.42 : 0.3);
    this.arms[0].rotation.set(0, 0, 0.08);
    this.arms[1].rotation.set(0, 0, -0.08);
    this.arms[0].position.y = 1.88;
    this.arms[1].position.y = 1.88;
    this.legs[0].rotation.set(0, 0, 0);
    this.legs[1].rotation.set(0, 0, 0);
    this.faceMat.color.setRGB(cfg.faceGlow[0], cfg.faceGlow[1], cfg.faceGlow[2]);
    this.root.position.set(this.x, 0, this.z);
    this.root.rotation.set(0, this.yaw, 0);
    this.root.visible = true;
  }
}

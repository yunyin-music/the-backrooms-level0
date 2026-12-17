// 后室场景构建：墙体 / 地面 / 吊顶 / 灯具与动态光源池 / 道具 / 保险丝 / 出口 / 尘埃 / 积水

import * as THREE from 'three';
import * as BufferGeometryUtils from 'three/addons/utils/BufferGeometryUtils.js';
import { buildSurfaces, buildScenery } from './scenery.js';
import { CELL, GRID, WALL_H, COLORS } from './config.js';
import { Maze, DIRS } from './maze.js';
import { clamp, lerp, damp } from './rng.js';

const W = GRID * CELL;
const Y_AXIS = new THREE.Vector3(0, 1, 0);

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

const SIGN_TEX_CACHE = {};
function makeRoomSignTexture(info) {
  const key = info.id;
  if (SIGN_TEX_CACHE[key]) return SIGN_TEX_CACHE[key];
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 160;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#12130f';
  ctx.fillRect(0, 0, 512, 160);
  // 旧金属牌边框与磨损
  ctx.strokeStyle = '#c9a84c';
  ctx.lineWidth = 8;
  ctx.strokeRect(10, 10, 492, 140);
  ctx.fillStyle = 'rgba(255,255,255,0.04)';
  for (let i = 0; i < 26; i++) ctx.fillRect(Math.random() * 512, Math.random() * 160, 30 + Math.random() * 60, 2);
  ctx.fillStyle = '#e8c25a';
  ctx.font = '700 64px "Arial Black", "Microsoft YaHei", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(info.en.split(' // ')[0], 256, 64);
  ctx.font = '600 26px "Microsoft YaHei", monospace';
  ctx.fillStyle = 'rgba(232, 224, 196, 0.9)';
  ctx.fillText(`${info.cn} · ${info.en.split(' // ')[1] || ''}`, 256, 120);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  SIGN_TEX_CACHE[key] = tex;
  return tex;
}

function makeWetFloorTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#e0b12a';
  ctx.fillRect(0, 0, 256, 512);
  ctx.strokeStyle = '#17130c';
  ctx.lineWidth = 10;
  ctx.strokeRect(12, 12, 232, 488);
  // 警示三角
  ctx.fillStyle = '#17130c';
  ctx.beginPath();
  ctx.moveTo(128, 54);
  ctx.lineTo(196, 168);
  ctx.lineTo(60, 168);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e0b12a';
  ctx.beginPath();
  ctx.moveTo(128, 88);
  ctx.lineTo(170, 154);
  ctx.lineTo(86, 154);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#17130c';
  ctx.fillRect(122, 106, 12, 28);
  ctx.beginPath();
  ctx.arc(128, 146, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#17130c';
  ctx.font = '900 58px Impact, "Arial Black", sans-serif';
  ctx.fillText('CAUTION', 128, 250);
  ctx.font = '900 50px Impact, "Arial Black", sans-serif';
  ctx.fillText('WET', 128, 312);
  ctx.fillText('FLOOR', 128, 366);
  ctx.font = '900 46px "Microsoft YaHei", sans-serif';
  ctx.fillText('小心地滑', 128, 442);
  ctx.fillStyle = 'rgba(30,22,10,0.25)';
  ctx.fillRect(24, 470, 208, 6);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function makePuddleEnv() {
  const faces = [];
  const side = () => {
    const c = document.createElement('canvas');
    c.width = 16;
    c.height = 16;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 0, 16);
    g.addColorStop(0, '#b7a05f');
    g.addColorStop(0.35, '#6d5c34');
    g.addColorStop(1, '#16120b');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 16, 16);
    return c;
  };
  const solid = (col) => {
    const c = document.createElement('canvas');
    c.width = 16;
    c.height = 16;
    const ctx = c.getContext('2d');
    ctx.fillStyle = col;
    ctx.fillRect(0, 0, 16, 16);
    return c;
  };
  const top = solid('#e2c983');
  const bottom = solid('#0b0906');
  faces.push(side(), side(), top, bottom, side(), side());
  const cube = new THREE.CubeTexture(faces);
  cube.colorSpace = THREE.SRGBColorSpace;
  cube.needsUpdate = true;
  return cube;
}

function makeNoteTexture() {
  const w = 256;
  const h = 340;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#d9cba6';
  ctx.fillRect(0, 0, w, h);
  // 泛黄污渍与折痕
  const rng = (() => {
    let s = 9182;
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  })();
  for (let i = 0; i < 9; i++) {
    const x = rng() * w;
    const y = rng() * h;
    const r = 16 + rng() * 46;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(120,96,52,0.16)');
    g.addColorStop(1, 'rgba(120,96,52,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  ctx.strokeStyle = 'rgba(70,52,26,0.12)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.5);
  ctx.lineTo(w, h * 0.5 + 3);
  ctx.stroke();
  // 横线与潦草字迹
  ctx.strokeStyle = 'rgba(110, 92, 62, 0.32)';
  ctx.lineWidth = 1;
  for (let y = 54; y < h - 26; y += 26) {
    ctx.beginPath();
    ctx.moveTo(22, y);
    ctx.lineTo(w - 22, y);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(38, 30, 20, 0.72)';
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  for (let y = 46; y < h - 34; y += 26) {
    let x = 28 + rng() * 6;
    const end = w - 30 - rng() * 34;
    while (x < end) {
      const seg = 8 + rng() * 26;
      ctx.beginPath();
      ctx.moveTo(x, y - 3 + rng() * 5);
      ctx.quadraticCurveTo(x + seg * 0.5, y - 8 + rng() * 10, x + seg, y - 2 + rng() * 5);
      ctx.stroke();
      x += seg + 5 + rng() * 7;
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export class World {
  constructor(scene, assets, renderer) {
    this.scene = scene;
    this.assets = assets;
    this.renderer = renderer;
    this.root = null;
    this.maze = null;
    this.maxPoolLights = 9;
    this.activeLights = 9;
    this.fixtures = [];
    this.poolLights = [];
    this.items = [];
    this.notes = [];
    this.lockers = [];
    this.themedRooms = [];
    this.themedReserved = new Set();
    this.boxColliders = [];
    this.circleColliders = [];
    this.monitorMats = [];
    this.extraMaterials = [];
    this.tasks = [];
    this.scheme = 'fuses';
    this.surgeTimer = 0;
    this.lightTimer = 0;
    this.exit = null;
    this.dust = null;
    this.titleView = null;
    this.fusesInstalled = 0;
    this.clock = 0;
    this.pressure = 0;
    this.reducedFx = false;
    this.noteTex = makeNoteTexture();
    this._lightBase = new THREE.Color(COLORS.lightWarm);
    this._lightTmp = new THREE.Color();

    this._initMaterials();
    this.originalMats = this.mats;
    this.surfaces = new Map();
    this._initPoolLights();
  }

  // =========================================================================
  // 材质与光源池（跨关卡复用）
  // =========================================================================

  _initMaterials() {
    const T = this.assets;
    T.carpet.map.repeat.set(GRID, GRID);
    T.carpet.bumpMap.repeat.set(GRID, GRID);
    T.carpet.roughnessMap.repeat.set(GRID, GRID);
    T.ceiling.map.repeat.set(GRID, GRID);
    T.ceiling.bumpMap.repeat.set(GRID, GRID);

    const m = {};
    m.walls = T.walls.map(
      (w) =>
        new THREE.MeshStandardMaterial({
          map: w.map,
          bumpMap: w.bumpMap,
          bumpScale: 0.95,
          roughnessMap: w.roughnessMap,
          roughness: 1,
          metalness: 0,
        })
    );
    m.floor = new THREE.MeshStandardMaterial({
      map: T.carpet.map,
      bumpMap: T.carpet.bumpMap,
      bumpScale: 1.15,
      roughnessMap: T.carpet.roughnessMap,
      roughness: 1,
      metalness: 0,
    });
    m.ceiling = new THREE.MeshStandardMaterial({
      map: T.ceiling.map,
      bumpMap: T.ceiling.bumpMap,
      bumpScale: 0.9,
      roughness: 0.93,
      metalness: 0,
    });
    m.baseboard = new THREE.MeshStandardMaterial({ color: 0x483821, roughness: 0.58, metalness: 0.04 });
    m.fixtureFrame = new THREE.MeshStandardMaterial({ color: 0x625c4c, roughness: 0.5, metalness: 0.4 });
    m.fixturePanel = new THREE.MeshBasicMaterial({ map: T.lightPanel, color: 0xffffff });
    m.contact = new THREE.MeshBasicMaterial({
      color: 0x000000,
      alphaMap: T.contact,
      transparent: true,
      opacity: 0.68,
      depthWrite: false,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });
    m.metalDark = new THREE.MeshStandardMaterial({ color: 0x2c2d29, roughness: 0.46, metalness: 0.72 });
    m.metalRusty = new THREE.MeshStandardMaterial({ color: 0x54493a, roughness: 0.62, metalness: 0.5 });
    m.wood = new THREE.MeshStandardMaterial({ map: T.wood, roughness: 0.74, metalness: 0 });
    m.woodDark = new THREE.MeshStandardMaterial({ color: 0x3a2a1a, roughness: 0.8, metalness: 0 });
    m.cardboard = T.cardboard.map((tex) => new THREE.MeshStandardMaterial({ map: tex, roughness: 0.92, metalness: 0 }));
    m.chairFabric = new THREE.MeshStandardMaterial({ color: 0x3d3a31, roughness: 0.95, metalness: 0 });
    m.chairPlastic = new THREE.MeshStandardMaterial({ color: 0x2a2925, roughness: 0.55, metalness: 0.1 });
    m.signYellow = new THREE.MeshStandardMaterial({ map: makeWetFloorTexture(), roughness: 0.5, metalness: 0.05 });
    m.signYellowPlain = new THREE.MeshStandardMaterial({ color: 0xd8ac28, roughness: 0.52, metalness: 0.05 });
    m.paper = new THREE.MeshStandardMaterial({ color: 0xd4caad, roughness: 0.92, side: THREE.DoubleSide });
    m.puddle = new THREE.MeshStandardMaterial({
      color: 0x0d0c08,
      roughness: 0.055,
      metalness: 0.72,
      transparent: true,
      opacity: 0.78,
      alphaMap: T.puddleAlpha,
      envMap: makePuddleEnv(),
      envMapIntensity: 1.0,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -3,
      polygonOffsetUnits: -3,
    });
    m.puddleAlpha = T.puddleAlpha;

    // 出口区域
    m.door = new THREE.MeshStandardMaterial({ map: T.door.map, roughness: 0.56, metalness: 0.35 });
    m.doorFrame = new THREE.MeshStandardMaterial({ color: 0x30312c, roughness: 0.48, metalness: 0.65 });
    m.pushBar = new THREE.MeshStandardMaterial({ color: 0x8c8d86, roughness: 0.35, metalness: 0.85 });
    m.exitSign = new THREE.MeshBasicMaterial({ map: T.exitSign, color: new THREE.Color(3.4, 3.2, 3.2) });
    m.exitHousing = new THREE.MeshStandardMaterial({ color: 0x1c1b18, roughness: 0.5, metalness: 0.5 });
    m.socketBase = new THREE.MeshStandardMaterial({ color: 0x151412, roughness: 0.5, metalness: 0.4 });
    m.fuseBox = new THREE.MeshStandardMaterial({ color: 0x5e604f, roughness: 0.55, metalness: 0.45 });

    // 道具物品
    m.fuseCeramic = new THREE.MeshStandardMaterial({ color: 0x37271b, roughness: 0.34, metalness: 0.08 });
    m.fuseBrass = new THREE.MeshStandardMaterial({ color: 0xc79a48, roughness: 0.28, metalness: 0.9 });
    m.fuseBand = new THREE.MeshStandardMaterial({ color: 0xd9a53a, roughness: 0.5, metalness: 0.1, emissive: 0x6a4a12, emissiveIntensity: 0.8 });
    m.battery = new THREE.MeshStandardMaterial({ map: T.battery, roughness: 0.42, metalness: 0.35 });
    m.copper = new THREE.MeshStandardMaterial({ color: 0xc9a26a, roughness: 0.3, metalness: 0.88 });
    // 新道具与储物柜材质
    m.canBody = new THREE.MeshStandardMaterial({ color: 0x9a5a2c, roughness: 0.34, metalness: 0.72 });
    m.canBand = new THREE.MeshStandardMaterial({ color: 0xd8c8a4, roughness: 0.5, metalness: 0.15 });
    m.almondCarton = new THREE.MeshStandardMaterial({ color: 0xd9d3c2, roughness: 0.78, metalness: 0.02 });
    m.almondBand = new THREE.MeshStandardMaterial({ color: 0x3d6f8a, roughness: 0.6, metalness: 0.08, emissive: 0x16303d, emissiveIntensity: 0.45 });
    m.tapeBody = new THREE.MeshStandardMaterial({ color: 0x1b1a18, roughness: 0.55, metalness: 0.18 });
    m.tapeLabel = new THREE.MeshStandardMaterial({ color: 0xcfc3a2, roughness: 0.82, metalness: 0, emissive: 0x3a2e18, emissiveIntensity: 0.45 });
    m.lockerBody = new THREE.MeshStandardMaterial({ color: 0x3d4a44, roughness: 0.56, metalness: 0.52 });
    m.lockerDark = new THREE.MeshStandardMaterial({ color: 0x1c2320, roughness: 0.6, metalness: 0.45 });
    m.lockerDoor = new THREE.MeshStandardMaterial({ color: 0x4b5a52, roughness: 0.5, metalness: 0.55 });
    m.poolTile = new THREE.MeshStandardMaterial({ color: 0x4d9aa6, roughness: 0.16, metalness: 0.32, transparent: true, opacity: 0.92 });
    m.poolEdge = new THREE.MeshStandardMaterial({ color: 0xc9c3ae, roughness: 0.62, metalness: 0.04 });
    m.hazardStrip = new THREE.MeshStandardMaterial({ color: 0xb69126, roughness: 0.62, metalness: 0.12 });
    m.crtBase = new THREE.MeshBasicMaterial({ map: T.crt, color: new THREE.Color(1.15, 1.35, 1.2) });

    // 目标机关：发电机与泄漏阀门
    m.generator = new THREE.MeshStandardMaterial({ color: 0x4a3d24, roughness: 0.72, metalness: 0.32 });
    m.generatorDark = new THREE.MeshStandardMaterial({ color: 0x17150f, roughness: 0.58, metalness: 0.45 });
    m.hazard = new THREE.MeshStandardMaterial({ color: 0xc2952b, roughness: 0.62, metalness: 0.1 });
    m.valveRed = new THREE.MeshStandardMaterial({ color: 0x8e2a18, roughness: 0.52, metalness: 0.45 });
    m.valveSteel = new THREE.MeshStandardMaterial({ color: 0x6b6455, roughness: 0.44, metalness: 0.7 });

    this.mats = m;
  }

  _initPoolLights() {
    for (let i = 0; i < this.maxPoolLights; i++) {
      const l = new THREE.PointLight(COLORS.lightWarm, 0, 12.5, 2);
      l.position.set(0, -10, 0);
      this.poolLights.push(l);
    }
  }

  // =========================================================================
  // 构建 / 销毁
  // =========================================================================

  build(seed, levelId = 0) {
    this.dispose();
    this.maze = new Maze(seed, levelId);
    this.level = this.maze.level;
    const level = this.level;
    if (level.id && !this.surfaces.has(level.id)) this.surfaces.set(level.id, buildSurfaces(level.id));
    this.mats = { ...this.originalMats, ...this.surfaces.get(level.id) };
    this.scene.fog.color.setHex(level.fog ?? COLORS.fog);
    this.scene.background.copy(this.scene.fog.color);
    this.scene.fog.density = level.density ?? 0.04;
    this._lightBase.setHex(level.lamp ?? COLORS.lightWarm);
    this.eventActive = false;
    this.eventWeight = 0;
    this.animateScenery = null;
    this.root = new THREE.Group();
    this.root.name = 'level' + level.id;
    this.scene.add(this.root);
    this.fixtures = [];
    this.items = [];
    this.notes = [];
    this.lockers = [];
    this.themedRooms = [];
    this.themedReserved = new Set();
    this.tasks = [];
    this.scheme = this.maze.scheme || 'fuses';
    this.boxColliders = [];
    this.circleColliders = [];
    this.monitorMats = [];
    this.extraMaterials = [];
    this.occupiedCells = new Set();
    this.surgeTimer = 0;
    this.blackout = false;
    this.blackoutFactor = 0;
    this.fusesInstalled = 0;
    this.exit = null;
    this.lightTimer = 0;
    this.pressure = 0;

    this._buildShell();
    this._buildContactAndBaseboards();
    this._buildPillars();
    this._buildThemedRooms();
    this._buildFixtures();
    for (const l of this.poolLights) {
      l.intensity = 0;
      l.position.set(0, -10, 0);
      this.root.add(l);
    }
    if (level.id) this.animateScenery = buildScenery(this);
    this._buildProps();
    this._buildLockers();
    this._buildPickups();
    this._buildNotes();
    this._buildExit();
    if (!level.id) this._buildDecals();
    if (level.id !== 2) this._buildPuddles();
    this._buildDust();

    // 标题画面镜头：在地图中挑选一条尽量长的直走廊
    const maze = this.maze;
    const occupied = this.occupiedCells || new Set();
    const avoidOrigin = new Set();
    for (const it of this.items) avoidOrigin.add(it.cellKey);
    avoidOrigin.add(`${maze.start.i},${maze.start.j}`);
    avoidOrigin.add(`${maze.exit.i},${maze.exit.j}`);
    let bestView = null;
    let bestScore = -Infinity;
    for (let j = 1; j < GRID - 1; j++) {
      for (let i = 1; i < GRID - 1; i++) {
        if (!maze.isOpen(i, j)) continue;
        const key = `${i},${j}`;
        if (occupied.has(key) || maze.pillarCells.has(key) || avoidOrigin.has(key)) continue;
        for (const [dx, dz] of DIRS) {
          if (!maze.isOpen(i + dx, j + dz)) continue;
          let run = 1;
          let litAlong = 0;
          const f0 = this._fixtureMap.get(key);
          const originLit = !!(f0 && f0.alive && !f0.flicker);
          for (let k = 1; k <= 6; k++) {
            const ni = i + dx * k;
            const nj = j + dz * k;
            if (!maze.isOpen(ni, nj)) break;
            if (k >= 2) {
              run++;
              if (occupied.has(`${ni},${nj}`)) run -= 0.6;
            }
            const fk = this._fixtureMap.get(`${ni},${nj}`);
            if (fk && fk.alive) litAlong++;
          }
          const c = maze.cellCenter(i, j);
          const crowd = Math.hypot(c.x - maze.cellCenter(maze.start.i, maze.start.j).x, c.z - maze.cellCenter(maze.start.i, maze.start.j).z) * 0.015;
          const score = run - crowd + (originLit ? 2.6 : -0.5) + Math.min(litAlong, 4) * 0.45;
          if (score > bestScore) {
            bestScore = score;
            bestView = { i, j, dx, dz };
          }
        }
      }
    }
    if (level.id && maze.rooms.length) {
      const room = maze.rooms[0];
      const c = maze.cellCenter(room.ci, room.cj);
      this.titleView = { x: c.x + 1.24, z: c.z + 6.12, yaw: -0.09 };
    } else if (bestView) {
      const c = maze.cellCenter(bestView.i, bestView.j);
      this.titleView = {
        x: c.x - bestView.dx * 0.95,
        z: c.z - bestView.dz * 0.95,
        yaw: Math.atan2(-bestView.dx, -bestView.dz),
      };
    } else {
      const c = maze.cellCenter(maze.start.i, maze.start.j);
      this.titleView = { x: c.x, z: c.z, yaw: Math.atan2(0, 1) };
    }

    // 玩家出生朝向：从出生格出发，面向最长的直走廊
    const s = maze.cellCenter(maze.start.i, maze.start.j);
    let spawnDir = [0, -1];
    let spawnBest = -1;
    for (const [dx, dz] of DIRS) {
      let len = 0;
      for (let k = 1; k <= 6; k++) {
        if (!maze.isOpen(maze.start.i + dx * k, maze.start.j + dz * k)) break;
        len++;
      }
      if (len > spawnBest) {
        spawnBest = len;
        spawnDir = [dx, dz];
      }
    }
    this.spawnView = { x: s.x, z: s.z, yaw: Math.atan2(-spawnDir[0], -spawnDir[1]) };
    return this.maze;
  }

  dispose() {
    if (this.root) {
      this.scene.remove(this.root);
      this.root.traverse((o) => {
        if (o.isInstancedMesh) o.dispose();
        if ((o.isMesh || o.isPoints || o.isLine) && o.geometry && !o.isSprite) o.geometry.dispose();
      });
    }
    for (const mat of this.extraMaterials) mat.dispose();
    this.extraMaterials = [];
    this.root = null;
    this.dust = null;
    this.haloMesh = null;
    this.exit = null;
    this.items = [];
    this.notes = [];
    this.lockers = [];
    this.themedRooms = [];
    this.tasks = [];
    this.fixtures = [];
  }

  // -------------------------------------------------------------------------
  // 外壳：墙体、地面、吊顶
  // -------------------------------------------------------------------------

  _buildShell() {
    const maze = this.maze;
    const rng = maze.rng;

    // 墙体：按墙纸变体合并成 3 个网格
    const buckets = [[], [], []];
    for (let j = 0; j < GRID; j++) {
      for (let i = 0; i < GRID; i++) {
        if (!maze.isWall(i, j)) continue;
        let v;
        if (i % 2 === 0 && j % 2 === 0) v = rng() < 0.35 ? 1 : 2;
        else {
          const r = rng();
          v = r < 0.56 ? 0 : r < 0.9 ? 1 : 2;
        }
        const c = maze.cellCenter(i, j);
        const g = new THREE.BoxGeometry(CELL, WALL_H, CELL);
        g.translate(c.x, WALL_H * 0.5, c.z);
        buckets[v].push(g);
      }
    }
    buckets.forEach((list, v) => {
      if (!list.length) return;
      const merged = BufferGeometryUtils.mergeGeometries(list, false);
      list.forEach((g) => g.dispose());
      const mesh = new THREE.Mesh(merged, this.mats.walls[v]);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      this.root.add(mesh);
    });

    // 地面
    const floorGeo = new THREE.PlaneGeometry(W, W, 1, 1);
    floorGeo.rotateX(-Math.PI / 2);
    const floor = new THREE.Mesh(floorGeo, this.mats.floor);
    floor.position.set(W / 2, 0, W / 2);
    floor.receiveShadow = true;
    this.root.add(floor);

    // 吊顶
    const ceilGeo = new THREE.PlaneGeometry(W, W, 1, 1);
    ceilGeo.rotateX(Math.PI / 2);
    const ceil = new THREE.Mesh(ceilGeo, this.mats.ceiling);
    ceil.position.set(W / 2, WALL_H, W / 2);
    ceil.receiveShadow = true;
    this.root.add(ceil);
  }

  _buildContactAndBaseboards() {
    const maze = this.maze;
    const positions = [];
    const uvs = [];
    const indices = [];
    const boards = [];
    let vi = 0;
    const ny = 0.012;
    for (let j = 0; j < GRID; j++) {
      for (let i = 0; i < GRID; i++) {
        if (!maze.isOpen(i, j)) continue;
        const c = maze.cellCenter(i, j);
        for (const [dx, dz] of DIRS) {
          if (!maze.isWall(i + dx, j + dz)) continue;
          const tx = -dz;
          const tz = dx;
          const half = CELL * 0.5;
          const bx = c.x + dx * half;
          const bz = c.z + dz * half;
          const depth = 0.82;

          // 贴地接触阴影（靠墙处最黑）
          const p0x = bx - tx * half;
          const p0z = bz - tz * half;
          const p1x = bx + tx * half;
          const p1z = bz + tz * half;
          const p2x = p1x + dx * depth;
          const p2z = p1z + dz * depth;
          const p3x = p0x + dx * depth;
          const p3z = p0z + dz * depth;
          positions.push(p0x, ny, p0z, p1x, ny, p1z, p2x, ny, p2z, p3x, ny, p3z);
          uvs.push(0, 1, 1, 1, 1, 0, 0, 0);
          indices.push(vi, vi + 1, vi + 2, vi, vi + 2, vi + 3);
          vi += 4;

          boards.push({ x: bx + dx * 0.019, z: bz + dz * 0.019, rotY: Math.abs(dx) > 0 ? Math.PI / 2 : 0 });
        }
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    const contact = new THREE.Mesh(geo, this.mats.contact);
    contact.renderOrder = 1;
    contact.frustumCulled = false;
    this.root.add(contact);

    // 踢脚线
    const boardGeo = new THREE.BoxGeometry(CELL, 0.15, 0.038);
    const inst = new THREE.InstancedMesh(boardGeo, this.mats.baseboard, boards.length);
    const dummy = new THREE.Object3D();
    boards.forEach((b, k) => {
      dummy.position.set(b.x, 0.075, b.z);
      dummy.rotation.set(0, b.rotY, 0);
      dummy.updateMatrix();
      inst.setMatrixAt(k, dummy.matrix);
    });
    inst.instanceMatrix.needsUpdate = true;
    inst.receiveShadow = true;
    inst.frustumCulled = false;
    this.root.add(inst);
  }

  _buildPillars() {
    const maze = this.maze;
    for (const p of maze.pillars) {
      const geo = new THREE.BoxGeometry(0.46, WALL_H, 0.46);
      // 让墙纸花纹按真实比例落在柱面上
      const uv = geo.attributes.uv;
      for (let k = 0; k < uv.count; k++) {
        uv.setXY(k, 0.25 + uv.getX(k) * 0.16, uv.getY(k));
      }
      uv.needsUpdate = true;
      const mesh = new THREE.Mesh(geo, this.mats.walls[1]);
      mesh.position.set(p.x, WALL_H / 2, p.z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      this.root.add(mesh);

      const trim = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.18, 0.54), this.mats.baseboard);
      trim.position.set(p.x, 0.09, p.z);
      trim.receiveShadow = true;
      this.root.add(trim);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.12, 0.56), this.mats.baseboard);
      cap.position.set(p.x, WALL_H - 0.06, p.z);
      this.root.add(cap);
      this.circleColliders.push({ x: p.x, z: p.z, r: 0.4 });
    }
  }

  // -------------------------------------------------------------------------
  // 灯具与动态光源池
  // -------------------------------------------------------------------------

  // -------------------------------------------------------------------------
  // 主题房间：办公区 / 泳池房 / 仓储区，地标与差异化照明
  // -------------------------------------------------------------------------

  _placePropGroup(built, px, pz, yaw) {
    built.group.position.set(px, 0, pz);
    built.group.rotation.y = yaw;
    this.root.add(built.group);
    if (built.solid !== false) {
      const cs = Math.abs(Math.cos(yaw));
      const sn = Math.abs(Math.sin(yaw));
      const hx = (cs * built.w + sn * built.d) * 0.5;
      const hz = (sn * built.w + cs * built.d) * 0.5;
      this.boxColliders.push({ minX: px - hx, maxX: px + hx, minZ: pz - hz, maxZ: pz + hz });
    }
  }

  _buildThemedRooms() {
    const maze = this.maze;
    const rng = maze.rng;
    if (!maze.rooms || !maze.rooms.length) return;
    const inlayColors = {
      office: { color: 0x16242f, roughness: 0.86, metalness: 0.04, opacity: 0.62 },
      pool: { color: 0x1b5361, roughness: 0.2, metalness: 0.35, opacity: 0.78 },
      storage: { color: 0x2e2a21, roughness: 0.94, metalness: 0, opacity: 0.55 },
    };
    for (const room of maze.rooms) {
      const theme = room.theme || 'office';
      const info = room.themeInfo || { id: theme, cn: theme, en: theme.toUpperCase() };
      const c = maze.cellCenter(room.ci, room.cj);
      const size = CELL * 5 - 0.14;
      for (const [ci, cj] of room.cells) this.themedReserved.add(`${ci},${cj}`);

      if (!this.level.id) this._buildYellowRoom(theme, c, size, inlayColors, rng);

      // 墙面主题标识牌
      this._placeRoomSign(room, info, theme, c);
    }
  }

  _buildYellowRoom(theme, c, size, inlayColors, rng) {
      // 地面嵌层：让主题房间一眼可辨
      const cfg = inlayColors[theme] || inlayColors.office;
      const inlayMat = new THREE.MeshStandardMaterial({
        color: cfg.color,
        roughness: cfg.roughness,
        metalness: cfg.metalness,
        transparent: true,
        opacity: cfg.opacity,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
      });
      this.extraMaterials.push(inlayMat);
      const inlay = new THREE.Mesh(new THREE.PlaneGeometry(size, size), inlayMat);
      inlay.rotation.x = -Math.PI / 2;
      inlay.position.set(c.x, 0.0135, c.z);
      inlay.receiveShadow = true;
      this.root.add(inlay);

      if (theme === 'office') {
        // 办公区：对称的办公桌、显示器与文件柜
        this._placePropGroup(this._makeDesk(rng), c.x - 5.55, c.z - 1.9, Math.PI / 2);
        this._placePropGroup(this._makeDesk(rng), c.x + 5.55, c.z + 1.7, -Math.PI / 2);
        this._placePropGroup(this._makeChair(rng), c.x - 4.45, c.z - 1.9, Math.PI / 2 + 0.2);
        this._placePropGroup(this._makeChair(rng), c.x + 4.45, c.z + 1.7, -Math.PI / 2 - 0.15);
        // 文件柜
        for (const [ox, oz, yaw] of [
          [-2.1, -5.75, 0],
          [2.1, -5.75, 0],
        ]) {
          const g = new THREE.Group();
          const body = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.42, 0.46), this.mats.metalRusty);
          body.position.y = 0.71;
          body.castShadow = true;
          g.add(body);
          for (let d = 0; d < 3; d++) {
            const drawer = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.38, 0.03), this.mats.metalDark);
            drawer.position.set(0, 0.28 + d * 0.44, 0.24);
            g.add(drawer);
            const handle = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.03, 0.03), this.mats.pushBar);
            handle.position.set(0, 0.28 + d * 0.44, 0.27);
            g.add(handle);
          }
          this.root.add(g);
          g.position.set(c.x + ox, 0, c.z + oz);
          g.rotation.y = yaw;
          this.boxColliders.push({ minX: c.x + ox - 0.56, maxX: c.x + ox + 0.56, minZ: c.z + oz - 0.27, maxZ: c.z + oz + 0.27 });
        }
      } else if (theme === 'pool') {
        // 泳池房：中央浅水池、池沿石与扶手梯
        const poolSize = CELL * 3 - 0.5;
        const pool = new THREE.Mesh(new THREE.PlaneGeometry(poolSize, poolSize), this.mats.poolTile);
        pool.rotation.x = -Math.PI / 2;
        pool.position.set(c.x, 0.016, c.z);
        pool.receiveShadow = true;
        this.root.add(pool);
        for (const [w, d, ox, oz] of [
          [poolSize + 0.42, 0.36, 0, -poolSize / 2 - 0.12],
          [poolSize + 0.42, 0.36, 0, poolSize / 2 + 0.12],
          [0.36, poolSize + 0.1, -poolSize / 2 - 0.12, 0],
          [0.36, poolSize + 0.1, poolSize / 2 + 0.12, 0],
        ]) {
          const edge = new THREE.Mesh(new THREE.BoxGeometry(w, 0.028, d), this.mats.poolEdge);
          edge.position.set(c.x + ox, 0.016, c.z + oz);
          edge.receiveShadow = true;
          this.root.add(edge);
        }
        // 扶手梯
        const ladder = new THREE.Group();
        for (const lx of [-0.24, 0.24]) {
          const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 1.05, 10), this.mats.pushBar);
          rail.position.set(lx, 0.52, 0);
          rail.castShadow = true;
          ladder.add(rail);
          const bend = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.028, 8, 12, Math.PI / 2), this.mats.pushBar);
          bend.position.set(lx, 1.04, 0.16);
          bend.rotation.y = Math.PI / 2;
          ladder.add(bend);
        }
        ladder.position.set(c.x + poolSize / 2 - 0.2, 0, c.z + 1.9);
        this.root.add(ladder);
        // 池边长椅
        for (const sz of [-1, 1]) {
          const bench = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.42, 0.55), this.mats.wood);
          bench.position.set(c.x - 5.7, 0.21, c.z + sz * 2.1);
          bench.castShadow = true;
          this.root.add(bench);
          this.boxColliders.push({ minX: c.x - 6.95, maxX: c.x - 4.45, minZ: c.z + sz * 2.1 - 0.3, maxZ: c.z + sz * 2.1 + 0.3 });
        }
      } else {
        // 仓储区：货架与货箱
        this._placePropGroup(this._makeShelf(rng), c.x - 5.85, c.z - 2.6, Math.PI / 2);
        this._placePropGroup(this._makeShelf(rng), c.x - 5.85, c.z + 2.6, Math.PI / 2);
        this._placePropGroup(this._makeShelf(rng), c.x + 5.85, c.z - 0.2, -Math.PI / 2);
        this._placePropGroup(this._makeBoxStack(rng), c.x + 4.7, c.z + 4.9, Math.PI * 0.5);
        this._placePropGroup(this._makeBoxStack(rng), c.x - 4.4, c.z - 5.0, Math.PI * 0.1);
        // 地面警示条
        for (let i = 0; i < 4; i++) {
          const strip = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.16), this.mats.hazardStrip);
          strip.rotation.x = -Math.PI / 2;
          strip.position.set(c.x, 0.018, c.z - 4.4 + i * 2.9);
          strip.rotation.z = 0.16;
          this.root.add(strip);
        }
      }

  }

  _placeRoomSign(room, info, theme, c) {
      const maze = this.maze;
      const rng = maze.rng;
      const signCands = [];
      for (const [ci, cj] of room.cells) {
        for (const [dx, dz] of maze.wallDirs(ci, cj)) {
          const dRoom = Math.abs(ci - room.ci) + Math.abs(cj - room.cj);
          signCands.push({ ci, cj, dx, dz, dRoom });
        }
      }
      signCands.sort((a, b) => b.dRoom - a.dRoom || rng() - 0.5);
      for (const sc of signCands) {
        const cc = maze.cellCenter(sc.ci, sc.cj);
        const sx = cc.x + sc.dx * (CELL * 0.5 - 0.035);
        const sz = cc.z + sc.dz * (CELL * 0.5 - 0.035);
        // 避开目标点正上方
        const distTask = Math.hypot(sx - c.x, sz - c.z);
        if (distTask < 1.3) continue;
        const signMat = new THREE.MeshBasicMaterial({
          map: makeRoomSignTexture(info),
          color: new THREE.Color(1.25, 1.16, 0.95),
          toneMapped: false,
        });
        this.extraMaterials.push(signMat);
        const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.6), signMat);
        sign.position.set(sx, 2.52, sz);
        sign.rotation.y = Math.atan2(-sc.dx, -sc.dz);
        this.root.add(sign);
        const sglow = new THREE.PointLight(0xffdca0, 0.8, 4.2, 2);
        sglow.position.set(sx - sc.dx * 0.45, 2.45, sz - sc.dz * 0.45);
        this.root.add(sglow);
        break;
      }
      this.themedRooms.push({ theme, info, x: c.x, z: c.z, ci: room.ci, cj: room.cj });
  }

  _buildFixtures() {
    const maze = this.maze;
    const rng = maze.rng;
    const roomCells = new Set();
    for (const r of maze.rooms) for (const [ci, cj] of r.cells) roomCells.add(`${ci},${cj}`);
    const special = new Set();
    special.add(`${maze.start.i},${maze.start.j}`);
    special.add(`${maze.exit.i},${maze.exit.j}`);
    for (const f of maze.fuses) special.add(`${f.i},${f.j}`);
    for (const b of maze.batteries) special.add(`${b.i},${b.j}`);

    const list = [];
    for (let j = 1; j < GRID - 1; j++) {
      for (let i = 1; i < GRID - 1; i++) {
        if (!maze.isOpen(i, j)) continue;
        const key = `${i},${j}`;
        if (maze.pillarCells.has(key)) continue;
        const isRoom = roomCells.has(key);
        const isSpecial = special.has(key);
        const patterned = isRoom || (i + j) % 2 === 0;
        if (!isSpecial && !patterned) continue;
        if (!isSpecial && !isRoom && rng() < 0.06) continue; // 偶尔留一段暗走廊

        const c = maze.cellCenter(i, j);
        let alive = rng() > 0.13;
        let flicker = alive && rng() < 0.3;
        if (isSpecial) {
          alive = true;
          flicker = rng() < 0.14;
        }
        if (key === `${maze.start.i},${maze.start.j}`) {
          alive = true;
          flicker = false;
        }
        // 色温变化：多数为昏黄暖光，少量偏冷白或更暗的旧灯管；主题房间有专属光色
        const theme = maze.roomByCell ? maze.roomByCell.get(key) : null;
        let tint;
        if (this.level.tint) tint = this.level.tint;
        else if (theme === 'office') tint = [0.8, 0.93, 1.08];
        else if (theme === 'pool') tint = [0.62, 0.96, 1.16];
        else if (theme === 'storage') tint = [1.03, 0.82, 0.58];
        else {
          const tr = rng();
          tint = tr < 0.16 ? [0.86, 0.95, 1.05] : tr < 0.42 ? [0.97, 0.9, 0.76] : [1, 1, 1];
        }
        list.push({
          i,
          j,
          x: c.x,
          z: c.z,
          alive,
          flicker,
          isSpecial,
          isRoom,
          tint,
          factor: alive ? 1 : 0.025,
          burstUntil: 0,
          nextBurst: 1 + rng() * 8,
          seed: rng() * 100,
        });
      }
    }
    this.fixtures = list;
    this._fixtureMap = new Map();
    for (const f of list) this._fixtureMap.set(`${f.i},${f.j}`, f);

    // 灯架
    const frameGeo = new THREE.BoxGeometry(1.36, 0.075, 0.72);
    const frames = new THREE.InstancedMesh(frameGeo, this.mats.fixtureFrame, list.length);
    const dummy = new THREE.Object3D();
    list.forEach((f, k) => {
      dummy.position.set(f.x, WALL_H - 0.04, f.z);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      frames.setMatrixAt(k, dummy.matrix);
    });
    frames.instanceMatrix.needsUpdate = true;
    frames.frustumCulled = false;
    this.root.add(frames);

    // 发光扩散板（InstancedMesh + HDR instanceColor 控制闪烁）
    const panelGeo = new THREE.PlaneGeometry(1.18, 0.54);
    panelGeo.rotateX(Math.PI / 2);
    const panels = new THREE.InstancedMesh(panelGeo, this.mats.fixturePanel, list.length);
    list.forEach((f, k) => {
      dummy.position.set(f.x, WALL_H - 0.082, f.z);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      panels.setMatrixAt(k, dummy.matrix);
    });
    panels.instanceMatrix.needsUpdate = true;
    panels.frustumCulled = false;
    this.panelMesh = panels;
    const initCol = new THREE.Color(1, 1, 1);
    const tmpCol = new THREE.Color();
    list.forEach((f, k) => {
      const b = f.alive ? 1 : 0.03;
      tmpCol.setRGB(4.0 * b * f.tint[0], 3.62 * b * f.tint[1], 2.72 * b * f.tint[2]);
      panels.setColorAt(k, tmpCol);
    });
    panels.instanceColor.needsUpdate = true;
    this.root.add(panels);
    this._panelTmpColor = initCol;

    // 灯具周围的柔和光晕（贴在吊顶下方、灯罩上方的加色平面）
    const haloGeo = new THREE.PlaneGeometry(2.85, 1.95);
    haloGeo.rotateX(Math.PI / 2);
    const haloMat = new THREE.MeshBasicMaterial({
      map: this.assets.glow,
      color: 0xffffff,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.extraMaterials.push(haloMat);
    const halos = new THREE.InstancedMesh(haloGeo, haloMat, list.length);
    list.forEach((f, k) => {
      dummy.position.set(f.x, WALL_H - 0.073, f.z);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      halos.setMatrixAt(k, dummy.matrix);
    });
    halos.instanceMatrix.needsUpdate = true;
    halos.frustumCulled = false;
    const haloInit = new THREE.Color();
    list.forEach((f, k) => {
      const b = f.alive ? 1 : 0;
      haloInit.setRGB(0.72 * b * f.tint[0], 0.58 * b * f.tint[1], 0.34 * b * f.tint[2]);
      halos.setColorAt(k, haloInit);
    });
    halos.instanceColor.needsUpdate = true;
    this.haloMesh = halos;
    this.root.add(halos);
  }

  // 近处的灯管照亮周围（对象池）
  _updateFixtureLights(dt, time, playerPos, entityPos, entityHunting) {
    const surgeActive = this.surgeTimer > 0;
    if (surgeActive) this.surgeTimer = Math.max(0, this.surgeTimer - dt);
    let surgeFactor = 1;
    if (surgeActive) {
      surgeFactor = this.reducedFx
        ? 0.76 + 0.24 * (0.5 + 0.5 * Math.sin(time * 21.0))
        : 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(time * 53.0 + Math.sin(time * 17) * 2));
    }
    const calm = this.reducedFx ? 0.5 : 1;
    // 全局停电（规则事件）：普通灯管熄灭，特殊光源保留
    this.blackoutFactor = damp(this.blackoutFactor || 0, this.blackout ? 1 : 0, 5, dt);
    const dark = this.blackoutFactor;
    const red = this.level.id === 1 ? this.eventWeight : 0;
    const levelBrightness = this.level.id === 3 ? 0.56 : this.level.id === 2 ? 0.72 : 1;

    // 逐帧更新每盏灯的状态与实例颜色
    const tmp = this._panelTmpColor;
    if (!this._haloTmp) this._haloTmp = new THREE.Color();
    const tmpHalo = this._haloTmp;
    for (let k = 0; k < this.fixtures.length; k++) {
      const f = this.fixtures[k];
      let target = 1;
      if (!f.alive) {
        target = 0;
      } else {
        if (f.flicker) {
          if (time > f.nextBurst) {
            f.burstUntil = time + 0.08 + Math.random() * 0.45;
            f.nextBurst = time + 1.4 + Math.random() * 1.2;
          }
          if (time < f.burstUntil) {
            const n = Math.sin(time * 71 + f.seed * 13) * Math.sin(time * 43 + f.seed * 7);
            target = n > 0.05 ? 1.15 : this.reducedFx ? 0.58 : Math.sin(time * 137 + f.seed) > 0 ? 0.08 : 0.4;
          }
        }
        // 实体靠近时，附近灯管受干扰（追猎时范围更大、更剧烈）
        if (entityPos) {
          const dx = f.x - entityPos.x;
          const dz = f.z - entityPos.z;
          const d2 = dx * dx + dz * dz;
          const nearHunt = entityHunting && d2 < 64;
          const nearCalm = !entityHunting && d2 < 34;
          if (nearHunt || nearCalm) {
            const n = Math.sin(time * 31 + f.seed * 11) * Math.sin(time * 57 + f.seed);
            const strength = nearHunt ? 1 : 0.55;
            if (n > 0.25) target *= 1 - (1 - (0.22 + 0.24 * calm)) * strength;
            else target *= 1 - 0.08 * strength;
            f.burstUntil = Math.max(f.burstUntil, time + 0.08);
          }
        }
        if (surgeActive) target *= surgeFactor;
        // 压力越高，走廊整体越昏暗
        if (!f.isSpecial) {
          target *= 1 - 0.16 * this.pressure;
          target *= 1 - 0.95 * dark;
        }
        // 轻微亮度呼吸
        target *= 0.965 + 0.035 * Math.sin(time * 1.7 + f.seed);
      }
      f.factor = damp(f.factor, target, 28, dt);
      const b = f.alive ? f.factor : 0.03;
      tmp.setRGB(3.65 * b * f.tint[0], 3.28 * b * f.tint[1], 2.42 * b * f.tint[2]);
      if (red > 0) tmp.setRGB(tmp.r * (1 + red), tmp.g * (1 - red * .93), tmp.b * (1 - red * .96));
      this.panelMesh.setColorAt(k, tmp);
      if (this.haloMesh) {
        tmpHalo.setRGB(0.72 * b * f.tint[0], 0.58 * b * f.tint[1], 0.34 * b * f.tint[2]);
        this.haloMesh.setColorAt(k, tmpHalo);
      }
    }
    this.panelMesh.instanceColor.needsUpdate = true;
    if (this.haloMesh && this.haloMesh.instanceColor) this.haloMesh.instanceColor.needsUpdate = true;

    // 定期重新分配最近的光源池
    this.lightTimer -= dt;
    if (this.lightTimer <= 0) {
      this.lightTimer = 0.16;
      const maxD2 = 17.5 * 17.5;
      const near = [];
      for (const f of this.fixtures) {
        if (!f.alive) continue;
        const dx = f.x - playerPos.x;
        const dz = f.z - playerPos.z;
        const d2 = dx * dx + dz * dz;
        if (d2 < maxD2) near.push({ f, d2 });
      }
      near.sort((a, b) => a.d2 - b.d2);
      this._lightAssign = near.slice(0, this.maxPoolLights).map((n) => n.f);
    }
    const assigned = this._lightAssign || [];
    for (let s = 0; s < this.poolLights.length; s++) {
      const l = this.poolLights[s];
      const f = s < this.activeLights ? assigned[s] : null;
      if (f) {
        l.position.set(f.x, WALL_H - 0.42, f.z);
        l.color.copy(this._lightBase).multiply(this._lightTmp.setRGB(f.tint[0], f.tint[1], f.tint[2]));
        if (red > 0) l.color.setRGB(l.color.r * (1 + red * .55), l.color.g * (1 - red * .89), l.color.b * (1 - red * .96));
        l.intensity = damp(l.intensity, 27 * levelBrightness * f.factor * (surgeActive ? surgeFactor : 1), 14, dt);
      } else {
        l.intensity = damp(l.intensity, 0, 14, dt);
      }
    }
  }

  flickerSurge(duration = 1.2) {
    this.surgeTimer = Math.max(this.surgeTimer, duration);
  }

  // 规则「停电夜」：关闭/恢复全图普通照明
  setBlackout(on) {
    this.blackout = !!on;
  }

  // -------------------------------------------------------------------------
  // 场景道具
  // -------------------------------------------------------------------------

  _buildProps() {
    const maze = this.maze;
    const rng = maze.rng;
    const candidates = maze.decorCells.slice();
    // 洗牌
    for (let i = candidates.length - 1; i > 0; i--) {
      const k = Math.floor(rng() * (i + 1));
      [candidates[i], candidates[k]] = [candidates[k], candidates[i]];
    }
    const used = new Set();
    let placed = 0;
    const types = this.level.props || ['boxes', 'boxes', 'desk', 'desk', 'shelf', 'chair', 'chair', 'wetfloor', 'papers', 'boxes', 'bucket', 'papers', 'chair'];
    let ti = 0;
    for (const cell of candidates) {
      if (placed >= (this.level.id === 2 ? 9 : 36)) break;
      const key = `${cell[0]},${cell[1]}`;
      if (used.has(key)) continue;
      if (this.themedReserved && this.themedReserved.has(key)) continue;
      const wallDirs = maze.wallDirs(cell[0], cell[1]);
      if (!wallDirs.length) continue;
      const [dx, dz] = wallDirs[Math.floor(rng() * wallDirs.length)];
      // 不在出口相邻的格子里放又高又大的东西
      const type = types[(ti + Math.floor(rng() * 3)) % types.length];
      ti++;
      let built;
      if (type === 'boxes') built = this._makeBoxStack(rng);
      else if (type === 'desk') built = this._makeDesk(rng);
      else if (type === 'shelf') built = this._makeShelf(rng);
      else if (type === 'chair') built = this._makeChair(rng);
      else if (type === 'papers') built = this._makePaperScatter(rng);
      else if (type === 'bucket') built = this._makeBucket(rng);
      else built = this._makeWetFloor();
      if (placed === 0 && cell[0] === maze.start.i && cell[1] === maze.start.j) continue;
      const c = maze.cellCenter(cell[0], cell[1]);
      const depth = built.d;
      const off = CELL * 0.5 - depth * 0.5 - 0.07 + (built.offJitter ? (rng() - 0.5) * built.offJitter : 0);
      const px = c.x + dx * off + (built.noWall ? (rng() - 0.5) * 1.1 : 0);
      const pz = c.z + dz * off + (built.noWall ? (rng() - 0.5) * 1.1 : 0);
      const tilt = type === 'papers' ? 0 : type === 'wetfloor' ? 0 : type === 'boxes' ? (rng() - 0.5) * 0.24 : (rng() - 0.5) * 0.1;
      const yaw = Math.atan2(-dx, -dz) + tilt;
      built.group.position.set(px, 0, pz);
      built.group.rotation.y = yaw;
      this.root.add(built.group);
      if (built.solid !== false) {
        // 世界坐标轴对齐包围盒
        const cs = Math.abs(Math.cos(yaw));
        const sn = Math.abs(Math.sin(yaw));
        const hx = (cs * built.w + sn * built.d) * 0.5;
        const hz = (sn * built.w + cs * built.d) * 0.5;
        this.boxColliders.push({ minX: px - hx, maxX: px + hx, minZ: pz - hz, maxZ: pz + hz });
      }
      used.add(key);
      placed++;
    }
    this.occupiedCells = used;
  }

  // -------------------------------------------------------------------------
  // 储物柜：可躲藏的壁柜（贴墙放置，柜门可开合）
  // -------------------------------------------------------------------------

  _buildLockers() {
    const maze = this.maze;
    const rng = maze.rng;
    if (!maze.lockers || !maze.lockers.length) return;
    const W_IDX = 1.04;
    const H = 2.02;
    const D = 0.64;
    maze.lockers.forEach((cell, id) => {
      const c = maze.cellCenter(cell.i, cell.j);
      const wallDirs = maze.wallDirs(cell.i, cell.j);
      if (!wallDirs.length) return;
      const [dx, dz] = wallDirs[Math.floor(rng() * wallDirs.length)];
      const yaw = Math.atan2(-dx, -dz);
      const off = CELL * 0.5 - D * 0.5 - 0.02;
      const px = c.x + dx * off;
      const pz = c.z + dz * off;
      const g = new THREE.Group();
      g.position.set(px, 0, pz);
      g.rotation.y = yaw;
      this.root.add(g);

      // 柜体（背板 + 两侧 + 顶底）
      const back = new THREE.Mesh(new THREE.BoxGeometry(W_IDX, H, 0.045), this.mats.lockerDark);
      back.position.set(0, H / 2, -D / 2 + 0.022);
      back.castShadow = true;
      g.add(back);
      for (const sx of [-1, 1]) {
        const side = new THREE.Mesh(new THREE.BoxGeometry(0.045, H, D), this.mats.lockerBody);
        side.position.set(sx * (W_IDX / 2 - 0.022), H / 2, 0);
        side.castShadow = true;
        g.add(side);
      }
      const top = new THREE.Mesh(new THREE.BoxGeometry(W_IDX, 0.05, D), this.mats.lockerBody);
      top.position.set(0, H - 0.025, 0);
      top.castShadow = true;
      g.add(top);
      const bottom = new THREE.Mesh(new THREE.BoxGeometry(W_IDX, 0.08, D), this.mats.lockerDark);
      bottom.position.set(0, 0.04, 0);
      g.add(bottom);
      for (const sy of [0.62, 1.38]) {
        const shelf = new THREE.Mesh(new THREE.BoxGeometry(W_IDX - 0.09, 0.025, D - 0.08), this.mats.lockerDark);
        shelf.position.set(0, sy, -0.02);
        g.add(shelf);
      }
      // 柜门（左侧铰链）
      const pivot = new THREE.Group();
      pivot.position.set(-W_IDX / 2 + 0.03, H / 2, D / 2 + 0.012);
      const door = new THREE.Mesh(new THREE.BoxGeometry(W_IDX - 0.075, H - 0.08, 0.035), this.mats.lockerDoor);
      door.position.x = (W_IDX - 0.075) / 2;
      door.castShadow = true;
      pivot.add(door);
      // 门上的透气栅格
      for (let v = 0; v < 4; v++) {
        const vent = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.035, 0.016), this.mats.lockerDark);
        vent.position.set((W_IDX - 0.075) / 2, 0.6 + v * 0.075, 0.022);
        pivot.add(vent);
      }
      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.24, 0.05), this.mats.pushBar);
      handle.position.set(W_IDX - 0.16, 0, 0.04);
      pivot.add(handle);
      g.add(pivot);

      // 柜顶微弱指示灯，帮助玩家在走廊远处识别躲藏点
      const glowMat = new THREE.SpriteMaterial({
        map: this.assets.glow,
        color: new THREE.Color(0.42, 0.62, 0.48),
        transparent: true,
        opacity: 0.3,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      this.extraMaterials.push(glowMat);
      const glow = new THREE.Sprite(glowMat);
      glow.scale.setScalar(0.55);
      glow.position.set(0, H + 0.1, 0.06);
      g.add(glow);

      g.updateMatrixWorld(true);
      const frontX = -dx;
      const frontZ = -dz;
      const interactPos = new THREE.Vector3(0, 1.25, D / 2 + 0.38).applyMatrix4(g.matrixWorld);
      const cs = Math.abs(Math.cos(yaw));
      const sn = Math.abs(Math.sin(yaw));
      const hx = (cs * W_IDX + sn * D) * 0.5;
      const hz = (sn * W_IDX + cs * D) * 0.5;
      this.boxColliders.push({ minX: px - hx, maxX: px + hx, minZ: pz - hz, maxZ: pz + hz });

      this.lockers.push({
        id,
        x: px,
        z: pz,
        yaw,
        dx,
        dz,
        frontX,
        frontZ,
        hideYaw: Math.atan2(dx, dz),
        interactPos,
        mesh: g,
        door: pivot,
        glowMat,
        occupied: false,
        doorAngle: 0,
        cellKey: `${cell.i},${cell.j}`,
      });
    });
  }

  _makeBox(rng, w, h, d, variant) {
    const mat = this.mats.cardboard[variant % this.mats.cardboard.length];
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  }

  _makeBoxStack(rng) {
    const g = new THREE.Group();
    const w = 0.66 + rng() * 0.14;
    const d = 0.5 + rng() * 0.1;
    const h1 = 0.42 + rng() * 0.12;
    const b1 = this._makeBox(rng, w, h1, d, Math.floor(rng() * 2));
    b1.position.y = h1 / 2;
    b1.rotation.y = (rng() - 0.5) * 0.2;
    g.add(b1);
    if (rng() < 0.85) {
      const w2 = w * (0.66 + rng() * 0.12);
      const d2 = d * (0.72 + rng() * 0.12);
      const h2 = 0.3 + rng() * 0.1;
      const b2 = this._makeBox(rng, w2, h2, d2, Math.floor(rng() * 2));
      b2.position.set((rng() - 0.5) * 0.14, h1 + h2 / 2, (rng() - 0.5) * 0.08);
      b2.rotation.y = (rng() - 0.5) * 0.35;
      g.add(b2);
    }
    // 偶尔有一个倾倒或歪斜的箱子
    if (rng() < 0.32) {
      const bw = 0.3 + rng() * 0.14;
      const bh = 0.22 + rng() * 0.08;
      const bd = 0.28 + rng() * 0.1;
      const drop = this._makeBox(rng, bw, bh, bd, Math.floor(rng() * 2));
      drop.position.set((rng() < 0.5 ? -1 : 1) * (0.34 + rng() * 0.1), bh / 2 + 0.015, (rng() - 0.5) * 0.16);
      drop.rotation.set((rng() - 0.5) * 0.25, rng() * Math.PI, (rng() - 0.5) * 0.3);
      g.add(drop);
    }
    return { group: g, w: 0.94, d: d + 0.12 };
  }

  _makePaperScatter(rng) {
    const g = new THREE.Group();
    const n = 4 + Math.floor(rng() * 4);
    const geo = new THREE.PlaneGeometry(0.21, 0.29);
    for (let k = 0; k < n; k++) {
      const m = new THREE.Mesh(geo, this.mats.paper);
      m.rotation.x = -Math.PI / 2;
      m.rotation.z = rng() * Math.PI * 2;
      m.position.set((rng() - 0.5) * 0.9, 0.006 + k * 0.0012, (rng() - 0.5) * 0.8);
      m.receiveShadow = true;
      g.add(m);
    }
    return { group: g, w: 1.0, d: 0.9, solid: false, noWall: true, offJitter: 0 };
  }

  _makeBucket(rng) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.12, 0.26, 14, 1, true), this.mats.metalRusty);
    body.position.y = 0.13;
    body.castShadow = true;
    g.add(body);
    const bottom = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.02, 14), this.mats.metalRusty);
    bottom.position.y = 0.01;
    g.add(bottom);
    const water = new THREE.Mesh(new THREE.CircleGeometry(0.13, 14), this.mats.chairPlastic);
    water.rotation.x = -Math.PI / 2;
    water.position.y = 0.18;
    g.add(water);
    // 拖把杆
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.02, 1.25, 8), this.mats.woodDark);
    pole.position.set(0.04 + rng() * 0.04, 0.62, 0.02);
    pole.rotation.z = (rng() - 0.5) * 0.28;
    pole.rotation.x = (rng() - 0.5) * 0.22;
    pole.castShadow = true;
    g.add(pole);
    return { group: g, w: 0.44, d: 0.44 };
  }

  _makeDesk(rng) {
    const g = new THREE.Group();
    const top = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.05, 0.68), this.mats.wood);
    top.position.y = 0.735;
    top.castShadow = true;
    top.receiveShadow = true;
    g.add(top);
    // 抽屉柜与桌腿
    const ped = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.62, 0.58), this.mats.woodDark);
    ped.position.set(0.46, 0.4, 0);
    ped.castShadow = true;
    g.add(ped);
    for (const x of [0.46, 0.46]) {
      for (const dy of [0.3, 0.49]) {
        const handle = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.018, 0.02), this.mats.pushBar);
        handle.position.set(x, dy + 0.12, 0.3);
        g.add(handle);
      }
    }
    for (const [x, z] of [
      [-0.64, -0.28],
      [-0.64, 0.28],
      [0.64, -0.28],
      [-0.1, -0.28],
      [-0.1, 0.28],
    ]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.71, 0.045), this.mats.metalDark);
      leg.position.set(x, 0.355, z);
      leg.castShadow = true;
      g.add(leg);
    }
    // CRT 显示器
    const crt = new THREE.Group();
    const shell = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.31, 0.34), this.mats.metalRusty);
    shell.castShadow = true;
    crt.add(shell);
    const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.27, 0.03), this.mats.metalDark);
    bezel.position.z = 0.16;
    crt.add(bezel);
    const scrMat = this.mats.crtBase.clone();
    this.extraMaterials.push(scrMat);
    this.monitorMats.push({ mat: scrMat, base: new THREE.Color(1.05, 1.3, 1.15), phase: rng() * 30 });
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.2), scrMat);
    screen.position.z = 0.178;
    crt.add(screen);
    crt.position.set(-0.28 + rng() * 0.12, 0.76 + 0.155, -0.08);
    crt.rotation.y = (rng() - 0.5) * 0.25;
    g.add(crt);
    // 键盘与纸张
    const kb = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.025, 0.14), this.mats.chairPlastic);
    kb.position.set(-0.18, 0.772, 0.17);
    kb.rotation.y = (rng() - 0.5) * 0.2;
    kb.castShadow = true;
    g.add(kb);
    for (let k = 0; k < 2; k++) {
      const paper = new THREE.Mesh(new THREE.PlaneGeometry(0.21, 0.29), this.mats.paper);
      paper.rotation.x = -Math.PI / 2;
      paper.rotation.z = rng() * 1.2;
      paper.position.set(0.25 + rng() * 0.2, 0.764 + k * 0.002, -0.05 + rng() * 0.22);
      g.add(paper);
    }
    return { group: g, w: 1.46, d: 0.76 };
  }

  _makeShelf(rng) {
    const g = new THREE.Group();
    const w = 1.16;
    const h = 1.85;
    const d = 0.42;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.035, h, 0.035), this.mats.metalDark);
        post.position.set(sx * (w / 2 - 0.03), h / 2, sz * (d / 2 - 0.03));
        post.castShadow = true;
        g.add(post);
      }
    }
    const shelfLevels = [0.16, 0.68, 1.2, 1.72];
    shelfLevels.forEach((y, idx) => {
      const shelf = new THREE.Mesh(new THREE.BoxGeometry(w, 0.03, d), this.mats.metalRusty);
      shelf.position.y = y;
      shelf.castShadow = true;
      shelf.receiveShadow = true;
      g.add(shelf);
      if (idx < 3) {
        const boxes = 1 + Math.floor(rng() * 3);
        for (let b = 0; b < boxes; b++) {
          const bw = 0.22 + rng() * 0.24;
          const bh = 0.18 + rng() * 0.18;
          const bd = 0.28 + rng() * 0.08;
          const box = this._makeBox(rng, bw, bh, bd, b % 2);
          box.position.set(-w / 2 + 0.2 + b * 0.34 + rng() * 0.06, y + 0.015 + bh / 2, (rng() - 0.5) * 0.05);
          box.rotation.y = (rng() - 0.5) * 0.25;
          g.add(box);
        }
      }
    });
    return { group: g, w: 1.2, d: d + 0.06 };
  }

  _makeChair(rng) {
    const outer = new THREE.Group();
    const g = new THREE.Group();
    outer.add(g);
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.07, 0.44), this.mats.chairFabric);
    seat.position.y = 0.46;
    seat.castShadow = true;
    g.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.48, 0.055), this.mats.chairFabric);
    back.position.set(0, 0.77, -0.21);
    back.rotation.x = -0.12;
    back.castShadow = true;
    g.add(back);
    for (const [sx, sz] of [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.45, 8), this.mats.metalDark);
      leg.position.set(sx * 0.18, 0.225, sz * 0.18);
      leg.castShadow = true;
      g.add(leg);
    }
    // 略微歪斜，像被人匆忙推开
    g.rotation.z = (rng() - 0.5) * 0.14;
    g.rotation.x = (rng() - 0.5) * 0.1;
    g.rotation.y = (rng() - 0.5) * 0.7;
    return { group: outer, w: 0.56, d: 0.56 };
  }

  _makeWetFloor() {
    const g = new THREE.Group();
    const tilt = 0.27;
    const front = new THREE.Group();
    const boardF = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.64, 0.018), this.mats.signYellowPlain);
    boardF.position.set(0, 0.31, 0.085);
    boardF.rotation.x = -tilt;
    boardF.castShadow = true;
    front.add(boardF);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(0.272, 0.57), this.mats.signYellow);
    face.position.set(0, 0.313, 0.098);
    face.rotation.x = -tilt;
    front.add(face);
    g.add(front);
    const backGroup = front.clone();
    backGroup.position.z = -0.17;
    backGroup.scale.z = -1;
    g.add(backGroup);
    g.rotation.y = Math.PI / 2;
    return { group: g, w: 0.42, d: 0.42 };
  }

  // -------------------------------------------------------------------------
  // 保险丝 / 电池
  // -------------------------------------------------------------------------

  _buildPickups() {
    const maze = this.maze;
    const rng = maze.rng;
    const scheme = maze.scheme || 'fuses';
    if (scheme === 'fuses') {
      maze.fuses.forEach((cell, id) => {
        const item = this._makeFusePickup(id, cell, rng);
        this.tasks.push({
          id,
          scheme: 'fuses',
          x: item.x,
          z: item.z,
          target: item.target,
          done: false,
          item,
          cellKey: item.cellKey,
        });
      });
    } else if (scheme === 'generator') {
      maze.fuses.forEach((cell, id) => this._buildGenerator(id, cell, rng));
    } else {
      maze.fuses.forEach((cell, id) => this._buildValve(id, cell, rng));
    }
    maze.batteries.forEach((cell, id) => this._addPickup('battery', id, cell, rng));
    (maze.bottles || []).forEach((cell, id) => this._addPickup('bottle', id, cell, rng));
    (maze.almonds || []).forEach((cell, id) => this._addPickup('almond', id, cell, rng));
    (maze.tapes || []).forEach((cell, id) => this._addPickup('tape', id, cell, rng));
  }

  _makeFusePickup(id, cell, rng) {
    this._addPickup('fuse', id, cell, rng);
    return this.items[this.items.length - 1];
  }

  // 目标机关：备用发电机（每次启动分三段指示，长按 E）
  _buildGenerator(id, cell, rng) {
    const maze = this.maze;
    const c = maze.cellCenter(cell.i, cell.j);
    const wallDirs = maze.wallDirs(cell.i, cell.j);
    const [dx, dz] = wallDirs.length ? wallDirs[Math.floor(rng() * wallDirs.length)] : DIRS[Math.floor(rng() * 4)];
    const px = c.x + dx * 1.02;
    const pz = c.z + dz * 1.02;
    const yaw = Math.atan2(-dx, -dz);
    const g = new THREE.Group();
    g.position.set(px, 0, pz);
    g.rotation.y = yaw;
    this.root.add(g);

    const skid = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.08, 0.56), this.mats.metalDark);
    skid.position.y = 0.05;
    skid.castShadow = true;
    g.add(skid);
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.56, 0.48), this.mats.generator);
    body.position.y = 0.38;
    body.castShadow = true;
    g.add(body);
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.62, 12), this.mats.generatorDark);
    tank.rotation.z = Math.PI / 2;
    tank.position.set(0, 0.72, -0.04);
    tank.castShadow = true;
    g.add(tank);
    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.3, 0.045), this.mats.generatorDark);
    panel.position.set(0, 0.38, 0.255);
    g.add(panel);
    for (let s = 0; s < 3; s++) {
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.075, 0.02), this.mats.hazard);
      stripe.position.set(-0.27 + s * 0.27, 0.18, 0.245);
      g.add(stripe);
    }
    for (let s = 0; s < 4; s++) {
      const vent = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.25, 0.02), this.mats.metalDark);
      vent.position.set(-0.3 + s * 0.2, 0.42, -0.245);
      g.add(vent);
    }
    const lamps = [];
    for (let s = 0; s < 3; s++) {
      const lm = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.34, 0.07, 0.03) });
      this.extraMaterials.push(lm);
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), lm);
      lamp.position.set(-0.16 + s * 0.16, 0.45, 0.28);
      g.add(lamp);
      lamps.push(lm);
    }
    const exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.34, 8), this.mats.metalRusty);
    exhaust.position.set(0.3, 0.72, -0.16);
    exhaust.castShadow = true;
    g.add(exhaust);

    const glowMat = new THREE.SpriteMaterial({
      map: this.assets.glow,
      color: new THREE.Color(0.78, 0.5, 0.18),
      transparent: true,
      opacity: 0.26,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.extraMaterials.push(glowMat);
    const glow = new THREE.Sprite(glowMat);
    glow.scale.setScalar(0.85);
    glow.position.set(0, 0.56, 0.1);
    g.add(glow);

    g.updateMatrixWorld(true);
    const target = new THREE.Vector3(0, 0.46, 0.34).applyMatrix4(g.matrixWorld);
    this.boxColliders.push({ minX: px - 0.5, maxX: px + 0.5, minZ: pz - 0.5, maxZ: pz + 0.5 });

    this.tasks.push({
      id,
      scheme: 'generator',
      x: px,
      z: pz,
      target,
      done: false,
      mesh: g,
      lamps,
      glow,
      glowMat,
      progress: 0,
      work: 0,
      phase: rng() * 6.28,
      cellKey: `${cell.i},${cell.j}`,
    });
  }

  // 目标机关：墙面泄漏阀门（长按 E 旋转阀轮，水雾消失）
  _buildValve(id, cell, rng) {
    const maze = this.maze;
    const c = maze.cellCenter(cell.i, cell.j);
    const wallDirs = maze.wallDirs(cell.i, cell.j);
    const [dx, dz] = wallDirs.length ? wallDirs[Math.floor(rng() * wallDirs.length)] : DIRS[Math.floor(rng() * 4)];
    const half = CELL * 0.5;
    const wx = c.x + dx * (half - 0.02);
    const wz = c.z + dz * (half - 0.02);
    const yaw = Math.atan2(-dx, -dz);
    const g = new THREE.Group();
    g.position.set(wx, 0, wz);
    g.rotation.y = yaw;
    this.root.add(g);

    const riser = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.35, 12), this.mats.valveSteel);
    riser.position.set(0, 0.68, 0.06);
    riser.castShadow = true;
    g.add(riser);
    const elbow = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.26, 12), this.mats.valveSteel);
    elbow.rotation.x = Math.PI / 2;
    elbow.position.set(0, 0.96, 0.16);
    g.add(elbow);
    const flange = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.05, 12), this.mats.metalRusty);
    flange.rotation.x = Math.PI / 2;
    flange.position.set(0, 0.96, 0.06);
    g.add(flange);
    const housing = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 0.16), this.mats.metalRusty);
    housing.position.set(0, 0.96, 0.24);
    g.add(housing);

    const wheel = new THREE.Group();
    wheel.position.set(0, 0.96, 0.35);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.026, 8, 22), this.mats.valveRed);
    rim.castShadow = true;
    wheel.add(rim);
    for (let s = 0; s < 3; s++) {
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.03, 0.025), this.mats.valveRed);
      spoke.rotation.z = (s * Math.PI) / 3;
      wheel.add(spoke);
    }
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.05, 12), this.mats.metalDark);
    hub.rotation.x = Math.PI / 2;
    wheel.add(hub);
    g.add(wheel);

    const tag = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.11, 0.012), this.mats.hazard);
    tag.position.set(0, 1.36, 0.09);
    g.add(tag);

    const leakMat = new THREE.SpriteMaterial({
      map: this.assets.glow,
      color: new THREE.Color(0.55, 0.62, 0.66),
      transparent: true,
      opacity: 0.2,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.extraMaterials.push(leakMat);
    const leak = new THREE.Sprite(leakMat);
    leak.position.set(0.06, 1.16, 0.44);
    leak.scale.set(0.42, 0.7, 1);
    g.add(leak);

    const glowMat = new THREE.SpriteMaterial({
      map: this.assets.glow,
      color: new THREE.Color(0.3, 0.5, 0.62),
      transparent: true,
      opacity: 0.18,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.extraMaterials.push(glowMat);
    const glow = new THREE.Sprite(glowMat);
    glow.position.set(0, 0.96, 0.42);
    glow.scale.setScalar(0.7);
    g.add(glow);

    g.updateMatrixWorld(true);
    const target = new THREE.Vector3(0, 0.96, 0.4).applyMatrix4(g.matrixWorld);
    this.tasks.push({
      id,
      scheme: 'valves',
      x: wx,
      z: wz,
      target,
      done: false,
      mesh: g,
      wheel,
      leak,
      leakMat,
      glow,
      glowMat,
      spin: 0,
      work: 0,
      progress: 0,
      phase: rng() * 6.28,
      cellKey: `${cell.i},${cell.j}`,
    });
  }

  _addPickup(type, id, cell, rng) {
    const maze = this.maze;
    const c = maze.cellCenter(cell.i, cell.j);
    const wallDirs = maze.wallDirs(cell.i, cell.j);
    const [dx, dz] = wallDirs.length ? wallDirs[Math.floor(rng() * wallDirs.length)] : DIRS[Math.floor(rng() * 4)];
    const off = 1.06;
    const px = c.x + dx * off;
    const pz = c.z + dz * off;

    // 底座
    if (type === 'fuse') {
      const crate = this._makeBox(rng, 0.5, 0.42, 0.42, 0);
      crate.position.set(px, 0.21, pz);
      crate.rotation.y = rng() * 0.5;
      this.root.add(crate);
      this.boxColliders.push({ minX: px - 0.3, maxX: px + 0.3, minZ: pz - 0.3, maxZ: pz + 0.3 });
    } else {
      const box = this._makeBox(rng, 0.36, 0.26, 0.32, 1);
      box.position.set(px, 0.13, pz);
      box.rotation.y = rng() * 0.6;
      this.root.add(box);
      this.boxColliders.push({ minX: px - 0.22, maxX: px + 0.22, minZ: pz - 0.22, maxZ: pz + 0.22 });
    }

    const baseY = type === 'fuse' ? 0.42 + 0.2 : 0.26 + 0.155;
    const mesh = new THREE.Group();
    if (type === 'fuse') {
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.15, 18), this.mats.fuseCeramic);
      body.castShadow = true;
      mesh.add(body);
      for (const sy of [-0.083, 0.083]) {
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.032, 18), this.mats.fuseBrass);
        cap.position.y = sy;
        mesh.add(cap);
      }
      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.0525, 0.0525, 0.036, 18), this.mats.fuseBand);
      mesh.add(band);
      mesh.scale.setScalar(1.25);
    } else if (type === 'bottle') {
      // 噪音诱饵：空铁罐 / 玻璃瓶
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.15, 14), this.mats.canBody);
      body.castShadow = true;
      mesh.add(body);
      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.0505, 0.0505, 0.055, 14), this.mats.canBand);
      mesh.add(band);
      const top = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.048, 0.014, 14), this.mats.pushBar);
      top.position.y = 0.08;
      mesh.add(top);
      mesh.scale.setScalar(1.1);
    } else if (type === 'almond') {
      // 杏仁水：小纸盒
      const carton = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.17, 0.075), this.mats.almondCarton);
      carton.castShadow = true;
      mesh.add(carton);
      const band = new THREE.Mesh(new THREE.BoxGeometry(0.112, 0.062, 0.077), this.mats.almondBand);
      band.position.y = 0.012;
      mesh.add(band);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.02, 10), this.mats.pushBar);
      cap.position.set(0.028, 0.095, 0);
      mesh.add(cap);
    } else if (type === 'tape') {
      // 磁带：VHS 录像带
      const shell = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.038, 0.12), this.mats.tapeBody);
      shell.castShadow = true;
      mesh.add(shell);
      const label = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.004, 0.075), this.mats.tapeLabel);
      label.position.y = 0.021;
      mesh.add(label);
      for (const sx of [-0.065, 0.065]) {
        const reel = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.006, 12), this.mats.lockerDark);
        reel.position.set(sx, 0.021, 0.012);
        mesh.add(reel);
      }
      mesh.rotation.x = 0.18;
    } else {
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.12, 18), [this.mats.battery, this.mats.copper, this.mats.copper]);
      body.castShadow = true;
      mesh.add(body);
      const nub = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.018, 12), this.mats.copper);
      nub.position.y = 0.069;
      mesh.add(nub);
    }
    mesh.position.set(px, baseY, pz);
    this.root.add(mesh);

    const glowCfg =
      type === 'fuse'
        ? { color: new THREE.Color(0.72, 0.46, 0.18), opacity: 0.34, scale: 0.62 }
        : type === 'bottle'
          ? { color: new THREE.Color(0.72, 0.42, 0.24), opacity: 0.26, scale: 0.44 }
          : type === 'almond'
            ? { color: new THREE.Color(0.55, 0.72, 0.8), opacity: 0.3, scale: 0.5 }
            : type === 'tape'
              ? { color: new THREE.Color(0.62, 0.48, 0.78), opacity: 0.32, scale: 0.48 }
              : { color: new THREE.Color(0.34, 0.5, 0.8), opacity: 0.24, scale: 0.42 };
    const glowMat = new THREE.SpriteMaterial({
      map: this.assets.glow,
      color: glowCfg.color,
      transparent: true,
      opacity: glowCfg.opacity,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: true,
    });
    this.extraMaterials.push(glowMat);
    const glow = new THREE.Sprite(glowMat);
    glow.scale.setScalar(glowCfg.scale);
    glow.position.set(px, baseY + 0.02, pz);
    this.root.add(glow);

    const item = {
      type,
      id,
      mesh,
      glow,
      glowMat,
      baseY,
      x: px,
      z: pz,
      target: new THREE.Vector3(px, baseY, pz),
      collected: false,
      phase: rng() * 6.28,
      cellKey: `${cell.i},${cell.j}`,
    };
    mesh.userData.item = item;
    this.items.push(item);
    return item;
  }

  // -------------------------------------------------------------------------
  // 可阅读便条
  // -------------------------------------------------------------------------

  _buildNotes() {
    const maze = this.maze;
    const rng = maze.rng;
    if (!maze.notes || !maze.notes.length) return;
    const noteMat = new THREE.MeshStandardMaterial({
      map: this.noteTex,
      roughness: 0.9,
      metalness: 0,
      side: THREE.DoubleSide,
      emissive: 0x2a2316,
      emissiveIntensity: 0.55,
    });
    this.extraMaterials.push(noteMat);
    const geo = new THREE.PlaneGeometry(0.26, 0.345);
    maze.notes.forEach((cell, id) => {
      const c = maze.cellCenter(cell.i, cell.j);
      const wallDirs = maze.wallDirs(cell.i, cell.j);
      const [dx, dz] = wallDirs.length ? wallDirs[Math.floor(rng() * wallDirs.length)] : DIRS[Math.floor(rng() * 4)];
      const off = 1.02;
      const px = c.x + dx * off + (rng() - 0.5) * 0.22;
      const pz = c.z + dz * off + (rng() - 0.5) * 0.22;
      const g = new THREE.Group();
      g.position.set(px, 0.013 + id * 0.0004, pz);
      g.rotation.y = rng() * Math.PI * 2;
      const sheet = new THREE.Mesh(geo, noteMat);
      sheet.rotation.x = -Math.PI / 2;
      sheet.receiveShadow = true;
      g.add(sheet);
      const sheet2 = new THREE.Mesh(geo, noteMat);
      sheet2.rotation.x = -Math.PI / 2;
      sheet2.rotation.z = 0.24;
      sheet2.position.set(0.09, 0.0006, 0.07);
      g.add(sheet2);
      this.root.add(g);
      const glowMat = new THREE.SpriteMaterial({
        map: this.assets.glow,
        color: new THREE.Color(0.52, 0.47, 0.32),
        transparent: true,
        opacity: 0.22,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      this.extraMaterials.push(glowMat);
      const glow = new THREE.Sprite(glowMat);
      glow.scale.setScalar(0.46);
      glow.position.set(px, 0.24, pz);
      this.root.add(glow);
      this.notes.push({
        id,
        mesh: g,
        glow,
        glowMat,
        x: px,
        z: pz,
        target: new THREE.Vector3(px, 0.1, pz),
        collected: false,
        phase: rng() * 6.28,
      });
    });
  }

  collectNote(note) {
    if (!note || note.collected) return;
    note.collected = true;
    if (note.mesh.parent) note.mesh.parent.remove(note.mesh);
    if (note.glow.parent) note.glow.parent.remove(note.glow);
  }

  // -------------------------------------------------------------------------
  // 墙面涂鸦贴花
  // -------------------------------------------------------------------------

  _buildDecals() {
    const maze = this.maze;
    const rng = maze.rng;
    const decals = this.assets.decals;
    if (!decals || !decals.length) return;
    const mats = decals.map((d) => {
      const mat = new THREE.MeshStandardMaterial({
        map: d.tex,
        transparent: true,
        opacity: 0.84,
        depthWrite: false,
        roughness: 0.95,
        metalness: 0,
        polygonOffset: true,
        polygonOffsetFactor: -4,
        polygonOffsetUnits: -4,
      });
      this.extraMaterials.push(mat);
      return mat;
    });
    const cells = maze.decorCells.filter((c) => !this.occupiedCells.has(`${c[0]},${c[1]}`));
    for (let i = cells.length - 1; i > 0; i--) {
      const k = Math.floor(rng() * (i + 1));
      [cells[i], cells[k]] = [cells[k], cells[i]];
    }
    const target = Math.min(20, Math.max(8, Math.floor(cells.length * 0.42)));
    let placed = 0;
    let guard = 0;
    let lastIdx = -1;
    for (const cell of cells) {
      if (placed >= target || guard++ > 140) break;
      const wallDirs = maze.wallDirs(cell[0], cell[1]);
      if (!wallDirs.length) continue;
      const [dx, dz] = wallDirs[Math.floor(rng() * wallDirs.length)];
      let idx = Math.floor(rng() * decals.length);
      if (idx === lastIdx) idx = (idx + 1) % decals.length;
      lastIdx = idx;
      const d = decals[idx];
      const w = 0.88 + rng() * 0.5;
      const h = w / (d.aspect || 2);
      const c = maze.cellCenter(cell[0], cell[1]);
      const half = CELL * 0.5;
      const tx = -dz;
      const tz = dx;
      const slide = (rng() - 0.5) * Math.max(0, CELL - w - 0.35);
      const faceX = c.x + dx * half;
      const faceZ = c.z + dz * half;
      const px = faceX + tx * slide - dx * 0.016;
      const pz = faceZ + tz * slide - dz * 0.016;
      const py = 1.12 + rng() * 0.62;
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mats[idx]);
      mesh.position.set(px, py, pz);
      mesh.rotation.y = Math.atan2(-dx, -dz);
      mesh.renderOrder = 2;
      this.root.add(mesh);
      placed++;
    }
    this.decalCount = placed;
  }

  // -------------------------------------------------------------------------
  // 出口：双开铁门、EXIT 灯牌、保险丝配电盒
  // -------------------------------------------------------------------------

  _buildExit() {
    const maze = this.maze;
    const cell = maze.exit;
    const c = maze.cellCenter(cell.i, cell.j);
    const wallDirs = maze.wallDirs(cell.i, cell.j);
    const [dx, dz] = wallDirs.length ? wallDirs[0] : DIRS[Math.floor(maze.rng() * 4)];
    const bx = c.x + dx * (CELL * 0.5);
    const bz = c.z + dz * (CELL * 0.5);
    const yaw = Math.atan2(-dx, -dz);

    const g = new THREE.Group();
    g.position.set(bx, 0, bz);
    g.rotation.y = yaw;
    this.root.add(g);

    // 门框
    const jambGeoL = new THREE.BoxGeometry(0.14, 2.34, 0.16);
    const jambL = new THREE.Mesh(jambGeoL, this.mats.doorFrame);
    jambL.position.set(-0.77, 1.17, 0.05);
    jambL.castShadow = true;
    g.add(jambL);
    const jambR = new THREE.Mesh(jambGeoL, this.mats.doorFrame);
    jambR.position.set(0.77, 1.17, 0.05);
    jambR.castShadow = true;
    g.add(jambR);
    const header = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.16, 0.18), this.mats.doorFrame);
    header.position.set(0, 2.4, 0.05);
    header.castShadow = true;
    g.add(header);
    const sill = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.035, 0.2), this.mats.pushBar);
    sill.position.set(0, 0.018, 0.06);
    g.add(sill);

    // 门后透出的光（开门时点亮）
    const glowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.0, 0.0, 0.0) });
    this.extraMaterials.push(glowMat);
    const glowPlane = new THREE.Mesh(new THREE.PlaneGeometry(1.38, 2.18), glowMat);
    glowPlane.position.set(0, 1.09, 0.018);
    g.add(glowPlane);

    // 双开门扇：以合页为轴，向走廊侧打开
    const leafW = 0.68;
    const leafH = 2.24;
    const makeLeaf = (side) => {
      const pivot = new THREE.Group();
      pivot.position.set(side * 0.7, 0, 0.055);
      const leaf = new THREE.Mesh(new THREE.BoxGeometry(leafW, leafH, 0.055), this.mats.door);
      leaf.position.set(-side * leafW * 0.5, leafH * 0.5 + 0.03, 0);
      leaf.castShadow = true;
      leaf.receiveShadow = true;
      pivot.add(leaf);
      // 推杆
      const bar = new THREE.Mesh(new THREE.BoxGeometry(leafW * 0.82, 0.055, 0.045), this.mats.pushBar);
      bar.position.set(-side * leafW * 0.5, 1.08, 0.09);
      pivot.add(bar);
      for (const bx2 of [-0.22, 0.22]) {
        const mount = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.08, 0.05), this.mats.metalDark);
        mount.position.set(-side * (leafW * 0.5 + bx2), 1.08, 0.075);
        pivot.add(mount);
      }
      // 底部防踢板
      const kick = new THREE.Mesh(new THREE.BoxGeometry(leafW * 0.9, 0.22, 0.014), this.mats.pushBar);
      kick.position.set(-side * leafW * 0.5, 0.16, 0.086);
      pivot.add(kick);
      return pivot;
    };
    const leftPivot = makeLeaf(-1);
    const rightPivot = makeLeaf(1);
    g.add(leftPivot, rightPivot);

    // EXIT 灯牌
    const housing = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.3, 0.11), this.mats.exitHousing);
    housing.position.set(0, 2.69, 0.06);
    g.add(housing);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.25), this.mats.exitSign);
    sign.position.set(0, 2.69, 0.118);
    g.add(sign);

    // 配电盒
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.52, 0.12), this.mats.fuseBox);
    box.position.set(1.08, 1.38, 0.06);
    box.castShadow = true;
    g.add(box);
    const inner = new THREE.Mesh(new THREE.BoxGeometry(0.31, 0.42, 0.02), this.mats.socketBase);
    inner.position.set(1.08, 1.38, 0.125);
    g.add(inner);
    // 线管
    const pipe = new THREE.Mesh(new THREE.BoxGeometry(0.045, 1.1, 0.045), this.mats.doorFrame);
    pipe.position.set(1.08, 2.15, 0.045);
    g.add(pipe);
    const elbow = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.045, 0.45), this.mats.doorFrame);
    elbow.position.set(1.08, 2.69, -0.09);
    g.add(elbow);

    const sockets = [];
    const socketGeo = new THREE.CylinderGeometry(0.042, 0.042, 0.035, 14);
    socketGeo.rotateX(Math.PI / 2);
    const ringGeo = new THREE.TorusGeometry(0.05, 0.011, 8, 18);
    for (let s = 0; s < 3; s++) {
      const sx = 1.08 + (s - 1) * 0.1;
      const base = new THREE.Mesh(socketGeo, this.mats.socketBase);
      base.position.set(sx, 1.42, 0.14);
      g.add(base);
      const ringMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.35, 0.1, 0.03) });
      this.extraMaterials.push(ringMat);
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.set(sx, 1.42, 0.158);
      g.add(ring);
      sockets.push(ringMat);
    }
    // 面板标签
    const label = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.045, 0.006), this.mats.paper);
    label.position.set(1.08, 1.6, 0.14);
    g.add(label);

    // 红色出口氛围灯 + 开门后的暖白强光
    const redLight = new THREE.PointLight(COLORS.exitRed, 3.2, 6.5, 2);
    redLight.position.set(0.25, 2.45, 0.95);
    g.add(redLight);
    const whiteLight = new THREE.PointLight(0xfff2d2, 0, 16, 2);
    whiteLight.position.set(0, 1.5, 0.9);
    g.add(whiteLight);

    g.updateMatrixWorld(true);
    const interactPos = new THREE.Vector3(0, 1.25, 0.62).applyMatrix4(g.matrixWorld);

    this.exit = {
      group: g,
      cell: { i: cell.i, j: cell.j },
      x: bx,
      z: bz,
      interactPos,
      leftPivot,
      rightPivot,
      sockets,
      glowMat,
      signMat: this.mats.exitSign,
      redLight,
      whiteLight,
      opening: false,
      openProgress: 0,
      baseRed: 3.2,
    };
  }

  _buildPuddles() {
    const maze = this.maze;
    const rng = maze.rng;
    const cells = maze.decorCells.slice();
    for (let i = cells.length - 1; i > 0; i--) {
      const k = Math.floor(rng() * (i + 1));
      [cells[i], cells[k]] = [cells[k], cells[i]];
    }
    const geo = new THREE.PlaneGeometry(1.7, 1.25);
    geo.rotateX(-Math.PI / 2);
    let n = 0;
    for (const cell of cells) {
      if (n >= 9) break;
      const c = maze.cellCenter(cell[0], cell[1]);
      const mesh = new THREE.Mesh(geo, this.mats.puddle);
      mesh.position.set(c.x + (rng() - 0.5) * 0.5, 0.011 + n * 0.0004, c.z + (rng() - 0.5) * 0.5);
      mesh.rotation.y = rng() * Math.PI * 2;
      const sc = 0.7 + rng() * 0.55;
      mesh.scale.set(sc, 1, sc * (0.8 + rng() * 0.3));
      mesh.renderOrder = 2;
      this.root.add(mesh);
      n++;
    }
  }

  _buildDust() {
    const count = 420;
    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = Math.random() * 2.8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 14;
      seeds[i] = Math.random() * 100;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      map: this.assets.dust,
      color: 0xffe6b4,
      size: 0.032,
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });
    this.extraMaterials.push(mat);
    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    points.renderOrder = 3;
    this.root.add(points);
    this.dust = { points, positions, seeds, count, size: 14 };
  }

  // =========================================================================
  // 运行时更新与交互
  // =========================================================================

  update(dt, time, playerPos, opts = {}) {
    this.clock = time;
    const entityPos = opts.entityPos || null;
    const entityHunting = !!opts.entityHunting;
    const inTitle = !!opts.title;

    this.eventWeight = damp(this.eventWeight, this.eventActive ? 1 : 0, 3, dt);
    this._updateFixtureLights(dt, time, playerPos, entityPos, entityHunting);
    if (this.animateScenery) this.animateScenery(time, this.eventWeight);

    // 拾取物浮动与光晕
    for (const it of this.items) {
      if (it.collected) continue;
      it.mesh.rotation.y += dt * 1.15;
      it.mesh.position.y = it.baseY + Math.sin(time * 1.9 + it.phase) * 0.035;
      const baseGlow = it.type === 'fuse' ? 0.52 : it.type === 'tape' ? 0.4 : 0.32;
      it.glowMat.opacity = baseGlow + Math.sin(time * 2.7 + it.phase) * 0.14;
      it.glow.position.y = it.mesh.position.y + 0.02;
    }

    // 储物柜门开合与指示灯
    for (const lk of this.lockers) {
      const targetAngle = lk.occupied ? -1.15 : 0;
      lk.doorAngle = damp(lk.doorAngle, targetAngle, 12, dt);
      if (lk.door) lk.door.rotation.y = lk.doorAngle;
      lk.glowMat.opacity = (lk.occupied ? 0.14 : 0.24) + Math.sin(time * 2.2 + lk.id * 1.7) * 0.07;
      lk.glowMat.color.setRGB(lk.occupied ? 0.4 : 0.42, lk.occupied ? 0.7 : 0.62, lk.occupied ? 0.45 : 0.48);
    }

    // 便条光晕呼吸
    for (const nt of this.notes) {
      if (nt.collected) continue;
      nt.glowMat.opacity = 0.18 + Math.sin(time * 2.1 + nt.phase) * 0.07;
    }

    // 目标机关（发电机 / 阀门）
    for (const task of this.tasks) {
      if (task.done) continue;
      if (task.scheme === 'generator') {
        const pulse = 0.5 + 0.5 * Math.sin(time * 3.0 + task.phase);
        task.glowMat.opacity = 0.18 + pulse * 0.12 + task.work * 0.18;
        for (let i = 0; i < task.lamps.length; i++) {
          const lit = task.progress > (i + 0.5) / 3;
          if (lit) task.lamps[i].color.setRGB(2.3, 1.3, 0.24);
          else task.lamps[i].color.setRGB(0.34 + task.work * 0.3, 0.07, 0.03);
        }
        task.mesh.position.y = task.work > 0.01 ? Math.sin(time * 44 + task.phase) * 0.011 : damp(task.mesh.position.y, 0, 12, dt);
        if (task.work <= 0.01) task.progress = Math.max(0, task.progress - dt * 2.5);
        task.work = Math.max(0, task.work - dt * 4);
      } else if (task.scheme === 'valves') {
        const pulse = 0.5 + 0.5 * Math.sin(time * 2.3 + task.phase);
        task.glowMat.opacity = 0.13 + pulse * 0.09 + task.work * 0.14;
        task.leakMat.opacity = 0.15 + pulse * 0.11 + Math.sin(time * 17 + task.phase) * 0.03;
        task.leak.scale.set(0.38 + pulse * 0.1, 0.62 + pulse * 0.18, 1);
        if (task.spin > 0.01) {
          task.wheel.rotation.z -= dt * 2.8 * task.spin;
          task.spin = Math.max(0, task.spin - dt * 1.6);
        }
        task.work = Math.max(0, task.work - dt * 4);
      }
    }

    // CR T 屏幕闪烁
    for (const mo of this.monitorMats) {
      const f = 0.86 + 0.14 * Math.sin(time * 11 + mo.phase) + (Math.random() < 0.015 ? -0.35 : 0);
      mo.mat.color.copy(mo.base).multiplyScalar(Math.max(0.2, f));
    }

    // 出口
    if (this.exit) {
      const ex = this.exit;
      ex.interactPos.set(0, 1.25, 0.62).applyMatrix4(ex.group.matrixWorld);
      if (!inTitle) {
        ex.redLight.intensity = ex.baseRed * (0.88 + 0.12 * Math.sin(time * 9.3)) * (Math.sin(time * 37) > 0.94 ? 0.4 : 1);
      }
      if (ex.opening) {
        ex.openProgress = Math.min(1, ex.openProgress + dt * 0.6);
        const e = easeInOutCubic(ex.openProgress);
        ex.leftPivot.rotation.y = -e * 1.72;
        ex.rightPivot.rotation.y = e * 1.72;
        const glow = e * (1.0 + 0.12 * Math.sin(time * 5));
        ex.glowMat.color.setRGB(1.95 * glow, 1.76 * glow, 1.42 * glow);
        ex.whiteLight.intensity = e * 9;
        ex.redLight.intensity = ex.baseRed * (1 - e) + 3 * e;
      }
    }

    // 尘埃：围绕玩家漂移并循环
    if (this.dust && playerPos) {
      const d = this.dust;
      const half = d.size * 0.5;
      const pos = d.positions;
      for (let i = 0; i < d.count; i++) {
        const ix = i * 3;
        const sd = d.seeds[i];
        pos[ix] += Math.sin(time * 0.35 + sd) * dt * 0.05;
        pos[ix + 1] += Math.cos(time * 0.27 + sd * 1.7) * dt * 0.035 + dt * 0.008 * Math.sin(sd);
        pos[ix + 2] += Math.cos(time * 0.31 + sd * 0.7) * dt * 0.05;
        // 相对玩家循环包裹
        let rx = pos[ix] - playerPos.x;
        let ry = pos[ix + 1] - (playerPos.y - 0.2);
        let rz = pos[ix + 2] - playerPos.z;
        if (rx > half) pos[ix] -= d.size;
        else if (rx < -half) pos[ix] += d.size;
        if (rz > half) pos[ix + 2] -= d.size;
        else if (rz < -half) pos[ix + 2] += d.size;
        if (ry < 0.15) pos[ix + 1] += 2.7;
        else if (ry > 2.85) pos[ix + 1] -= 2.7;
      }
      d.points.geometry.attributes.position.needsUpdate = true;
      d.points.visible = !opts.hideDust;
    }
  }

  // 玩家与场景的圆形碰撞（墙体格 + 柱子 + 道具 AABB）
  collides(x, z, r) {
    if (!this.maze) return true;
    const maze = this.maze;
    const minI = Math.floor((x - r) / CELL);
    const maxI = Math.floor((x + r) / CELL);
    const minJ = Math.floor((z - r) / CELL);
    const maxJ = Math.floor((z + r) / CELL);
    for (let j = minJ; j <= maxJ; j++) {
      for (let i = minI; i <= maxI; i++) {
        if (!maze.isWall(i, j)) continue;
        const x0 = i * CELL;
        const z0 = j * CELL;
        const cx = clamp(x, x0, x0 + CELL);
        const cz = clamp(z, z0, z0 + CELL);
        const dx = x - cx;
        const dz = z - cz;
        if (dx * dx + dz * dz < r * r) return true;
      }
    }
    for (const p of this.circleColliders) {
      const dx = x - p.x;
      const dz = z - p.z;
      const rr = r + p.r;
      if (dx * dx + dz * dz < rr * rr) return true;
    }
    for (const b of this.boxColliders) {
      const cx = clamp(x, b.minX, b.maxX);
      const cz = clamp(z, b.minZ, b.maxZ);
      const dx = x - cx;
      const dz = z - cz;
      if (dx * dx + dz * dz < r * r) return true;
    }
    return false;
  }

  collectItem(item) {
    if (!item || item.collected) return;
    item.collected = true;
    if (item.mesh.parent) item.mesh.parent.remove(item.mesh);
    if (item.glow.parent) item.glow.parent.remove(item.glow);
  }

  completeTask(task) {
    if (!task || task.done) return;
    task.done = true;
    if (task.scheme === 'fuses') {
      if (task.item) this.collectItem(task.item);
    } else if (task.scheme === 'generator') {
      if (task.lamps) for (const lm of task.lamps) lm.color.setRGB(0.25, 2.5, 0.85);
      if (task.glowMat) {
        task.glowMat.color.setRGB(0.28, 0.85, 0.45);
        task.glowMat.opacity = 0.28;
      }
      task.work = 0;
      task.progress = 1;
    } else if (task.scheme === 'valves') {
      if (task.leak) task.leak.visible = false;
      if (task.glowMat) {
        task.glowMat.color.setRGB(0.28, 0.85, 0.45);
        task.glowMat.opacity = 0.2;
      }
      task.spin = 0;
      task.work = 0;
    }
  }

  installFuse() {
    this.fusesInstalled = Math.min(3, this.fusesInstalled + 1);
    if (!this.exit) return;
    const idx = this.fusesInstalled - 1;
    if (this.exit.sockets[idx]) {
      this.exit.sockets[idx].color.setRGB(0.25, 3.0, 0.85);
    }
  }

  openExit() {
    if (!this.exit) return;
    this.exit.opening = true;
  }
}

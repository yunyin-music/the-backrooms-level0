// 后室迷宫：生成、寻路、视线与物品/道具选址

import { CELL, WALL_H, GRID } from './config.js';
import { getLevel } from './levels.js';
import { mulberry32, clamp } from './rng.js';

const DIRS = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
];

export const SCHEMES = ['fuses', 'generator', 'valves'];
export const ENTITY_VARIANTS = ['smiler', 'mimic', 'crawler'];
// 三个主题房间：每个房间承担一个目标点，并提供可辨认的地标
export const ROOM_THEMES = [
  { id: 'office', cn: '办公区', en: 'OFFICE // B-07' },
  { id: 'pool', cn: '泳池房', en: 'POOL // DRAINED' },
  { id: 'storage', cn: '仓储区', en: 'STORAGE // C-12' },
];
let forcedScheme = null;

// 调试/自动化测试可强制指定目标方案（仅 debug 模式调用）
export function setForcedScheme(s) {
  forcedScheme = SCHEMES.includes(s) ? s : null;
}

export class Maze {
  constructor(seed, levelId = 0) {
    this.level = getLevel(levelId);
    this.seed = seed >>> 0 || 1337;
    this.rng = mulberry32(this.seed);
    this.n = GRID;
    this.grid = new Uint8Array(GRID * GRID).fill(1); // 1 = 墙体, 0 = 可通行
    this.rooms = [];
    this.pillars = []; // { x, z, cellKey }
    this.pillarCells = new Set();
    this.start = { i: 1, j: GRID - 2 };
    this.dist = null;
    this.generate();
  }

  idx(i, j) {
    return j * GRID + i;
  }

  inBounds(i, j) {
    return i >= 0 && j >= 0 && i < GRID && j < GRID;
  }

  isWall(i, j) {
    if (!this.inBounds(i, j)) return true;
    return this.grid[j * GRID + i] === 1;
  }

  isOpen(i, j) {
    return !this.isWall(i, j);
  }

  carve(i, j) {
    if (this.inBounds(i, j)) this.grid[j * GRID + i] = 0;
  }

  cellCenter(i, j) {
    return { x: i * CELL + CELL * 0.5, z: j * CELL + CELL * 0.5 };
  }

  worldToCell(x, z) {
    return { i: clamp(Math.floor(x / CELL), 0, GRID - 1), j: clamp(Math.floor(z / CELL), 0, GRID - 1) };
  }

  neighbors(i, j) {
    const out = [];
    for (const [di, dj] of DIRS) {
      if (this.isOpen(i + di, j + dj)) out.push([i + di, j + dj]);
    }
    return out;
  }

  generate() {
    const rng = this.rng;
    const N = GRID;

    // 1. 在奇数坐标晶格上做随机深度优先搜索
    const startI = this.start.i;
    const startJ = this.start.j;
    const visited = new Set();
    const stack = [[startI, startJ]];
    visited.add(this.idx(startI, startJ));
    this.carve(startI, startJ);
    while (stack.length) {
      const [ci, cj] = stack[stack.length - 1];
      const options = [];
      for (const [di, dj] of DIRS) {
        const ni = ci + di * 2;
        const nj = cj + dj * 2;
        if (ni < 1 || nj < 1 || ni > N - 2 || nj > N - 2) continue;
        if (visited.has(this.idx(ni, nj))) continue;
        options.push([ni, nj, ci + di, cj + dj]);
      }
      if (!options.length) {
        stack.pop();
        continue;
      }
      const pick = options[Math.floor(rng() * options.length)];
      this.carve(pick[2], pick[3]);
      this.carve(pick[0], pick[1]);
      visited.add(this.idx(pick[0], pick[1]));
      stack.push([pick[0], pick[1]]);
    }

    // 2. 打通部分隔墙形成环路，避免纯树状死胡同
    for (let j = 1; j < N - 1; j++) {
      for (let i = 1; i < N - 1; i++) {
        if (!this.isWall(i, j)) continue;
        const horizontal = (i % 2 === 0 && j % 2 === 1);
        const vertical = (i % 2 === 1 && j % 2 === 0);
        if (horizontal && this.isOpen(i - 1, j) && this.isOpen(i + 1, j) && rng() < 0.11) this.carve(i, j);
        if (vertical && this.isOpen(i, j - 1) && this.isOpen(i, j + 1) && rng() < 0.11) this.carve(i, j);
      }
    }

    // 车库有贯通的车道，泳池有相连的水厅，管道以狭长的检修通道为主。
    if (this.level.id === 1) {
      for (let i = 1; i < N - 1; i++) {
        for (const j of [5, 13, 21]) {
          this.carve(i, j);
          this.carve(i, j + 1);
        }
        this.carve(1, i);
        this.carve(17, i);
      }
    } else if (this.level.id === 2) {
      for (const x of [3, 11, 19]) {
        for (const z of [5, 15, 21]) {
          for (let i = x - 2; i <= x + 2; i++)
            for (let j = z - 1; j <= z + 1; j++) this.carve(i, j);
        }
      }
      for (let i = 1; i < N - 1; i++) this.carve(i, 21);
    } else if (this.level.id === 3) {
      // 两条检修支线，减少兜圈的距离
      for (let i = 1; i < N - 1; i++) this.carve(i, i < 12 ? 17 : 7);
    }

    // 3. 开辟 5x5 的办公大厅（带四根承重柱），制造开阔空间与地标
    const roomCenters = [];
    let guard = 0;
    while (roomCenters.length < 3 && guard++ < 200) {
      const ci = 3 + Math.floor(rng() * ((N - 7) / 2 + 1)) * 2; // 3..21 奇数
      const cj = 3 + Math.floor(rng() * ((N - 7) / 2 + 1)) * 2;
      const dStart = Math.abs(ci - startI) + Math.abs(cj - startJ);
      if (dStart < 12) continue;
      if (roomCenters.some(([a, b]) => Math.abs(a - ci) + Math.abs(b - cj) < 8)) continue;
      roomCenters.push([ci, cj]);
    }
    for (const [ci, cj] of roomCenters) {
      const room = { ci, cj, cells: [] };
      for (let dj = -2; dj <= 2; dj++) {
        for (let di = -2; di <= 2; di++) {
          this.carve(ci + di, cj + dj);
          room.cells.push([ci + di, cj + dj]);
        }
      }
      for (const [pi, pj] of [
        [ci - 1, cj - 1],
        [ci + 1, cj - 1],
        [ci - 1, cj + 1],
        [ci + 1, cj + 1],
      ]) {
        const c = this.cellCenter(pi, pj);
        this.pillars.push({ x: c.x, z: c.z, cellKey: `${pi},${pj}` });
        this.pillarCells.add(`${pi},${pj}`);
      }
      this.rooms.push(room);
    }
    // 给三个房间分配主题（随机顺序），并建立格子 → 主题的映射
    const themeOrder = this.level.zones
      ? this.level.zones.map((cn, i) => ({
          cn, id: this.level.prefix + i,
          en: this.level.prefix + '–' + 'ABC'[i] + ' // 0' + (i + 1),
        }))
      : ROOM_THEMES.map((t) => ({ ...t }));
    for (let i = themeOrder.length - 1; i > 0; i--) {
      const k = Math.floor(rng() * (i + 1));
      [themeOrder[i], themeOrder[k]] = [themeOrder[k], themeOrder[i]];
    }
    this.roomByCell = new Map();
    this.rooms.forEach((room, idx) => {
      room.theme = themeOrder[idx % themeOrder.length].id;
      room.themeInfo = themeOrder[idx % themeOrder.length];
      for (const [ci, cj] of room.cells) this.roomByCell.set(`${ci},${cj}`, room.theme);
    });

    // 4. 计算从出生点出发的 BFS 距离
    this.dist = this.bfs(this.start.i, this.start.j);
    let maxD = 0;
    const openCells = [];
    for (let j = 1; j < N - 1; j++) {
      for (let i = 1; i < N - 1; i++) {
        if (!this.isOpen(i, j)) continue;
        const d = this.dist[this.idx(i, j)];
        if (d === 255) continue;
        openCells.push([i, j, d]);
        if (d > maxD) maxD = d;
      }
    }

    // 5. 出口：离出生点最远的可达格子
    let exit = openCells[0];
    for (const c of openCells) if (c[2] > exit[2]) exit = c;
    this.exit = { i: exit[0], j: exit[1] };
    this.maxDist = maxD;

    const taken = new Set([`${this.start.i},${this.start.j}`, `${this.exit.i},${this.exit.j}`]);
    const usable = (c, minD, maxD2) =>
      c[2] >= minD && c[2] <= maxD2 && !this.pillarCells.has(`${c[0]},${c[1]}`) && !taken.has(`${c[0]},${c[1]}`);
    // 兼容数组 [i, j, ...] 与对象 { i, j } 两种格子表示
    const cellDist = (a, b) => {
      const ax = Array.isArray(a) ? a[0] : a.i;
      const ay = Array.isArray(a) ? a[1] : a.j;
      const bx = Array.isArray(b) ? b[0] : b.i;
      const by = Array.isArray(b) ? b[1] : b.j;
      return Math.hypot((ax - bx) * CELL, (ay - by) * CELL);
    };

    // 6. 三个目标点：每个主题房间一处，优先选择靠中心且贴墙的格子（阀门/发电机需要墙面）
    this.fuses = [];
    for (const room of this.rooms) {
      let best = null;
      const cands = room.cells
        .filter(([i, j]) => {
          if (!this.isOpen(i, j)) return false;
          if (this.pillarCells.has(`${i},${j}`)) return false;
          if (taken.has(`${i},${j}`)) return false;
          return this.wallDirs(i, j).length > 0;
        })
        .map(([i, j]) => ({ i, j, d: Math.abs(i - room.ci) + Math.abs(j - room.cj) }))
        .sort((a, b) => a.d - b.d || rng() - 0.5);
      if (cands.length) best = [cands[0].i, cands[0].j];
      if (!best) {
        for (let i = room.ci - 2; i <= room.ci + 2 && !best; i++) {
          for (let j = room.cj - 2; j <= room.cj + 2 && !best; j++) {
            if (!this.isOpen(i, j) || this.pillarCells.has(`${i},${j}`) || taken.has(`${i},${j}`)) continue;
            best = [i, j];
          }
        }
      }
      if (!best) {
        const fallback = openCells.find((c) => usable(c, 4, 999)) || openCells[Math.floor(rng() * openCells.length)];
        best = [fallback[0], fallback[1]];
      }
      this.fuses.push({ i: best[0], j: best[1] });
      taken.add(`${best[0]},${best[1]}`);
    }
    // 兜底：如果房间数量不足 3，补齐到 3 个目标
    const bands = [
      [0.22, 0.48],
      [0.4, 0.68],
      [0.58, 0.9],
    ];
    let bandIdx = 0;
    while (this.fuses.length < 3 && bandIdx < bands.length) {
      const [lo, hi] = bands[bandIdx++];
      let best = null;
      let bestScore = -Infinity;
      for (let k = 0; k < 260; k++) {
        const c = openCells[Math.floor(rng() * openCells.length)];
        if (!usable(c, Math.floor(maxD * lo), Math.ceil(maxD * hi))) continue;
        let minSep = Infinity;
        for (const p of [...this.fuses, exit]) minSep = Math.min(minSep, cellDist(c, p));
        const score = minSep + rng() * 6;
        if (score > bestScore) {
          bestScore = score;
          best = c;
        }
      }
      if (!best) {
        best = openCells.find((c) => usable(c, 4, 999)) || openCells[Math.floor(rng() * openCells.length)];
      }
      this.fuses.push({ i: best[0], j: best[1] });
      taken.add(`${best[0]},${best[1]}`);
    }

    // 7. 备用电池
    this.batteries = [];
    for (let k = 0; k < 3; k++) {
      let best = null;
      let bestScore = -Infinity;
      for (let t = 0; t < 150; t++) {
        const c = openCells[Math.floor(rng() * openCells.length)];
        if (!usable(c, 5, Math.ceil(maxD * 0.8))) continue;
        let minSep = Infinity;
        for (const p of [...this.fuses, ...this.batteries]) minSep = Math.min(minSep, cellDist(c, p));
        const score = minSep + rng() * 8;
        if (score > bestScore) {
          bestScore = score;
          best = c;
        }
      }
      if (best) {
        this.batteries.push({ i: best[0], j: best[1] });
        taken.add(`${best[0]},${best[1]}`);
      }
    }

    // 7b. 散落的前人便条（可选收集物，不参与通关）
    this.notes = [];
    for (let k = 0; k < 5; k++) {
      let best = null;
      let bestScore = -Infinity;
      for (let t = 0; t < 170; t++) {
        const c = openCells[Math.floor(rng() * openCells.length)];
        if (!usable(c, 3, Math.ceil(maxD * 0.92))) continue;
        let minSep = Infinity;
        for (const p of [...this.fuses, ...this.batteries, ...this.notes]) minSep = Math.min(minSep, cellDist(c, p));
        const score = Math.min(minSep, 24) + rng() * 10 - (minSep < 5 ? 22 : 0);
        if (score > bestScore) {
          bestScore = score;
          best = c;
        }
      }
      if (best) {
        this.notes.push({ i: best[0], j: best[1] });
        taken.add(`${best[0]},${best[1]}`);
      }
    }

    // 7c. 噪音诱饵（空罐/玻璃瓶）：数量较多，沿路补充
    const scatter = (count, minD, maxF, sepBias, targetList, extraMinSep = 0) => {
      for (let k = 0; k < count; k++) {
        let best = null;
        let bestScore = -Infinity;
        for (let t = 0; t < 190; t++) {
          const c = openCells[Math.floor(rng() * openCells.length)];
          if (!usable(c, minD, maxF)) continue;
          let minSep = Infinity;
          for (const p of [...this.fuses, ...this.batteries, ...this.notes, ...this.bottles, ...this.almonds, ...this.tapes]) {
            minSep = Math.min(minSep, cellDist(c, p));
          }
          if (minSep < extraMinSep) continue;
          const score = Math.min(minSep, 26) * sepBias + rng() * 8 - (minSep < 5 ? 20 : 0);
          if (score > bestScore) {
            bestScore = score;
            best = c;
          }
        }
        if (best) {
          targetList.push({ i: best[0], j: best[1] });
          taken.add(`${best[0]},${best[1]}`);
        }
      }
    };
    this.bottles = [];
    this.almonds = [];
    this.tapes = [];
    scatter(5, 3, Math.ceil(maxD * 0.85), 1, this.bottles, 2.5);
    scatter(3, 4, Math.ceil(maxD * 0.9), 1, this.almonds, 3.5);
    // 磁带放在更深的区域，鼓励玩家冒险探索
    scatter(3, Math.max(6, Math.floor(maxD * 0.35)), Math.ceil(maxD * 0.96), 1.15, this.tapes, 4);

    // 7d. 储物柜（躲藏点）：贴墙放置，均匀分散在迷宫中
    this.lockers = [];
    for (let k = 0; k < 8; k++) {
      let best = null;
      let bestScore = -Infinity;
      for (let t = 0; t < 240; t++) {
        const c = openCells[Math.floor(rng() * openCells.length)];
        if (!usable(c, 3, Math.ceil(maxD * 0.92))) continue;
        if (!this.wallDirs(c[0], c[1]).length) continue;
        let minSep = Infinity;
        for (const p of [...this.fuses, ...this.batteries, ...this.notes, ...this.bottles, ...this.almonds, ...this.tapes, ...this.lockers]) {
          minSep = Math.min(minSep, cellDist(c, p));
        }
        const distStart = cellDist(c, this.start);
        const score = Math.min(minSep, 22) + rng() * 8 - (minSep < 6 ? 26 : 0) - (distStart < 6 ? 20 : 0);
        if (score > bestScore) {
          bestScore = score;
          best = c;
        }
      }
      if (best) {
        this.lockers.push({ i: best[0], j: best[1] });
        taken.add(`${best[0]},${best[1]}`);
      }
    }

    // 8. 实体初始位置：处于出生点与出口之间的中远段，且不堵在出口旁
    //    不能刷在目标 / 电池 / 便条 / 道具 / 储物柜格上，并与关键交互点保持安全距离
    const clearOfKeyCells = (c) => {
      const key = `${c[0]},${c[1]}`;
      if (taken.has(key)) return false;
      for (const p of [...this.fuses, ...this.batteries]) {
        if (cellDist(c, p) < 12) return false;
      }
      for (const p of this.notes) {
        if (cellDist(c, p) < 6) return false;
      }
      for (const p of [...this.bottles, ...this.almonds, ...this.tapes]) {
        if (cellDist(c, p) < 5) return false;
      }
      for (const p of this.lockers) {
        if (cellDist(c, p) < 7) return false;
      }
      return true;
    };
    let spawn = null;
    let bestSpawnD = -1;
    for (const c of openCells) {
      const f = c[2] / maxD;
      if (f < 0.32 || f > 0.64) continue;
      const key = `${c[0]},${c[1]}`;
      if (this.pillarCells.has(key) || key === `${this.exit.i},${this.exit.j}`) continue;
      if (!clearOfKeyCells(c)) continue;
      const sepExit = cellDist(c, this.exit);
      if (sepExit < 18) continue;
      const sep = sepExit * 0.6 + rng() * 10;
      if (sep > bestSpawnD) {
        bestSpawnD = sep;
        spawn = c;
      }
    }
    if (!spawn) {
      // 兜底：取离出口足够远的任意可达格（仍避开关键交互点）
      let fbD = -1;
      for (const c of openCells) {
        if (!clearOfKeyCells(c)) continue;
        const d = cellDist(c, this.exit);
        if (d > fbD) {
          fbD = d;
          spawn = c;
        }
      }
    }
    if (!spawn) {
      let fbD = -1;
      for (const c of openCells) {
        const d = cellDist(c, this.exit);
        if (d > fbD) {
          fbD = d;
          spawn = c;
        }
      }
    }
    if (!spawn) spawn = openCells[openCells.length - 1];
    this.entitySpawn = { i: spawn[0], j: spawn[1] };

    // 9. 作为场景装饰的候选空格（不含关键交互点）
    const reserved = new Set(taken);
    reserved.add(`${this.entitySpawn.i},${this.entitySpawn.j}`);
    this.decorCells = openCells.filter((c) => !reserved.has(`${c[0]},${c[1]}`) && !this.pillarCells.has(`${c[0]},${c[1]}`));

    // 10. 目标方案与实体变体（放在所有布局随机之后，不影响已有迷宫内容）
    const sr = rng();
    this.scheme = forcedScheme || this.level.scheme || (sr < 0.4 ? 'fuses' : sr < 0.7 ? 'generator' : 'valves');
    const vr = rng();
    this.entityVariant = vr < 0.4 ? 'smiler' : vr < 0.72 ? 'mimic' : 'crawler';
  }

  // 从起点开始的 BFS 步数（4 邻域）
  bfs(si, sj) {
    const dist = new Uint8Array(GRID * GRID).fill(255);
    if (this.isWall(si, sj)) return dist;
    const q = new Int16Array(GRID * GRID * 2);
    let head = 0;
    let tail = 0;
    q[tail++] = si;
    q[tail++] = sj;
    dist[this.idx(si, sj)] = 0;
    while (head < tail) {
      const ci = q[head++];
      const cj = q[head++];
      const cd = dist[this.idx(ci, cj)];
      for (const [di, dj] of DIRS) {
        const ni = ci + di;
        const nj = cj + dj;
        if (!this.isOpen(ni, nj)) continue;
        const id = this.idx(ni, nj);
        if (dist[id] !== 255) continue;
        dist[id] = cd + 1;
        q[tail++] = ni;
        q[tail++] = nj;
      }
    }
    return dist;
  }

  // 返回从 (si,sj) 到 (ti,tj) 的格子路径（世界坐标点，已做视线拉直）
  findPathPoints(si, sj, ti, tj) {
    if (this.isWall(si, sj) || this.isWall(ti, tj)) return [];
    if (si === ti && sj === tj) {
      const c = this.cellCenter(si, sj);
      return [c];
    }
    const prev = new Int32Array(GRID * GRID).fill(-1);
    const q = [];
    q.push(si, sj);
    let head = 0;
    const startId = this.idx(si, sj);
    const targetId = this.idx(ti, tj);
    prev[startId] = startId;
    let found = false;
    while (head < q.length) {
      const ci = q[head++];
      const cj = q[head++];
      if (this.idx(ci, cj) === targetId) {
        found = true;
        break;
      }
      for (const [di, dj] of DIRS) {
        const ni = ci + di;
        const nj = cj + dj;
        if (!this.isOpen(ni, nj)) continue;
        const id = this.idx(ni, nj);
        if (prev[id] !== -1) continue;
        prev[id] = this.idx(ci, cj);
        q.push(ni, nj);
      }
    }
    if (!found) return [];
    const cells = [];
    let cur = targetId;
    let safety = 0;
    while (cur !== startId && safety++ < GRID * GRID) {
      const ci = cur % GRID;
      const cj = Math.floor(cur / GRID);
      cells.push(this.cellCenter(ci, cj));
      cur = prev[cur];
    }
    cells.push(this.cellCenter(si, sj));
    cells.reverse();

    // 路径拉直：在无墙阻挡的前提下尽量跳向更远的节点
    const out = [];
    let anchor = 0;
    out.push(cells[0]);
    while (anchor < cells.length - 1) {
      let next = anchor + 1;
      for (let k = cells.length - 1; k > anchor + 1; k--) {
        if (this.lineOfSight(cells[anchor].x, cells[anchor].z, cells[k].x, cells[k].z)) {
          next = k;
          break;
        }
      }
      out.push(cells[next]);
      anchor = next;
    }
    return out;
  }

  findPathWorld(from, to) {
    const a = this.worldToCell(from.x, from.z);
    const b = this.worldToCell(to.x, to.z);
    return this.findPathPoints(a.i, a.j, b.i, b.j);
  }

  // 2D 视线检测：沿线段步进采样是否穿过墙体
  lineOfSight(x0, z0, x1, z1) {
    const dx = x1 - x0;
    const dz = z1 - z0;
    const len = Math.hypot(dx, dz);
    if (len < 0.001) return true;
    const steps = Math.max(2, Math.ceil(len / 0.14));
    const inv = 1 / steps;
    for (let s = 1; s < steps; s++) {
      const t = s * inv;
      const x = x0 + dx * t;
      const z = z0 + dz * t;
      const ci = Math.floor(x / CELL);
      const cj = Math.floor(z / CELL);
      if (this.isWall(ci, cj)) return false;
    }
    return true;
  }

  // 检查一个格子附近是否有墙体（用于道具贴墙放置）
  wallDirs(i, j) {
    const out = [];
    for (const [di, dj] of DIRS) {
      if (this.isWall(i + di, j + dj)) out.push([di, dj]);
    }
    return out;
  }
}

export { CELL, WALL_H, GRID, DIRS };

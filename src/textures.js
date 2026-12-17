// 全程序化贴图：墙纸、潮湿地毯、吊顶、灯具、门、涂鸦、道具与特效贴图
// 不依赖任何外部图片资源

import * as THREE from 'three';
import { clamp, hash2, lerp, smoothstep, tileFbm, tileNoise, mulberry32 } from './rng.js';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function finish(canvas, { srgb = true, wrapX = true, wrapY = true, aniso = 8 } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.wrapS = wrapX ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  tex.wrapT = wrapY ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  tex.anisotropy = aniso;
  tex.needsUpdate = true;
  return tex;
}

function atWrap(ctx, w, x, fn) {
  for (const ox of [-w, 0, w]) {
    ctx.save();
    ctx.translate(x + ox, 0);
    fn(ctx);
    ctx.restore();
  }
}

// ---------------------------------------------------------------------------
// 墙纸（三种状态：相对干净 / 受潮水渍 / 发霉）
// ---------------------------------------------------------------------------

function drawWallPattern(ctx, w, h, k) {
  // k 为横向缩放（1 对应 512 宽，0.5 用于 bump 图）
  const step = 64 * k;
  for (let x = 0; x < w; x += step) {
    ctx.fillStyle = 'rgba(255,236,178,0.05)';
    ctx.fillRect(x, 0, step * 0.5, h);
    ctx.fillStyle = 'rgba(55,38,10,0.055)';
    ctx.fillRect(x + step * 0.5, 0, step * 0.5, h);

    ctx.fillStyle = 'rgba(66,46,14,0.2)';
    ctx.fillRect(x, 0, 2.4 * k, h);
    ctx.fillStyle = 'rgba(255,242,196,0.16)';
    ctx.fillRect(x + 2.6 * k, 0, 1.2 * k, h);
    ctx.fillStyle = 'rgba(66,46,14,0.11)';
    ctx.fillRect(x + step * 0.47, 0, 1.2 * k, h);
    ctx.fillRect(x + step * 0.53, 0, 1.2 * k, h);

    const bandIndex = Math.round(x / step);
    for (let y = 64 * k; y < h; y += 128 * k) {
      const cx = x + step * 0.5;
      const cy = y + (bandIndex % 2) * 64 * k;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.strokeStyle = 'rgba(90,64,22,0.2)';
      ctx.lineWidth = 1.8 * k;
      ctx.beginPath();
      ctx.moveTo(0, -14 * k);
      ctx.lineTo(8 * k, 0);
      ctx.lineTo(0, 14 * k);
      ctx.lineTo(-8 * k, 0);
      ctx.closePath();
      ctx.stroke();
      ctx.fillStyle = 'rgba(90,64,22,0.11)';
      ctx.beginPath();
      ctx.arc(0, 0, 3 * k, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(0, -25 * k);
      ctx.lineTo(3 * k, -19 * k);
      ctx.lineTo(-3 * k, -19 * k);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(0, 25 * k);
      ctx.lineTo(3 * k, 19 * k);
      ctx.lineTo(-3 * k, 19 * k);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }
}

function blob(ctx, x, y, r, rgb, alpha, rng) {
  // 不规则多瓣污渍：比单团径向渐变更像渗水/霉斑，边缘带细碎斑点
  const blobs = 10;
  for (let i = 0; i < blobs; i++) {
    const a = rng() * Math.PI * 2;
    const d = rng() * r * 0.72;
    const rr = r * (0.16 + rng() * 0.3);
    const bx = x + Math.cos(a) * d;
    const by = y + Math.sin(a) * d;
    const g = ctx.createRadialGradient(bx, by, 0, bx, by, rr);
    g.addColorStop(0, `rgba(${rgb},${alpha * 0.62})`);
    g.addColorStop(0.55, `rgba(${rgb},${alpha * 0.34})`);
    g.addColorStop(1, `rgba(${rgb},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(bx - rr, by - rr, rr * 2, rr * 2);
  }
  for (let i = 0; i < 16; i++) {
    const a = rng() * Math.PI * 2;
    const d = r * (0.4 + rng() * 0.75);
    ctx.fillStyle = `rgba(${rgb},${alpha * (0.22 + rng() * 0.35)})`;
    ctx.beginPath();
    ctx.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, 0.7 + rng() * 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
}

function waterStreak(ctx, x, y0, y1, width, rng) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, 'rgba(52,36,12,0.0)');
  g.addColorStop(0.1, 'rgba(52,36,12,0.24)');
  g.addColorStop(0.72, 'rgba(60,42,15,0.16)');
  g.addColorStop(1, 'rgba(40,28,10,0.03)');
  ctx.fillStyle = g;
  ctx.beginPath();
  const n = 12;
  ctx.moveTo(x - width * 0.24, y0);
  for (let i = 1; i <= n; i++) {
    const t = i / n;
    const yy = lerp(y0, y1, t);
    const wob = (rng() - 0.5) * width * 0.35;
    ctx.lineTo(x - width * (0.24 + 0.11 * Math.sin(t * 7)) + wob * 0.3, yy);
  }
  for (let i = n; i >= 0; i--) {
    const t = i / n;
    const yy = lerp(y0, y1, t);
    const wob = (rng() - 0.5) * width * 0.35;
    ctx.lineTo(x + width * (0.24 + 0.11 * Math.cos(t * 5)) + wob * 0.3, yy);
  }
  ctx.closePath();
  ctx.fill();
  // 水痕下缘的细流
  ctx.strokeStyle = 'rgba(48,34,12,0.16)';
  for (let d = 0; d < 3; d++) {
    const dx = x + (rng() - 0.5) * width * 0.5;
    const len = width * (1.1 + rng() * 2.4);
    ctx.lineWidth = 1 + rng() * 1.6;
    ctx.beginPath();
    ctx.moveTo(dx, y0 + (y1 - y0) * 0.5);
    ctx.lineTo(dx + (rng() - 0.5) * 6, y1 + len);
    ctx.stroke();
  }
  blob(ctx, x, y1 - width * 0.25, width * 0.65, '48,34,12', 0.13, rng);
}

function makeWallpaper(variant, seed) {
  const w = 768;
  const h = 1152;
  const base = variant === 0 ? [180, 158, 86] : variant === 1 ? [172, 149, 78] : [164, 143, 78];
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  ctx.fillStyle = `rgb(${base[0]},${base[1]},${base[2]})`;
  ctx.fillRect(0, 0, w, h);
  drawWallPattern(ctx, w, h, w / 512);

  // 像素级旧化：更细腻的斑驳与纸纤维颗粒，避免大块均匀色带
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  for (let y = 0; y < h; y++) {
    const v = y / h;
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const i = (y * w + x) * 4;
      const n = tileFbm(u, v, 6, 9, 4, seed) - 0.5;
      const f = tileFbm(u, v, 30, 46, 2, seed + 9) - 0.5;
      const grain = hash2(x, y, seed) - 0.5;
      // 天花板边缘与底部踢脚处自然压暗，增强墙面的体积感
      const topDark = smoothstep(0.0, 0.14, 1 - v) * 0.16;
      const bottomDark = smoothstep(0.8, 1.0, v) * 0.1;
      const edgeDark = 1 - topDark - bottomDark;
      const mul = (1 + n * 0.17 + f * 0.075 + grain * 0.055) * edgeDark;
      d[i] = clamp(d[i] * mul, 0, 255);
      d[i + 1] = clamp(d[i + 1] * mul, 0, 255);
      d[i + 2] = clamp(d[i + 2] * mul, 0, 255);
    }
  }
  ctx.putImageData(img, 0, 0);

  const rng = mulberry32(seed + variant * 977 + 31);

  if (variant >= 1) {
    // 顶部渗水与下垂水痕
    const streakCount = variant === 1 ? 5 : 7;
    for (let s = 0; s < streakCount; s++) {
      const x = 40 + rng() * (w - 80);
      const len = h * (0.3 + rng() * 0.42);
      const width = 26 + rng() * 54;
      atWrap(ctx, w, x, (cc) => {
        waterStreak(cc, 0, -10, len, width, rng);
      });
    }
    // 渗水边缘的黄褐色水线
    for (let s = 0; s < 4; s++) {
      atWrap(ctx, w, rng() * w, (cc) => {
        const cy = h * (0.24 + rng() * 0.45);
        const rx = 34 + rng() * 46;
        const ry = 18 + rng() * 26;
        cc.strokeStyle = `rgba(82,58,24,${0.18 + rng() * 0.12})`;
        cc.lineWidth = 2 + rng() * 2.5;
        cc.beginPath();
        cc.ellipse(0, cy, rx, ry, rng() * 0.5, 0.2 + rng() * 0.5, Math.PI * 1.4 + rng() * 0.4);
        cc.stroke();
      });
    }
    // 踢脚处回潮
    const g = ctx.createLinearGradient(0, h * 0.72, 0, h);
    g.addColorStop(0, 'rgba(45,34,14,0)');
    g.addColorStop(1, 'rgba(38,28,11,0.26)');
    ctx.fillStyle = g;
    ctx.fillRect(0, h * 0.72, w, h * 0.28);
    for (let s = 0; s < 7; s++) {
      atWrap(ctx, w, rng() * w, (cc) => blob(cc, 0, h - rng() * 170, 28 + rng() * 34, '36,28,12', 0.14, rng));
    }
  }

  if (variant === 2) {
    // 霉斑：靠近墙角与底部的细碎深色菌落，边缘散布孢子点
    for (let s = 0; s < 6; s++) {
      const cx = rng() < 0.5 ? 30 + rng() * 120 : w - 30 - rng() * 120;
      const cy = h * (0.58 + rng() * 0.38);
      atWrap(ctx, w, cx, (cc) => {
        for (let k = 0; k < 9; k++) {
          const ox = (rng() - 0.5) * 78;
          const oy = (rng() - 0.5) * 140;
          blob(cc, ox, cy + oy, 10 + rng() * 18, k % 2 ? '36,38,22' : '60,58,32', 0.15, rng);
        }
        for (let k = 0; k < 90; k++) {
          const ox = (rng() - 0.5) * 170;
          const oy = (rng() - 0.5) * 270;
          cc.fillStyle = `rgba(28,29,17,${0.1 + rng() * 0.22})`;
          cc.beginPath();
          cc.arc(ox, cy + oy, 0.6 + rng() * 2.3, 0, Math.PI * 2);
          cc.fill();
        }
      });
    }
    const g = ctx.createLinearGradient(0, h * 0.68, 0, h);
    g.addColorStop(0, 'rgba(30,30,14,0)');
    g.addColorStop(1, 'rgba(30,29,15,0.3)');
    ctx.fillStyle = g;
    ctx.fillRect(0, h * 0.68, w, h * 0.32);
  }

  // 细微的竖向接缝与顶部压暗
  ctx.fillStyle = 'rgba(40,30,12,0.1)';
  ctx.fillRect(w * 0.502, 0, 1.5, h);
  ctx.fillRect(w * 0.251, 0, 1, h);
  ctx.fillRect(w * 0.753, 0, 1, h);
  const top = ctx.createLinearGradient(0, 0, 0, h * 0.12);
  top.addColorStop(0, 'rgba(26,20,10,0.22)');
  top.addColorStop(1, 'rgba(26,20,10,0)');
  ctx.fillStyle = top;
  ctx.fillRect(0, 0, w, h * 0.12);

  return c;
}

function makeWallBump(seed) {
  const w = 256;
  const h = 384;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, w, h);
  const step = 32;
  for (let x = 0; x < w; x += step) {
    ctx.fillStyle = 'rgba(40,40,40,0.55)';
    ctx.fillRect(x, 0, 1.6, h);
    ctx.fillStyle = 'rgba(215,215,215,0.4)';
    ctx.fillRect(x + 1.6, 0, 1, h);
    const bandIndex = Math.round(x / step);
    for (let y = 32; y < h; y += 64) {
      ctx.strokeStyle = 'rgba(48,48,48,0.55)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(x + 16, y + (bandIndex % 2) * 32 - 8);
      ctx.lineTo(x + 21, y + (bandIndex % 2) * 32);
      ctx.lineTo(x + 16, y + (bandIndex % 2) * 32 + 8);
      ctx.lineTo(x + 11, y + (bandIndex % 2) * 32);
      ctx.closePath();
      ctx.stroke();
    }
  }
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const n = (tileFbm(x / w, y / h, 12, 16, 2, seed) - 0.5) * 34;
      const grain = (hash2(x, y, seed) - 0.5) * 16;
      const val = clamp(d[i] + n + grain, 0, 255);
      d[i] = d[i + 1] = d[i + 2] = val;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

function makeWallRough(variant, seed) {
  const w = 256;
  const h = 384;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(w, h);
  const d = img.data;
  const rng = mulberry32(seed + 555);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const n = tileFbm(x / w, y / h, 5, 7, 3, seed + 77);
      let rough = 0.84 + (n - 0.5) * 0.16;
      if (variant >= 1) {
        // 底部受潮后更光滑、更容易反光
        rough -= smoothstep(0.7, 1.0, y / h) * 0.3;
      }
      const val = clamp(rough, 0.35, 0.98) * 255;
      d[i] = d[i + 1] = d[i + 2] = val;
      d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  if (variant >= 1) {
    for (let s = 0; s < 8; s++) {
      const x = rng() * w;
      const y = h * (0.72 + rng() * 0.28);
      const r = 24 + rng() * 42;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, 'rgba(70,70,70,0.7)');
      g.addColorStop(1, 'rgba(70,70,70,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
  }
  return c;
}

// ---------------------------------------------------------------------------
// 地毯
// ---------------------------------------------------------------------------

function makeCarpet(seed) {
  const w = 512;
  const h = 512;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(w, h);
  const d = img.data;
  for (let y = 0; y < h; y++) {
    const v = y / h;
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const i = (y * w + x) * 4;
      const clouds = tileFbm(u, v, 4, 4, 4, seed + 11) - 0.5;
      const mid = tileFbm(u, v, 14, 14, 3, seed + 29) - 0.5;
      const fiberA = tileNoise(u, v, 190, 64, seed + 41) - 0.5;
      const fiberB = tileNoise(u, v, 64, 190, seed + 53) - 0.5;
      const speck = hash2(x, y, seed + 3) - 0.5;
      const damp = smoothstep(0.5, 0.72, tileFbm(u, v, 3, 3, 3, seed + 71));
      let mul = 1 + clouds * 0.24 + mid * 0.12 + fiberA * 0.17 + fiberB * 0.14 + speck * 0.16;
      let r = 122 * mul;
      let g = 103 * mul;
      let b = 58 * mul;
      const dm = damp * 0.62;
      r = lerp(r, 46 + clouds * 26, dm);
      g = lerp(g, 38 + clouds * 18, dm);
      b = lerp(b, 23, dm);
      if (hash2(x >> 1, y >> 1, seed + 8) > 0.982) {
        r *= 0.82;
        g *= 0.82;
        b *= 0.82;
      }
      d[i] = clamp(r, 0, 255);
      d[i + 1] = clamp(g, 0, 255);
      d[i + 2] = clamp(b, 0, 255);
      d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

function makeCarpetBump(seed) {
  const w = 256;
  const h = 256;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(w, h);
  const d = img.data;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const v = y / h;
      const i = (y * w + x) * 4;
      const a = tileNoise(u, v, 150, 40, seed + 4) - 0.5;
      const b = tileNoise(u, v, 40, 150, seed + 14) - 0.5;
      const n = tileFbm(u, v, 10, 10, 3, seed + 24) - 0.5;
      const grain = hash2(x, y, seed) - 0.5;
      const val = clamp(0.5 + n * 0.35 + a * 0.5 + b * 0.4 + grain * 0.5, 0, 1) * 255;
      d[i] = d[i + 1] = d[i + 2] = val;
      d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

function makeCarpetRough(seed) {
  const w = 256;
  const h = 256;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(w, h);
  const d = img.data;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const v = y / h;
      const i = (y * w + x) * 4;
      const damp = smoothstep(0.5, 0.72, tileFbm(u, v, 3, 3, 3, seed + 71));
      const n = (tileFbm(u, v, 12, 12, 2, seed + 5) - 0.5) * 0.08;
      const rough = clamp(0.94 - damp * 0.5 + n, 0.35, 0.99) * 255;
      d[i] = d[i + 1] = d[i + 2] = rough;
      d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

// ---------------------------------------------------------------------------
// 矿棉吊顶（2x2 块，无缝平铺）
// ---------------------------------------------------------------------------

function makeCeiling(seed) {
  const w = 1024;
  const h = 1024;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(w, h);
  const d = img.data;
  for (let y = 0; y < h; y++) {
    const v = y / h;
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const i = (y * w + x) * 4;
      const clouds = tileFbm(u, v, 3, 3, 4, seed + 5) - 0.5;
      const fine = tileFbm(u, v, 42, 42, 2, seed + 15) - 0.5;
      const grain = hash2(x, y, seed) - 0.5;
      const hole = hash2(x, y, seed + 99) > 0.9965 ? -0.38 : 0;
      // 矿棉板吸潮后的局部泛黄与深浅变化
      const damp = smoothstep(0.5, 0.75, tileFbm(u, v, 5, 5, 3, seed + 31));
      let mul = 1 + clouds * 0.18 + fine * 0.1 + grain * 0.06 + hole - damp * 0.12;
      d[i] = clamp(181 * mul - damp * 12, 0, 255);
      d[i + 1] = clamp(170 * mul - damp * 16, 0, 255);
      d[i + 2] = clamp(131 * mul - damp * 14, 0, 255);
      d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  // 龙骨网格（2×2 矿棉板）
  const rng = mulberry32(seed + 7);
  const half = w / 2;
  ctx.fillStyle = 'rgba(58,50,35,0.86)';
  for (const p of [0, half]) {
    ctx.fillRect(p - 4.5, 0, 9, h);
    ctx.fillRect(0, p - 4.5, w, 9);
  }
  ctx.fillStyle = 'rgba(228,214,171,0.2)';
  for (const p of [0, half]) {
    ctx.fillRect(p - 8, 0, 2, h);
    ctx.fillRect(p + 5, 0, 2, h);
    ctx.fillRect(0, p - 8, w, 2);
    ctx.fillRect(0, p + 5, w, 2);
  }
  // 板面孔洞的轻微凹凸（沿网格分布的小点）
  for (let y = 10; y < h; y += 14) {
    for (let x = 10; x < w; x += 14) {
      if (rng() < 0.55) continue;
      ctx.fillStyle = `rgba(86,72,44,${0.06 + rng() * 0.08})`;
      ctx.beginPath();
      ctx.arc(x + (rng() - 0.5) * 3, y + (rng() - 0.5) * 3, 0.8 + rng() * 1.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // 水渍：多层不规则扩散斑与泛黄水线
  for (let s = 0; s < 5; s++) {
    const cx = 70 + rng() * (w - 140);
    const cy = 70 + rng() * (h - 140);
    const r = 42 + rng() * 72;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, w, h);
    ctx.clip();
    blob(ctx, cx, cy, r, '104,82,42', 0.15, rng);
    blob(ctx, cx, cy, r * 0.55, '134,108,58', 0.11, rng);
    const rx = r * (0.75 + rng() * 0.25);
    const ry = r * (0.55 + rng() * 0.25);
    const rot = rng() * Math.PI;
    ctx.strokeStyle = `rgba(86,64,30,${0.12 + rng() * 0.1})`;
    ctx.lineWidth = 2 + rng() * 2.5;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, rot, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
  return c;
}

function makeCeilingBump(seed) {
  const w = 256;
  const h = 256;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(w, h);
  const d = img.data;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const u = x / w;
      const v = y / h;
      let val = 0.58 + (tileFbm(u, v, 24, 24, 2, seed) - 0.5) * 0.3 + (hash2(x, y, seed) - 0.5) * 0.2;
      if (hash2(x, y, seed + 4) > 0.993) val -= 0.35;
      if (Math.abs(x - 0) <= 2.5 || Math.abs(x - 128) <= 2.5 || Math.abs(x - 256) <= 2.5) val = 0.12;
      if (Math.abs(y - 0) <= 2.5 || Math.abs(y - 128) <= 2.5 || Math.abs(y - 256) <= 2.5) val = 0.12;
      const vv = clamp(val, 0, 1) * 255;
      d[i] = d[i + 1] = d[i + 2] = vv;
      d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

// ---------------------------------------------------------------------------
// 灯具扩散板 / 门 / 纸箱 / 木头
// ---------------------------------------------------------------------------

function makeLightPanel() {
  const w = 256;
  const h = 128;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#e4d6ad';
  ctx.fillRect(0, 0, w, h);
  for (const yc of [34, 94]) {
    const g = ctx.createLinearGradient(0, yc - 26, 0, yc + 26);
    g.addColorStop(0, 'rgba(255,248,225,0)');
    g.addColorStop(0.28, 'rgba(255,250,232,0.85)');
    g.addColorStop(0.5, 'rgba(255,255,248,1)');
    g.addColorStop(0.72, 'rgba(255,250,232,0.85)');
    g.addColorStop(1, 'rgba(255,248,225,0)');
    ctx.fillStyle = g;
    ctx.fillRect(8, yc - 26, w - 16, 52);
  }
  // 棱镜格纹
  ctx.strokeStyle = 'rgba(130,112,70,0.16)';
  ctx.lineWidth = 1;
  for (let x = 12; x < w - 8; x += 12) {
    ctx.beginPath();
    ctx.moveTo(x, 6);
    ctx.lineTo(x, h - 6);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(96,84,56,0.3)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(8, h / 2);
  ctx.lineTo(w - 8, h / 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(52,46,34,0.95)';
  ctx.lineWidth = 8;
  ctx.strokeRect(3, 3, w - 6, h - 6);
  ctx.fillStyle = 'rgba(60,50,30,0.25)';
  ctx.fillRect(8, 8, 22, 22);
  ctx.fillRect(w - 30, h - 30, 22, 22);
  return finish(c, { srgb: true, wrapX: false, wrapY: false });
}

function makeDoor(seed) {
  const w = 256;
  const h = 512;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(w, h);
  const d = img.data;
  for (let y = 0; y < h; y++) {
    const v = y / h;
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const i = (y * w + x) * 4;
      const brush = tileNoise(u, v, 64, 4, seed + 3) - 0.5;
      const clouds = tileFbm(u, v, 4, 6, 3, seed + 9) - 0.5;
      const grain = hash2(x, y, seed) - 0.5;
      let mul = 1 + brush * 0.14 + clouds * 0.2 + grain * 0.05;
      d[i] = clamp(74 * mul, 0, 255);
      d[i + 1] = clamp(82 * mul, 0, 255);
      d[i + 2] = clamp(68 * mul, 0, 255);
      d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  const rng = mulberry32(seed + 17);
  // 上下凹槽装饰
  ctx.strokeStyle = 'rgba(20,22,18,0.55)';
  ctx.lineWidth = 5;
  ctx.strokeRect(22, 26, w - 44, 180);
  ctx.strokeRect(22, 240, w - 44, 236);
  ctx.strokeStyle = 'rgba(150,160,140,0.2)';
  ctx.lineWidth = 2;
  ctx.strokeRect(28, 32, w - 56, 168);
  ctx.strokeRect(28, 246, w - 56, 224);

  // 底部锈蚀
  const rust = ctx.createLinearGradient(0, h * 0.72, 0, h);
  rust.addColorStop(0, 'rgba(72,38,16,0)');
  rust.addColorStop(0.6, 'rgba(82,42,16,0.55)');
  rust.addColorStop(1, 'rgba(44,22,10,0.9)');
  ctx.fillStyle = rust;
  ctx.fillRect(0, h * 0.72, w, h * 0.28);
  for (let s = 0; s < 26; s++) {
    const x = rng() * w;
    const y = h * (0.62 + rng() * 0.38);
    const r = 6 + rng() * 22;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${90 + rng() * 30},${42 + rng() * 20},14,${0.35 + rng() * 0.3})`);
    g.addColorStop(1, 'rgba(70,35,12,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // 顶部流下的污痕
  for (let s = 0; s < 6; s++) {
    const x = rng() * w;
    const len = 50 + rng() * 140;
    const g = ctx.createLinearGradient(0, 0, 0, len);
    g.addColorStop(0, 'rgba(25,25,18,0.42)');
    g.addColorStop(1, 'rgba(25,25,18,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, 2 + rng() * 5, len);
  }
  // 铆钉
  ctx.fillStyle = 'rgba(25,26,22,0.8)';
  for (const x of [14, w - 14]) {
    for (let y = 30; y < h; y += 56) {
      ctx.beginPath();
      ctx.arc(x, y, 3.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // 喷涂编号
  ctx.save();
  ctx.globalAlpha = 0.55;
  ctx.fillStyle = '#d9cfae';
  ctx.font = 'bold 26px Consolas, monospace';
  ctx.fillText('B-07', 34, 82);
  ctx.restore();
  return c;
}

function makeCardboard(seed, variant) {
  const w = 256;
  const h = 256;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(w, h);
  const d = img.data;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const v = y / h;
      const i = (y * w + x) * 4;
      const corr = Math.sin(x * 1.1) * 0.03;
      const clouds = tileFbm(u, v, 4, 4, 3, seed + 2) - 0.5;
      const grain = hash2(x, y, seed) - 0.5;
      const mul = 1 + clouds * 0.24 + grain * 0.13 + corr;
      d[i] = clamp(142 * mul, 0, 255);
      d[i + 1] = clamp(108 * mul, 0, 255);
      d[i + 2] = clamp(64 * mul, 0, 255);
      d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  const rng = mulberry32(seed + 5);
  if (variant === 0) {
    // 封箱胶带
    ctx.fillStyle = 'rgba(188,158,104,0.72)';
    ctx.fillRect(0, 30, w, 34);
    ctx.fillStyle = 'rgba(255,240,200,0.18)';
    ctx.fillRect(0, 34, w, 5);
    ctx.fillStyle = 'rgba(60,42,20,0.28)';
    ctx.fillRect(0, 62, w, 2);
  }
  // 标签
  ctx.save();
  ctx.translate(24, 118);
  ctx.rotate((rng() - 0.5) * 0.08);
  ctx.fillStyle = 'rgba(232,222,196,0.86)';
  ctx.fillRect(0, 0, 108, 68);
  ctx.fillStyle = 'rgba(35,30,22,0.78)';
  ctx.fillRect(9, 10, 80, 6);
  ctx.fillRect(9, 24, 62, 4);
  ctx.fillRect(9, 34, 72, 4);
  // 条形码
  for (let x = 9; x < 84; x += 3 + (rng() < 0.4 ? 2 : 0)) ctx.fillRect(x, 46, 1 + (rng() < 0.5 ? 1 : 0), 16);
  ctx.restore();
  // 向上箭头
  ctx.strokeStyle = 'rgba(40,30,20,0.6)';
  ctx.lineWidth = 4;
  for (const x of [170, 198]) {
    ctx.beginPath();
    ctx.moveTo(x, 200);
    ctx.lineTo(x, 168);
    ctx.moveTo(x - 8, 177);
    ctx.lineTo(x, 167);
    ctx.lineTo(x + 8, 177);
    ctx.stroke();
  }
  // 污渍
  for (let s = 0; s < 3; s++) {
    const x = rng() * w;
    const y = rng() * h;
    const r = 20 + rng() * 40;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(50,34,16,0.25)');
    g.addColorStop(1, 'rgba(50,34,16,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  return c;
}

function makeWood(seed) {
  const w = 256;
  const h = 256;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(w, h);
  const d = img.data;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const v = y / h;
      const i = (y * w + x) * 4;
      const rings = Math.sin((v * 26 + tileFbm(u, v, 3, 8, 3, seed) * 3.4) * Math.PI) * 0.5 + 0.5;
      const fine = tileNoise(u, v, 48, 4, seed + 3) - 0.5;
      const grain = hash2(x, y, seed) - 0.5;
      const mul = 0.72 + rings * 0.32 + fine * 0.2 + grain * 0.08;
      d[i] = clamp(96 * mul, 0, 255);
      d[i + 1] = clamp(66 * mul, 0, 255);
      d[i + 2] = clamp(38 * mul, 0, 255);
      d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

// ---------------------------------------------------------------------------
// 出口标志 / 屏幕 / 电池 / 特效贴图
// ---------------------------------------------------------------------------

function makeExitSign() {
  const w = 512;
  const h = 160;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#080706';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(120,36,22,0.85)';
  ctx.lineWidth = 7;
  ctx.strokeRect(6, 6, w - 12, h - 12);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 108px "Arial Black", Impact, sans-serif';
  ctx.shadowColor = 'rgba(255,42,20,1)';
  ctx.shadowBlur = 26;
  ctx.fillStyle = '#ff3520';
  ctx.fillText('EXIT', w / 2, h / 2 + 6);
  ctx.shadowBlur = 8;
  ctx.fillStyle = '#ffb09e';
  ctx.fillText('EXIT', w / 2, h / 2 + 6);
  ctx.shadowBlur = 0;
  // 旧化污迹
  const rng = mulberry32(991);
  for (let i = 0; i < 16; i++) {
    const x = rng() * w;
    const y = rng() * h;
    const r = 8 + rng() * 30;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(0,0,0,0.35)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  return finish(c, { srgb: true, wrapX: false, wrapY: false });
}

// 手电筒镜片光斑：中心亮斑 + 镜片污渍与轻微划痕
function makeFlashlightCookie() {
  const size = 256;
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, size, size);
  const g = ctx.createRadialGradient(128, 128, 8, 128, 128, 128);
  g.addColorStop(0, 'rgba(255,250,235,1)');
  g.addColorStop(0.28, 'rgba(248,240,216,0.92)');
  g.addColorStop(0.55, 'rgba(214,198,158,0.66)');
  g.addColorStop(0.78, 'rgba(140,122,84,0.3)');
  g.addColorStop(0.92, 'rgba(70,58,34,0.08)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const rng = mulberry32(8231);
  // 镜片污渍
  for (let i = 0; i < 16; i++) {
    const a = rng() * Math.PI * 2;
    const d = 18 + rng() * 78;
    const x = 128 + Math.cos(a) * d;
    const y = 128 + Math.sin(a) * d;
    const r = 7 + rng() * 20;
    const sg = ctx.createRadialGradient(x, y, 0, x, y, r);
    sg.addColorStop(0, `rgba(28,22,12,${0.05 + rng() * 0.08})`);
    sg.addColorStop(1, 'rgba(28,22,12,0)');
    ctx.fillStyle = sg;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // 细划痕
  ctx.strokeStyle = 'rgba(30,24,12,0.12)';
  for (let i = 0; i < 5; i++) {
    ctx.lineWidth = 0.6 + rng() * 1.1;
    ctx.beginPath();
    const a = rng() * Math.PI * 2;
    const r = 24 + rng() * 64;
    ctx.moveTo(128 + Math.cos(a) * r * 0.4, 128 + Math.sin(a) * r * 0.4);
    ctx.lineTo(128 + Math.cos(a + 0.4 + rng() * 0.5) * r, 128 + Math.sin(a + 0.4 + rng() * 0.5) * r);
    ctx.stroke();
  }
  return finish(c, { srgb: true, wrapX: false, wrapY: false });
}

function makeGlow(size = 128) {
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.25, 'rgba(255,255,255,0.55)');
  g.addColorStop(0.6, 'rgba(255,255,255,0.14)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return finish(c, { srgb: true, wrapX: false, wrapY: false });
}

function makePuddleAlpha(seed) {
  const w = 256;
  const h = 256;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, w, h);
  const rng = mulberry32(seed);
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 16; i++) {
    const a = rng() * Math.PI * 2;
    const d = rng() * 52;
    const x = 128 + Math.cos(a) * d;
    const y = 128 + Math.sin(a) * d * 0.8;
    const rx = 34 + rng() * 46;
    const ry = 24 + rng() * 32;
    const g = ctx.createRadialGradient(x, y, 0, x, y, Math.max(rx, ry));
    g.addColorStop(0, 'rgba(255,255,255,0.55)');
    g.addColorStop(0.7, 'rgba(255,255,255,0.3)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, ry / rx);
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  // 边缘淡出
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const r = Math.hypot((x - 128) / 128, (y - 128) / 128);
      const fade = clamp((0.96 - r) / 0.3, 0, 1);
      const v = clamp(d[i] * fade, 0, 255);
      d[i] = d[i + 1] = d[i + 2] = v;
      d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return finish(c, { srgb: false, wrapX: false, wrapY: false });
}

function makeCRT(seed) {
  const w = 128;
  const h = 96;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(w, h);
  const d = img.data;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const scan = 0.72 + Math.sin(y * 1.9) * 0.2;
      const n = (tileFbm(x / w, y / h, 3, 3, 2, seed) - 0.5) * 0.25;
      const vx = (x - w / 2) / (w / 2);
      const vy = (y - h / 2) / (h / 2);
      const vig = clamp(1 - (vx * vx + vy * vy) * 0.45, 0, 1);
      const v = clamp((0.26 + n) * scan * vig, 0, 1);
      d[i] = clamp(v * 70, 0, 255);
      d[i + 1] = clamp(v * 140, 0, 255);
      d[i + 2] = clamp(v * 110, 0, 255);
      d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  ctx.fillStyle = 'rgba(150,255,190,0.75)';
  ctx.font = 'bold 14px Consolas, monospace';
  ctx.textAlign = 'center';
  ctx.fillText('NO SIGNAL', w / 2, h / 2 + 5);
  ctx.fillStyle = 'rgba(150,255,190,0.25)';
  for (let y = 0; y < h; y += 3) ctx.fillRect(0, y, w, 1);
  return finish(c, { srgb: true, wrapX: false, wrapY: false });
}

function makeBatteryWrap() {
  const w = 128;
  const h = 128;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#141a14';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#b98a2c';
  ctx.fillRect(0, 0, w, 22);
  ctx.fillRect(0, h - 22, w, 22);
  ctx.fillStyle = '#26361f';
  ctx.fillRect(14, 30, w - 28, h - 60);
  ctx.fillStyle = '#e8dfc6';
  ctx.font = '900 34px "Arial Black", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('D', w / 2, 62);
  ctx.font = 'bold 13px Consolas, monospace';
  ctx.fillText('1.5V · HEAVY DUTY', w / 2, 84);
  return finish(c, { srgb: true, wrapX: true, wrapY: false });
}

function makeContactGradient() {
  const w = 16;
  const h = 64;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(0.35, '#9a9a9a');
  g.addColorStop(0.75, '#303030');
  g.addColorStop(1, '#000000');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  return finish(c, { srgb: false, wrapX: false, wrapY: false });
}

// ---------------------------------------------------------------------------
// 墙面涂鸦
// ---------------------------------------------------------------------------

function makeDecal(text, opts = {}) {
  const {
    w = 512,
    h = 256,
    font = '900 104px Impact, "Arial Black", sans-serif',
    color = 'rgba(20,15,10,0.86)',
    lines = null,
    hand = false,
    seed = 1,
  } = opts;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, w, h);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const rng = mulberry32(seed * 131 + 7);
  const drawLine = (str, x, y, fs) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((rng() - 0.5) * 0.07);
    ctx.font = fs.replace('{S}', '');
    ctx.fillStyle = color;
    // 多次错位叠印，模拟粗糙喷漆
    for (let k = 0; k < 3; k++) {
      ctx.save();
      ctx.translate((rng() - 0.5) * 3.5, (rng() - 0.5) * 3.5);
      ctx.globalAlpha = k === 0 ? 0.9 : 0.35;
      ctx.fillText(str, 0, 0);
      ctx.restore();
    }
    if (hand) {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      for (let k = 0; k < 4; k++) {
        const dx = (rng() - 0.5) * fs * str.length * 0.5;
        const dy0 = fs * 0.28 + rng() * 8;
        const len = 10 + rng() * 30;
        ctx.globalAlpha = 0.5;
        ctx.beginPath();
        ctx.moveTo(dx, dy0);
        ctx.lineTo(dx + (rng() - 0.5) * 4, dy0 + len);
        ctx.stroke();
      }
    }
    ctx.restore();
  };
  if (lines) {
    const step = h / (lines.length + 0.3);
    lines.forEach((ln, i) => drawLine(ln, w / 2, step * (i + 0.62), font));
  } else {
    drawLine(text, w / 2, h / 2 + 6, font);
  }
  return finish(c, { srgb: true, wrapX: false, wrapY: false });
}

function makeArrowDecal() {
  const w = 512;
  const h = 256;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  ctx.strokeStyle = 'rgba(20,15,10,0.82)';
  ctx.fillStyle = 'rgba(20,15,10,0.82)';
  ctx.lineWidth = 22;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(430, 130);
  ctx.bezierCurveTo(310, 60, 210, 180, 96, 124);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(150, 52);
  ctx.lineTo(62, 118);
  ctx.lineTo(162, 196);
  ctx.closePath();
  ctx.fill();
  // 划痕
  const rng = mulberry32(4242);
  ctx.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 70; i++) {
    ctx.fillStyle = `rgba(0,0,0,${0.15 + rng() * 0.35})`;
    ctx.beginPath();
    ctx.arc(rng() * w, rng() * h, 1 + rng() * 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
  return finish(c, { srgb: true, wrapX: false, wrapY: false });
}

function makeSmileyDecal() {
  const w = 256;
  const h = 256;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  ctx.strokeStyle = 'rgba(22,16,10,0.85)';
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(128, 128, 82, 0, Math.PI * 2);
  ctx.stroke();
  // 不规则的双眼
  ctx.beginPath();
  ctx.ellipse(98, 104, 8, 17, 0.25, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(22,16,10,0.85)';
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(158, 102, 8, 17, -0.25, 0, Math.PI * 2);
  ctx.fill();
  // 过大的笑
  ctx.beginPath();
  ctx.arc(128, 128, 54, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const a = (0.24 + i * 0.105) * Math.PI;
    const x = 128 + Math.cos(a) * 54;
    const y = 128 + Math.sin(a) * 54;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(128 + Math.cos(a) * 68, 128 + Math.sin(a) * 68);
    ctx.lineWidth = 6;
    ctx.stroke();
  }
  return finish(c, { srgb: true, wrapX: false, wrapY: false });
}

function makeTallyDecal() {
  const w = 512;
  const h = 256;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  ctx.strokeStyle = 'rgba(30,20,12,0.82)';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  const rng = mulberry32(88);
  // 四组“正”字式计数
  for (let g = 0; g < 4; g++) {
    const ox = 46 + g * 112;
    for (let k = 0; k < 4; k++) {
      ctx.beginPath();
      ctx.moveTo(ox + k * 17 + (rng() - 0.5) * 5, 60 + (rng() - 0.5) * 8);
      ctx.lineTo(ox + k * 17 + (rng() - 0.5) * 6, 190 + (rng() - 0.5) * 8);
      ctx.stroke();
    }
    if (g < 3) {
      ctx.beginPath();
      ctx.moveTo(ox - 10, 176);
      ctx.lineTo(ox + 76, 72);
      ctx.stroke();
    }
  }
  // 最后一组只有三划
  ctx.fillStyle = 'rgba(30,20,12,0.8)';
  ctx.font = 'bold 34px Consolas, monospace';
  ctx.fillText('?', 462, 214);
  return finish(c, { srgb: true, wrapX: false, wrapY: false });
}

// ---------------------------------------------------------------------------
// 汇总
// ---------------------------------------------------------------------------

export function createTextures() {
  const walls = [0, 1, 2].map((v) => {
    const seed = 700 + v * 137;
    return {
      map: finish(makeWallpaper(v, seed), { wrapX: true, wrapY: false }),
      bumpMap: finish(makeWallBump(seed + 3), { srgb: false, wrapX: true, wrapY: false }),
      roughnessMap: finish(makeWallRough(v, seed), { srgb: false, wrapX: true, wrapY: false }),
    };
  });

  const carpetSeed = 911;
  const carpet = {
    map: finish(makeCarpet(carpetSeed)),
    bumpMap: finish(makeCarpetBump(carpetSeed + 2), { srgb: false }),
    roughnessMap: finish(makeCarpetRough(carpetSeed + 9), { srgb: false }),
  };

  const ceilSeed = 1223;
  const ceiling = {
    map: finish(makeCeiling(ceilSeed)),
    bumpMap: finish(makeCeilingBump(ceilSeed + 3), { srgb: false }),
    roughnessMap: null,
  };

  const decals = [
    { tex: makeDecal('NO EXIT', { seed: 1 }), aspect: 2 },
    { tex: makeDecal('IT HEARS YOU', { seed: 2, font: '900 86px Impact, "Arial Black", sans-serif' }), aspect: 2 },
    { tex: makeDecal('不要回头', { seed: 3, font: '900 106px "Microsoft YaHei", "SimHei", sans-serif', hand: true }), aspect: 2 },
    { tex: makeDecal('RUN', { seed: 4, font: '900 150px Impact, sans-serif', hand: true }), aspect: 2 },
    { tex: makeDecal('LEVEL 0', { seed: 5, font: '900 108px Impact, sans-serif' }), aspect: 2 },
    { tex: makeDecal(null, { seed: 6, lines: ['THE HUM', 'NEVER STOPS'], font: '900 88px Impact, sans-serif', hand: true }), aspect: 2 },
    { tex: makeDecal('你出不去的', { seed: 7, font: '900 96px "Microsoft YaHei", "SimHei", sans-serif', hand: true }), aspect: 2 },
    { tex: makeDecal('SHHH…', { seed: 8, font: '900 120px Georgia, serif', hand: true }), aspect: 2 },
    { tex: makeDecal(null, { seed: 9, lines: ['别相信', '日 光 灯'], font: '900 92px "Microsoft YaHei", "SimHei", sans-serif', hand: true }), aspect: 2 },
    { tex: makeArrowDecal(), aspect: 2 },
    { tex: makeSmileyDecal(), aspect: 1 },
    { tex: makeTallyDecal(), aspect: 2 },
  ];

  return {
    walls,
    carpet,
    ceiling,
    lightPanel: makeLightPanel(),
    door: {
      map: finish(makeDoor(4411), { wrapX: false, wrapY: false }),
      bumpMap: finish(makeWallBump(4411 + 5), { srgb: false, wrapX: false, wrapY: false }),
    },
    cardboard: [0, 1].map((v) => finish(makeCardboard(3000 + v * 77, v), { wrapX: false, wrapY: false })),
    wood: finish(makeWood(808)),
    exitSign: makeExitSign(),
    flashlightCookie: makeFlashlightCookie(),
    glow: makeGlow(128),
    dust: makeGlow(48),
    puddleAlpha: makePuddleAlpha(5150),
    crt: makeCRT(777),
    battery: makeBatteryWrap(),
    contact: makeContactGradient(),
    decals,
  };
}

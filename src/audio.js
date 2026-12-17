// 全程序化 WebAudio 音效系统：日光灯嗡鸣、脚步、心跳、追逐层与惊吓音效

import { clamp, lerp } from './rng.js';

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.ready = false;
    this.muted = false;
    this.masterVolume = 0.82;
    this.heartTimer = 0;
    this.ambientTimer = 9;
    this.chaseTarget = 0;
    this.ambientLevel = 1;
    this.ambientTarget = 1;
    this.onAmbient = null;
    this.voiceTimer = 0;
    this._lastVoice = { vol: -1, pan: 0, occ: false };
    this._entityPos = { x: 0, z: 0 };
    this._listener = { x: 0, y: 1.6, z: 0 };
  }

  _setPannerPos(p, x, y, z) {
    if (!p) return;
    if (p.positionX) {
      p.positionX.value = x;
      p.positionY.value = y;
      p.positionZ.value = z;
    } else if (p.setPosition) {
      p.setPosition(x, y, z);
    }
  }

  _makePanner(refDist = 3, rolloff = 0.85, maxDist = 45) {
    const ctx = this.ctx;
    if (!ctx.createPanner) return null;
    const p = ctx.createPanner();
    p.panningModel = 'HRTF';
    p.distanceModel = 'inverse';
    p.refDistance = refDist;
    p.maxDistance = maxDist;
    p.rolloffFactor = rolloff;
    this._setPannerPos(p, 0, 1.5, 0);
    return p;
  }

  // 让音频监听器跟随玩家镜头，空间声源才能获得真实的方位与距离感
  setListener(x, y, z, yaw = 0, pitch = 0) {
    this._listener.x = x;
    this._listener.y = y;
    this._listener.z = z;
    if (!this.ctx) return;
    const l = this.ctx.listener;
    const fx = -Math.sin(yaw) * Math.cos(pitch);
    const fy = Math.sin(pitch);
    const fz = -Math.cos(yaw) * Math.cos(pitch);
    if (l.positionX) {
      l.positionX.value = x;
      l.positionY.value = y;
      l.positionZ.value = z;
      l.forwardX.value = fx;
      l.forwardY.value = fy;
      l.forwardZ.value = fz;
      l.upX.value = 0;
      l.upY.value = 1;
      l.upZ.value = 0;
    } else if (l.setPosition) {
      l.setPosition(x, y, z);
      if (l.setOrientation) l.setOrientation(fx, fy, fz, 0, 1, 0);
    }
  }

  _ambPos(distMin = 6, distMax = 13) {
    const L = this._listener;
    const a = Math.random() * Math.PI * 2;
    const d = distMin + Math.random() * (distMax - distMin);
    return { x: L.x + Math.cos(a) * d, y: 0.5 + Math.random() * 2.3, z: L.z + Math.sin(a) * d };
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    this.ctx = ctx;

    this.master = ctx.createGain();
    this.master.gain.value = this.muted ? 0 : this.masterVolume;
    this._baseVolume = this.masterVolume;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -15;
    comp.knee.value = 18;
    comp.ratio.value = 5;
    comp.attack.value = 0.004;
    comp.release.value = 0.25;
    this.master.connect(comp);
    comp.connect(ctx.destination);

    this.sfxBus = ctx.createGain();
    this.sfxBus.gain.value = 0.9;
    this.sfxBus.connect(this.master);

    // 实体脚步专用总线：HRTF 定位 + 隔墙低通
    this.footBus = ctx.createGain();
    this.footBus.gain.value = 1;
    this.footLP = ctx.createBiquadFilter();
    this.footLP.type = 'lowpass';
    this.footLP.frequency.value = 18000;
    this.footLP.Q.value = 0.5;
    this.footBus.connect(this.footLP);
    this.footPanner = this._makePanner(2.6, 1.05, 42);

    this.reverb = ctx.createConvolver();
    this.reverb.buffer = this._makeImpulse(2.6, 2.4);
    this.reverbOut = ctx.createGain();
    this.reverbOut.gain.value = 0.5;
    this.reverb.connect(this.reverbOut);
    this.reverbOut.connect(this.master);

    if (this.footPanner) {
      this.footLP.connect(this.footPanner);
      this.footPanner.connect(this.master);
      const fSend = ctx.createGain();
      fSend.gain.value = 0.42;
      this.footPanner.connect(fSend).connect(this.reverb);
    } else {
      this.footLP.connect(this.master);
    }

    this.whiteBuf = this._makeNoise(2.5, false);
    this.brownBuf = this._makeNoise(3.5, true);
    this.pinkBuf = this._makePinkNoise(4.0);

    this._buildAmbient();
    this._buildChase();
    this._buildEntityVoice();
    this._buildProximity();
    this.ready = true;
  }

  // 实体贴近时的压迫层：低频脉动 + 高频耳鸣（与追猎层叠加）
  _buildProximity() {
    const ctx = this.ctx;
    this.proxGain = ctx.createGain();
    this.proxGain.gain.value = 0.0001;
    this.proxGain.connect(this.master);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 260;
    lp.connect(this.proxGain);
    for (const [f, g] of [
      [43, 0.3],
      [47.5, 0.22],
      [92, 0.1],
    ]) {
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.value = f;
      const gn = ctx.createGain();
      gn.gain.value = g;
      o.connect(gn).connect(lp);
      o.start();
    }
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 1.7;
    const lg = ctx.createGain();
    lg.gain.value = 0.22;
    lfo.connect(lg).connect(lp.frequency);
    lfo.start();
    const ring = ctx.createGain();
    ring.gain.value = 0.05;
    ring.connect(this.proxGain);
    for (const f of [2950, 3120]) {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = f;
      const gn = ctx.createGain();
      gn.gain.value = 0.3;
      o.connect(gn).connect(ring);
      o.start();
    }
    this.proxTarget = 0;
  }

  setProximity(level) {
    this.proxTarget = clamp(level, 0, 1);
    if (!this.ctx || !this.proxGain) return;
    const t = this.ctx.currentTime;
    this.proxGain.gain.cancelScheduledValues(t);
    this.proxGain.gain.setTargetAtTime(Math.max(0.0001, this.proxTarget * 0.26), t, 0.25);
  }

  _makeNoise(seconds, brown) {
    const ctx = this.ctx;
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      if (brown) {
        last = (last + 0.02 * w) / 1.02;
        d[i] = last * 3.6;
      } else {
        d[i] = w;
      }
    }
    return buf;
  }

  _makePinkNoise(seconds) {
    const ctx = this.ctx;
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + w * 0.0555179;
      b1 = 0.99332 * b1 + w * 0.0750759;
      b2 = 0.969 * b2 + w * 0.153852;
      b3 = 0.8665 * b3 + w * 0.3104856;
      b4 = 0.55 * b4 + w * 0.5329522;
      b5 = -0.7616 * b5 - w * 0.016898;
      d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11;
      b6 = w * 0.115926;
    }
    return buf;
  }

  _makeImpulse(seconds, decay) {
    const ctx = this.ctx;
    const rate = ctx.sampleRate;
    const len = Math.floor(rate * seconds);
    const buf = ctx.createBuffer(2, len, rate);
    // 走廊早期反射（几面墙的第一次回波）叠加在扩散尾音上
    const taps = [
      [0.011, 0.5],
      [0.024, 0.36],
      [0.043, 0.26],
      [0.061, 0.18],
      [0.089, 0.12],
    ];
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      let last = 0;
      for (let i = 0; i < len; i++) {
        const t = i / len;
        const w = Math.random() * 2 - 1;
        last = last * 0.72 + w * 0.28;
        d[i] = last * Math.pow(1 - t, decay) * (i < rate * 0.015 ? i / (rate * 0.015) : 1);
      }
      for (const [tt, amp] of taps) {
        const idx = Math.floor(rate * tt * (ch === 0 ? 1 : 1.13));
        if (idx < len) d[idx] += (ch === 0 ? 1 : -1) * amp * 0.85;
      }
    }
    return buf;
  }

  _loopNoise(buf) {
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    src.start();
    return src;
  }

  _buildAmbient() {
    const ctx = this.ctx;
    this.ambBus = ctx.createGain();
    this.ambBus.gain.value = 1;
    this.ambBus.connect(this.master);

    // 低频房间底噪
    const noise = this._loopNoise(this.pinkBuf);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 260;
    const ng = ctx.createGain();
    ng.gain.value = 0.34;
    noise.connect(lp).connect(ng).connect(this.ambBus);

    // 日光灯镇流器嗡鸣（60Hz 及其谐波）
    this.humGain = ctx.createGain();
    this.humGain.gain.value = 0.5;
    this.humGain.connect(this.ambBus);
    const humSpecs = [
      [60, 'triangle', 0.045],
      [120, 'sine', 0.026],
      [180, 'sine', 0.012],
      [240, 'sine', 0.007],
      [300, 'sine', 0.0035],
    ];
    for (const [f, type, g] of humSpecs) {
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.value = f;
      const gn = ctx.createGain();
      gn.gain.value = g;
      o.connect(gn).connect(this.humGain);
      o.start();
    }
    const buzz = this._loopNoise(this.whiteBuf);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 3100;
    bp.Q.value = 3.5;
    const bg = ctx.createGain();
    bg.gain.value = 0.016;
    buzz.connect(bp).connect(bg).connect(this.humGain);

    // 缓慢起伏的灯光电流波动
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.13;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.07;
    lfo.connect(lfoGain).connect(this.humGain.gain);
    lfo.start();

    // 深层空间持续音
    const droneGain = ctx.createGain();
    droneGain.gain.value = 0.075;
    droneGain.connect(this.ambBus);
    for (const [f, g] of [[38.5, 0.6], [39.2, 0.45], [57.7, 0.2]]) {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = f;
      const gn = ctx.createGain();
      gn.gain.value = g;
      const filt = ctx.createBiquadFilter();
      filt.type = 'lowpass';
      filt.frequency.value = 120;
      o.connect(gn).connect(filt).connect(droneGain);
      o.start();
    }
    const dl = ctx.createOscillator();
    dl.frequency.value = 0.06;
    const dlg = ctx.createGain();
    dlg.gain.value = 0.03;
    dl.connect(dlg).connect(droneGain.gain);
    dl.start();

    // 空气流动
    const air = this._loopNoise(this.brownBuf);
    const abp = ctx.createBiquadFilter();
    abp.type = 'bandpass';
    abp.frequency.value = 420;
    abp.Q.value = 0.45;
    const ag = ctx.createGain();
    ag.gain.value = 0.22;
    air.connect(abp).connect(ag).connect(this.ambBus);
  }

  _buildChase() {
    const ctx = this.ctx;
    this.chaseGain = ctx.createGain();
    this.chaseGain.gain.value = 0.0001;
    this.chaseGain.connect(this.master);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;
    filter.Q.value = 1.2;
    const pulse = ctx.createGain();
    pulse.gain.value = 0.62;
    filter.connect(pulse).connect(this.chaseGain);
    for (const [f, type, g] of [[55, 'sawtooth', 0.26], [58.27, 'sawtooth', 0.22], [82.41, 'sawtooth', 0.16], [110, 'triangle', 0.1]]) {
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.value = f;
      const gn = ctx.createGain();
      gn.gain.value = g;
      o.connect(gn).connect(filter);
      o.start();
    }
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 2.15;
    const lg = ctx.createGain();
    lg.gain.value = 0.36;
    lfo.connect(lg).connect(pulse.gain);
    lfo.start();

    // 高频不协和音，制造耳鸣般的压迫感
    const high = ctx.createGain();
    high.gain.value = 0.055;
    high.connect(this.chaseGain);
    for (const f of [466.16, 493.88, 233.08]) {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = f;
      const gn = ctx.createGain();
      gn.gain.value = f > 400 ? 0.22 : 0.5;
      o.connect(gn).connect(high);
      o.start();
    }
    const hl = ctx.createOscillator();
    hl.frequency.value = 5.3;
    const hlg = ctx.createGain();
    hlg.gain.value = 0.025;
    hl.connect(hlg).connect(high.gain);
    hl.start();

    // 心跳般的次低频脉冲
    const sub = ctx.createOscillator();
    sub.type = 'sine';
    sub.frequency.value = 38;
    const subGain = ctx.createGain();
    subGain.gain.value = 0.0;
    const subLfo = ctx.createOscillator();
    subLfo.frequency.value = 2.15;
    const slg = ctx.createGain();
    slg.gain.value = 0.2;
    subLfo.connect(slg).connect(subGain.gain);
    sub.connect(subGain).connect(this.chaseGain);
    sub.start();
    subLfo.start();
  }

  _buildEntityVoice() {
    const ctx = this.ctx;
    this.entityGain = ctx.createGain();
    this.entityGain.gain.value = 0.0001;
    // 隔墙闷响：平时全频，被墙遮挡时迅速压到低沉的低通
    this.entityLP = ctx.createBiquadFilter();
    this.entityLP.type = 'lowpass';
    this.entityLP.frequency.value = 18000;
    this.entityLP.Q.value = 0.4;
    this.entityGain.connect(this.entityLP);
    let tail = this.entityLP;
    this.entityPanner = this._makePanner(3.0, 0.8, 42);
    if (this.entityPanner) {
      this.entityLP.connect(this.entityPanner);
      tail = this.entityPanner;
    } else if (ctx.createStereoPanner) {
      this.entityPan = ctx.createStereoPanner();
      this.entityPan.pan.value = 0;
      this.entityLP.connect(this.entityPan);
      tail = this.entityPan;
    }
    tail.connect(this.master);
    const send = ctx.createGain();
    send.gain.value = 0.46;
    tail.connect(send).connect(this.reverb);

    const mix = ctx.createGain();
    mix.gain.value = 1;
    mix.connect(this.entityGain);

    const growl = this._loopNoise(this.brownBuf);
    const gLP = ctx.createBiquadFilter();
    gLP.type = 'lowpass';
    gLP.frequency.value = 240;
    gLP.Q.value = 1.3;
    const gGain = ctx.createGain();
    gGain.gain.value = 0.85;
    growl.connect(gLP).connect(gGain).connect(mix);

    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.value = 44;
    const oLP = ctx.createBiquadFilter();
    oLP.type = 'lowpass';
    oLP.frequency.value = 140;
    const oGain = ctx.createGain();
    oGain.gain.value = 0.35;
    osc.connect(oLP).connect(oGain).connect(mix);
    osc.start();
    const ol = ctx.createOscillator();
    ol.frequency.value = 0.31;
    const olg = ctx.createGain();
    olg.gain.value = 3.5;
    ol.connect(olg).connect(osc.frequency);
    ol.start();

    const breath = this._loopNoise(this.whiteBuf);
    const bBP = ctx.createBiquadFilter();
    bBP.type = 'bandpass';
    bBP.frequency.value = 540;
    bBP.Q.value = 0.9;
    const bGain = ctx.createGain();
    bGain.gain.value = 0.1;
    breath.connect(bBP).connect(bGain).connect(mix);
    const bl = ctx.createOscillator();
    bl.frequency.value = 0.42;
    const blg = ctx.createGain();
    blg.gain.value = 0.07;
    bl.connect(blg).connect(bGain.gain);
    bl.start();
  }

  setVolume(v) {
    this.masterVolume = clamp(v, 0, 1);
    if (this.ctx && this.master && !this.muted) {
      this.master.gain.setTargetAtTime(this.masterVolume, this.ctx.currentTime, 0.05);
    }
  }

  setMuted(m) {
    this.muted = m;
    if (!this.ctx) return;
    this.master.gain.setTargetAtTime(m ? 0 : this.masterVolume, this.ctx.currentTime, 0.05);
  }

  setPaused(paused) {
    if (!this.ctx) return;
    if (paused) {
      if (this.ctx.state === 'running') this.ctx.suspend().catch(() => {});
    } else if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  reset() {
    this.heartTimer = 0;
    this.ambientTimer = 7;
    this.chaseTarget = 0;
    this.ambientTarget = 1;
    this.ambientLevel = 1;
    this.proxTarget = 0;
    this._lastVoice = { vol: -1, pan: 0, occ: false };
    if (!this.ctx) return;
    if (this.proxGain) {
      const pt = this.ctx.currentTime;
      this.proxGain.gain.cancelScheduledValues(pt);
      this.proxGain.gain.setTargetAtTime(0.0001, pt, 0.1);
    }
    this.entityLP && this.entityLP.frequency.setTargetAtTime(18000, this.ctx.currentTime, 0.1);
    this.footLP && this.footLP.frequency.setTargetAtTime(18000, this.ctx.currentTime, 0.1);
    const t = this.ctx.currentTime;
    this.chaseGain.gain.cancelScheduledValues(t);
    this.chaseGain.gain.setTargetAtTime(0.0001, t, 0.12);
    this.entityGain.gain.cancelScheduledValues(t);
    this.entityGain.gain.setTargetAtTime(0.0001, t, 0.1);
    this.ambBus.gain.cancelScheduledValues(t);
    this.ambBus.gain.setTargetAtTime(1, t, 0.1);
  }

  setChase(level) {
    this.chaseTarget = clamp(level, 0, 1);
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const g = this.chaseGain.gain;
    g.cancelScheduledValues(t);
    g.setTargetAtTime(Math.max(0.0001, this.chaseTarget * 0.32), t, 0.35);
  }

  setAmbientLevel(level) {
    this.ambientTarget = level;
    if (!this.ctx) return;
    this.ambBus.gain.setTargetAtTime(level, this.ctx.currentTime, 0.8);
  }

  setEntityVoice(vol, pan, opts = {}) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const occ = !!opts.occluded;
    if (typeof opts.x === 'number') {
      this._entityPos.x = opts.x;
      this._entityPos.z = opts.z;
    }
    const v = clamp(vol, 0.0001, 1) * (occ ? 0.62 : 1);
    if (Math.abs(v - this._lastVoice.vol) > 0.015 || occ !== this._lastVoice.occ) {
      this.entityGain.gain.setTargetAtTime(v, t, 0.18);
      this._lastVoice.vol = v;
      this._lastVoice.occ = occ;
    }
    if (this.entityLP) this.entityLP.frequency.setTargetAtTime(occ ? 420 : 18000, t, 0.12);
    if (this.footLP) this.footLP.frequency.setTargetAtTime(occ ? 380 : 18000, t, 0.12);
    if (this.entityPanner) {
      this._setPannerPos(this.entityPanner, this._entityPos.x, 1.55, this._entityPos.z);
    } else if (this.entityPan && Math.abs(pan - this._lastVoice.pan) > 0.03) {
      this.entityPan.pan.setTargetAtTime(clamp(pan, -1, 1), t, 0.12);
      this._lastVoice.pan = pan;
    }
    if (this.footPanner) this._setPannerPos(this.footPanner, this._entityPos.x, 1.2, this._entityPos.z);
  }

  update(dt, { fear = 0, active = true } = {}) {
    if (!this.ready) return;
    this.ambientLevel += (this.ambientTarget - this.ambientLevel) * Math.min(1, dt * 2.0);
    if (!active) return;

    // 心跳
    if (fear > 0.14) {
      this.heartTimer -= dt;
      if (this.heartTimer <= 0) {
        this._playHeart(fear);
        this.heartTimer = lerp(0.92, 0.38, clamp(fear, 0, 1)) * (0.94 + Math.random() * 0.12);
      }
    } else {
      this.heartTimer = Math.min(this.heartTimer, 0.15);
    }

    // 环境随机事件（追逐时基本停止，让追逐层独占听觉）
    if (this.ambientLevel > 0.5 && this.chaseTarget < 0.05) {
      this.ambientTimer -= dt;
      if (this.ambientTimer <= 0) {
        const kinds = ['thud', 'creak', 'drip', 'zap', 'clang', 'drip', 'slam'];
        const kind = kinds[Math.floor(Math.random() * kinds.length)];
        this._playAmbientEvent(kind);
        if (this.onAmbient) this.onAmbient(kind);
        this.ambientTimer = 7 + Math.random() * 10 - fear * 3 - this.proxTarget * 2;
      }
    }
  }

  // -------------------------------------------------------------------------
  // 基础发声工具
  // -------------------------------------------------------------------------

  _tone({ type = 'sine', f0 = 440, f1 = null, dur = 0.2, vol = 0.2, when = 0, pan = 0, reverb = 0, attack = 0.006, hold = 0, curve = 'exp', pos = null, occluded = false, bus = null }) {
    const ctx = this.ctx;
    if (!ctx) return;
    const t0 = ctx.currentTime + when;
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(f0, t0);
    if (f1 !== null && f1 !== f0) {
      if (curve === 'exp') osc.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t0 + dur);
      else osc.frequency.linearRampToValueAtTime(Math.max(1, f1), t0 + dur);
    }
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + attack);
    if (hold > 0) g.gain.setValueAtTime(vol, t0 + attack + hold);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    let out = g;
    if (pos && ctx.createPanner) {
      const p = this._makeAmbPanner(pos, occluded);
      g.connect(p);
      out = p;
    } else if (!bus && ctx.createStereoPanner && pan !== 0) {
      const p = ctx.createStereoPanner();
      p.pan.value = clamp(pan, -1, 1);
      g.connect(p);
      out = p;
    }
    if (bus) {
      out.connect(bus);
    } else {
      out.connect(this.sfxBus);
      if (reverb > 0) {
        const s = ctx.createGain();
        s.gain.value = reverb;
        out.connect(s).connect(this.reverb);
      }
    }
    osc.connect(g);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  _makeAmbPanner(pos, occluded) {
    const ctx = this.ctx;
    const p = this._makePanner(4, 0.72, 48);
    this._setPannerPos(p, pos.x, pos.y, pos.z);
    if (occluded) {
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 650;
      lp.Q.value = 0.4;
      p.connect(lp);
      return lp;
    }
    return p;
  }

  _noise({ dur = 0.2, type = 'lowpass', f0 = 500, f1 = null, q = 0.8, vol = 0.3, when = 0, attack = 0.005, pan = 0, reverb = 0, buf = 'white', rate = 1, pos = null, occluded = false, bus = null }) {
    const ctx = this.ctx;
    if (!ctx) return;
    const t0 = ctx.currentTime + when;
    const src = ctx.createBufferSource();
    src.buffer = buf === 'brown' ? this.brownBuf : buf === 'pink' ? this.pinkBuf : this.whiteBuf;
    src.loop = true;
    src.playbackRate.value = rate;
    const filt = ctx.createBiquadFilter();
    filt.type = type;
    filt.frequency.setValueAtTime(f0, t0);
    if (f1 !== null) filt.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t0 + dur);
    filt.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    let out = g;
    if (pos && ctx.createPanner) {
      const p = this._makeAmbPanner(pos, occluded);
      g.connect(p);
      out = p;
    } else if (!bus && ctx.createStereoPanner && pan !== 0) {
      const p = ctx.createStereoPanner();
      p.pan.value = clamp(pan, -1, 1);
      g.connect(p);
      out = p;
    }
    src.connect(filt).connect(g);
    if (bus) {
      out.connect(bus);
    } else {
      out.connect(this.sfxBus);
      if (reverb > 0) {
        const s = ctx.createGain();
        s.gain.value = reverb;
        out.connect(s).connect(this.reverb);
      }
    }
    src.start(t0, Math.random() * 1.5);
    src.stop(t0 + dur + 0.05);
  }

  _playHeart(fear) {
    const v = 0.22 + fear * 0.42;
    this._tone({ type: 'sine', f0: 58, f1: 34, dur: 0.16, vol: v, attack: 0.012 });
    this._tone({ type: 'sine', f0: 50, f1: 30, dur: 0.2, vol: v * 0.62, when: 0.155, attack: 0.012 });
  }

  _playAmbientEvent(kind) {
    switch (kind) {
      case 'thud': {
        const pos = this._ambPos(7, 14);
        this._tone({ type: 'sine', f0: 62, f1: 30, dur: 0.55, vol: 0.34, attack: 0.01, reverb: 0.5, pos });
        this._noise({ dur: 0.5, type: 'lowpass', f0: 140, vol: 0.22, attack: 0.02, buf: 'brown', reverb: 0.6, pos });
        break;
      }
      case 'creak': {
        const pos = this._ambPos(6, 12);
        this._tone({ type: 'sawtooth', f0: 310, f1: 248, dur: 0.7, vol: 0.028, attack: 0.2, reverb: 0.9, pos });
        this._tone({ type: 'triangle', f0: 420, f1: 380, dur: 0.65, vol: 0.03, attack: 0.2, reverb: 0.8, when: 0.12, pos });
        this._noise({ dur: 0.6, type: 'bandpass', f0: 740, f1: 600, q: 2, vol: 0.04, attack: 0.15, reverb: 0.5, pos });
        break;
      }
      case 'drip': {
        const pos = this._ambPos(4, 9);
        this._tone({ type: 'sine', f0: 1500, f1: 860, dur: 0.09, vol: 0.05, attack: 0.002, reverb: 1.3, pos });
        this._tone({ type: 'sine', f0: 1300, f1: 780, dur: 0.08, vol: 0.035, when: 0.27, attack: 0.002, reverb: 1.3, pos });
        break;
      }
      case 'clang': {
        const pos = this._ambPos(6, 13);
        for (const [f, v] of [[286, 0.05], [451, 0.035], [733, 0.03], [1180, 0.02]]) {
          this._tone({ type: 'sine', f0: f, f1: f * 0.995, dur: 1.1, vol: v, attack: 0.003, reverb: 1.5, pos });
        }
        this._noise({ dur: 0.3, type: 'bandpass', f0: 900, q: 3, vol: 0.07, attack: 0.003, reverb: 1.2, pos });
        break;
      }
      case 'zap': {
        const pos = this._ambPos(5, 10);
        this._noise({ dur: 0.42, type: 'bandpass', f0: 3200, q: 4, vol: 0.12, attack: 0.01, reverb: 0.3, pos });
        this._tone({ type: 'sawtooth', f0: 120, dur: 0.36, vol: 0.035, attack: 0.01, pos });
        this._tone({ type: 'square', f0: 60, dur: 0.22, vol: 0.03, when: 0.15, attack: 0.005, pos });
        break;
      }
      case 'slam': {
        const pos = this._ambPos(5, 12);
        this._tone({ type: 'sine', f0: 78, f1: 32, dur: 0.34, vol: 0.4, attack: 0.004, reverb: 0.7, pos });
        this._noise({ dur: 0.22, type: 'lowpass', f0: 620, f1: 120, vol: 0.32, attack: 0.004, reverb: 0.8, pos, buf: 'brown' });
        for (const [f, d] of [[310, 0.0], [523, 0.03], [840, 0.06]]) {
          this._tone({ type: 'triangle', f0: f, f1: f * 0.97, dur: 0.35, vol: 0.035, when: d, attack: 0.004, reverb: 1.1, pos });
        }
        break;
      }
      default:
        break;
    }
  }

  // -------------------------------------------------------------------------
  // 游戏内音效接口
  // -------------------------------------------------------------------------

  footstep(mode = 'walk') {
    if (!this.ready) return;
    const pan = (Math.random() - 0.5) * 0.22;
    if (mode === 'sprint') {
      this._noise({ dur: 0.19, type: 'lowpass', f0: 520, f1: 180, q: 0.7, vol: 0.62, pan, buf: 'brown' });
      this._tone({ type: 'sine', f0: 78, f1: 46, dur: 0.13, vol: 0.34, pan, attack: 0.006 });
      this._noise({ dur: 0.09, type: 'bandpass', f0: 1250, f1: 700, q: 1.1, vol: 0.16, when: 0.008, pan });
    } else if (mode === 'crouch') {
      this._noise({ dur: 0.12, type: 'lowpass', f0: 280, f1: 130, q: 0.7, vol: 0.22, pan, buf: 'brown' });
      this._tone({ type: 'sine', f0: 60, f1: 40, dur: 0.09, vol: 0.1, pan, attack: 0.008 });
    } else {
      this._noise({ dur: 0.16, type: 'lowpass', f0: 380, f1: 150, q: 0.7, vol: 0.4, pan, buf: 'brown' });
      this._tone({ type: 'sine', f0: 68, f1: 44, dur: 0.1, vol: 0.22, pan, attack: 0.007 });
      this._noise({ dur: 0.075, type: 'bandpass', f0: 1100, f1: 650, q: 1.2, vol: 0.085, when: 0.006, pan });
    }
  }

  entityStep(vol = 0.3, pan = 0, running = false) {
    if (!this.ready) return;
    const v = clamp(vol, 0, 1);
    const bus = this.footBus || null;
    this._tone({ type: 'sine', f0: running ? 66 : 54, f1: 28, dur: running ? 0.26 : 0.34, vol: 0.5 * v, pan, attack: 0.012, bus });
    this._noise({ dur: 0.25, type: 'lowpass', f0: 170, f1: 70, q: 0.8, vol: 0.42 * v, pan, buf: 'brown', attack: 0.01, bus });
    if (running) {
      this._noise({ dur: 0.1, type: 'bandpass', f0: 900, q: 1.5, vol: 0.06 * v, pan, when: 0.02, bus });
    }
  }

  // 目标机关专用音效：发电机启动/完成、阀门拧动/关紧
  engineChug() {
    if (!this.ready) return;
    this._tone({ type: 'triangle', f0: 78, f1: 46, dur: 0.22, vol: 0.16, attack: 0.01, reverb: 0.18, bus: this.footBus || null });
    this._noise({ dur: 0.16, type: 'lowpass', f0: 220, f1: 90, vol: 0.14, buf: 'brown', attack: 0.01, bus: this.footBus || null });
  }

  generatorDone() {
    if (!this.ready) return;
    this._tone({ type: 'sawtooth', f0: 56, f1: 62, dur: 1.25, vol: 0.12, attack: 0.05, reverb: 0.35 });
    this._tone({ type: 'triangle', f0: 112, f1: 124, dur: 1.0, vol: 0.06, attack: 0.04, reverb: 0.3 });
    this._noise({ dur: 0.9, type: 'lowpass', f0: 180, f1: 90, vol: 0.11, buf: 'brown', attack: 0.05, reverb: 0.3 });
  }

  valveTurn() {
    if (!this.ready) return;
    this._tone({ type: 'sawtooth', f0: 520, f1: 430, dur: 0.16, vol: 0.032, attack: 0.015, reverb: 0.35 });
    this._noise({ dur: 0.14, type: 'bandpass', f0: 1700, f1: 1300, q: 2.4, vol: 0.06, attack: 0.01, reverb: 0.25 });
  }

  valveDone() {
    if (!this.ready) return;
    this._tone({ type: 'sine', f0: 124, f1: 52, dur: 0.5, vol: 0.1, attack: 0.01, reverb: 0.45 });
    this._noise({ dur: 0.45, type: 'bandpass', f0: 340, f1: 210, q: 1.5, vol: 0.11, attack: 0.02, reverb: 0.35 });
    this._noise({ dur: 0.8, type: 'lowpass', f0: 900, f1: 400, vol: 0.04, attack: 0.05, when: 0.15, reverb: 0.5 });
  }

  pickup(kind = 'fuse') {
    if (!this.ready) return;
    if (kind === 'note') {
      this._noise({ dur: 0.16, type: 'bandpass', f0: 2400, f1: 1200, q: 1.4, vol: 0.14, attack: 0.015, reverb: 0.25 });
      this._noise({ dur: 0.12, type: 'highpass', f0: 3200, vol: 0.05, when: 0.09, attack: 0.01 });
      this._tone({ type: 'triangle', f0: 330, f1: 294, dur: 0.22, vol: 0.03, when: 0.03, attack: 0.02, reverb: 0.4 });
    } else if (kind === 'battery') {
      this._noise({ dur: 0.08, type: 'bandpass', f0: 2400, q: 2, vol: 0.16, attack: 0.002 });
      this._tone({ type: 'triangle', f0: 392, f1: 392, dur: 0.16, vol: 0.13, when: 0.04, reverb: 0.4 });
      this._tone({ type: 'triangle', f0: 587.3, f1: 587.3, dur: 0.24, vol: 0.12, when: 0.12, reverb: 0.5 });
    } else if (kind === 'bottle') {
      this._noise({ dur: 0.07, type: 'bandpass', f0: 1800, q: 2.4, vol: 0.12, attack: 0.002 });
      this._tone({ type: 'triangle', f0: 523, f1: 470, dur: 0.14, vol: 0.08, when: 0.02, reverb: 0.35 });
    } else if (kind === 'almond') {
      // 拧盖 + 吞咽
      this._noise({ dur: 0.12, type: 'bandpass', f0: 2900, f1: 1900, q: 2.5, vol: 0.1, attack: 0.005 });
      for (const [w, f] of [
        [0.16, 190],
        [0.34, 165],
        [0.52, 180],
      ]) {
        this._tone({ type: 'sine', f0: f, f1: f * 0.72, dur: 0.12, vol: 0.12, when: w, attack: 0.02 });
      }
    } else if (kind === 'tape') {
      this._noise({ dur: 0.05, type: 'bandpass', f0: 2200, q: 2, vol: 0.12, attack: 0.002 });
      this._tone({ type: 'triangle', f0: 196, dur: 0.5, vol: 0.05, when: 0.1, attack: 0.05, reverb: 0.4 });
      this._tone({ type: 'sawtooth', f0: 92, f1: 104, dur: 0.45, vol: 0.025, when: 0.1, attack: 0.08 });
    } else {
      this._tone({ type: 'sine', f0: 1568, f1: 1568, dur: 0.32, vol: 0.11, attack: 0.002, reverb: 0.7 });
      this._tone({ type: 'sine', f0: 2093, f1: 2093, dur: 0.28, vol: 0.08, when: 0.055, attack: 0.002, reverb: 0.7 });
      this._tone({ type: 'sine', f0: 2637, f1: 2637, dur: 0.4, vol: 0.06, when: 0.115, attack: 0.002, reverb: 0.8 });
      this._tone({ type: 'sine', f0: 160, f1: 96, dur: 0.16, vol: 0.22, attack: 0.004 });
      this._noise({ dur: 0.06, type: 'bandpass', f0: 1900, q: 2, vol: 0.1, attack: 0.002 });
    }
  }

  doorLocked(fuses = 0) {
    if (!this.ready) return;
    for (let i = 0; i < (fuses >= 3 ? 1 : 2); i++) {
      this._tone({ type: 'square', f0: 86, f1: 70, dur: 0.1, vol: 0.06, when: i * 0.17 });
      this._noise({ dur: 0.1, type: 'bandpass', f0: 2600, q: 2.4, vol: 0.07, when: i * 0.17 + 0.015, reverb: 0.3 });
    }
    this._tone({ type: 'sine', f0: 120, f1: 70, dur: 0.16, vol: 0.12 });
  }

  pulse() {
    if (!this.ready) return;
    for (let i = 0; i < 2; i++) {
      const w = i * 0.42;
      this._tone({ type: 'sine', f0: 1175, f1: 1175, dur: 0.38, vol: 0.09 - i * 0.03, when: w, attack: 0.01, reverb: 1.0 });
      this._tone({ type: 'sine', f0: 1760, f1: 1760, dur: 0.5, vol: 0.035 - i * 0.012, when: w + 0.01, attack: 0.01, reverb: 1.2 });
    }
    this._noise({ dur: 0.22, type: 'bandpass', f0: 2300, q: 2, vol: 0.035, attack: 0.02, reverb: 0.6 });
  }

  stinger() {
    if (!this.ready) return;
    this._tone({ type: 'sawtooth', f0: 520, f1: 68, dur: 0.95, vol: 0.2, attack: 0.01, reverb: 0.5 });
    this._tone({ type: 'sawtooth', f0: 784, f1: 103, dur: 1.0, vol: 0.13, attack: 0.01, reverb: 0.5 });
    this._tone({ type: 'sine', f0: 86, f1: 28, dur: 0.8, vol: 0.5, attack: 0.012 });
    this._noise({ dur: 0.8, type: 'highpass', f0: 900, f1: 300, vol: 0.22, attack: 0.02, reverb: 0.6 });
  }

  chaseScrape(pan = 0) {
    if (!this.ready) return;
    this._noise({ dur: 0.24, type: 'bandpass', f0: 1500, f1: 800, q: 4.5, vol: 0.11, attack: 0.02, pan, reverb: 0.4 });
    this._tone({ type: 'sawtooth', f0: 190, f1: 85, dur: 0.2, vol: 0.035, pan });
  }

  jumpscare() {
    if (!this.ready) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    // 失真尖啸
    const shaper = ctx.createWaveShaper();
    const curve = new Float32Array(1024);
    for (let i = 0; i < 1024; i++) {
      const x = (i / 1023) * 2 - 1;
      curve[i] = Math.tanh(x * 4.2);
    }
    shaper.curve = curve;
    const screamGain = ctx.createGain();
    screamGain.gain.setValueAtTime(0.0001, t);
    screamGain.gain.linearRampToValueAtTime(0.34, t + 0.008);
    screamGain.gain.setValueAtTime(0.3, t + 0.5);
    screamGain.gain.exponentialRampToValueAtTime(0.0001, t + 1.25);
    shaper.connect(screamGain).connect(this.sfxBus);
    const send = ctx.createGain();
    send.gain.value = 0.35;
    screamGain.connect(send).connect(this.reverb);
    for (const [f0, f1, det] of [[210, 760, 0], [340, 1180, 7], [520, 1720, -9], [890, 2480, 12]]) {
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(f0, t);
      o.frequency.exponentialRampToValueAtTime(f1, t + 0.45);
      o.frequency.exponentialRampToValueAtTime(f1 * 0.72, t + 1.2);
      o.detune.value = det;
      const g = ctx.createGain();
      g.gain.value = 0.3;
      o.connect(g).connect(shaper);
      o.start(t);
      o.stop(t + 1.35);
    }
    // 高频刺痛与噪声爆裂
    this._tone({ type: 'sawtooth', f0: 2300, f1: 3150, dur: 0.9, vol: 0.07, attack: 0.005, reverb: 0.3 });
    this._noise({ dur: 0.95, type: 'bandpass', f0: 3400, f1: 1300, q: 0.7, vol: 0.5, attack: 0.004, reverb: 0.4 });
    this._noise({ dur: 1.3, type: 'lowpass', f0: 420, f1: 90, vol: 0.6, attack: 0.004, buf: 'brown' });
    this._tone({ type: 'sine', f0: 72, f1: 26, dur: 1.3, vol: 0.8, attack: 0.008 });
  }

  powerUp() {
    if (!this.ready) return;
    for (let i = 0; i < 3; i++) {
      const w = i * 0.24;
      this._tone({ type: 'sine', f0: 110, f1: 58, dur: 0.16, vol: 0.34, when: w, attack: 0.004 });
      this._noise({ dur: 0.1, type: 'bandpass', f0: 2100, q: 2.4, vol: 0.16, when: w, attack: 0.002, reverb: 0.3 });
      this._tone({ type: 'square', f0: 62, dur: 0.05, vol: 0.05, when: w + 0.02 });
    }
    // 电流爬升
    this._tone({ type: 'sawtooth', f0: 42, f1: 130, dur: 1.1, vol: 0.12, when: 0.72, attack: 0.3, curve: 'exp' });
    this._noise({ dur: 1.2, type: 'lowpass', f0: 180, f1: 3400, q: 1.5, vol: 0.25, when: 0.72, attack: 0.5, reverb: 0.4 });
    // 灯管全亮的冲击
    this._tone({ type: 'sine', f0: 80, f1: 34, dur: 0.8, vol: 0.55, when: 1.85, attack: 0.005 });
    this._noise({ dur: 0.35, type: 'bandpass', f0: 4200, q: 2.5, vol: 0.22, when: 1.85, attack: 0.004, reverb: 0.5 });
    // 门外透进来的“安全”和弦
    const chord = [196, 246.94, 293.66, 392, 587.33];
    chord.forEach((f, i) => {
      this._tone({ type: 'sine', f0: f, dur: 5.5, vol: 0.055, when: 2.5 + i * 0.07, attack: 1.4, hold: 2.2, reverb: 1.1 });
      this._tone({ type: 'triangle', f0: f * 2, dur: 4.2, vol: 0.018, when: 2.6 + i * 0.09, attack: 1.2, hold: 1.2, reverb: 1.0 });
    });
  }

  doorCreak(when = 0) {
    if (!this.ready) return;
    this._tone({ type: 'sawtooth', f0: 104, f1: 148, dur: 1.3, vol: 0.05, when, attack: 0.2, reverb: 0.7 });
    this._tone({ type: 'triangle', f0: 210, f1: 168, dur: 1.5, vol: 0.04, when: when + 0.1, attack: 0.3, reverb: 0.8 });
    this._noise({ dur: 1.4, type: 'bandpass', f0: 620, f1: 880, q: 1.4, vol: 0.09, when, attack: 0.2, reverb: 0.6, buf: 'brown' });
  }

  emptyBattery() {
    if (!this.ready) return;
    this._noise({ dur: 0.06, type: 'bandpass', f0: 1600, q: 2, vol: 0.08, attack: 0.002 });
  }

  lowBatteryTick() {
    if (!this.ready) return;
    this._tone({ type: 'sine', f0: 2100, dur: 0.04, vol: 0.025, attack: 0.002 });
  }

  // 投掷诱饵
  throwWhoosh() {
    if (!this.ready) return;
    this._noise({ dur: 0.22, type: 'bandpass', f0: 700, f1: 2400, q: 1.6, vol: 0.16, attack: 0.03 });
    this._tone({ type: 'sine', f0: 180, f1: 320, dur: 0.18, vol: 0.04, attack: 0.02 });
  }

  // 诱饵落地：金属罐滚动的脆响（空间声，吸引实体）
  bottleImpact(x, z) {
    if (!this.ready) return;
    const pos = { x, y: 0.25, z };
    this._noise({ dur: 0.12, type: 'bandpass', f0: 2600, q: 3.5, vol: 0.34, attack: 0.002, pos, reverb: 0.7 });
    for (const [w, f, v] of [
      [0.0, 1480, 0.12],
      [0.09, 1190, 0.09],
      [0.2, 1640, 0.06],
      [0.33, 1310, 0.045],
    ]) {
      this._tone({ type: 'triangle', f0: f, f1: f * 0.94, dur: 0.16, vol: v, when: w, attack: 0.003, reverb: 0.8, pos });
    }
    this._tone({ type: 'sine', f0: 110, f1: 60, dur: 0.16, vol: 0.2, attack: 0.004, reverb: 0.4, pos });
  }

  lockerEnter() {
    if (!this.ready) return;
    this._tone({ type: 'sawtooth', f0: 160, f1: 118, dur: 0.28, vol: 0.045, attack: 0.03, reverb: 0.3 });
    this._noise({ dur: 0.22, type: 'bandpass', f0: 1350, f1: 820, q: 2.4, vol: 0.09, attack: 0.01, reverb: 0.3 });
    this._tone({ type: 'sine', f0: 82, f1: 54, dur: 0.16, vol: 0.12, attack: 0.004, when: 0.2 });
  }

  lockerExit() {
    if (!this.ready) return;
    this._noise({ dur: 0.2, type: 'bandpass', f0: 1050, f1: 1700, q: 2, vol: 0.09, attack: 0.02, reverb: 0.35 });
    this._tone({ type: 'sawtooth', f0: 128, f1: 176, dur: 0.3, vol: 0.045, attack: 0.04, reverb: 0.3 });
  }

  revive() {
    if (!this.ready) return;
    this._noise({ dur: 0.45, type: 'bandpass', f0: 520, f1: 1300, q: 1.2, vol: 0.16, attack: 0.12, reverb: 0.3 });
    this._tone({ type: 'sine', f0: 174, f1: 262, dur: 0.65, vol: 0.09, attack: 0.1, reverb: 0.5 });
    this._tone({ type: 'triangle', f0: 349, f1: 392, dur: 0.8, vol: 0.045, when: 0.15, attack: 0.2, reverb: 0.6 });
    this._tone({ type: 'sine', f0: 64, f1: 42, dur: 0.2, vol: 0.3, attack: 0.01 });
  }

  downed() {
    if (!this.ready) return;
    this._tone({ type: 'sine', f0: 74, f1: 34, dur: 0.32, vol: 0.42, attack: 0.006 });
    this._noise({ dur: 0.35, type: 'lowpass', f0: 420, f1: 110, vol: 0.3, attack: 0.01, reverb: 0.4, buf: 'brown' });
    this._tone({ type: 'sawtooth', f0: 96, f1: 70, dur: 0.45, vol: 0.05, attack: 0.05, reverb: 0.5 });
  }

  // ---------------------------------------------------------------------------
  // 规则事件 / 出口坚守阶段音效
  // ---------------------------------------------------------------------------
  ruleWarn(kind) {
    if (!this.ready) return;
    if (kind === 'blackout') {
      this._noise({ dur: 0.6, type: 'lowpass', f0: 900, f1: 180, vol: 0.12, attack: 0.08 });
      this._tone({ type: 'sine', f0: 220, f1: 165, dur: 0.55, vol: 0.07, attack: 0.05, reverb: 0.7 });
    } else if (kind === 'enrage') {
      this._tone({ type: 'sawtooth', f0: 58, f1: 86, dur: 0.95, vol: 0.14, attack: 0.18, reverb: 0.9 });
      this._tone({ type: 'sine', f0: 466, f1: 349, dur: 0.5, vol: 0.045, when: 0.12, attack: 0.08, reverb: 0.6 });
    } else {
      this._noise({ dur: 0.85, type: 'bandpass', f0: 600, f1: 1400, q: 2.2, vol: 0.09, attack: 0.25, reverb: 1.1 });
      this._tone({ type: 'sine', f0: 294, f1: 294, dur: 0.9, vol: 0.035, attack: 0.3, reverb: 1.2 });
    }
  }

  blackoutOn() {
    if (!this.ready) return;
    this._tone({ type: 'sine', f0: 190, f1: 48, dur: 0.85, vol: 0.2, attack: 0.01, reverb: 0.5 });
    this._noise({ dur: 0.25, type: 'lowpass', f0: 1200, f1: 180, vol: 0.16, attack: 0.003 });
  }

  blackoutOff() {
    if (!this.ready) return;
    this._tone({ type: 'sine', f0: 52, f1: 210, dur: 0.7, vol: 0.16, attack: 0.06, reverb: 0.4 });
    this._noise({ dur: 0.4, type: 'bandpass', f0: 1800, q: 2, vol: 0.06, attack: 0.05 });
  }

  rageOn() {
    if (!this.ready) return;
    this._tone({ type: 'sawtooth', f0: 46, f1: 72, dur: 1.2, vol: 0.2, attack: 0.15, reverb: 0.9 });
    this._tone({ type: 'sawtooth', f0: 92, f1: 132, dur: 0.9, vol: 0.08, attack: 0.2, reverb: 0.8 });
    this._noise({ dur: 0.8, type: 'lowpass', f0: 700, f1: 260, vol: 0.16, attack: 0.1, buf: 'brown' });
  }

  rageOff() {
    if (!this.ready) return;
    this._noise({ dur: 0.7, type: 'bandpass', f0: 520, f1: 180, q: 1.2, vol: 0.1, attack: 0.12, reverb: 0.6 });
    this._tone({ type: 'sine', f0: 98, f1: 58, dur: 0.7, vol: 0.07, attack: 0.12 });
  }

  echoOn() {
    if (!this.ready) return;
    this._tone({ type: 'sine', f0: 620, f1: 610, dur: 1.6, vol: 0.07, attack: 0.4, reverb: 1.4 });
    this._tone({ type: 'sine', f0: 930, f1: 920, dur: 1.4, vol: 0.04, when: 0.15, attack: 0.4, reverb: 1.4 });
  }

  echoOff() {
    if (!this.ready) return;
    this._tone({ type: 'sine', f0: 400, f1: 280, dur: 0.5, vol: 0.04, attack: 0.1, reverb: 1.0 });
  }

  holdoutOn() {
    if (!this.ready) return;
    for (let i = 0; i < 2; i++) {
      this._tone({ type: 'square', f0: 392, f1: 392, dur: 0.12, vol: 0.05, when: i * 0.32, attack: 0.01, reverb: 0.5 });
      this._tone({ type: 'square', f0: 523, f1: 523, dur: 0.14, vol: 0.05, when: i * 0.32 + 0.13, attack: 0.01, reverb: 0.5 });
    }
    this._tone({ type: 'sawtooth', f0: 55, f1: 55, dur: 1.4, vol: 0.06, attack: 0.4, reverb: 0.6 });
  }

  holdoutOff() {
    if (!this.ready) return;
    this._tone({ type: 'sine', f0: 340, f1: 120, dur: 0.55, vol: 0.09, attack: 0.03, reverb: 0.5 });
  }

  holdoutBeacon() {
    if (!this.ready) return;
    this._tone({ type: 'triangle', f0: 587, f1: 587, dur: 0.22, vol: 0.055, attack: 0.02, reverb: 0.9 });
    this._tone({ type: 'triangle', f0: 440, f1: 440, dur: 0.3, vol: 0.05, when: 0.22, attack: 0.02, reverb: 0.9 });
  }
}

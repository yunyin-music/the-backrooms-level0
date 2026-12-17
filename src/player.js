// 第一人称控制：移动、体力、蹲伏、镜头晃动、手电筒电量

import * as THREE from 'three';
import { EYE_HEIGHT, PLAYER_RADIUS } from './config.js';
import { clamp, damp } from './rng.js';

export class Player {
  constructor(camera) {
    this.camera = camera;
    this.x = 0;
    this.z = 0;
    this.yaw = 0;
    this.pitch = 0;
    this.vx = 0;
    this.vz = 0;
    this.radius = PLAYER_RADIUS;
    this.stamina = 100;
    this.battery = 100;
    this.flashlightOn = false;
    this.flashFactor = 0;
    this.exhausted = false;
    this.restTimer = 0;
    this.eyeCur = EYE_HEIGHT;
    this.crouching = false;
    this.sprinting = false;
    this.moving = false;
    this.speed = 0;
    this.stepAccum = 0;
    this.bobPhase = 0;
    this.bobAmp = 0;
    this.flashFlickerSeed = Math.random() * 100;
    this.roll = 0;
    this.shake = 0;
    this.crouchToggle = false;
    this.crouchLatched = false;
    this.sprintDrainMul = 1;
    this.batteryDrainMul = 1;
    this.lastMode = 'idle';
    this.hidden = false;
    this.calmTimer = 0;
  }

  spawn(x, z, yaw) {
    this.x = x;
    this.z = z;
    this.yaw = yaw;
    this.pitch = 0;
    this.vx = 0;
    this.vz = 0;
    this.stamina = 100;
    this.battery = 100;
    this.flashlightOn = false;
    this.flashFactor = 0;
    this.exhausted = false;
    this.restTimer = 0;
    this.eyeCur = EYE_HEIGHT;
    this.crouching = false;
    this.crouchLatched = false;
    this.sprintDrainMul = 1;
    this.batteryDrainMul = 1;
    this.sprinting = false;
    this.moving = false;
    this.speed = 0;
    this.stepAccum = 0;
    this.bobPhase = 0;
    this.bobAmp = 0;
    this.roll = 0;
    this.shake = 0;
    this.lastMode = 'idle';
    this.hidden = false;
    this.calmTimer = 0;
    this.applyCamera(0, 0);
  }

  // 喝下杏仁水：体力回满，短时间内脚步更轻
  drinkAlmond() {
    this.stamina = 100;
    this.exhausted = false;
    this.restTimer = 0;
    this.calmTimer = 25;
  }

  addLook(dx, dy, sensitivity = 1) {
    const k = 0.0021 * sensitivity;
    this.yaw -= dx * k;
    this.pitch = clamp(this.pitch - dy * k, -1.45, 1.45);
  }

  toggleFlashlight() {
    if (this.battery <= 0) {
      this.flashlightOn = false;
      return { toggled: false, empty: true };
    }
    this.flashlightOn = !this.flashlightOn;
    return { toggled: true, on: this.flashlightOn, empty: false };
  }

  addBattery(amount = 45) {
    this.battery = clamp(this.battery + amount, 0, 100);
  }

  addShake(amount) {
    this.shake = Math.max(this.shake, amount);
  }

  update(dt, keys, world, time) {
    const events = { stepped: null, batteryEmpty: false, lowTick: false };
    if (this.calmTimer > 0) this.calmTimer = Math.max(0, this.calmTimer - dt);
    const k = keys;
    const wantF = (k.has('KeyW') || k.has('ArrowUp') ? 1 : 0) - (k.has('KeyS') || k.has('ArrowDown') ? 1 : 0);
    const wantR = (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') ? 1 : 0);
    if (this.crouchToggle) {
      // 切换式蹲伏：按 C 后保持蹲伏，起跑冲刺会自动起身
      const wantRun = (k.has('ShiftLeft') || k.has('ShiftRight')) && (k.has('KeyW') || k.has('ArrowUp'));
      if (this.crouchLatched && wantRun && !k.has('KeyS') && !k.has('ArrowDown')) this.crouchLatched = false;
      this.crouching = this.crouchLatched || k.has('ControlLeft') || k.has('ControlRight');
    } else {
      this.crouching = k.has('KeyC') || k.has('ControlLeft') || k.has('ControlRight');
    }

    let len = Math.hypot(wantF, wantR);
    if (len > 1) {
      len = 1;
    }
    const movingInput = len > 0.01;

    // 冲刺需要体力，且在恢复前不会自动重新冲刺
    const wantSprint = (k.has('ShiftLeft') || k.has('ShiftRight')) && movingInput && wantF >= 0 && !this.crouching;
    this.sprinting = wantSprint && !this.exhausted && this.stamina > 0.5;
    if (this.sprinting) {
      this.stamina = Math.max(0, this.stamina - 17 * this.sprintDrainMul * dt);
      this.restTimer = 0.9;
      if (this.stamina <= 0) {
        this.exhausted = true;
        this.sprinting = false;
      }
    } else {
      this.restTimer = Math.max(0, this.restTimer - dt);
      if (this.restTimer <= 0) {
        this.stamina = Math.min(100, this.stamina + 12.5 * dt);
      }
      if (this.exhausted && this.stamina > 24) this.exhausted = false;
    }

    let targetSpeed = 0;
    if (movingInput) {
      targetSpeed = this.crouching ? 1.55 : this.sprinting ? 4.85 : 2.9;
      if (wantF < 0) targetSpeed *= 0.82;
    }
    const nf = len > 0.001 ? wantF / len : 0;
    const nr = len > 0.001 ? wantR / len : 0;
    const sy = Math.sin(this.yaw);
    const cy = Math.cos(this.yaw);
    const dirX = -sy * nf + cy * nr;
    const dirZ = -cy * nf - sy * nr;
    this.vx = damp(this.vx, dirX * targetSpeed, 11, dt);
    this.vz = damp(this.vz, dirZ * targetSpeed, 11, dt);

    // 分轴碰撞，可沿墙滑动
    if (world) {
      const nx = this.x + this.vx * dt;
      if (!world.collides(nx, this.z, this.radius)) this.x = nx;
      else this.vx *= 0.2;
      const nz = this.z + this.vz * dt;
      if (!world.collides(this.x, nz, this.radius)) this.z = nz;
      else this.vz *= 0.2;
    } else {
      this.x += this.vx * dt;
      this.z += this.vz * dt;
    }

    this.speed = Math.hypot(this.vx, this.vz);
    this.moving = this.speed > 0.25;
    const mode = !this.moving ? 'idle' : this.sprinting ? 'sprint' : this.crouching ? 'crouch' : 'walk';
    this.lastMode = mode;
    events.mode = mode;

    // 步幅与脚步事件
    const stride = mode === 'sprint' ? 1.08 : mode === 'crouch' ? 0.62 : 0.8;
    if (this.moving) {
      this.stepAccum += this.speed * dt;
      this.bobPhase += (this.speed * dt * Math.PI) / stride;
      if (this.stepAccum >= stride) {
        this.stepAccum -= stride;
        events.stepped = mode === 'idle' ? 'walk' : mode === 'sprint' ? 'sprint' : mode === 'crouch' ? 'crouch' : 'walk';
      }
    } else {
      this.stepAccum = Math.min(this.stepAccum, stride * 0.5);
    }

    // 视线高度平滑过渡
    const eyeTarget = this.crouching ? 1.02 : EYE_HEIGHT;
    this.eyeCur = damp(this.eyeCur, eyeTarget, 10, dt);
    const ampTarget = !this.moving ? 0 : mode === 'sprint' ? 0.055 : mode === 'crouch' ? 0.018 : 0.03;
    this.bobAmp = damp(this.bobAmp, ampTarget, 8, dt);
    const bobY = Math.sin(this.bobPhase * 2) * this.bobAmp;
    const lateral = Math.sin(this.bobPhase) * this.bobAmp * 0.55;
    const rollTarget = (wantR * -0.012 + Math.sin(this.bobPhase) * (mode === 'sprint' ? 0.012 : 0.004)) * (this.moving ? 1 : 0.3);
    this.roll = damp(this.roll, rollTarget, 6, dt);

    // 手电筒电量
    if (this.flashlightOn) {
      this.battery = Math.max(0, this.battery - 0.95 * this.batteryDrainMul * dt);
      if (this.battery <= 0) {
        this.flashlightOn = false;
        events.batteryEmpty = true;
      }
      let f = 1;
      if (this.battery < 20) {
        // 低电量时闪烁
        const n = Math.sin(time * 37 + this.flashFlickerSeed) * Math.sin(time * 61 + this.flashFlickerSeed * 2);
        f = n > 0.15 ? 1 : 0.22 + Math.random() * 0.3;
        if (Math.random() < dt * 1.1) events.lowTick = true;
      }
      this.flashFactor = damp(this.flashFactor, this.flashlightOn ? f : 0, 22, dt);
    } else {
      this.flashFactor = damp(this.flashFactor, 0, 22, dt);
    }

    // 镜头震动衰减
    this.shake = Math.max(0, this.shake - dt * 2.2);

    this.applyCamera(lateral, bobY);
    return events;
  }

  applyCamera(lateral = 0, bobY = 0) {
    const sy = Math.sin(this.yaw);
    const cy = Math.cos(this.yaw);
    // 右向量 = (cos yaw, -sin yaw)
    const rx = cy;
    const rz = -sy;
    const shakeX = (Math.random() - 0.5) * this.shake * 0.03;
    const shakeY = (Math.random() - 0.5) * this.shake * 0.03;
    this.camera.position.set(this.x + rx * lateral + shakeX, this.eyeCur + bobY + 0.035 + shakeY, this.z + rz * lateral + shakeX * 0.5);
    this.camera.rotation.order = 'YXZ';
    this.camera.rotation.set(this.pitch, this.yaw, this.roll);
  }

  noiseRadius() {
    let r;
    if (!this.moving) r = 0.7;
    else if (this.crouching) r = 1.8;
    else if (this.sprinting) r = 12;
    else r = 4.9;
    if (this.calmTimer > 0) r *= 0.62;
    return r;
  }

  noiseLevel() {
    if (!this.moving) return 0;
    if (this.crouching) return 0.22;
    if (this.sprinting) return 1;
    return 0.52;
  }
}

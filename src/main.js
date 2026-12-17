// THE BACKROOMS · LEVEL 0 —— 主流程与状态机

import * as THREE from 'three';
import { LEVELS, getLevel } from './levels.js';
import { FOV, COLORS } from './config.js';
import { createTextures } from './textures.js';
import { World } from './world.js';
import { Player } from './player.js';
import { Entity } from './entity.js';
import { AudioEngine } from './audio.js';
import { PostFX } from './post.js';
import { setForcedScheme } from './maze.js';
import { Net } from './net.js';
import { clamp, lerp, damp, smoothstep } from './rng.js';

const $ = (id) => document.getElementById(id);

const QUALITY = {
  high: { pr: 1.75, lights: 9, dust: true, bloom: 0.46, label: '高' },
  medium: { pr: 1.35, lights: 6, dust: true, bloom: 0.43, label: '中' },
  low: { pr: 1, lights: 4, dust: false, bloom: 0.36, label: '低' },
};

const SETTINGS_KEY = 'backrooms_level0_settings_v1';

const G = {
  state: 'boot',
  time: 0,
  dt: 0,
  runTime: 0,
  introTime: 0,
  introToken: 0,
  attackTime: 0,
  winTime: 0,
  titleTime: 0,
  quality: 'high',
  sensitivity: 1.0,
  muted: false,
  reducedFx: false,
  crouchToggle: false,
  volume: 82,
  fov: FOV,
  bloomOff: false,
  fps60: false,
  resScale: 1,
  seed: 1,
  levelId: 0,
  completedLevels: 0,
  autoHud: true,
  hudIdle: 0,
  fuses: 0,
  batteriesUsed: 0,
  notesRead: 0,
  bottles: 0,
  bottlesThrown: 0,
  almondsUsed: 0,
  tapes: 0,
  selfRescueUsed: false,
  pendingDowned: false,
  pressure: 0,
  prevEntityState: '',
  entityGrace: 0,
  entityActive: false,
  fear: 0,
  terror: 0,
  pulse: 0,
  traceTimer: 0,
  traceCooldown: 0,
  holdProgress: 0,
  holdId: null,
  workSoundTimer: 0,
  denyCooldown: 0,
  interactTarget: null,
  toastTimer: 0,
  toastQueue: [],
  pointerLocked: false,
  lockWarned: false,
  lockSkip: 0,
  perfSlow: 0,
  autoDowngraded: false,
  snapTimer: 0,
  netSendTimer: 0,
  entityTargetId: 'self',
  winFromPos: new THREE.Vector3(),
  winToPos: new THREE.Vector3(),
  winFromYaw: 0,
  winFromPitch: 0,
  hideDust: false,
  rule: null,
  ruleId: 'blackout',
  ruleActive: false,
  ruleNext: 30,
  ruleRemain: 0,
  ruleWarned: false,
  ruleClock: 0,
  holdoutActive: false,
  holdoutTime: 0,
  holdoutTotal: 16,
  holdoutInRange: true,
  holdoutPulse: 0,
};

// 三种目标方案：按种子随机，HUD、提示与交互全部复用同一套框架
const SCHEME_INFO = {
  fuses: {
    slots: ['保险丝 01', '保险丝 02', '保险丝 03'],
    signal: '保险丝信号',
    title: '找到并回收 3 枚保险丝',
    sub: '它们被落在迷宫的某个角落 · 按 Q 发射信号脉冲',
    doneTitle: '前往出口，恢复供电',
    doneSub: '寻找发红光的 EXIT 灯牌 · 按 Q 可追踪出口方向',
    intro: '目标：找到 3 枚保险丝，修复出口配电箱',
    toastOne: (n) => `保险丝已回收（${n} / 3）`,
    toastAll: '3 枚保险丝已集齐。前往红色 EXIT 灯牌，恢复供电。',
    cue: '……配电箱的电流声在走廊里回荡。',
    readyLabel: '按住 E · 恢复供电，打开出口',
    readyDuration: 2.8,
    lockedLabel: (n) => `按住 E · 配电箱还差 ${n} 枚保险丝`,
    denyToast: (n) => (n === 3 ? '配电箱没有反应。还差 3 枚保险丝。' : `配电箱的指示灯还暗着。还差 ${n} 枚保险丝。`),
  },
  generator: {
    slots: ['机组 01', '机组 02', '机组 03'],
    signal: '发电机信号',
    title: '启动 3 台备用发电机',
    sub: '按住 E 逐台启动，指示灯逐段亮起 · 轰鸣会引来注意',
    doneTitle: '前往出口，合上总闸',
    doneSub: '寻找发红光的 EXIT 灯牌 · 按 Q 可追踪出口方向',
    intro: '目标：启动 3 台备用发电机，为出口合上总闸',
    toastOne: (n) => `备用发电机已启动（${n} / 3）`,
    toastAll: '3 台发电机已就绪。前往红色 EXIT 灯牌，合上总闸。',
    cue: '……发电机的轰鸣声在走廊里回荡。',
    readyLabel: '按住 E · 合上总闸，打开出口',
    readyDuration: 1.8,
    lockedLabel: (n) => `按住 E · 总闸未通电，还有 ${n} 台机组未启动`,
    denyToast: (n) => `总闸没有反应。还有 ${n} 台发电机没启动。`,
  },
  valves: {
    slots: ['阀门 01', '阀门 02', '阀门 03'],
    signal: '阀门信号',
    title: '关闭 3 处泄漏阀门',
    sub: '按住 E 拧紧阀轮，止住积水后出口才会解锁',
    doneTitle: '前往出口，打开闸门',
    doneSub: '寻找发红光的 EXIT 灯牌 · 按 Q 可追踪出口方向',
    intro: '目标：关闭 3 处泄漏阀门，解除出口水压锁',
    toastOne: (n) => `泄漏阀门已关闭（${n} / 3）`,
    toastAll: '3 处泄漏均已止住。前往红色 EXIT 灯牌，打开闸门。',
    cue: '……管道的金属声顺着墙壁传了出去。',
    readyLabel: '按住 E · 排空积水，打开出口',
    readyDuration: 2.2,
    lockedLabel: (n) => `按住 E · 水压锁未解除，还有 ${n} 处阀门泄漏`,
    denyToast: (n) => `闸门被水压锁死。还有 ${n} 处阀门在漏。`,
  },
};

function schemeInfo() {
  return SCHEME_INFO[(world && world.scheme) || 'fuses'] || SCHEME_INFO.fuses;
}

// ============================================================================
// 每局规则 + 出口坚守阶段
// ============================================================================

function ruleNoiseMul() {
  const rule = G.rule;
  if (!rule) return 1;
  let m = 1;
  if (rule.id === 'echo') m *= G.ruleActive ? 2.0 : 1.25;
  else if (rule.id === 'blackout' && G.ruleActive) m *= 1.25;
  else if (rule.id === 'enrage' && G.ruleActive) m *= 1.35;
  return m;
}

function applyRuleVisuals() {
  const rule = G.rule;
  const active = !!G.ruleActive;
  if (world && rule && rule.id === 'blackout') {
    if (world.blackout !== active) world.setBlackout(active);
  } else if (world && world.blackout) {
    world.setBlackout(false);
  }
  if (entity) {
    entity.overdrive = active && rule && rule.id === 'enrage' ? 1.22 : 1;
    entity.sightMul = rule && rule.id === 'echo' ? 0.82 : 1;
  }
  if (player) {
    player.sprintDrainMul = active && G.levelId === 2 ? 2 : 1;
    player.batteryDrainMul = active && G.levelId === 3 ? 3 : 1;
  }
  if (world && world.level) world.eventActive = active;
}

function nextRuleDelay() {
  const rule = G.rule || RULES[0];
  const [a, b] = rule.interval;
  const n = Math.abs(Math.sin((G.ruleClock + G.seed * 0.013) * 3.17) * 0.66 + 0.17);
  return a + n * (b - a);
}

function updateRules(dt) {
  if (!G.rule) return;
  if (net && net.active && !net.isHost) {
    // 客户端由主机快照同步规则状态，只做本地视觉映射
    applyRuleVisuals();
    return;
  }
  const rule = G.rule;
  G.ruleClock += dt;
  if (!G.ruleActive) {
    G.ruleNext -= dt;
    if (!G.ruleWarned && G.ruleNext <= rule.warn) {
      G.ruleWarned = true;
      pushToast(ruleText('warn'), 3.4, 'amber', true);
      audio.ruleWarn(rule.id);
    }
    if (G.ruleNext <= 0) {
      G.ruleActive = true;
      G.ruleWarned = false;
      G.ruleRemain = rule.active;
      pushToast(ruleText('active'), 3.8, 'danger', true);
      if (rule.id === 'blackout') audio.blackoutOn();
      else if (rule.id === 'enrage') {
        audio.rageOn();
        world.flickerSurge(1.0);
      } else audio.echoOn();
    }
  } else {
    G.ruleRemain -= dt;
    if (G.ruleRemain <= 0) {
      G.ruleActive = false;
      G.ruleRemain = 0;
      G.ruleNext = nextRuleDelay();
      pushToast(ruleText('end'), 2.2, 'amber', true);
      if (rule.id === 'blackout') audio.blackoutOff();
      else if (rule.id === 'enrage') audio.rageOff();
      else audio.echoOff();
    }
  }
  applyRuleVisuals();
}

function holdoutDuration() {
  const coop = !!(net && net.active);
  return Math.max(8, (coop ? 18 : 16) - G.tapes * 2);
}

function exitDistance(x, z) {
  if (!world || !world.exit) return Infinity;
  return Math.hypot(world.exit.interactPos.x - x, world.exit.interactPos.z - z);
}

function anyAliveInHoldoutRange() {
  if (!world || !world.exit) return false;
  const inR = (x, z) => exitDistance(x, z) <= 7.0;
  if (G.state === 'playing' && !player.hidden && inR(player.x, player.z)) return true;
  if (net && net.active && net.isHost) {
    for (const link of net.peers.values()) {
      const s = link.state;
      if (!s || typeof s.x !== 'number' || s.dead || s.downed || s.hidden) continue;
      if (inR(s.x, s.z)) return true;
    }
  }
  return false;
}

function startHoldout() {
  if (G.holdoutActive || G.fuses < 3) return;
  G.holdoutActive = true;
  G.holdoutTime = 0;
  G.holdoutTotal = holdoutDuration();
  G.holdoutInRange = true;
  G.holdoutPulse = 0.8;
  if (ui.holdout) ui.holdout.classList.remove('hidden');
  audio.holdoutOn();
  pushToast(`出口解锁启动！在出口附近坚守 ${G.holdoutTotal} 秒——它会循着电流声赶来。`, 4.4, 'danger', true);
  updateHoldoutHud();
  if (net && net.active && net.isHost) broadcastSnapshot();
}

function cancelHoldout(notify = true) {
  if (!G.holdoutActive) return;
  G.holdoutActive = false;
  G.holdoutTime = 0;
  G.holdoutTotal = 0;
  if (ui.holdout) ui.holdout.classList.add('hidden');
  audio.holdoutOff();
  if (notify) {
    pushToast('出口解锁中断——回到出口旁重新启动。', 3.0, 'amber', true);
    if (net && net.active && net.isHost) broadcastSnapshot();
  }
}

function updateHoldoutHud() {
  if (!ui.holdout) return;
  const remain = Math.max(0, G.holdoutTotal - G.holdoutTime);
  const pct = G.holdoutTotal > 0 ? clamp(G.holdoutTime / G.holdoutTotal, 0, 1) * 100 : 0;
  if (ui.holdoutBar) ui.holdoutBar.style.width = `${pct.toFixed(1)}%`;
  if (ui.holdoutTimer) {
    const tt = `${remain.toFixed(1)}s`;
    if (ui.holdoutTimer.textContent !== tt) ui.holdoutTimer.textContent = tt;
  }
  if (ui.holdoutHint) {
    const hint = G.holdoutInRange
      ? '留在出口 7 米内 · 解锁完成后通道开启'
      : '回到出口附近！解锁进度正在倒退';
    if (ui.holdoutHint.textContent !== hint) ui.holdoutHint.textContent = hint;
  }
  ui.holdout.classList.toggle('out', !G.holdoutInRange);
}

function updateHoldout(dt) {
  if (!G.holdoutActive) {
    if (ui.holdout && !ui.holdout.classList.contains('hidden')) ui.holdout.classList.add('hidden');
    return;
  }
  const solo = !(net && net.active);
  if (solo && G.state === 'downed') {
    // 单机倒地时暂停坚守进度，避免被扑倒直接抹掉全部进度
    updateHoldoutHud();
    return;
  }
  const hostAuth = solo || net.isHost;
  if (hostAuth) {
    const inRange = anyAliveInHoldoutRange();
    G.holdoutInRange = inRange;
    if (inRange) {
      G.holdoutTime += dt;
      G.holdoutPulse -= dt;
      if (G.holdoutPulse <= 0) {
        G.holdoutPulse = 4.4;
        audio.holdoutBeacon();
        if (entity.active) {
          const ex = world.exit.interactPos;
          entity.hearDisturbance(ex.x, ex.z, G.time);
        }
      }
      if (G.holdoutTime >= G.holdoutTotal) {
        cancelHoldout(false);
        if (net && net.active) {
          if (net.isHost) {
            if (G.state === 'playing') beginWin();
            else {
              net.sendAll({ t: 'win' });
              broadcastSnapshot();
            }
          }
        } else {
          beginWin();
        }
        return;
      }
    } else {
      G.holdoutTime = Math.max(0, G.holdoutTime - dt * 0.5);
      if (G.holdoutTime <= 0.01) {
        cancelHoldout(true);
        return;
      }
    }
  }
  updateHoldoutHud();
  if (world && G.holdoutInRange && Math.sin(G.time * 6) > 0.95) world.flickerSurge(0.18);
}

// 散落在迷宫里的便条文本
const NOTE_DOCS = [
  {
    title: '员工须知 · 第 7 条',
    body: '欢迎成为 Level 0 的维护人员。\n\n请勿奔跑：地毯下的潮气会让脚步声传得比你以为的更远。\n请勿直视日光灯过久：它会记住你的脸。\n\n如听到走廊深处传来不属于自己的脚步，请蹲下，屏住呼吸，等它走远。\n\n——它有时会假装走远。',
  },
  {
    title: 'B-07 区维护记录',
    body: '7 月 9 日：配电箱第三次跳闸。\n7 月 10 日：有人把三枚保险丝拆下来，藏进了迷宫深处。\n7 月 11 日：灯开始自己闪。\n7 月 12 日：我们把出口从里面封死了——它跟着电流声走。\n\n如果你找到了这张纸，说明它还没找到你。',
  },
  {
    title: '写在墙角的字条',
    body: '蹲下。\n别开手电。\n别相信“脚步声远了”。\n\n我数到第七天的时候，它从我来时的方向绕了回来。\n它记得我最后一次弄出声响的地方。',
  },
  {
    title: '值班日志（残页）',
    body: '第 14 天。\n墙纸又受潮了，霉斑像一张张侧过来的脸。\n天花板上的灯管在半夜同时暗了一瞬，像有什么东西从下面走过。\n\n我把剩下的电池放在纸箱上。\n如果你看到这条记录，说明你要么很幸运，要么离它非常近。',
  },
  {
    title: '一张揉皱的便条',
    body: '他们说红色 EXIT 灯牌后面是自由的空气。\n我推开那扇门时，只听见了另一条走廊里同样熟悉的嗡鸣。\n\n——出口不是离开，只是换一条走廊。\n——但至少，灯是亮的。',
  },
];

// 可收集的磁带录音文本
const TAPE_DOCS = [
  {
    title: '磁带 01 · 巡查录音',
    body: '[磁带沙沙作响]\n\n“……今天是第 4 天。办公区的灯又开始闪了。\n我把空罐子放在走廊拐角，身上还剩两个。\n\n如果你听见罐子砸在地上的声音——别回头。\n那是给它的。”\n\n[录音在一声金属滚动里中断]',
  },
  {
    title: '磁带 02 · 求救录音',
    body: '[背景是持续的水声和日光灯嗡鸣]\n\n“泳池房的水排不干，阀门一直漏。\n我们三个人轮流拧，谁都不肯一个人去。\n\n后来有人躲进了储物柜。\n柜门合上的那一刻，我听见它在外面停了三秒……\n千万别让它看见你钻进去。”\n\n[录音结束]',
  },
  {
    title: '磁带 03 · 最后一段',
    body: '[呼吸急促，脚步声在远处回响]\n\n“仓库的货架后面有杏仁水。喝了能让手不抖。\n我把三枚……不，三处机关都做好了。\n\n如果我倒下了，别管我。\n把磁带放回去，然后去开门。”\n\n[磁带仍在转动，但已经没有声音了]',
  },
];

// 每局随机规则：让同样的护送 / 搜寻流程产生不同的节奏
const RULES = [
  {
    id: 'blackout',
    name: '停电夜',
    desc: '每隔约半分钟灯光会熄灭数秒；黑暗里它的感知更敏锐，手电也会更显眼。',
    interval: [28, 38],
    active: 9,
    warn: 4,
  },
  {
    id: 'enrage',
    name: '猎杀时刻',
    desc: '它会周期性陷入狂暴：移动速度、听觉与视距大幅增强，提前找掩体或准备诱饵。',
    interval: [36, 46],
    active: 12,
    warn: 4,
  },
  {
    id: 'echo',
    name: '回响走廊',
    desc: '它的视力变差，但声音传得更远；回响涌起时任何脚步都会被放大数倍。',
    interval: [30, 40],
    active: 8,
    warn: 4,
  },
];

const RULE_EVENT_TEXT = {
  blackout: {
    warn: '头顶的灯管开始不稳定地嗡鸣……几秒后整片区域将断电。',
    active: '断电了！黑暗里它更敏锐——别让手电或脚步暴露你。',
    end: '……灯光恢复了。',
  },
  enrage: {
    warn: '走廊深处传来低沉的喉音……它即将进入猎杀时刻。',
    active: '猎杀时刻！它加速了——找储物柜、蹲下，或用诱饵引开它。',
    end: '……它的呼吸渐渐平复下来。',
  },
  echo: {
    warn: '墙壁开始回响……你的脚步会被传得更远。',
    active: '回响涌起！停止奔跑，蹲下或静止，别让声音出卖你。',
    end: '回响退去了。',
  },
};

function ruleText(stage) {
  if (G.rule && G.rule.messages && G.rule.messages[stage]) return G.rule.messages[stage];
  const texts = RULE_EVENT_TEXT[G.rule && G.rule.id] || RULE_EVENT_TEXT.blackout;
  return texts[stage];
}

function ruleForSeed(seed) {
  const levelRule = getLevel(G.levelId).rule;
  if (levelRule) return levelRule;
  const n = Math.abs(Math.floor(seed)) % RULES.length;
  return RULES[n];
}

function selectLevel(levelId, rebuild = true, fromHost = false) {
  if (net && net.active && !net.isHost && !fromHost) return;
  const id = ((Math.trunc(levelId) % LEVELS.length) + LEVELS.length) % LEVELS.length;
  if (id === G.levelId && !rebuild) return;
  G.levelId = id;
  syncSettingsUI();
  saveSettings();
  document.title = `THE BACKROOMS · ${getLevel(id).code}`;
  if (rebuild && world && G.state === 'title') {
    G.seed = makeSeed();
    world.build(G.seed, G.levelId);
    G.titleTime = 0;
    if (entity) entity.deactivate();
  }
  if (net && net.active && net.isHost) broadcastLobbyReady();
}

let renderer, scene, camera, post, world, player, entity, audio, flashlight, hemi;
let clockLast = 0;
let dragging = false;
let dragLastX = 0;
let dragLastY = 0;
const keys = new Set();
let ui = {};
let net = null;
const avatars = new Map();
let avatarGeo = null;
let frameGateLast = 0;
let keyHelpOpen = false;
let lobbyReady = false;
let lobbyReadyState = {};
let coopCountdown = null;
let coopStarting = false;
let leaveConfirmAt = 0;
let leaveConfirmTimer = 0;
let teamHudCache = '';
let teamHudTimer = 0;
let lobbyPeerIds = new Set();

// 躲藏状态
const hideState = {
  locker: null,
  yawOffset: 0,
  pitch: 0,
  cooldown: 0,
  releaseWait: false,
};

// 倒地状态
const downedState = {
  timer: 0,
  total: 25,
  progress: 0,
  helper: false,
  uiKey: '',
  sendTimer: 0,
};

// 投掷中的诱饵（视觉抛物线 + 落地噪声）
let throwables = [];
let reviveTargetId = null;

// 死亡后的观战状态
const spec = {
  active: false,
  targetId: null,
  mode: 'third', // 'first' | 'third'
  yawOffset: 0,
  pitch: 0,
  zoom: 0,
  dragging: false,
  camInit: false,
  camX: 0,
  camY: 0,
  camZ: 0,
  camYaw: 0,
  uiKey: '',
};

const hudCache = { st: -1, bat: -1, noise: -1, tc: '', flash: '', lowS: null, lowB: null, loud: null };
const tmpV = new THREE.Vector3();
const tmpV2 = new THREE.Vector3();

function makeSeed() {
  return ((Date.now() & 0xffffff) ^ Math.floor(Math.random() * 0xffffffff)) >>> 0;
}

function pad(n) {
  return n < 10 ? '0' + n : '' + n;
}

function formatClock(sec) {
  const s = Math.max(0, Math.floor(sec));
  return `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`;
}

function formatShort(sec) {
  const s = Math.max(0, Math.floor(sec));
  return `${pad(Math.floor(s / 60))}:${pad(s % 60)}`;
}

function completedLevelCount() {
  let n = 0;
  for (let i = 0; i < LEVELS.length; i++) if (G.completedLevels & (1 << i)) n++;
  return n;
}

function angleShortest(from, to) {
  let d = (to - from) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}

// ============================================================================
// 初始化
// ============================================================================

function cacheUI() {
  ui = {
    boot: $('boot'),
    bootNote: $('bootNote'),
    hud: $('hud'),
    hudVitals: document.querySelector('.hud-vitals'),
    objective: document.querySelector('.hud-objective'),
    prevLevel: $('prevLevel'),
    nextLevel: $('nextLevel'),
    levelCode: $('levelCode'),
    levelName: $('levelName'),
    levelProgress: $('levelProgress'),
    titleDesc: $('titleDesc'),
    objKicker: document.querySelector('.obj-kicker'),
    introKicker: $('introKicker'),
    introLines: Array.from(document.querySelectorAll('#intro .intro-line:not(.accent)')),
    winKicker: $('winKicker'),
    winTwist: $('winTwist'),
    winProgress: $('winProgress'),
    bootSub: document.querySelector('.boot-sub'),
    lobbyLevel: $('lobbyLevel'),
    timecode: $('timecode'),
    objTitle: $('objTitle'),
    objSub: $('objSub'),
    fuseSlots: Array.from(document.querySelectorAll('.fuse-slot')),
    signal: $('signal'),
    signalArrow: $('signalArrow'),
    signalLabel: $('signalLabel'),
    signalDist: $('signalDist'),
    staminaPct: $('staminaPct'),
    staminaBar: $('staminaBar'),
    batteryPct: $('batteryPct'),
    batteryBar: $('batteryBar'),
    noiseBars: $('noiseBars'),
    noiseBarItems: Array.from(document.querySelectorAll('#noiseBars i')),
    flashHint: $('flashHint'),
    invBottle: $('invBottle'),
    invTape: $('invTape'),
    throwHint: $('throwHint'),
    hideOverlay: $('hideOverlay'),
    downedPanel: $('downedPanel'),
    downedSub: $('downedSub'),
    downedBar: $('downedBar'),
    downedTimer: $('downedTimer'),
    noteKicker: $('noteKicker'),
    ruleChip: $('ruleChip'),
    ruleName: $('ruleName'),
    ruleState: $('ruleState'),
    holdout: $('holdout'),
    holdoutTimer: $('holdoutTimer'),
    holdoutBar: $('holdoutBar'),
    holdoutHint: $('holdoutHint'),
    crosshair: $('crosshair'),
    prompt: $('prompt'),
    promptText: $('promptText'),
    promptBar: $('promptBar'),
    toast: $('toast'),
    intro: $('intro'),
    fade: $('fade'),
    title: $('title'),
    titleQualityLabel: $('titleQualityLabel'),
    btnStart: $('btnStart'),
    btnLan: $('btnLan'),
    introGoal: $('introGoal'),
    lobby: $('lobby'),
    lobbyEntry: $('lobbyEntry'),
    lobbyRoom: $('lobbyRoom'),
    lobbyName: $('lobbyName'),
    lobbyCode: $('lobbyCode'),
    lobbyVoice: $('lobbyVoice'),
    lobbyVoiceInfo: $('lobbyVoiceInfo'),
    lobbyStatus: $('lobbyStatus'),
    lobbyUrl: $('lobbyUrl'),
    lobbyPlayers: $('lobbyPlayers'),
    lobbyReadyInfo: $('lobbyReadyInfo'),
    lobbyCountdown: $('lobbyCountdown'),
    lobbyCountdownNum: $('lobbyCountdownNum'),
    lobbyCountdownHint: $('lobbyCountdownHint'),
    btnLobbyReady: $('btnLobbyReady'),
    btnLobbyReadyLabel: $('btnLobbyReadyLabel'),
    roomCodeText: $('roomCodeText'),
    btnCreateRoom: $('btnCreateRoom'),
    btnJoinRoom: $('btnJoinRoom'),
    btnLanStart: $('btnLanStart'),
    btnLanLeave: $('btnLanLeave'),
    btnHow: $('btnHow'),
    btnSettings: $('btnSettings'),
    panelHow: $('panelHow'),
    panelSettings: $('panelSettings'),
    titleSens: $('titleSens'),
    titleSensVal: $('titleSensVal'),
    titleVolume: $('titleVolume'),
    titleVolumeVal: $('titleVolumeVal'),
    titleFov: $('titleFov'),
    titleFovVal: $('titleFovVal'),
    titleQuality: $('titleQuality'),
    titleResScale: $('titleResScale'),
    titleMute: $('titleMute'),
    titleReduceFx: $('titleReduceFx'),
    titleCrouchToggle: $('titleCrouchToggle'),
    titleAutoHud: $('titleAutoHud'),
    titleBloomOff: $('titleBloomOff'),
    titleFps60: $('titleFps60'),
    titleFullscreen: $('titleFullscreen'),
    pause: $('pause'),
    btnResume: $('btnResume'),
    btnRestartPause: $('btnRestartPause'),
    btnQuit: $('btnQuit'),
    pauseSens: $('pauseSens'),
    pauseSensVal: $('pauseSensVal'),
    pauseVolume: $('pauseVolume'),
    pauseVolumeVal: $('pauseVolumeVal'),
    pauseFov: $('pauseFov'),
    pauseFovVal: $('pauseFovVal'),
    pauseQuality: $('pauseQuality'),
    pauseResScale: $('pauseResScale'),
    pauseMute: $('pauseMute'),
    pauseReduceFx: $('pauseReduceFx'),
    pauseCrouchToggle: $('pauseCrouchToggle'),
    pauseAutoHud: $('pauseAutoHud'),
    pauseBloomOff: $('pauseBloomOff'),
    pauseFps60: $('pauseFps60'),
    pauseFullscreen: $('pauseFullscreen'),
    teamPanel: $('teamPanel'),
    teamCount: $('teamCount'),
    teamList: $('teamList'),
    keyHelp: $('keyHelp'),
    note: $('note'),
    noteTitle: $('noteTitle'),
    noteBody: $('noteBody'),
    death: $('death'),
    deathTime: $('deathTime'),
    deathFuses: $('deathFuses'),
    deathBatteries: $('deathBatteries'),
    deathNotes: $('deathNotes'),
    btnRetry: $('btnRetry'),
    btnDeathTitle: $('btnDeathTitle'),
    spectatePanel: $('spectatePanel'),
    specTarget: $('specTarget'),
    specIndex: $('specIndex'),
    specHint: $('specHint'),
    specViewLabel: $('specViewLabel'),
    btnSpecPrev: $('btnSpecPrev'),
    btnSpecNext: $('btnSpecNext'),
    btnSpecView: $('btnSpecView'),
    btnSpecTitle: $('btnSpecTitle'),
    win: $('win'),
    winTime: $('winTime'),
    winBatteries: $('winBatteries'),
    winNotes: $('winNotes'),
    btnAgain: $('btnAgain'),
    btnContinue: $('btnContinue'),
    btnWinTitle: $('btnWinTitle'),
  };
}

function loadSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return;
    const s = JSON.parse(raw);
    if (Number.isInteger(s.levelId)) G.levelId = clamp(s.levelId, 0, LEVELS.length - 1);
    if (Number.isInteger(s.completedLevels)) G.completedLevels = s.completedLevels & ((1 << LEVELS.length) - 1);
    if (typeof s.autoHud === 'boolean') G.autoHud = s.autoHud;
    if (Number.isFinite(s.sensitivity)) G.sensitivity = clamp(s.sensitivity, 0.3, 2.2);
    if (s.quality && QUALITY[s.quality]) G.quality = s.quality;
    if (typeof s.muted === 'boolean') G.muted = s.muted;
    if (typeof s.reducedFx === 'boolean') G.reducedFx = s.reducedFx;
    if (typeof s.crouchToggle === 'boolean') G.crouchToggle = s.crouchToggle;
    if (Number.isFinite(s.volume)) G.volume = clamp(Math.round(s.volume), 0, 100);
    if (Number.isFinite(s.fov)) G.fov = clamp(Math.round(s.fov), 65, 95);
    if (typeof s.bloomOff === 'boolean') G.bloomOff = s.bloomOff;
    if (typeof s.fps60 === 'boolean') G.fps60 = s.fps60;
    if (Number.isFinite(s.resScale)) G.resScale = [1, 0.85, 0.7].includes(s.resScale) ? s.resScale : 1;
  } catch (e) {
    /* 无痕模式或禁用存储时忽略 */
  }
}

function saveSettings() {
  try {
    localStorage.setItem(
      SETTINGS_KEY,
      JSON.stringify({
        levelId: G.levelId,
        completedLevels: G.completedLevels,
        autoHud: G.autoHud,
        sensitivity: G.sensitivity,
        quality: G.quality,
        muted: G.muted,
        reducedFx: G.reducedFx,
        crouchToggle: G.crouchToggle,
        volume: G.volume,
        fov: G.fov,
        bloomOff: G.bloomOff,
        fps60: G.fps60,
        resScale: G.resScale,
      })
    );
  } catch (e) {
    /* ignore */
  }
}

// ============================================================================
// 局域网联机：大厅、状态同步、远端玩家与实体、近距离语音
// ============================================================================

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function initNet() {
  net = new Net();
  net.onStatus = (text) => {
    if (ui.lobbyStatus) ui.lobbyStatus.textContent = text || '';
  };
  net.onVoice = () => updateLobbyVoiceInfo();
  net.onRoom = () => {
    net.inGame = false;
    resetLobbyState();
    renderLobbyRoom();
    if (ui.lobbyStatus) ui.lobbyStatus.textContent = '';
  };
  net.onPeersChanged = () => {
    const ids = new Set(net.peers.keys());
    teamHudTimer = 0;
    teamHudCache = '';
    if (G.state === 'title') {
      if (net.isHost && net.active) broadcastLobbyReady();
      else renderLobbyRoom();
    } else if (net.active) {
      // 局内队友掉线 / 退出：提示其余玩家，目标与化身会自动清理
      for (const id of lobbyPeerIds) {
        if (!ids.has(id) && id !== net.selfId) {
          pushToast('一名队友离开了房间', 2.8, 'amber', true);
          break;
        }
      }
    }
    lobbyPeerIds = ids;
  };
  net.onClosed = (reason) => {
    const wasInGame = G.state !== 'title' && G.state !== 'boot';
    clearCoopCountdown();
    closeLobby(true);
    if (wasInGame) {
      returnToTitle();
      pushToast(reason || '联机已断开', 3.2, 'danger', true);
    } else {
      if (ui.lobbyStatus) ui.lobbyStatus.textContent = reason || '连接已断开';
      ui.lobbyEntry.classList.remove('hidden');
      ui.lobbyRoom.classList.add('hidden');
    }
  };
  net.onData = (msg, fromId) => handleNetData(msg, fromId);
}

function updateLobbyVoiceInfo() {
  if (!ui.lobbyVoiceInfo || !net) return;
  if (net.localStream) ui.lobbyVoiceInfo.textContent = '语音：已开启 · 靠近队友才能听清';
  else if (net.voiceError) ui.lobbyVoiceInfo.textContent = `语音：${net.voiceError}`;
  else ui.lobbyVoiceInfo.textContent = net.voiceEnabled ? '语音：等待开启（请允许麦克风权限）' : '语音：已关闭';
}

function openLobby() {
  if (G.state !== 'title' || !ui.lobby) return;
  ui.lobby.classList.remove('hidden');
  ui.lobbyEntry.classList.remove('hidden');
  ui.lobbyRoom.classList.add('hidden');
  ui.lobbyStatus.textContent = '';
  if (!ui.lobbyName.value) ui.lobbyName.value = '调查员' + Math.floor(100 + Math.random() * 900);
  ui.lobbyCode.value = '';
  ui.lobbyUrl.textContent =
    location.protocol === 'file:'
      ? '本地文件模式：建议用 https 页面打开以便语音可用'
      : `当前地址：${location.origin}`;
  updateLobbyVoiceInfo();
}

function closeLobby(keepState = false) {
  if (!ui.lobby) return;
  ui.lobby.classList.add('hidden');
  if (!keepState) {
    ui.lobbyEntry.classList.remove('hidden');
    ui.lobbyRoom.classList.add('hidden');
    ui.lobbyStatus.textContent = '';
  }
}

function resetLobbyState() {
  lobbyReady = false;
  lobbyReadyState = {};
  lobbyPeerIds = new Set(net ? net.peers.keys() : []);
  disarmLeaveConfirm();
  clearCoopCountdown();
}

function armLeaveConfirm(btn) {
  disarmLeaveConfirm();
  if (!btn) return;
  const label = btn.querySelector('.btn-label');
  btn._origLabel = label ? label.textContent : '';
  if (label) label.textContent = btn === ui.btnQuit ? '确认离开？队友将断开' : '确认离开？再点一次';
  btn.classList.add('confirming');
  leaveConfirmAt = performance.now() + 4000;
  leaveConfirmTimer = setTimeout(disarmLeaveConfirm, 4000);
}

function disarmLeaveConfirm() {
  if (leaveConfirmTimer) clearTimeout(leaveConfirmTimer);
  leaveConfirmTimer = 0;
  leaveConfirmAt = 0;
  for (const btn of [ui.btnLanLeave, ui.btnQuit]) {
    if (!btn) continue;
    if (btn._origLabel) {
      const label = btn.querySelector('.btn-label');
      if (label) label.textContent = btn._origLabel;
      btn._origLabel = '';
    }
    btn.classList.remove('confirming');
  }
}

function leaveRoomNow() {
  disarmLeaveConfirm();
  clearCoopCountdown();
  const wasInGame = G.state !== 'title' && G.state !== 'boot';
  if (net) net.leave();
  clearAvatars();
  closeLobby();
  resetLobbyState();
  if (wasInGame) returnToTitle();
}

function renderLobbyRoom() {
  if (!net || !net.active || !ui.lobbyPlayers) return;
  ui.lobbyEntry.classList.add('hidden');
  ui.lobbyRoom.classList.remove('hidden');
  ui.roomCodeText.textContent = net.roomCode;
  ui.lobbyUrl.textContent = location.protocol === 'file:' ? '' : `页面地址：${location.origin}`;
  const rows = [{ id: net.selfId, name: net.name, host: net.isHost, connected: true }];
  for (const link of net.peers.values()) {
    rows.push({ id: link.id, name: link.name, host: link.id === net.hostId, connected: !!link.connected });
  }
  const isReady = (p) => {
    if (p.host) return true;
    if (p.id === net.selfId) return lobbyReady;
    if (net.isHost) {
      const link = net.peers.get(p.id);
      return !!(link && link.ready);
    }
    return !!lobbyReadyState[p.id];
  };
  let readyCount = 0;
  const total = rows.length;
  const listHtml = rows
    .map((p) => {
      const ready = isReady(p);
      if (ready) readyCount++;
      // 房主行保持原有文本，避免改变既有列表结构；仅给已准备的队员追加标记
      const readyTag = !p.host && ready ? '<b class="ready-tag">已准备</b>' : '';
      return `<li class="${p.id === net.selfId ? 'me' : ''}${ready && !p.host ? ' ready' : ''}"><span>${escapeHtml(p.name)}</span>${
        p.host ? '<em>房主</em>' : ''
      }${p.id === net.selfId ? '<em>你</em>' : ''}${readyTag}<i class="${p.connected ? 'ok' : ''}"></i></li>`;
    })
    .join('');
  ui.lobbyPlayers.innerHTML = listHtml;
  if (ui.lobbyReadyInfo) {
    if (total <= 1) ui.lobbyReadyInfo.textContent = '等待队友加入房间…';
    else if (readyCount >= total) ui.lobbyReadyInfo.textContent = `全员已准备（${readyCount} / ${total}），可以开始`;
    else ui.lobbyReadyInfo.textContent = `已准备 ${readyCount} / ${total}`;
  }
  ui.btnLanStart.classList.toggle('hidden', !net.isHost);
  if (ui.btnLobbyReady) {
    ui.btnLobbyReady.classList.toggle('hidden', net.isHost);
    ui.btnLobbyReady.classList.toggle('btn-primary', !lobbyReady);
    if (ui.btnLobbyReadyLabel) ui.btnLobbyReadyLabel.textContent = lobbyReady ? '取消准备' : '准备就绪';
  }
  updateLobbyVoiceInfo();
}

function broadcastLobbyReady() {
  if (!net || !net.isHost) return;
  const states = {};
  for (const link of net.peers.values()) if (link.ready) states[link.id] = true;
  net.sendAll({ t: 'ready-state', states, levelId: G.levelId });
  if (G.state === 'title') renderLobbyRoom();
}

function clearCoopCountdown() {
  coopStarting = false;
  if (coopCountdown && coopCountdown.timer) clearTimeout(coopCountdown.timer);
  coopCountdown = null;
  if (ui && ui.lobbyCountdown) ui.lobbyCountdown.classList.add('hidden');
  if (ui && ui.btnLanStart) ui.btnLanStart.disabled = false;
}

function showCoopCountdown(seconds) {
  if (!ui.lobbyCountdown) return;
  ui.lobbyCountdown.classList.remove('hidden');
  if (ui.lobbyCountdownNum) ui.lobbyCountdownNum.textContent = String(seconds);
  if (ui.lobbyCountdownHint) ui.lobbyCountdownHint.textContent = '调整呼吸，准备出发';
}

function startCoopHost() {
  if (!net || !net.isHost || coopStarting) return;
  const seed = makeSeed();
  net.inGame = true;
  coopStarting = true;
  const openPeers = [...net.peers.values()].filter((l) => l.dc && l.dc.readyState === 'open');
  if (!openPeers.length) {
    beginCoopRun(seed, true);
    return;
  }
  if (ui.btnLanStart) ui.btnLanStart.disabled = true;
  net.sendAll({ t: 'countdown', seconds: 3 });
  showCoopCountdown(3);
  const token = {};
  coopCountdown = { token, timer: 0 };
  let left = 3;
  const tick = () => {
    if (!coopCountdown || coopCountdown.token !== token) return;
    left--;
    if (left > 0) {
      if (ui.lobbyCountdownNum) ui.lobbyCountdownNum.textContent = String(left);
      coopCountdown.timer = setTimeout(tick, 1000);
    } else {
      clearCoopCountdown();
      beginCoopRun(seed, false);
    }
  };
  coopCountdown.timer = setTimeout(tick, 1000);
}

function beginCoopRun(seed, alone) {
  clearCoopCountdown();
  // 已在场的连接标记为已开局；晚些才连通的连接由 maybeSendLateJoins 补发 start
  for (const link of net.peers.values()) {
    if (link.dc && link.dc.readyState === 'open') link.lateSent = true;
  }
  net.sendAll({ t: 'start', seed, levelId: G.levelId });
  closeLobby();
  startRun(true, seed, G.levelId);
  pushToast(alone ? '局域网合作已开始 · 等待队友接入…' : '局域网合作已开始 · 找到目标并活下去', 3.0, 'amber', true);
}

// 主机：对开战后才连上的新队友补发种子与当前任务进度，使其中途加入
function maybeSendLateJoins() {
  if (!net || !net.active || !net.isHost || !net.inGame) return;
  if (!['intro', 'playing', 'reading', 'attacking', 'dead'].includes(G.state) || !world) return;
  for (const link of net.peers.values()) {
    if (link.lateSent) continue;
    if (!link.dc || link.dc.readyState !== 'open') continue;
    link.lateSent = true;
    net.sendTo(link.id, { t: 'start', seed: G.seed, levelId: G.levelId, late: true });
    sendLateJoinState(link);
    pushToast(`${link.name} 中途加入了本局`, 2.8, 'amber');
    broadcastSnapshot();
  }
}

function sendLateJoinState(link) {
  if (!net || !world) return;
  net.sendTo(link.id, {
    t: 'full',
    tasks: world.tasks.map((t) => !!t.done),
    fuses: G.fuses,
    tapes: G.tapes,
    notes: world.notes.map((n, i) => (n.collected ? i : -1)).filter((i) => i >= 0),
    batts: world.items.filter((i) => i.type === 'battery' && i.collected).map((i) => i.id),
    picks: world.items
      .filter((i) => ['bottle', 'almond', 'tape'].includes(i.type) && i.collected)
      .map((i) => ({ type: i.type, id: i.id })),
  });
}

function applyLateJoinState(msg) {
  if (!world || !net || net.isHost) return;
  if (msg.tasks) {
    world.tasks.forEach((task, i) => {
      if (msg.tasks[i] && !task.done) world.completeTask(task);
    });
  }
  if (typeof msg.fuses === 'number') G.fuses = clamp(msg.fuses, 0, 3);
  if (typeof msg.tapes === 'number') G.tapes = msg.tapes;
  for (const idx of msg.notes || []) {
    const nt = world.notes[idx];
    if (nt && !nt.collected) world.collectNote(nt);
  }
  G.notesRead = (msg.notes || []).length;
  for (const id of msg.batts || []) {
    const it = world.items.find((i) => i.type === 'battery' && i.id === id);
    if (it && !it.collected) world.collectItem(it);
  }
  for (const p of msg.picks || []) {
    const it = world.items.find((i) => i.type === p.type && i.id === p.id);
    if (it && !it.collected) world.collectItem(it);
  }
  updateFuseHud();
  if (ui.objective) ui.objective.classList.toggle('done', G.fuses >= 3);
}

function broadcastSnapshot() {
  if (!net || !net.active || !net.isHost || !world || !player) return;
  const players = [
    {
      id: net.selfId,
      name: net.name,
      x: +player.x.toFixed(2),
      z: +player.z.toFixed(2),
      yaw: +player.yaw.toFixed(2),
      flash: player.flashlightOn && player.flashFactor > 0.4,
      crouch: player.crouching,
      sprint: player.sprinting,
      dead: G.state === 'dead' || G.state === 'attacking',
      downed: G.state === 'downed',
      hidden: !!player.hidden,
      revive: reviveTargetId || null,
    },
  ];
  for (const link of net.peers.values()) {
    if (!link.connected) continue;
    const s = link.state;
    if (!s || typeof s.x !== 'number') continue;
    players.push({ ...s, id: link.id, name: link.name, x: +s.x.toFixed(2), z: +s.z.toFixed(2) });
  }
  net.sendAll({
    t: 'snap',
    players,
    tasks: world.tasks.map((t) => t.done),
    fuses: G.fuses,
    tapes: G.tapes,
    rule: {
      active: !!G.ruleActive,
      next: +G.ruleNext.toFixed(2),
      remain: +G.ruleRemain.toFixed(2),
    },
    holdout: {
      active: !!G.holdoutActive,
      time: +G.holdoutTime.toFixed(2),
      total: G.holdoutTotal,
      inRange: !!G.holdoutInRange,
    },
    ent: {
      active: entity.active,
      x: +entity.x.toFixed(2),
      z: +entity.z.toFixed(2),
      yaw: +entity.yaw.toFixed(2),
      state: entity.state,
    },
  });
}

function applyHostSnapshot(msg) {
  if (!world) return;
  let changed = false;
  if (msg.tasks) {
    world.tasks.forEach((task, i) => {
      if (msg.tasks[i] && !task.done) {
        world.completeTask(task);
        changed = true;
      }
    });
  }
  if (typeof msg.fuses === 'number' && msg.fuses !== G.fuses) {
    G.fuses = msg.fuses;
    changed = true;
  }
  if (changed) {
    updateFuseHud();
    if (G.fuses >= 3) ui.objective.classList.add('done');
    if (G.state === 'playing' && G.fuses > 0) pushToast(schemeInfo().toastOne(G.fuses), 2.2, 'amber');
  }
  for (const p of msg.players || []) {
    if (p.id === net.selfId) continue;
    const link = net.peers.get(p.id);
    if (link) link.state = p;
  }
  if (msg.ent) net.entitySnap = msg.ent;
  // 规则与坚守阶段由主机同步
  if (msg.rule) {
    const prevActive = G.ruleActive;
    G.ruleActive = !!msg.rule.active;
    if (typeof msg.rule.next === 'number') G.ruleNext = msg.rule.next;
    if (typeof msg.rule.remain === 'number') G.ruleRemain = msg.rule.remain;
    if (G.ruleActive !== prevActive) {
      const rule = G.rule || RULES[0];
      if (G.ruleActive) {
        pushToast(RULE_EVENT_TEXT[rule.id].active, 3.6, 'danger', true);
        if (rule.id === 'blackout') audio.blackoutOn();
        else if (rule.id === 'enrage') {
          audio.rageOn();
          world.flickerSurge(1.0);
        } else audio.echoOn();
      } else {
        pushToast(RULE_EVENT_TEXT[rule.id].end, 2.2, 'amber', true);
        if (rule.id === 'blackout') audio.blackoutOff();
        else if (rule.id === 'enrage') audio.rageOff();
        else audio.echoOff();
      }
    }
    applyRuleVisuals();
  }
  if (msg.holdout) {
    const was = G.holdoutActive;
    G.holdoutActive = !!msg.holdout.active;
    if (typeof msg.holdout.time === 'number') G.holdoutTime = msg.holdout.time;
    if (typeof msg.holdout.total === 'number') G.holdoutTotal = msg.holdout.total;
    G.holdoutInRange = msg.holdout.inRange !== false;
    if (G.holdoutActive) {
      if (ui.holdout) ui.holdout.classList.remove('hidden');
      if (!was) audio.holdoutOn();
      updateHoldoutHud();
    } else if (was) {
      if (ui.holdout) ui.holdout.classList.add('hidden');
      audio.holdoutOff();
    }
  }
  if (typeof msg.tapes === 'number' && msg.tapes !== G.tapes) {
    G.tapes = msg.tapes;
    if (ui.invTape) ui.invTape.textContent = String(G.tapes);
  }
}

function handleNetData(msg, fromId) {
  if (!msg || !msg.t || !net) return;
  if (msg.t === 'start') {
    if (net.isHost) return;
    clearCoopCountdown();
    net.inGame = true;
    closeLobby();
    lobbyReady = false;
    lobbyReadyState = {};
    startRun(true, msg.seed, Number.isInteger(msg.levelId) ? msg.levelId : G.levelId);
    if (msg.late) {
      // 中途加入：跳过开场动画，直接进入正在进行的对局
      endIntro();
      pushToast('已中途加入当前对局 · 跟上队友', 3.2, 'amber', true);
    } else {
      pushToast('已连接到主机的迷宫 · 合作开始', 3.0, 'amber', true);
    }
  } else if (msg.t === 'countdown') {
    if (!net.isHost) showCoopCountdown(Math.max(1, Math.round(msg.seconds || 3)));
  } else if (msg.t === 'ready') {
    if (!net.isHost) return;
    const link = net.peers.get(fromId);
    if (link) {
      link.ready = !!msg.on;
      broadcastLobbyReady();
    }
  } else if (msg.t === 'ready-state') {
    if (net.isHost) return;
    lobbyReadyState = msg.states || {};
    if (Number.isInteger(msg.levelId)) selectLevel(msg.levelId, false, true);
    if (G.state === 'title') renderLobbyRoom();
  } else if (msg.t === 'full') {
    if (!net.isHost) applyLateJoinState(msg);
  } else if (msg.t === 'p') {
    if (!net.isHost) return;
    const link = net.peers.get(fromId);
    if (link) {
      const wasHidden = !!(link.state && link.state.hidden);
      if (msg.hidden && !wasHidden && entity.active && typeof msg.x === 'number') {
        const de = Math.hypot(entity.x - msg.x, entity.z - msg.z);
        if (de < 10) entity.hearDisturbance(msg.x, msg.z, G.time);
      }
      link.state = {
        id: fromId,
        name: link.name,
        x: msg.x,
        z: msg.z,
        yaw: msg.yaw,
        flash: msg.flash,
        crouch: msg.crouch,
        sprint: msg.sprint,
        dead: msg.dead,
        downed: !!msg.downed,
        hidden: !!msg.hidden,
        revive: msg.revive || null,
        nr: msg.nr,
      };
    }
  } else if (msg.t === 'noise') {
    if (!net.isHost || !world) return;
    if (entity.active && typeof msg.x === 'number' && typeof msg.z === 'number') {
      if (entity.hearDisturbance(msg.x, msg.z, G.time)) {
        net.sendAll({ t: 'toast', text: '有什么东西被声响引走了……' });
      }
    }
  } else if (msg.t === 'pick-taken') {
    if (!net.isHost || !world) return;
    const it = world.items.find((i) => i.type === msg.kind && i.id === msg.id);
    if (it && !it.collected) {
      world.collectItem(it);
      if (msg.kind === 'tape') G.tapes++;
      net.sendAll({ t: 'pick', kind: msg.kind, id: msg.id });
      broadcastSnapshot();
    }
  } else if (msg.t === 'pick') {
    if (!net.isHost && world) {
      const it = world.items.find((i) => i.type === msg.kind && i.id === msg.id);
      if (it && !it.collected) world.collectItem(it);
    }
  } else if (msg.t === 'revived') {
    if (!net.isHost) return;
    const link = net.peers.get(fromId);
    if (link && link.state) {
      link.state = { ...link.state, downed: false, dead: false };
      const sx = link.state.x;
      const sz = link.state.z;
      entity.backOff(G.time, sx, sz);
      broadcastSnapshot();
      pushToast(`${link.name} 被扶了起来。`, 2.4, 'amber', true);
    }
  } else if (msg.t === 'revive-helper') {
    // 客户端靠近倒地队友并按住 E：仅用于主机判定在线玩家；具体进度由倒地者本地累计
    if (!net.isHost) return;
    const link = net.peers.get(fromId);
    if (link && link.state) link.state.revive = msg.target || null;
  } else if (msg.t === 'downed-dead') {
    if (!net.isHost) return;
    const link = net.peers.get(fromId);
    if (link && link.state) {
      link.state = { ...link.state, downed: false, dead: true, revive: null };
      broadcastSnapshot();
      pushToast(`${link.name} 倒下了……`, 2.8, 'danger', true);
    }
  } else if (msg.t === 'snap') {
    if (!net.isHost) applyHostSnapshot(msg);
  } else if (msg.t === 'task-done') {
    if (!net.isHost || !world) return;
    const task = world.tasks[msg.id];
    if (task && !task.done) completeTask(task, net.peerName(fromId));
    broadcastSnapshot();
  } else if (msg.t === 'note-taken') {
    if (!net.isHost || !world) return;
    const nt = world.notes[msg.id];
    if (nt && !nt.collected) {
      world.collectNote(nt);
      net.sendAll({ t: 'note', id: msg.id });
    }
  } else if (msg.t === 'note') {
    if (!net.isHost && world && world.notes[msg.id]) world.collectNote(world.notes[msg.id]);
  } else if (msg.t === 'batt-taken') {
    if (!net.isHost || !world) return;
    const it = world.items.find((i) => i.type === 'battery' && i.id === msg.id);
    if (it && !it.collected) {
      world.collectItem(it);
      net.sendAll({ t: 'batt', id: msg.id });
    }
  } else if (msg.t === 'batt') {
    if (!net.isHost && world) {
      const it = world.items.find((i) => i.type === 'battery' && i.id === msg.id);
      if (it && !it.collected) world.collectItem(it);
    }
  } else if (msg.t === 'holdout-start') {
    if (!net.isHost || !world) return;
    if (G.fuses >= 3 && !G.holdoutActive) {
      startHoldout();
      broadcastSnapshot();
    }
  } else if (msg.t === 'win-req') {
    if (!net.isHost) return;
    if (G.fuses >= 3) {
      if (G.state === 'playing') beginWin();
      else net.sendAll({ t: 'win' });
    } else {
      net.sendTo(fromId, { t: 'toast', text: '目标尚未全部完成，无法离开。' });
    }
  } else if (msg.t === 'win') {
    if (!net.isHost && (G.state === 'playing' || G.state === 'reading')) beginWin();
  } else if (msg.t === 'caught') {
    if (!net.isHost && msg.id === net.selfId && G.state === 'playing') beginAttack();
  } else if (msg.t === 'toast') {
    if (!net.isHost) pushToast(msg.text || '', 2.8, 'amber', true);
  } else if (msg.t === 'host-dead') {
    if (!net.isHost) pushToast('主机已倒下……但走廊里的东西还在。', 3.4, 'danger', true);
  }
}

// 主机在多人模式下挑选实体的目标（当前追猎目标保持稳定）
function pickCoopTarget(hostSenses) {
  const list = [];
  if (G.state === 'playing') {
    list.push({
      id: 'self',
      x: player.x,
      z: player.z,
      nr: hostSenses.noiseRadius * (1 + 0.22 * G.pressure) * ruleNoiseMul(),
      flash: hostSenses.flashlightOn,
      hidden: !!player.hidden,
    });
  }
  for (const link of net.peers.values()) {
    if (!link.connected) continue;
    const s = link.state;
    if (!s || typeof s.x !== 'number' || s.dead || s.downed) continue;
    list.push({ id: link.id, x: s.x, z: s.z, nr: (s.nr ?? 2) * (1 + 0.22 * G.pressure) * ruleNoiseMul(), flash: !!s.flash, hidden: !!s.hidden });
  }
  if (!list.length) return { id: 'self', x: player.x, z: player.z, nr: 0, flash: false, hidden: false };
  const cur = list.find((c) => c.id === G.entityTargetId);
  if (cur && (entity.state === 'hunt' || entity.state === 'feint')) return cur;
  let best = list[0];
  let bestScore = -Infinity;
  for (const c of list) {
    const d = Math.hypot(c.x - entity.x, c.z - entity.z);
    const los = world.maze.lineOfSight(entity.x, entity.z, c.x, c.z);
    const nr = c.hidden ? 0.15 : c.nr || 0.7;
    let score = nr * 0.5 - d * 0.32 + (los ? 2.5 : 0) + (c.flash && !c.hidden ? 0.8 : 0);
    if (c.hidden) score -= 6.5;
    if (score > bestScore) {
      bestScore = score;
      best = c;
    }
  }
  return best;
}

// 主机：推进实体 AI。主机存活时由 updatePlaying 调用；主机阵亡进入观战后仍继续运行，队友才能继续被追猎。
function stepHostEntity(dt, senses, spectating) {
  const baseSenses = senses || { noiseRadius: 0, rightX: 1, rightZ: 0, flashlightOn: false, flashOnEntity: 0 };
  const choice = pickCoopTarget(baseSenses);
  const targetId = choice.id;
  G.entityTargetId = targetId;
  const targetPos = { x: choice.x, z: choice.z, hidden: !!choice.hidden };
  const targetSenses = { ...baseSenses, noiseRadius: choice.nr, flashlightOn: !!choice.flash, flashOnEntity: 0, hidden: !!choice.hidden };
  if (spectating && targetId === 'self') {
    // 主机已倒下且没有存活队友：实体不再追猎
    return {
      info: {
        active: entity.active,
        spotted: false,
        attack: false,
        state: entity.state,
        dist: Infinity,
        los: false,
        x: entity.x,
        z: entity.z,
        yaw: entity.yaw,
        speed: 0,
      },
      attackSelf: false,
    };
  }
  const info = entity.update(dt, G.time, targetPos, targetSenses, audio);
  if (info.spotted && !spectating) {
    world.flickerSurge(1.6);
    pushToast(targetId === 'self' ? '它看见你了。' : '它发现了你们。', 2.2, 'danger', true);
  }
  let attackSelf = false;
  if (info.attack) {
    if (targetId === 'self') {
      attackSelf = !spectating;
    } else {
      // 多人：实体扑向远端玩家，通知对方进入倒地演出；实体暂时离开，给队友救援窗口
      const victim = net && net.peers.get(targetId);
      if (victim && !(victim.state && (victim.state.dead || victim.state.downed))) {
        victim.state = { ...(victim.state || {}), id: targetId, name: victim.name, dead: false, downed: true, x: targetPos.x, z: targetPos.z };
        net.sendTo(targetId, { t: 'caught', id: targetId });
        pushToast(`它扑倒了 ${victim.name}！靠近并按住 E 把队友扶起来。`, 3.4, 'danger', true);
      }
      entity.backOff(G.time, targetPos.x, targetPos.z);
      broadcastSnapshot();
      info.attack = false;
    }
  }
  return { info, attackSelf };
}

// 客户端：用主机快照驱动本地实体模型
function updateRemoteEntity(dt, time) {
  const snap = net.entitySnap;
  if (!snap || !snap.active) {
    entity.active = false;
    entity.root.visible = false;
    entity.state = 'dormant';
    return { active: false, state: 'dormant', dist: 999, los: false, spotted: false, attack: false, x: entity.x, z: entity.z, yaw: 0, speed: 0 };
  }
  entity.active = true;
  entity.root.visible = true;
  if (entity.state === 'attack' || Math.abs(entity.root.scale.x - (entity.cfg.scale || 1)) > 0.01) {
    entity.root.scale.setScalar(entity.cfg.scale || 1);
    entity.attackT = 0;
    entity.body.position.set(0, 0, 0);
    entity.body.rotation.set(0, 0, 0);
  }
  const dx = snap.x - entity.x;
  const dz = snap.z - entity.z;
  const moved = Math.hypot(dx, dz);
  entity.x += dx * Math.min(1, dt * 14);
  entity.z += dz * Math.min(1, dt * 14);
  entity.yaw += angleShortest(entity.yaw, snap.yaw) * Math.min(1, dt * 12);
  entity.state = snap.state;
  entity.playerX = player.x;
  entity.playerZ = player.z;
  const dist = Math.hypot(entity.x - player.x, entity.z - player.z);
  const los = world.maze.lineOfSight(entity.x, entity.z, player.x, player.z);
  entity._updatePose(dt, time, moved, dist, los);
  return {
    active: true,
    state: entity.state,
    dist,
    los,
    spotted: false,
    attack: false,
    x: entity.x,
    z: entity.z,
    yaw: entity.yaw,
    speed: 0,
  };
}

// 远端玩家化身
function initAvatarGeo() {
  if (avatarGeo) return;
  avatarGeo = {
    torso: new THREE.CapsuleGeometry(0.16, 0.52, 4, 8),
    head: new THREE.SphereGeometry(0.145, 12, 10),
    limb: new THREE.CapsuleGeometry(0.055, 0.42, 4, 8),
    leg: new THREE.CapsuleGeometry(0.065, 0.5, 4, 8),
    torch: new THREE.BoxGeometry(0.06, 0.06, 0.16),
    hair: new THREE.SphereGeometry(0.152, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55),
  };
}

function makeNameSprite(name) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 256, 64);
  ctx.font = '600 26px "Consolas", "Microsoft YaHei", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(8, 7, 4, 0.55)';
  ctx.fillRect(30, 12, 196, 40);
  ctx.fillStyle = 'rgba(236, 224, 188, 0.92)';
  ctx.fillText(String(name).slice(0, 10), 128, 33);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false });
  const sp = new THREE.Sprite(mat);
  sp.scale.set(1.15, 0.29, 1);
  sp.position.set(0, 2.04, 0);
  sp.renderOrder = 6;
  return sp;
}

function createAvatar(id, name) {
  initAvatarGeo();
  const g = new THREE.Group();
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
  const colors = [0x2e3a44, 0x4a3a2b, 0x384032, 0x453545];
  const jacket = new THREE.MeshStandardMaterial({ color: colors[hash % colors.length], roughness: 0.86, metalness: 0.06 });
  const pants = new THREE.MeshStandardMaterial({ color: 0x16181c, roughness: 0.9 });
  const skin = new THREE.MeshStandardMaterial({ color: 0xa58a72, roughness: 0.8 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x15120f, roughness: 0.95 });
  const torso = new THREE.Mesh(avatarGeo.torso, jacket);
  torso.position.y = 1.16;
  torso.castShadow = true;
  g.add(torso);
  const head = new THREE.Mesh(avatarGeo.head, skin);
  head.position.y = 1.66;
  head.castShadow = true;
  g.add(head);
  const hair = new THREE.Mesh(avatarGeo.hair, hairMat);
  hair.position.y = 1.685;
  g.add(hair);
  const legs = [];
  for (const sx of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(sx * 0.095, 0.88, 0);
    const leg = new THREE.Mesh(avatarGeo.leg, pants);
    leg.position.y = -0.38;
    leg.castShadow = true;
    pivot.add(leg);
    g.add(pivot);
    legs.push(pivot);
  }
  const arms = [];
  for (const sx of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(sx * 0.22, 1.42, 0);
    const arm = new THREE.Mesh(avatarGeo.limb, jacket);
    arm.position.y = -0.24;
    arm.castShadow = true;
    pivot.add(arm);
    g.add(pivot);
    arms.push(pivot);
  }
  const light = new THREE.Group();
  const torchMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.95, 1.3) });
  const torch = new THREE.Mesh(avatarGeo.torch, torchMat);
  torch.position.set(0.22, 1.06, 0.24);
  light.add(torch);
  const glowMat = new THREE.SpriteMaterial({
    map: world.assets.glow,
    color: new THREE.Color(1.0, 0.82, 0.46),
    transparent: true,
    opacity: 0.48,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const glow = new THREE.Sprite(glowMat);
  glow.scale.setScalar(0.48);
  glow.position.set(0.22, 1.06, 0.3);
  light.add(glow);
  light.visible = false;
  g.add(light);
  const nameSprite = makeNameSprite(name);
  g.add(nameSprite);
  g.visible = false;
  scene.add(g);
  return { group: g, legs, arms, light, nameSprite, x: 0, z: 0, yaw: 0, phase: 0, inited: false };
}

function clearAvatars() {
  for (const av of avatars.values()) {
    if (av.group.parent) av.group.parent.remove(av.group);
    const mat = av.nameSprite && av.nameSprite.material;
    if (mat) {
      if (mat.map) mat.map.dispose();
      mat.dispose();
    }
  }
  avatars.clear();
}

function updateAvatars(dt) {
  if (!net || !net.active) return;
  for (const link of net.peers.values()) {
    const st = link.state;
    if (!st || typeof st.x !== 'number' || st.dead || st.hidden) {
      const old = avatars.get(link.id);
      if (old) {
        old.group.visible = false;
        if (old.group.visible === false && st && st.dead) old.group.rotation.z = 1.2;
      }
      continue;
    }
    let av = avatars.get(link.id);
    if (!av) {
      av = createAvatar(link.id, link.name);
      avatars.set(link.id, av);
      av.x = st.x;
      av.z = st.z;
      av.yaw = st.yaw || 0;
      av.inited = true;
    }
    if (st.downed) {
      // 倒地队友：保持可见的躺姿，便于其他玩家找到并施救
      av.x += (st.x - av.x) * Math.min(1, dt * 10);
      av.z += (st.z - av.z) * Math.min(1, dt * 10);
      av.group.visible = true;
      av.group.position.set(av.x, 0.24, av.z);
      av.group.rotation.y = st.yaw || 0;
      av.group.rotation.z = 1.32;
      av.group.scale.set(1, 1, 1);
      av.legs[0].rotation.x = 0;
      av.legs[1].rotation.x = 0;
      av.arms[0].rotation.x = 0;
      av.arms[1].rotation.x = 0;
      av.light.visible = false;
      const refX0 = spec.active ? camera.position.x : player.x;
      const refZ0 = spec.active ? camera.position.z : player.z;
      const distD = Math.hypot(av.x - refX0, av.z - refZ0);
      av.nameSprite.material.opacity = clamp(1.25 - distD / 13, 0.25, 0.95);
      av.nameSprite.material.color.setRGB(1.0, 0.55, 0.45);
      continue;
    }
    av.group.rotation.z = 0;
    av.nameSprite.material.color.setRGB(1, 1, 1);
    const px = av.x;
    const pz = av.z;
    av.x += (st.x - av.x) * Math.min(1, dt * 12);
    av.z += (st.z - av.z) * Math.min(1, dt * 12);
    const moved = Math.hypot(av.x - px, av.z - pz);
    av.yaw += angleShortest(av.yaw, st.yaw || 0) * Math.min(1, dt * 10);
    const walking = moved > 0.0004;
    av.phase += moved * 2.4 + dt * (walking ? (st.sprint ? 10 : 7) : 0);
    const sw = walking ? Math.sin(av.phase) * (st.sprint ? 0.62 : 0.42) : 0;
    const crouch = st.crouch ? 0.4 : 0;
    const bob = walking ? Math.abs(Math.cos(av.phase)) * (st.sprint ? 0.045 : 0.03) : 0;
    av.group.visible = true;
    av.group.position.set(av.x, -crouch + bob, av.z);
    av.group.rotation.y = av.yaw + Math.PI;
    av.group.scale.set(1, 1 - crouch * 0.2, 1);
    av.legs[0].rotation.x = sw;
    av.legs[1].rotation.x = -sw;
    av.arms[0].rotation.x = -sw * 0.8;
    av.arms[1].rotation.x = sw * 0.8;
    av.light.visible = !!st.flash;
    const refX = spec.active ? camera.position.x : player.x;
    const refZ = spec.active ? camera.position.z : player.z;
    const distP = Math.hypot(av.x - refX, av.z - refZ);
    av.nameSprite.material.opacity = clamp(1.25 - distP / 13, 0.18, 0.92);
  }
  for (const [id, av] of avatars) {
    if (!net.peers.has(id)) {
      if (av.group.parent) av.group.parent.remove(av.group);
      avatars.delete(id);
    }
  }
}

function initEngine() {
  const stage = $('stage');
  // WebGL2 可用性兜底检查
  let glProbe = null;
  try {
    glProbe = document.createElement('canvas').getContext('webgl2');
  } catch (e) {
    glProbe = null;
  }
  if (!glProbe) {
    throw new Error('当前浏览器或设备不支持 WebGL2，无法启动 3D 场景。请使用较新的 Chrome / Edge / Firefox，并确认已开启硬件加速。');
  }
  renderer = new THREE.WebGLRenderer({
    antialias: false,
    alpha: false,
    stencil: false,
    depth: true,
    powerPreference: 'high-performance',
  });
  renderer.setClearColor(COLORS.fog, 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.04;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  stage.appendChild(renderer.domElement);
  renderer.domElement.tabIndex = 0;
  renderer.domElement.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    if (G.state === 'playing' || G.state === 'reading') pauseGame();
    pushToast('图形上下文丢失，正在尝试恢复……若长时间无响应请刷新页面。', 4.5, 'danger', true);
  });
  renderer.domElement.addEventListener('webglcontextrestored', () => {
    pushToast('图形上下文已恢复，可以继续游戏。', 3.0, 'amber', true);
  });

  scene = new THREE.Scene();
  scene.background = new THREE.Color(COLORS.fog);
  scene.fog = new THREE.FogExp2(COLORS.fog, 0.04);

  camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.05, 95);
  camera.rotation.order = 'YXZ';
  scene.add(camera);

  // 压低环境光，让战场主要靠灯管与手电形成明暗对比
  hemi = new THREE.HemisphereLight(COLORS.ambientSky, COLORS.ambientGround, 0.16);
  scene.add(hemi);

  const assets = createTextures();
  flashlight = new THREE.SpotLight(0xffedc8, 0, 34, 0.45, 0.62, 1.18);
  flashlight.position.set(0.17, -0.13, 0.04);
  flashlight.map = assets.flashlightCookie;
  const target = new THREE.Object3D();
  target.position.set(0.0, -0.06, -8);
  camera.add(target);
  flashlight.target = target;
  camera.add(flashlight);
  flashlight.castShadow = true;
  flashlight.shadow.mapSize.set(1024, 1024);
  flashlight.shadow.camera.near = 0.2;
  flashlight.shadow.camera.far = 27;
  flashlight.shadow.bias = -0.0009;
  flashlight.shadow.normalBias = 0.035;

  post = new PostFX(renderer, scene, camera);
  world = new World(scene, assets, renderer);
  player = new Player(camera);
  entity = new Entity(scene, assets);
  audio = new AudioEngine();
  audio.onAmbient = onAmbientEvent;
  audio.muted = G.muted;
  audio.masterVolume = clamp(G.volume / 100, 0, 1);
  player.crouchToggle = G.crouchToggle;

  applyQuality(G.quality);
  window.addEventListener('resize', onResize);
}

// ============================================================================
// 设置与画质
// ============================================================================

function currentPixelRatio() {
  const Q = QUALITY[G.quality] || QUALITY.high;
  return Math.max(0.5, Math.min(window.devicePixelRatio || 1, Q.pr) * G.resScale);
}

function applyViewportScale() {
  const pr = currentPixelRatio();
  renderer.setPixelRatio(pr);
  renderer.setSize(window.innerWidth, window.innerHeight);
  post.setSize(window.innerWidth, window.innerHeight, pr);
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
}

function applyQuality(q) {
  if (!QUALITY[q]) q = 'high';
  G.quality = q;
  const Q = QUALITY[q];
  applyViewportScale();
  post.setBloom(Q.bloom);
  post.setBloomEnabled(!G.bloomOff);
  world.activeLights = Q.lights;
  G.hideDust = !Q.dust;
  if (ui.titleQualityLabel) ui.titleQualityLabel.textContent = `画质：${Q.label}`;
  syncSettingsUI();
}

function onResize() {
  if (!renderer) return;
  applyViewportScale();
}

function syncSettingsUI() {
  applyComfortRuntime();
  if (!ui.titleSens) return;
  for (const [input, label] of [
    [ui.titleSens, ui.titleSensVal],
    [ui.pauseSens, ui.pauseSensVal],
  ]) {
    if (input) input.value = G.sensitivity.toFixed(2);
    if (label) label.textContent = G.sensitivity.toFixed(2);
  }
  for (const [input, label] of [
    [ui.titleVolume, ui.titleVolumeVal],
    [ui.pauseVolume, ui.pauseVolumeVal],
  ]) {
    if (input) input.value = String(G.volume);
    if (label) label.textContent = `${G.volume}%`;
  }
  for (const [input, label] of [
    [ui.titleFov, ui.titleFovVal],
    [ui.pauseFov, ui.pauseFovVal],
  ]) {
    if (input) input.value = String(G.fov);
    if (label) label.textContent = `${G.fov}°`;
  }
  if (ui.titleQuality) ui.titleQuality.value = G.quality;
  if (ui.pauseQuality) ui.pauseQuality.value = G.quality;
  for (const el of [ui.titleResScale, ui.pauseResScale]) if (el) el.value = String(G.resScale);
  for (const el of [ui.titleMute, ui.pauseMute]) if (el) el.checked = G.muted;
  for (const el of [ui.titleReduceFx, ui.pauseReduceFx]) if (el) el.checked = G.reducedFx;
  for (const el of [ui.titleAutoHud, ui.pauseAutoHud]) if (el) el.checked = G.autoHud;
  const level = getLevel(G.levelId);
  document.title = `THE BACKROOMS · ${level.code}`;
  if (ui.levelCode) ui.levelCode.textContent = level.code;
  if (ui.levelName) ui.levelName.textContent = level.name;
  if (ui.levelProgress) ui.levelProgress.textContent = `已通关 ${completedLevelCount()} / ${LEVELS.length}`;
  if (ui.lobbyLevel) ui.lobbyLevel.textContent = level.name;
  if (ui.titleDesc) ui.titleDesc.innerHTML = level.lines.join('<br />');
  if (ui.objKicker) ui.objKicker.innerHTML = `${level.code} <span>//</span> ${level.name}`;
  if (ui.introKicker) ui.introKicker.innerHTML = `FOUND FOOTAGE <span>//</span> ${level.code}`;
  if (ui.introLines) ui.introLines.forEach((el, i) => { if (level.lines[i]) el.textContent = level.lines[i]; });
  if (ui.winKicker) ui.winKicker.textContent = `SIGNAL RESTORED // ${level.code}`;
  if (ui.winTwist) ui.winTwist.textContent = level.twist;
  if (ui.bootSub) ui.bootSub.textContent = `${level.code} · ${level.name}`;
  const locked = !!(net && net.active && !net.isHost);
  if (ui.prevLevel) ui.prevLevel.disabled = locked;
  if (ui.nextLevel) ui.nextLevel.disabled = locked;
  if (ui.winProgress) ui.winProgress.textContent = `已通关 ${completedLevelCount()} / ${LEVELS.length}`;
  for (const el of [ui.titleCrouchToggle, ui.pauseCrouchToggle]) if (el) el.checked = G.crouchToggle;
  for (const el of [ui.titleBloomOff, ui.pauseBloomOff]) if (el) el.checked = G.bloomOff;
  for (const el of [ui.titleFps60, ui.pauseFps60]) if (el) el.checked = G.fps60;
  const fs = typeof document !== 'undefined' && !!document.fullscreenElement;
  for (const el of [ui.titleFullscreen, ui.pauseFullscreen]) if (el) el.checked = fs;
}

function applyComfortRuntime() {
  if (world) world.reducedFx = G.reducedFx;
  if (post) post.params.reduceFx = G.reducedFx ? 1 : 0;
  if (player) player.crouchToggle = G.crouchToggle;
}

function setSensitivity(v) {
  G.sensitivity = clamp(parseFloat(v) || 1, 0.3, 2.2);
  syncSettingsUI();
  saveSettings();
}

function setQuality(q) {
  if (!QUALITY[q]) q = 'high';
  G.autoDowngraded = false;
  G.perfSlow = 0;
  applyQuality(q);
  saveSettings();
}

function setMuted(m) {
  G.muted = !!m;
  if (audio) audio.setMuted(G.muted);
  syncSettingsUI();
  saveSettings();
}

function setReducedFx(v) {
  G.reducedFx = !!v;
  syncSettingsUI();
  saveSettings();
}

function setCrouchToggle(v) {
  G.crouchToggle = !!v;
  if (player) {
    player.crouchToggle = G.crouchToggle;
    if (!G.crouchToggle) player.crouchLatched = false;
  }
  syncSettingsUI();
  saveSettings();
}

function setVolume(v) {
  G.volume = clamp(Math.round(parseFloat(v) || 0), 0, 100);
  if (audio) audio.setVolume(G.volume / 100);
  syncSettingsUI();
  saveSettings();
}

function setFov(v) {
  G.fov = clamp(Math.round(parseFloat(v) || FOV), 65, 95);
  syncSettingsUI();
  saveSettings();
}

function setResScale(v) {
  const r = parseFloat(v);
  G.resScale = [1, 0.85, 0.7].includes(r) ? r : 1;
  if (renderer) applyViewportScale();
  syncSettingsUI();
  saveSettings();
}

function setBloomOff(v) {
  G.bloomOff = !!v;
  if (post) post.setBloomEnabled(!G.bloomOff);
  syncSettingsUI();
  saveSettings();
}

function setFps60(v) {
  G.fps60 = !!v;
  frameGateLast = 0;
  syncSettingsUI();
  saveSettings();
}

function setAutoHud(v) {
  G.autoHud = !!v;
  G.hudIdle = 0;
  if (ui.hud) ui.hud.classList.remove('quiet-goal', 'quiet-vitals');
  syncSettingsUI();
  saveSettings();
}

function setFullscreen(on) {
  if (typeof document === 'undefined') return;
  const want = on == null ? !document.fullscreenElement : !!on;
  try {
    if (want && !document.fullscreenElement) {
      if (document.documentElement.requestFullscreen) {
        const p = document.documentElement.requestFullscreen();
        if (p && p.catch) p.catch(() => syncSettingsUI());
      }
    } else if (!want && document.fullscreenElement) {
      if (document.exitFullscreen) {
        const p = document.exitFullscreen();
        if (p && p.catch) p.catch(() => syncSettingsUI());
      }
    }
  } catch (e) {
    /* 浏览器拒绝全屏时忽略 */
  }
}

function toggleKeyHelp() {
  if (!ui.keyHelp) return;
  keyHelpOpen = !keyHelpOpen;
  ui.keyHelp.classList.toggle('hidden', !keyHelpOpen);
}

function hideKeyHelp() {
  keyHelpOpen = false;
  if (ui.keyHelp) ui.keyHelp.classList.add('hidden');
}

// ============================================================================
// 提示与字幕
// ============================================================================

function pushToast(text, dur = 3.2, tone = '', urgent = false) {
  G.hudIdle = 0;
  if (ui.hud) ui.hud.classList.remove('quiet-goal', 'quiet-vitals');
  if (urgent && ui.toast) {
    // 关键反馈立即替换当前字幕，避免排在旧提示后面
    G.toastQueue.length = 0;
    ui.toast.textContent = text;
    ui.toast.className = 'show' + (tone ? ' ' + tone : '');
    G.toastTimer = dur;
    return;
  }
  if (G.toastQueue.length > 4) G.toastQueue.shift();
  G.toastQueue.push({ text, dur, tone });
}

function updateToast(dt) {
  const el = ui.toast;
  if (!el) return;
  if (G.toastTimer > 0) {
    G.toastTimer -= dt;
    if (G.toastTimer <= 0) el.classList.remove('show');
  } else if (G.toastQueue.length) {
    const t = G.toastQueue.shift();
    el.textContent = t.text;
    el.classList.remove('amber', 'danger');
    if (t.tone) el.classList.add(t.tone);
    // 强制重排以播放过渡
    void el.offsetWidth;
    el.classList.add('show');
    G.toastTimer = t.dur;
  }
}

// ============================================================================
// 标题 / 开始 / 跳过开场
// ============================================================================

function clearThrowables() {
  for (const th of throwables) {
    if (th.mesh && th.mesh.parent) th.mesh.parent.remove(th.mesh);
    if (th.mesh && th.mesh.geometry) th.mesh.geometry.dispose();
    if (th.mesh && th.mesh.material) th.mesh.material.dispose();
  }
  throwables = [];
}

function resetHideState() {
  if (hideState.locker) hideState.locker.occupied = false;
  hideState.locker = null;
  hideState.yawOffset = 0;
  hideState.pitch = 0;
  hideState.cooldown = 0;
  hideState.releaseWait = false;
  if (player) player.hidden = false;
  if (ui.hideOverlay) ui.hideOverlay.classList.add('hidden');
}

function resetDownedState() {
  downedState.timer = 0;
  downedState.total = 25;
  downedState.progress = 0;
  downedState.helper = false;
  downedState.uiKey = '';
  downedState.sendTimer = 0;
  reviveTargetId = null;
  G.pendingDowned = false;
  G.downed = false;
  if (ui.downedPanel) ui.downedPanel.classList.add('hidden');
}

function enterTitle(first = false) {
  stopSpectate();
  resetHideState();
  resetDownedState();
  clearThrowables();
  G.state = 'title';
  G.titleTime = 0;
  G.fear = 0;
  G.terror = 0;
  G.pulse = 0;
  ui.boot.classList.add('boot-done');
  setTimeout(() => ui.boot.classList.add('hidden'), 800);
  ui.title.classList.remove('hidden');
  ui.hud.classList.add('hidden');
  ui.intro.classList.add('hidden');
  ui.pause.classList.add('hidden');
  ui.death.classList.add('hidden');
  ui.win.classList.add('hidden');
  if (ui.note) ui.note.classList.add('hidden');
  ui.prompt.classList.remove('show');
  ui.signal.classList.remove('show');
  ui.toast.classList.remove('show');
  ui.fade.style.background = '#000';
  ui.fade.style.opacity = '0';
  post.params.dead = 0;
  post.params.flash = 0;
  post.params.terror = 0;
  post.params.pulse = 0;
  flashlight.intensity = 0;
  entity.deactivate();
  if (document.pointerLockElement) document.exitPointerLock();
  document.body.style.cursor = 'default';
  clockLast = performance.now();
}

function startRun(buildNewWorld, forcedSeed = null, requestedLevelId = G.levelId) {
  stopSpectate();
  resetHideState();
  resetDownedState();
  clearThrowables();
  hideKeyHelp();
  disarmLeaveConfirm();
  teamHudCache = '';
  teamHudTimer = 0;
  if (ui.teamPanel) ui.teamPanel.classList.add('hidden');
  audio.init();
  audio.setVolume(G.volume / 100);
  audio.reset();
  audio.setPaused(false);
  audio.setAmbientLevel(1);
  audio.setChase(0);
  audio.setEntityVoice(0, 0);

  if (Number.isInteger(requestedLevelId)) G.levelId = clamp(requestedLevelId, 0, LEVELS.length - 1);
  if (buildNewWorld) {
    G.seed = forcedSeed != null ? forcedSeed : makeSeed();
    world.build(G.seed, G.levelId);
  } else if (!world.maze || world.level.id !== G.levelId) {
    G.seed = makeSeed();
    world.build(G.seed, G.levelId);
  }
  const coop = !!(net && net.active);
  G.entityTargetId = 'self';
  G.snapTimer = 0;
  G.netSendTimer = 0;

  G.runTime = 0;
  G.introTime = 0;
  G.attackTime = 0;
  G.winTime = 0;
  G.fuses = 0;
  G.batteriesUsed = 0;
  G.notesRead = 0;
  G.bottles = 0;
  G.bottlesThrown = 0;
  G.almondsUsed = 0;
  G.tapes = 0;
  G.selfRescueUsed = false;
  reviveTargetId = null;
  G.pressure = 0;
  // 本局规则与出口坚守状态
  G.holdoutActive = false;
  G.holdoutTime = 0;
  G.holdoutTotal = 0;
  G.holdoutInRange = true;
  G.holdoutPulse = 0;
  if (ui.holdout) ui.holdout.classList.add('hidden');
  G.rule = ruleForSeed(G.seed);
  G.ruleId = G.rule.id;
  G.ruleActive = false;
  G.ruleWarned = false;
  G.ruleRemain = 0;
  G.ruleClock = 0;
  G.ruleNext = 22 + Math.abs(Math.sin(G.seed * 0.017)) * 8;
  G.prevEntityState = '';
  G.holdProgress = 0;
  G.holdId = null;
  G.workSoundTimer = 0;
  G.denyCooldown = 0;
  G.traceTimer = 0;
  G.traceCooldown = 0;
  G.toastTimer = 0;
  G.toastQueue.length = 0;
  G.fear = 0;
  G.terror = 0;
  G.pulse = 0;
  G.entityGrace = 11.5;
  G.entityActive = false;
  G.interactTarget = null;
  G.lockWarned = false;
  G.lockSkip = 0;
  if (world) world.pressure = 0;
  applyComfortRuntime();

  const maze = world.maze;
  const sv = world.spawnView;
  const s = maze.cellCenter(maze.start.i, maze.start.j);
  player.spawn(sv.x, sv.z, sv.yaw);
  entity.setVariant(maze.entityVariant || 'smiler');
  entity.reset(maze, maze.entitySpawn, s);
  applyRuleVisuals();
  if (coop) {
    // 合作模式：所有人在出生格内围成一圈，避免重叠
    const ids = [net.selfId, ...net.peers.keys()].sort();
    const idx = Math.max(0, ids.indexOf(net.selfId));
    if (ids.length > 1) {
      const a = (idx / ids.length) * Math.PI * 2 + 0.6;
      player.x = s.x + Math.cos(a) * 0.62;
      player.z = s.z + Math.sin(a) * 0.62;
      player.applyCamera(0, 0);
    }
    clearAvatars();
  }
  keys.clear();
  dragging = false;

  post.params.flash = 0;
  post.params.dead = 0;
  post.params.fade = 0;
  post.params.terror = 0;
  post.params.pulse = 0;
  ui.fade.style.background = '#000';
  ui.fade.style.opacity = '0';
  ui.fade.style.transition = 'opacity 0.45s ease';

  ui.title.classList.add('hidden');
  ui.death.classList.add('hidden');
  ui.win.classList.add('hidden');
  ui.pause.classList.add('hidden');
  if (ui.note) ui.note.classList.add('hidden');
  ui.hud.classList.add('hidden');
  ui.signal.classList.remove('show');
  ui.prompt.classList.remove('show');
  ui.crosshair.classList.remove('active');
  ui.toast.classList.remove('show');
  ui.objective.classList.remove('done');
  resetHud();
  updateFuseHud();
  if (ui.btnRetry) ui.btnRetry.classList.toggle('hidden', coop);
  if (ui.btnAgain) ui.btnAgain.classList.toggle('hidden', coop);
  if (ui.btnRestartPause) ui.btnRestartPause.classList.toggle('hidden', coop);
  if (ui.introGoal) {
    const goalLines = {
      fuses: '找到 3 枚保险丝，修好出口。',
      generator: '启动 3 台备用发电机，合上总闸。',
      valves: '关闭 3 处泄漏阀门，打开闸门。',
    };
    const rule = G.rule || RULES[0];
    ui.introGoal.innerHTML = `${coop ? '和队友一起' : ''}${goalLines[maze.scheme] || goalLines.fuses}<br />抵达出口后还需坚守解锁 · 别跑，除非不得不出声。<br /><span class="intro-rule">本局规则 · ${rule.name}：${rule.desc}</span>`;
  }
  syncSettingsUI();
  G.hudIdle = 0;

  G.introToken++;
  ui.intro.classList.remove('hidden', 'fade-out');
  G.state = 'intro';
  requestLock();
  clockLast = performance.now();
}

function endIntro() {
  if (G.state !== 'intro') return;
  G.state = 'playing';
  const token = ++G.introToken;
  ui.intro.classList.add('fade-out');
  setTimeout(() => {
    if (token === G.introToken) ui.intro.classList.add('hidden');
  }, 1150);
  ui.hud.classList.remove('hidden');
  G.entityGrace = 12.0;
  clockLast = performance.now();
  // 点击 / 按键结束开场属于用户手势，加入房间的客户端可借此时机锁定鼠标视角
  requestLock();
  pushToast(schemeInfo().intro, 4.4, 'amber');
  if (G.rule) pushToast(`本局规则 · ${G.rule.name}：${G.rule.desc}`, 5.2, 'amber', true);
  pushToast('Q 信号追踪 · F 手电 · C 潜行 · R 投掷诱饵 · E 躲进储物柜', 4.6, '');
}

function returnToTitle() {
  hideKeyHelp();
  resetHideState();
  resetDownedState();
  clearThrowables();
  disarmLeaveConfirm();
  clearCoopCountdown();
  lobbyReady = false;
  lobbyReadyState = {};
  teamHudCache = '';
  keys.clear();
  dragging = false;
  stopSpectate();
  if (net && net.active) net.leave();
  clearAvatars();
  closeLobby(true);
  if (ui.btnRetry) ui.btnRetry.classList.remove('hidden');
  if (ui.btnAgain) ui.btnAgain.classList.remove('hidden');
  if (ui.btnRestartPause) ui.btnRestartPause.classList.remove('hidden');
  entity.deactivate();
  audio.setPaused(false);
  audio.reset();
  audio.setAmbientLevel(1);
  audio.setChase(0);
  audio.setEntityVoice(0, 0);
  G.seed = makeSeed();
  world.build(G.seed, G.levelId);
  G.fear = 0;
  G.terror = 0;
  G.pulse = 0;
  G.fuses = 0;
  G.batteriesUsed = 0;
  G.bottles = 0;
  G.tapes = 0;
  G.almondsUsed = 0;
  G.holdoutActive = false;
  G.ruleActive = false;
  if (ui.holdout) ui.holdout.classList.add('hidden');
  if (world) world.setBlackout(false);
  player.flashlightOn = false;
  flashlight.intensity = 0;
  ui.pause.classList.add('hidden');
  ui.death.classList.add('hidden');
  ui.win.classList.add('hidden');
  if (ui.note) ui.note.classList.add('hidden');
  ui.hud.classList.add('hidden');
  ui.intro.classList.add('hidden');
  ui.fade.style.background = '#000';
  ui.fade.style.opacity = '0';
  post.params.dead = 0;
  post.params.flash = 0;
  post.params.terror = 0;
  post.params.pulse = 0;
  if (document.pointerLockElement) document.exitPointerLock();
  ui.title.classList.remove('hidden');
  G.titleTime = 0;
  G.state = 'title';
  clockLast = performance.now();
  document.body.style.cursor = 'default';
}

// ============================================================================
// 暂停
// ============================================================================

function pauseGame() {
  if (G.state !== 'playing' && G.state !== 'reading') return;
  G.state = 'paused';
  hideKeyHelp();
  keys.clear();
  dragging = false;
  if (ui.note) ui.note.classList.add('hidden');
  ui.prompt.classList.remove('show');
  ui.signal.classList.remove('show');
  if (ui.btnRestartPause) ui.btnRestartPause.classList.toggle('hidden', !!(net && net.active));
  ui.pause.classList.remove('hidden');
  audio.setPaused(true);
  if (document.pointerLockElement) document.exitPointerLock();
  document.body.style.cursor = 'default';
}

function resumeGame() {
  if (G.state !== 'paused') return;
  G.state = 'playing';
  keys.clear();
  ui.pause.classList.add('hidden');
  audio.setPaused(false);
  clockLast = performance.now();
  requestLock();
}

// ============================================================================
// 输入与鼠标锁定
// ============================================================================

function requestLock() {
  const el = renderer.domElement;
  if (!el || !el.requestPointerLock) return;
  if (document.pointerLockElement === el) return;
  try {
    const p = el.requestPointerLock();
    if (p && typeof p.catch === 'function') p.catch(() => {});
  } catch (e) {
    /* 某些环境不支持指针锁定，退化为按住左键拖动视角 */
  }
}

function bindEvents() {
  // 首次交互时初始化音频
  window.addEventListener(
    'pointerdown',
    () => {
      if (!audio.ctx) audio.init();
    },
    { capture: true }
  );

  window.addEventListener('keydown', (e) => {
    const code = e.code;
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(code)) e.preventDefault();
    if (e.repeat) return;
    if (code === 'F10' || (e.altKey && code === 'Enter')) {
      e.preventDefault();
      setFullscreen();
      return;
    }
    if (G.state === 'reading') {
      if (['KeyE', 'Enter', 'Space', 'Escape'].includes(code)) closeNote();
      return;
    }
    keys.add(code);

    if (G.state === 'intro') {
      endIntro();
      return;
    }
    if (G.state === 'playing') {
      if (!G.pointerLocked && !dragging && !G.lockWarned && code !== 'Escape' && code !== 'KeyP') requestLock();
      if (code === 'KeyF') toggleFlash();
      else if (code === 'KeyQ') triggerPulse();
      else if (code === 'KeyR') throwBottle();
      else if (code === 'KeyP') pauseGame();
      else if (code === 'Escape') pauseGame();
      else if (code === 'KeyM') setMuted(!G.muted);
      else if (code === 'KeyH') toggleKeyHelp();
      else if (code === 'KeyC' && G.crouchToggle) player.crouchLatched = !player.crouchLatched;
    } else if (G.state === 'paused') {
      if (code === 'KeyP' || code === 'Enter') resumeGame();
      else if (code === 'KeyM') setMuted(!G.muted);
    } else if (G.state === 'dead' && spec.active) {
      if (code === 'KeyA' || code === 'ArrowLeft') cycleSpectate(-1);
      else if (code === 'KeyD' || code === 'ArrowRight' || code === 'Tab') cycleSpectate(1);
      else if (code === 'KeyV') toggleSpectateView();
      else if (code === 'Escape') returnToTitle();
      return;
    }
  });

  window.addEventListener('keyup', (e) => {
    keys.delete(e.code);
  });

  window.addEventListener('blur', () => {
    keys.clear();
    dragging = false;
  });

  document.addEventListener('mousemove', (e) => {
    if (G.state === 'dead' && spec.active) {
      if (!spec.dragging) return;
      const k = 0.0022 * G.sensitivity;
      spec.yawOffset -= (e.movementX || 0) * k;
      spec.pitch = clamp(spec.pitch - (e.movementY || 0) * k, -0.95, 0.95);
      return;
    }
    if (G.state !== 'playing') return;
    if (G.hiding) {
      if (G.pointerLocked || dragging) {
        let mx = e.movementX || 0;
        let my = e.movementY || 0;
        if (!G.pointerLocked && !mx && !my) {
          mx = e.clientX - dragLastX;
          my = e.clientY - dragLastY;
        }
        dragLastX = e.clientX;
        dragLastY = e.clientY;
        const k = 0.0016 * G.sensitivity;
        hideState.yawOffset = clamp(hideState.yawOffset - mx * k, -0.55, 0.55);
        hideState.pitch = clamp(hideState.pitch - my * k, -0.45, 0.4);
      }
      return;
    }
    if (G.pointerLocked || dragging) {
      let mx = e.movementX || 0;
      let my = e.movementY || 0;
      if (G.pointerLocked) {
        // 浏览器刚进入指针锁定时可能带出一次异常位移，忽略它避免视角猛转
        if (G.lockSkip > 0) {
          G.lockSkip--;
          return;
        }
      } else {
        if (!mx && !my) {
          mx = e.clientX - dragLastX;
          my = e.clientY - dragLastY;
        }
        dragLastX = e.clientX;
        dragLastY = e.clientY;
      }
      player.addLook(mx, my, G.sensitivity);
    }
  });

  renderer.domElement.addEventListener('mousedown', (e) => {
    if (G.state === 'playing') {
      dragging = true;
      dragLastX = e.clientX;
      dragLastY = e.clientY;
      if (!G.pointerLocked) requestLock();
    } else if (G.state === 'dead' && spec.active) {
      spec.dragging = true;
      document.body.style.cursor = 'grabbing';
    }
  });
  window.addEventListener('mouseup', () => {
    dragging = false;
    if (spec.dragging) {
      spec.dragging = false;
      if (G.state === 'dead' && spec.active) document.body.style.cursor = 'grab';
    }
  });
  renderer.domElement.addEventListener(
    'wheel',
    (e) => {
      if (G.state !== 'dead' || !spec.active || spec.mode !== 'third') return;
      e.preventDefault();
      spec.zoom = clamp(spec.zoom + (e.deltaY > 0 ? 0.35 : -0.35), -1.6, 2.6);
    },
    { passive: false }
  );
  renderer.domElement.addEventListener('contextmenu', (e) => e.preventDefault());

  document.addEventListener('pointerlockchange', () => {
    const locked = document.pointerLockElement === renderer.domElement;
    const was = G.pointerLocked;
    G.pointerLocked = locked;
    if (locked) {
      G.lockWarned = false;
      G.lockSkip = was ? 0 : 1;
    } else if (was && G.state === 'playing') {
      pauseGame();
    }
  });
  document.addEventListener('pointerlockerror', () => {
    G.pointerLocked = false;
    if (G.state === 'playing' && !G.lockWarned) {
      G.lockWarned = true;
      pushToast('点击画面锁定鼠标视角，也可按住左键拖动环顾四周', 3.8, '');
    }
  });

  // 跳过开场
  ui.intro.addEventListener('click', endIntro);

  // 标题按钮
  ui.btnStart.addEventListener('click', () => {
    audio.init();
    startRun(false);
  });
  if (ui.prevLevel) ui.prevLevel.addEventListener('click', () => selectLevel(G.levelId - 1));
  if (ui.nextLevel) ui.nextLevel.addEventListener('click', () => selectLevel(G.levelId + 1));
  ui.btnHow.addEventListener('click', () => togglePanel('how'));
  ui.btnSettings.addEventListener('click', () => togglePanel('settings'));

  for (const el of [ui.titleSens, ui.pauseSens]) {
    if (el) el.addEventListener('input', () => setSensitivity(el.value));
  }
  for (const el of [ui.titleVolume, ui.pauseVolume]) {
    if (el) el.addEventListener('input', () => setVolume(el.value));
  }
  for (const el of [ui.titleFov, ui.pauseFov]) {
    if (el) el.addEventListener('input', () => setFov(el.value));
  }
  for (const el of [ui.titleQuality, ui.pauseQuality]) {
    if (el) el.addEventListener('change', () => setQuality(el.value));
  }
  for (const el of [ui.titleResScale, ui.pauseResScale]) {
    if (el) el.addEventListener('change', () => setResScale(el.value));
  }
  for (const el of [ui.titleMute, ui.pauseMute]) {
    if (el) el.addEventListener('change', () => setMuted(el.checked));
  }
  for (const el of [ui.titleReduceFx, ui.pauseReduceFx]) {
    if (el) el.addEventListener('change', () => setReducedFx(el.checked));
  }
  for (const el of [ui.titleAutoHud, ui.pauseAutoHud]) {
    if (el) el.addEventListener('change', () => setAutoHud(el.checked));
  }
  for (const el of [ui.titleCrouchToggle, ui.pauseCrouchToggle]) {
    if (el) el.addEventListener('change', () => setCrouchToggle(el.checked));
  }
  for (const el of [ui.titleBloomOff, ui.pauseBloomOff]) {
    if (el) el.addEventListener('change', () => setBloomOff(el.checked));
  }
  for (const el of [ui.titleFps60, ui.pauseFps60]) {
    if (el) el.addEventListener('change', () => setFps60(el.checked));
  }
  for (const el of [ui.titleFullscreen, ui.pauseFullscreen]) {
    if (el) el.addEventListener('change', () => setFullscreen(el.checked));
  }
  document.addEventListener('fullscreenchange', () => syncSettingsUI());
  if (ui.note) ui.note.addEventListener('click', closeNote);

  // 局域网联机大厅
  if (ui.btnLan) ui.btnLan.addEventListener('click', openLobby);
  if (ui.btnCreateRoom) {
    ui.btnCreateRoom.addEventListener('click', async () => {
      if (!net) return;
      if (ui.lobbyStatus) ui.lobbyStatus.textContent = '正在连接房间服务器…';
      try {
        net.voiceEnabled = ui.lobbyVoice ? ui.lobbyVoice.checked : true;
        await net.hostRoom(ui.lobbyName.value);
      } catch (e) {
        if (ui.lobbyStatus) ui.lobbyStatus.textContent = e.message || '连接失败';
      }
    });
  }
  if (ui.btnJoinRoom) {
    ui.btnJoinRoom.addEventListener('click', async () => {
      if (!net) return;
      const code = (ui.lobbyCode.value || '').trim().toUpperCase();
      if (!code) {
        if (ui.lobbyStatus) ui.lobbyStatus.textContent = '请输入房间号';
        return;
      }
      if (ui.lobbyStatus) ui.lobbyStatus.textContent = '正在连接房间服务器…';
      try {
        net.voiceEnabled = ui.lobbyVoice ? ui.lobbyVoice.checked : true;
        await net.joinRoom(code, ui.lobbyName.value);
      } catch (e) {
        if (ui.lobbyStatus) ui.lobbyStatus.textContent = e.message || '连接失败';
      }
    });
  }
  if (ui.btnLanLeave) {
    ui.btnLanLeave.addEventListener('click', () => {
      // 房主离开会解散整个房间，且房间内还有队友时先要求二次确认
      const hostWithPeers = net && net.active && net.isHost && net.peers.size > 0;
      if (hostWithPeers && !(leaveConfirmAt && performance.now() < leaveConfirmAt)) {
        armLeaveConfirm(ui.btnLanLeave);
        if (ui.lobbyStatus) ui.lobbyStatus.textContent = '房主离开会解散房间并断开所有队友，再点一次确认离开。';
        return;
      }
      leaveRoomNow();
    });
  }
  if (ui.btnLobbyReady) {
    ui.btnLobbyReady.addEventListener('click', () => {
      if (!net || !net.active) return;
      lobbyReady = !lobbyReady;
      net.sendToHost({ t: 'ready', on: lobbyReady });
      renderLobbyRoom();
    });
  }
  if (ui.btnLanStart) ui.btnLanStart.addEventListener('click', startCoopHost);
  if (ui.lobbyVoice) {
    ui.lobbyVoice.addEventListener('change', () => {
      if (!net) return;
      net.voiceEnabled = ui.lobbyVoice.checked;
      if (net.active) {
        if (net.voiceEnabled) net.initVoice();
        else {
          net.setLocalMuted(true);
          updateLobbyVoiceInfo();
        }
      }
    });
  }

  // 切到后台时挂起音频，回来后恢复（暂停状态除外）
  document.addEventListener('visibilitychange', () => {
    if (!audio.ctx) return;
    if (document.hidden) {
      if (audio.ctx.state === 'running') audio.ctx.suspend().catch(() => {});
    } else if (audio.ctx.state === 'suspended' && G.state !== 'paused') {
      audio.ctx.resume().catch(() => {});
    }
  });

  // 暂停菜单
  ui.btnResume.addEventListener('click', resumeGame);
  ui.btnRestartPause.addEventListener('click', () => {
    audio.setPaused(false);
    clockLast = performance.now();
    startRun(true);
  });
  ui.btnQuit.addEventListener('click', () => {
    const hosted = net && net.active && net.isHost && net.peers.size > 0;
    if (hosted && !(leaveConfirmAt && performance.now() < leaveConfirmAt)) {
      armLeaveConfirm(ui.btnQuit);
      return;
    }
    disarmLeaveConfirm();
    returnToTitle();
  });

  // 死亡菜单
  ui.btnRetry.addEventListener('click', () => startRun(true));
  ui.btnDeathTitle.addEventListener('click', returnToTitle);
  // 观战控制
  if (ui.btnSpecPrev) ui.btnSpecPrev.addEventListener('click', () => cycleSpectate(-1));
  if (ui.btnSpecNext) ui.btnSpecNext.addEventListener('click', () => cycleSpectate(1));
  if (ui.btnSpecView) ui.btnSpecView.addEventListener('click', toggleSpectateView);
  if (ui.btnSpecTitle) ui.btnSpecTitle.addEventListener('click', returnToTitle);

  // 通关菜单
  ui.btnAgain.addEventListener('click', () => startRun(true));
  if (ui.btnContinue) {
    ui.btnContinue.addEventListener('click', () => {
      selectLevel((G.levelId + 1) % LEVELS.length, false);
      startRun(true);
    });
  }
  ui.btnWinTitle.addEventListener('click', returnToTitle);
}

function togglePanel(which) {
  const showHow = which === 'how' ? ui.panelHow.classList.contains('hidden') : false;
  const showSet = which === 'settings' ? ui.panelSettings.classList.contains('hidden') : false;
  ui.panelHow.classList.toggle('hidden', !showHow);
  ui.panelSettings.classList.toggle('hidden', !showSet);
  ui.btnHow.classList.toggle('open', showHow);
  ui.btnSettings.classList.toggle('open', showSet);
  ui.btnHow.setAttribute('aria-expanded', String(showHow));
  ui.btnSettings.setAttribute('aria-expanded', String(showSet));
}

// ============================================================================
// 游戏内操作
// ============================================================================

// 躲进储物柜 / 离开储物柜
function enterLocker(locker) {
  if (!locker || G.hiding || G.state !== 'playing') return;
  G.hiding = true;
  player.hidden = true;
  player.flashlightOn = false;
  player.flashFactor = 0;
  flashlight.intensity = 0;
  player.vx = 0;
  player.vz = 0;
  hideState.locker = locker;
  hideState.yawOffset = 0;
  hideState.pitch = 0;
  hideState.cooldown = 0.35;
  hideState.releaseWait = true;
  locker.occupied = true;
  // 如果实体正好在附近，它会察觉你钻进了柜子并过来查看
  if (!net || !net.active || net.isHost) {
    const de = Math.hypot(entity.x - player.x, entity.z - player.z);
    if (entity.active && de < 10) entity.hearDisturbance(locker.x, locker.z, G.time);
  }
  if (ui.hideOverlay) ui.hideOverlay.classList.remove('hidden');
  G.interactTarget = null;
  G.holdProgress = 0;
  G.holdId = null;
  ui.prompt.classList.remove('show');
  ui.crosshair.classList.remove('active');
  audio.lockerEnter();
  pushToast('你缩进储物柜的阴影里，屏住呼吸……', 2.4, '', false);
}

function leaveLocker(forced = false) {
  if (!G.hiding) return;
  const lk = hideState.locker;
  if (lk) {
    lk.occupied = false;
    const tx = lk.x + lk.frontX * 0.82;
    const tz = lk.z + lk.frontZ * 0.82;
    if (world && !world.collides(tx, tz, player.radius)) {
      player.x = tx;
      player.z = tz;
    } else {
      player.x = lk.x;
      player.z = lk.z;
    }
    player.yaw = lk.hideYaw;
    player.pitch = 0;
    player.vx = 0;
    player.vz = 0;
    player.applyCamera(0, 0);
  }
  player.hidden = false;
  G.hiding = false;
  hideState.locker = null;
  hideState.yawOffset = 0;
  hideState.pitch = 0;
  if (ui.hideOverlay) ui.hideOverlay.classList.add('hidden');
  if (!forced) {
    audio.lockerExit();
    pushToast('你推开柜门，回到走廊。', 1.8, '', false);
  }
}

// 投掷噪音诱饵
function throwBottle() {
  if (G.state !== 'playing' || G.hiding || G.downed) return;
  if (G.bottles <= 0) {
    audio.emptyBattery();
    pushToast('没有噪音诱饵。留意迷宫里的空罐。', 2.0, '');
    return;
  }
  G.bottles--;
  G.bottlesThrown++;
  const dx = -Math.sin(player.yaw);
  const dz = -Math.cos(player.yaw);
  let dist = 13.5;
  for (let s = 0.7; s <= 13.5; s += 0.32) {
    const x = player.x + dx * s;
    const z = player.z + dz * s;
    const cell = world.maze.worldToCell(x, z);
    if (world.maze.isWall(cell.i, cell.j)) {
      dist = Math.max(0.8, s - 0.32);
      break;
    }
  }
  const tx = player.x + dx * dist;
  const tz = player.z + dz * dist;
  const mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.045, 0.14, 10),
    new THREE.MeshStandardMaterial({ color: 0x9a5a2c, roughness: 0.4, metalness: 0.65 })
  );
  mesh.position.set(player.x, 1.45, player.z);
  scene.add(mesh);
  throwables.push({
    mesh,
    sx: player.x,
    sy: 1.45,
    sz: player.z,
    tx,
    ty: 0.12,
    tz,
    t: 0,
    dur: Math.max(0.32, dist / 13.5),
    landed: false,
    landT: 0,
  });
  audio.throwWhoosh();
  ui.invBottle && (ui.invBottle.textContent = String(G.bottles));
}

// 拾取非保险丝道具（诱饵 / 杏仁水 / 磁带）
function takeLoot(it) {
  if (!it || it.collected) return;
  if (it.type === 'bottle') {
    world.collectItem(it);
    G.bottles = Math.min(9, G.bottles + 1);
    audio.pickup('bottle');
    pushToast(`拾取噪音诱饵（${G.bottles}）· 按 R 投掷引开它`, 2.8, 'amber', true);
  } else if (it.type === 'almond') {
    world.collectItem(it);
    G.almondsUsed++;
    player.drinkAlmond();
    audio.pickup('almond');
    pushToast('你喝下杏仁水 · 体力回满，25 秒内脚步更轻', 3.0, 'amber', true);
  } else if (it.type === 'tape') {
    world.collectItem(it);
    G.tapes++;
    audio.pickup('tape');
    if (net && net.active) {
      if (net.isHost) net.sendAll({ t: 'pick', kind: it.type, id: it.id });
      else net.sendToHost({ t: 'pick-taken', kind: it.type, id: it.id });
    }
    const doc = TAPE_DOCS[it.id % TAPE_DOCS.length];
    openNote(doc, 'tape');
    return;
  }
  if (net && net.active) {
    if (net.isHost) net.sendAll({ t: 'pick', kind: it.type, id: it.id });
    else net.sendToHost({ t: 'pick-taken', kind: it.type, id: it.id });
  }
  if (ui.invBottle) ui.invBottle.textContent = String(G.bottles);
}

// 更新投掷中的诱饵：抛物线飞行、落地噪声与实体引开
function updateThrowables(dt) {
  for (let i = throwables.length - 1; i >= 0; i--) {
    const th = throwables[i];
    th.t += dt;
    const k = Math.min(1, th.t / th.dur);
    const x = lerp(th.sx, th.tx, k);
    const z = lerp(th.sz, th.tz, k);
    const y = lerp(th.sy, th.ty, k * k) + Math.sin(k * Math.PI) * 1.5;
    if (!th.landed) {
      th.mesh.position.set(x, y, z);
      th.mesh.rotation.x += dt * 11;
      th.mesh.rotation.z += dt * 6;
      if (k >= 1) {
        th.landed = true;
        th.landT = 0;
        audio.bottleImpact(th.tx, th.tz);
        if (net && net.active) {
          if (net.isHost) {
            if (entity.active) entity.hearDisturbance(th.tx, th.tz, G.time);
          } else {
            net.sendToHost({ t: 'noise', x: +th.tx.toFixed(2), z: +th.tz.toFixed(2) });
          }
        } else if (entity.active) {
          entity.hearDisturbance(th.tx, th.tz, G.time);
        }
        if (G.state === 'playing') pushToast('诱饵落地发出一声脆响……', 1.6, '');
      }
    } else {
      th.landT += dt;
      th.mesh.position.x += dt * 0.5 * Math.sign(Math.cos(th.t * 2));
      th.mesh.position.y = Math.max(0.055, th.mesh.position.y - dt * 5);
      if (th.landT > 1.6) {
        if (th.mesh.parent) th.mesh.parent.remove(th.mesh);
        if (th.mesh.geometry) th.mesh.geometry.dispose();
        if (th.mesh.material) th.mesh.material.dispose();
        throwables.splice(i, 1);
      }
    }
  }
}

function toggleFlash() {
  if (G.hiding || G.downed) return;
  const res = player.toggleFlashlight();
  if (res.empty) {
    audio.emptyBattery();
    pushToast('手电没电了。找一节备用电池。', 2.6, 'danger', true);
  }
}

function triggerPulse() {
  if (G.traceCooldown > 0) {
    pushToast('信号追踪器充能中……', 1.2, '');
    return;
  }
  G.traceCooldown = 5.0;
  G.traceTimer = 4.2;
  audio.pulse();
  updateSignal();
}

function updateSignal() {
  if (G.traceTimer <= 0) {
    ui.signal.classList.remove('show');
    return;
  }
  let tx;
  let tz;
  let label = schemeInfo().signal;
  const remaining = world.tasks.filter((t) => !t.done);
  if (remaining.length) {
    let nearest = remaining[0];
    let nd = Infinity;
    for (const t of remaining) {
      const d = Math.hypot(t.x - player.x, t.z - player.z);
      if (d < nd) {
        nd = d;
        nearest = t;
      }
    }
    tx = nearest.x;
    tz = nearest.z;
  } else if (world.exit) {
    tx = world.exit.interactPos.x;
    tz = world.exit.interactPos.z;
    label = '出口信号';
  } else {
    ui.signal.classList.remove('show');
    return;
  }
  const dx = tx - player.x;
  const dz = tz - player.z;
  const dist = Math.hypot(dx, dz);
  const targetYaw = Math.atan2(-dx, -dz);
  let deg = ((player.yaw - targetYaw) * 180) / Math.PI;
  deg = ((((deg + 180) % 360) + 360) % 360) - 180;
  ui.signalArrow.style.transform = `rotate(${deg.toFixed(1)}deg)`;
  if (ui.signalLabel.textContent !== label) ui.signalLabel.textContent = label;
  ui.signalDist.textContent = `${Math.round(dist)} m`;
  ui.signal.classList.add('show');
}

function updateFuseHud() {
  const info = schemeInfo();
  G.hudIdle = 0;
  if (ui.hud) ui.hud.classList.remove('quiet-goal', 'quiet-vitals');
  ui.fuseSlots.forEach((el, i) => {
    el.classList.toggle('filled', i < G.fuses);
    const sp = el.querySelector('span');
    if (sp && info.slots[i] && sp.textContent !== info.slots[i]) sp.textContent = info.slots[i];
  });
  if (G.fuses >= 3) {
    ui.objTitle.textContent = info.doneTitle;
    ui.objSub.textContent = `${info.doneSub} · 启动后需在出口旁坚守解锁`;
  } else {
    ui.objTitle.textContent = info.title;
    ui.objSub.textContent = info.sub;
  }
}

function resetHud() {
  hudCache.st = -1;
  hudCache.bat = -1;
  hudCache.noise = -1;
  hudCache.tc = '';
  hudCache.flash = '';
  hudCache.lowS = null;
  hudCache.lowB = null;
  hudCache.loud = null;
  hudCache.inv = '';
  if (ui.invBottle) ui.invBottle.textContent = '0';
  if (ui.invTape) ui.invTape.textContent = '0';
  ui.staminaBar.style.width = '100%';
  ui.batteryBar.style.width = '100%';
  ui.staminaPct.textContent = '100';
  ui.batteryPct.textContent = '100%';
  ui.noiseBarItems.forEach((el) => el.classList.remove('on'));
  ui.flashHint.textContent = '[F] 手电 · 关';
  ui.flashHint.classList.remove('on');
  ui.promptBar.style.width = '0%';
  ui.prompt.classList.remove('show');
  ui.timecode.textContent = '00:00:00';
  if (ui.ruleChip) {
    ui.ruleChip.classList.remove('active', 'warn');
  }
}

function updateHud(dt) {
  G.hudIdle += dt;
  const quiet = G.autoHud && G.hudIdle > 4.2 && !keys.has('Tab');
  ui.hud.classList.toggle('quiet-goal', quiet);
  ui.hud.classList.toggle('quiet-vitals', quiet);
  // 时间码
  const tc = formatClock(G.runTime);
  if (tc !== hudCache.tc) {
    hudCache.tc = tc;
    ui.timecode.textContent = tc;
  }
  // 体力
  const st = Math.round(player.stamina);
  if (Math.abs(st - hudCache.st) >= 1) {
    hudCache.st = st;
    ui.staminaPct.textContent = String(st);
    ui.staminaBar.style.width = `${clamp(player.stamina, 0, 100)}%`;
    const low = player.exhausted || player.stamina < 20;
    if (low !== hudCache.lowS) {
      hudCache.lowS = low;
      ui.staminaBar.closest('.vital').classList.toggle('low', low);
    }
  }
  // 电量
  const bat = Math.round(player.battery);
  if (Math.abs(bat - hudCache.bat) >= 1) {
    hudCache.bat = bat;
    ui.batteryPct.textContent = `${bat}%`;
    ui.batteryBar.style.width = `${clamp(player.battery, 0, 100)}%`;
    const low = player.battery < 20;
    if (low !== hudCache.lowB) {
      hudCache.lowB = low;
      ui.batteryBar.closest('.vital').classList.toggle('low', low);
    }
  }
  // 噪音
  const nl = Math.round(player.noiseLevel() * 5);
  if (nl !== hudCache.noise) {
    hudCache.noise = nl;
    ui.noiseBarItems.forEach((el, i) => el.classList.toggle('on', i < nl));
  }
  const loud = player.sprinting;
  if (loud !== hudCache.loud) {
    hudCache.loud = loud;
    ui.noiseBars.classList.toggle('loud', loud);
  }
  // 手电提示
  const fh = `[F] 手电 · ${player.flashlightOn ? '开' : '关'}`;
  if (fh !== hudCache.flash) {
    hudCache.flash = fh;
    ui.flashHint.textContent = fh;
    ui.flashHint.classList.toggle('on', player.flashlightOn);
  }
  // 道具栏
  const invKey = `${G.bottles}|${G.tapes}|${player.calmTimer > 0 ? 1 : 0}`;
  if (invKey !== hudCache.inv) {
    hudCache.inv = invKey;
    if (ui.invBottle) ui.invBottle.textContent = String(G.bottles);
    if (ui.invTape) ui.invTape.textContent = String(G.tapes);
    if (ui.throwHint) {
      ui.throwHint.classList.toggle('ready', G.bottles > 0);
      ui.throwHint.textContent = G.bottles > 0 ? (player.calmTimer > 0 ? '[R] 投掷诱饵 · 镇静中' : '[R] 投掷诱饵') : '没有诱饵';
    }
  }
  updateRuleHud();
  updateTeamHud(dt);
}

function updateRuleHud() {
  if (!ui.ruleChip) return;
  const rule = G.rule || RULES[0];
  const name = `规则 · ${rule.name}`;
  if (ui.ruleName && ui.ruleName.textContent !== name) ui.ruleName.textContent = name;
  let state;
  if (G.holdoutActive) state = `坚守中 · ${Math.max(0, G.holdoutTotal - G.holdoutTime).toFixed(1)}s`;
  else if (G.ruleActive) state = `生效中 · ${Math.max(0, G.ruleRemain).toFixed(1)}s`;
  else if (G.ruleNext <= 4) state = `即将到来 · ${Math.max(0, G.ruleNext).toFixed(1)}s`;
  else state = `${Math.ceil(Math.max(0, G.ruleNext))}s 后`;
  if (ui.ruleState && ui.ruleState.textContent !== state) ui.ruleState.textContent = state;
  if (ui.ruleChip) {
    ui.ruleChip.classList.toggle('active', !!G.ruleActive);
    ui.ruleChip.classList.toggle('warn', !G.ruleActive && G.ruleNext <= 4);
  }
}

function updateTeamHud(dt) {
  if (!ui.teamPanel || !ui.teamList) return;
  if (!net || !net.active) {
    if (!ui.teamPanel.classList.contains('hidden')) ui.teamPanel.classList.add('hidden');
    teamHudCache = '';
    return;
  }
  ui.teamPanel.classList.remove('hidden');
  teamHudTimer -= dt;
  if (teamHudTimer > 0) return;
  teamHudTimer = 0.25;
  const selfMic = !!(net.localStream && net.localStream.getAudioTracks().some((t) => t.enabled));
  const rows = [
    {
      id: net.selfId,
      name: net.name,
      host: net.isHost,
      status: 'alive',
      mic: selfMic,
      flash: player.flashlightOn && player.flashFactor > 0.4,
      me: true,
    },
  ];
  for (const link of net.peers.values()) {
    const st = link.state;
    let status = 'alive';
    if (!link.connected) status = 'offline';
    else if (!st) status = 'sync';
    else if (st.dead) status = 'dead';
    else if (st.downed) status = 'downed';
    const alive = status === 'alive';
    const mic = !!(link.stream && link.stream.getAudioTracks().some((t) => !t.muted));
    rows.push({
      id: link.id,
      name: link.name,
      host: link.id === net.hostId,
      status,
      mic: alive && mic,
      flash: alive && !!st.flash,
      me: false,
    });
  }
  const html = rows
    .map((r) => {
      const alive = r.status === 'alive';
      const tags = [];
      if (r.host) tags.push('<em class="host">房主</em>');
      if (r.status === 'dead') tags.push('<em class="dead">阵亡</em>');
      else if (r.status === 'downed') tags.push('<em class="dead">倒地</em>');
      else if (r.status === 'offline') tags.push('<em class="dead">离线</em>');
      else if (r.status === 'sync') tags.push('<em class="sync">同步中</em>');
      if (alive && r.mic) tags.push('<em class="mic">语音</em>');
      if (alive && r.flash) tags.push('<em class="flash">手电</em>');
      const dot = alive ? 'ok' : r.status === 'sync' ? 'sync' : 'off';
      const liCls = r.status === 'sync' ? 'sync' : alive ? '' : 'out';
      return `<li class="${liCls}${r.me ? ' me' : ''}"><i class="${dot}"></i><span>${escapeHtml(r.name)}${r.me ? '（你）' : ''}</span>${tags.join(
        ''
      )}</li>`;
    })
    .join('');
  if (html !== teamHudCache) {
    teamHudCache = html;
    ui.teamList.innerHTML = html;
    if (ui.teamCount) ui.teamCount.textContent = String(rows.length);
  }
}

function collectItem(it) {
  if (!it || it.collected) return;
  if (it.type === 'fuse') {
    const task = world.tasks.find((t) => t.item === it || (t.scheme === 'fuses' && t.id === it.id));
    completeTask(task || { scheme: 'fuses', done: false, item: it, id: it.id });
  } else {
    world.collectItem(it);
    audio.pickup(it.type);
    player.addBattery(45);
    G.batteriesUsed++;
    pushToast('更换电池 · 手电电量 +45%', 2.6, '', true);
    if (net && net.active) {
      if (net.isHost) net.sendAll({ t: 'batt', id: it.id });
      else net.sendToHost({ t: 'batt-taken', id: it.id });
    }
  }
}

function completeTask(task, peerName = null) {
  if (!task || task.done) return;
  const info = schemeInfo();
  const scheme = world.scheme || 'fuses';
  world.completeTask(task);
  if (scheme === 'fuses') {
    audio.pickup('fuse');
  } else if (scheme === 'generator') {
    audio.generatorDone();
    world.flickerSurge(1.4);
    player.addShake(0.08);
  } else {
    audio.valveDone();
  }
  G.fuses++;
  world.installFuse();
  updateFuseHud();
  if (G.fuses >= 3) {
    ui.objective.classList.add('done');
    pushToast(peerName ? `${peerName} 完成了一处目标，全部目标已就绪。` : info.toastAll, 4.6, 'amber', true);
  } else if (peerName) {
    pushToast(`${peerName} 完成了一处目标（${G.fuses} / 3）`, 2.8, 'amber', true);
  } else {
    pushToast(info.toastOne(G.fuses), 2.6, 'amber', true);
  }
  // 机关启动/关闭的声响会惊动实体（多人时以完成者的位置为准）
  let srcX = player.x;
  let srcZ = player.z;
  if (peerName && net && net.active && net.isHost) {
    for (const link of net.peers.values()) {
      if (link.name === peerName && link.state) {
        srcX = link.state.x;
        srcZ = link.state.z;
        break;
      }
    }
  }
  if (entity.active) {
    if (entity.hearDisturbance(srcX, srcZ, G.time)) {
      if (!peerName) pushToast(info.cue, 3.0, 'amber');
    }
  } else if (!G.entityActive) {
    G.entityGrace = Math.min(G.entityGrace, scheme === 'generator' ? 3.0 : 4.5);
  }
  if (net && net.active && net.isHost) broadcastSnapshot();
}

function collectNote(note) {
  if (!note || note.collected) return;
  world.collectNote(note);
  audio.pickup('note');
  G.notesRead++;
  if (net && net.active) {
    if (net.isHost) net.sendAll({ t: 'note', id: note.id });
    else net.sendToHost({ t: 'note-taken', id: note.id });
  }
  const doc = NOTE_DOCS[note.id % NOTE_DOCS.length];
  openNote(doc, 'note');
}

function openNote(doc, kind = 'note') {
  if (G.state !== 'playing') return;
  G.state = 'reading';
  keys.clear();
  dragging = false;
  ui.prompt.classList.remove('show');
  ui.signal.classList.remove('show');
  ui.crosshair.classList.remove('active');
  if (ui.noteKicker) ui.noteKicker.textContent = kind === 'tape' ? 'FOUND TAPE // 录像带' : 'FOUND DOCUMENT // 便条';
  ui.noteTitle.textContent = doc.title;
  ui.noteBody.textContent = doc.body;
  ui.note.classList.remove('hidden');
  audio.setChase(0);
  audio.setEntityVoice(0, 0);
}

function closeNote() {
  if (G.state !== 'reading') return;
  ui.note.classList.add('hidden');
  G.state = 'playing';
  keys.clear();
  clockLast = performance.now();
  requestLock();
}

function updateInteractions(dt) {
  reviveTargetId = null;
  if (G.hiding) {
    G.interactTarget = null;
    G.holdProgress = 0;
    G.holdId = null;
    ui.prompt.classList.remove('show');
    ui.crosshair.classList.remove('active');
    return;
  }
  const cam = camera.position;
  camera.getWorldDirection(tmpV);
  let target = null;
  let best = -Infinity;

  // 倒地队友优先：靠近并按住 E 施救
  if (net && net.active && !G.hiding) {
    for (const link of net.peers.values()) {
      const s = link.state;
      if (!s || typeof s.x !== 'number' || s.dead || !s.downed) continue;
      const hd = Math.hypot(s.x - player.x, s.z - player.z);
      if (hd > 2.45) continue;
      const score = 5.2 - hd * 0.35;
      if (score > best) {
        best = score;
        target = { type: 'revive', peerId: link.id, name: link.name || '队友', id: `revive-${link.id}` };
      }
    }
  }

  for (const it of world.items) {
    if (it.collected || it.type === 'fuse') continue;
    const hx = it.x - player.x;
    const hz = it.z - player.z;
    const hd = Math.hypot(hx, hz);
    if (hd > 2.05) continue;
    const vx = it.target.x - cam.x;
    const vy = it.target.y - cam.y;
    const vz = it.target.z - cam.z;
    const len = Math.hypot(vx, vy, vz) || 1;
    const dot = (vx * tmpV.x + vy * tmpV.y + vz * tmpV.z) / len;
    if (dot < 0.32) continue;
    const score = dot * 2 - hd * 0.4;
    if (score > best) {
      best = score;
      target = { type: 'item', item: it, id: `${it.type}-${it.id}` };
    }
  }

  for (const task of world.tasks) {
    if (task.done) continue;
    const hd = Math.hypot(task.x - player.x, task.z - player.z);
    const range = task.scheme === 'valves' ? 2.35 : 2.15;
    if (hd > range) continue;
    const vx = task.target.x - cam.x;
    const vy = task.target.y - cam.y;
    const vz = task.target.z - cam.z;
    const len = Math.hypot(vx, vy, vz) || 1;
    const dot = (vx * tmpV.x + vy * tmpV.y + vz * tmpV.z) / len;
    if (dot < 0.25) continue;
    const score = dot * 2 - hd * 0.4 + 0.1;
    if (score > best) {
      best = score;
      target = { type: 'task', task, id: `${task.scheme}-${task.id}` };
    }
  }

  for (const nt of world.notes) {
    if (nt.collected) continue;
    const hd = Math.hypot(nt.x - player.x, nt.z - player.z);
    if (hd > 1.95) continue;
    const vx = nt.target.x - cam.x;
    const vy = nt.target.y - cam.y;
    const vz = nt.target.z - cam.z;
    const len = Math.hypot(vx, vy, vz) || 1;
    const dot = (vx * tmpV.x + vy * tmpV.y + vz * tmpV.z) / len;
    if (dot < 0.22) continue;
    const score = dot * 2 - hd * 0.4 - 0.15;
    if (score > best) {
      best = score;
      target = { type: 'note', note: nt, id: `note-${nt.id}` };
    }
  }

  // 储物柜：躲藏点
  if (world.lockers && world.lockers.length && !G.hiding) {
    for (const lk of world.lockers) {
      if (lk.occupied) continue;
      const hd = Math.hypot(lk.x - player.x, lk.z - player.z);
      if (hd > 2.15) continue;
      const vx = lk.interactPos.x - cam.x;
      const vy = lk.interactPos.y - cam.y;
      const vz = lk.interactPos.z - cam.z;
      const len = Math.hypot(vx, vy, vz) || 1;
      const dot = (vx * tmpV.x + vy * tmpV.y + vz * tmpV.z) / len;
      if (dot < 0.25) continue;
      const score = dot * 2 - hd * 0.38 + 0.02;
      if (score > best) {
        best = score;
        target = { type: 'locker', locker: lk, id: `locker-${lk.id}` };
      }
    }
  }

  if (world.exit && !G.holdoutActive) {
    const ip = world.exit.interactPos;
    const hd = Math.hypot(ip.x - player.x, ip.z - player.z);
    if (hd < 2.6) {
      const vx = ip.x - cam.x;
      const vy = ip.y - cam.y;
      const vz = ip.z - cam.z;
      const len = Math.hypot(vx, vy, vz) || 1;
      const dot = (vx * tmpV.x + vy * tmpV.y + vz * tmpV.z) / len;
      if (dot > 0.25) {
        const score = dot * 2 - hd * 0.35 + 0.2;
        if (score > best) {
          best = score;
          target = { type: 'exit', id: 'exit' };
        }
      }
    }
  }

  G.interactTarget = target;
  if (!target) {
    G.holdProgress = Math.max(0, G.holdProgress - dt * 4);
    G.holdId = null;
    ui.prompt.classList.remove('show');
    ui.crosshair.classList.remove('active');
    return;
  }

  ui.prompt.classList.add('show');
  ui.crosshair.classList.add('active');

  const info = schemeInfo();
  let label;
  let canHold = true;
  let duration = 0.5;
  if (target.type === 'item') {
    if (target.item.type === 'bottle') label = '按住 E · 拾取噪音诱饵（按 R 投掷）';
    else if (target.item.type === 'almond') label = '按住 E · 喝下杏仁水（恢复体力 · 镇静）';
    else if (target.item.type === 'tape') label = '按住 E · 拾取录像带';
    else label = '按住 E · 更换手电电池（+45%）';
    duration = target.item.type === 'tape' ? 0.4 : 0.5;
  } else if (target.type === 'locker') {
    label = '按住 E · 躲进储物柜';
    duration = 0.28;
  } else if (target.type === 'revive') {
    label = `按住 E · 扶起 ${target.name}`;
    duration = 2.4;
  } else if (target.type === 'task') {
    const t = target.task;
    if (t.scheme === 'fuses') {
      label = '按住 E · 拾取保险丝';
      duration = 0.5;
    } else if (t.scheme === 'generator') {
      label = '按住 E · 启动备用发电机';
      duration = 2.0;
    } else {
      label = '按住 E · 关闭泄漏阀门';
      duration = 0.9;
    }
  } else if (target.type === 'note') {
    label = '按住 E · 阅读便条';
    duration = 0.45;
  } else if (G.fuses >= 3) {
    label = `按住 E · 启动出口解锁（需在出口附近坚守 ${holdoutDuration()} 秒）`;
    duration = 1.2;
  } else {
    label = info.lockedLabel(3 - G.fuses);
    canHold = false;
  }
  if (ui.promptText.textContent !== label) ui.promptText.textContent = label;

  if (G.holdId !== target.id) {
    G.holdId = target.id;
    G.holdProgress = 0;
    G.workSoundTimer = 0;
  }

  const holding = keys.has('KeyE');
  if (target.type === 'revive') {
    if (holding) {
      reviveTargetId = target.peerId;
      G.holdProgress = clamp(G.holdProgress + dt / 2.4, 0, 1);
    } else {
      G.holdProgress = Math.max(0, G.holdProgress - dt * 3);
    }
    ui.promptBar.style.width = `${clamp(G.holdProgress, 0, 1) * 100}%`;
    return;
  }
  const taskTarget = target.type === 'task' ? target.task : null;
  if (taskTarget && holding && canHold) {
    taskTarget.work = 1;
    if (taskTarget.scheme === 'generator') taskTarget.progress = clamp(G.holdProgress, 0, 1);
    if (taskTarget.scheme === 'valves') taskTarget.spin = 1;
  }
  if (holding) {
    if (canHold) {
      if (taskTarget) {
        G.workSoundTimer -= dt;
        if (G.workSoundTimer <= 0) {
          if (taskTarget.scheme === 'generator') {
            audio.engineChug();
            G.workSoundTimer = 0.62;
          } else if (taskTarget.scheme === 'valves') {
            audio.valveTurn();
            G.workSoundTimer = 0.3;
          }
        }
      }
      G.holdProgress += dt / duration;
      if (taskTarget && taskTarget.scheme === 'generator') taskTarget.progress = clamp(G.holdProgress, 0, 1);
      if (G.holdProgress >= 1) {
        G.holdProgress = 0;
        G.holdId = null;
        ui.promptBar.style.width = '0%';
        if (target.type === 'item') {
          if (target.item.type === 'battery') collectItem(target.item);
          else takeLoot(target.item);
        } else if (target.type === 'locker') {
          enterLocker(target.locker);
        } else if (target.type === 'task') {
          const idx = world.tasks.indexOf(taskTarget);
          completeTask(taskTarget);
          if (net && net.active && !net.isHost) net.sendToHost({ t: 'task-done', id: idx });
        } else if (target.type === 'note') collectNote(target.note);
        else {
          if (net && net.active && !net.isHost) net.sendToHost({ t: 'holdout-start' });
          else startHoldout();
        }
        return;
      }
    } else if (G.denyCooldown <= 0) {
      audio.doorLocked(G.fuses);
      player.addShake(0.12);
      G.denyCooldown = 1.8;
      pushToast(info.denyToast(3 - G.fuses), 2.8, 'danger', true);
    }
  } else {
    G.holdProgress = Math.max(0, G.holdProgress - dt * 3.5);
  }
  ui.promptBar.style.width = `${clamp(G.holdProgress, 0, 1) * 100}%`;
}

// ============================================================================
// 多人观战：阵亡后观看存活队友，可在第一 / 第三人称间切换
// ============================================================================

function getSpectateTargets() {
  if (!net || !net.active) return [];
  const out = [];
  for (const link of net.peers.values()) {
    const s = link.state;
    if (!s || typeof s.x !== 'number' || s.dead || s.downed) continue;
    out.push({
      id: link.id,
      name: link.name || '调查员',
      x: s.x,
      z: s.z,
      yaw: typeof s.yaw === 'number' ? s.yaw : 0,
      crouch: !!s.crouch,
      host: link.id === net.hostId,
    });
  }
  // 房主优先，其余按名字稳定排序，切人顺序不会乱跳
  out.sort(
    (a, b) =>
      Number(b.host) - Number(a.host) ||
      String(a.name).localeCompare(String(b.name), 'zh-Hans-CN') ||
      String(a.id).localeCompare(String(b.id))
  );
  return out;
}

function startSpectate() {
  if (!net || !net.active) return false;
  const targets = getSpectateTargets();
  if (!targets.length) return false;
  spec.active = true;
  spec.mode = 'third';
  spec.targetId = targets[0].id;
  spec.yawOffset = 0;
  spec.pitch = 0;
  spec.zoom = 0;
  spec.dragging = false;
  spec.camInit = false;
  spec.uiKey = '';
  updateSpectateUI();
  return true;
}

function stopSpectate() {
  spec.active = false;
  spec.dragging = false;
  spec.targetId = null;
  spec.camInit = false;
  spec.uiKey = '';
  if (ui.death) ui.death.classList.remove('spectating');
  if (ui.spectatePanel) ui.spectatePanel.classList.add('hidden');
  if (document.body) document.body.style.cursor = 'default';
}

function cycleSpectate(dir) {
  if (!spec.active) return;
  const targets = getSpectateTargets();
  if (!targets.length) {
    updateSpectateUI();
    return;
  }
  let idx = targets.findIndex((t) => t.id === spec.targetId);
  idx = idx < 0 ? 0 : (idx + dir + targets.length) % targets.length;
  spec.targetId = targets[idx].id;
  spec.yawOffset = 0;
  spec.pitch = 0;
  spec.camInit = false;
  spec.uiKey = '';
  updateSpectateUI();
}

function toggleSpectateView() {
  if (!spec.active) return;
  spec.mode = spec.mode === 'first' ? 'third' : 'first';
  spec.yawOffset = 0;
  spec.pitch = 0;
  spec.camInit = false;
  spec.uiKey = '';
  updateSpectateUI();
}

function updateSpectateUI() {
  if (!ui.spectatePanel) return;
  const targets = getSpectateTargets();
  const idx = targets.findIndex((t) => t.id === spec.targetId);
  const key = `${spec.active}|${idx}|${targets.length}|${idx >= 0 ? targets[idx].id : ''}|${spec.mode}`;
  if (key === spec.uiKey) return;
  spec.uiKey = key;
  ui.spectatePanel.classList.toggle('hidden', !spec.active);
  if (idx >= 0) {
    ui.specTarget.textContent = targets[idx].name;
    ui.specIndex.textContent = `${idx + 1} / ${targets.length}`;
    if (ui.specHint) {
      ui.specHint.textContent = 'A / D 或 ← / → 切换队友 · V 切换第一人称 / 第三人称 · 拖动画面环顾 · 滚轮缩放 · Esc 返回标题';
    }
  } else {
    ui.specTarget.textContent = '没有存活的队友';
    ui.specIndex.textContent = `0 / ${targets.length}`;
    if (ui.specHint) ui.specHint.textContent = '所有队友都已倒下 · 按 Esc 返回标题';
  }
  if (ui.specViewLabel) ui.specViewLabel.textContent = spec.mode === 'first' ? '第一人称' : '第三人称';
  if (ui.btnSpecView) {
    ui.btnSpecView.setAttribute('aria-pressed', String(spec.mode === 'first'));
    ui.btnSpecView.dataset.mode = spec.mode;
  }
}

function updateSpectateCamera(dt) {
  if (!world || !camera) return;
  const targets = getSpectateTargets();
  if (!targets.length) {
    updateSpectateUI();
    return;
  }
  let t = targets.find((x) => x.id === spec.targetId);
  if (!t) {
    t = targets[0];
    spec.targetId = t.id;
    spec.yawOffset = 0;
    spec.pitch = 0;
    spec.camInit = false;
    spec.uiKey = '';
    updateSpectateUI();
  }
  const av = avatars.get(t.id);
  const tx = av ? av.x : t.x;
  const tz = av ? av.z : t.z;
  const tyaw = av ? av.yaw : t.yaw;
  // 第一人称时隐藏被观战者的化身，避免镜头卡在模型内部
  if (av) av.group.visible = spec.mode !== 'first';

  if (spec.mode === 'first') {
    const eye = t.crouch ? 1.06 : 1.66;
    camera.position.set(tx, eye + Math.sin(G.time * 1.3) * 0.005, tz);
    camera.rotation.order = 'YXZ';
    camera.rotation.set(clamp(spec.pitch, -1.2, 1.2), tyaw + spec.yawOffset, 0);
    camera.fov = damp(camera.fov, 72, 5, dt);
    camera.updateProjectionMatrix();
    spec.camInit = false;
    return;
  }

  // 第三人称：在被观战者身后环绕，遇墙自动拉近
  const camYaw = tyaw + spec.yawOffset;
  const elev = clamp(0.26 - spec.pitch, 0.04, 0.85);
  const distWanted = clamp(3.2 + spec.zoom, 1.4, 6.0);
  const dirX = Math.sin(camYaw) * Math.cos(elev);
  const dirZ = Math.cos(camYaw) * Math.cos(elev);
  let dist = distWanted;
  if (world.maze && world.maze.lineOfSight) {
    if (!world.maze.lineOfSight(tx, tz, tx + dirX * dist, tz + dirZ * dist)) {
      let lo = 0.45;
      let hi = distWanted;
      for (let k = 0; k < 9; k++) {
        const mid = (lo + hi) / 2;
        if (world.maze.lineOfSight(tx, tz, tx + dirX * mid, tz + dirZ * mid)) lo = mid;
        else hi = mid;
      }
      dist = lo;
    }
  }
  const pivotY = t.crouch ? 1.0 : 1.38;
  const desiredX = tx + dirX * dist;
  const desiredY = clamp(pivotY + Math.sin(elev) * dist, 0.6, 3.4);
  const desiredZ = tz + dirZ * dist;
  if (!spec.camInit) {
    spec.camX = desiredX;
    spec.camY = desiredY;
    spec.camZ = desiredZ;
    spec.camInit = true;
  } else {
    const k = 1 - Math.exp(-dt * 11);
    spec.camX += (desiredX - spec.camX) * k;
    spec.camY += (desiredY - spec.camY) * k;
    spec.camZ += (desiredZ - spec.camZ) * k;
  }
  camera.position.set(spec.camX, spec.camY, spec.camZ);
  camera.up.set(0, 1, 0);
  tmpV.set(tx, pivotY, tz);
  camera.lookAt(tmpV);
  camera.fov = damp(camera.fov, 62, 5, dt);
  camera.updateProjectionMatrix();
}

function updateSpectate(dt) {
  if (!net || !net.active) {
    stopSpectate();
    return;
  }
  const isHost = net.isHost;
  if (!isHost) {
    // 客户端：继续用主机快照驱动实体模型
    updateRemoteEntity(dt, G.time);
  } else {
    // 主机倒下后：实体 AI 继续运行追猎存活队友，并继续广播快照
    updateRules(dt);
    const camYaw = camera.rotation.y;
    const senses = {
      noiseRadius: 0,
      rightX: Math.cos(camYaw),
      rightZ: -Math.sin(camYaw),
      flashlightOn: false,
      flashOnEntity: 0,
    };
    stepHostEntity(dt, senses, true);
    updateHoldout(dt);
    G.snapTimer -= dt;
    if (G.snapTimer <= 0) {
      G.snapTimer = 0.08;
      broadcastSnapshot();
    }
  }
  updateAvatars(dt);
  updateSpectateCamera(dt);
  const entPos = entity.active ? { x: entity.x, z: entity.z } : null;
  world.update(dt, G.time, camera.position, {
    entityPos: entPos,
    entityHunting: entity.state === 'hunt' || entity.state === 'search',
    hideDust: G.hideDust,
  });
  if (audio.ready) {
    audio.setAmbientLevel(0.26);
    audio.setChase(0);
    audio.setEntityVoice(0, 0);
    audio.update(dt, { fear: 0, active: true });
  }
  post.params.terror = 0.05;
  post.params.pulse = 0;
  post.params.flash = 0;
  post.params.dead = 0.16;
  updateToast(dt);
}

// ============================================================================
// 死亡 / 通关
// ============================================================================

function beginAttack() {
  if (G.state !== 'playing') return;
  if (G.hiding) leaveLocker(true);
  // 单机第一次被扑倒可挣脱，第二次直接死亡；联机模式统一进入倒地/救援流程
  const coop = !!(net && net.active);
  G.pendingDowned = coop || !G.selfRescueUsed;
  G.state = 'attacking';
  G.attackTime = 0;
  hideKeyHelp();
  keys.clear();
  dragging = false;
  G.traceTimer = 0;
  G.holdProgress = 0;
  G.holdId = null;
  ui.prompt.classList.remove('show');
  ui.signal.classList.remove('show');
  ui.crosshair.classList.remove('active');
  ui.toast.classList.remove('show');
  ui.hud.classList.add('hidden');
  if (ui.downedPanel) ui.downedPanel.classList.add('hidden');

  const fwdX = -Math.sin(player.yaw);
  const fwdZ = -Math.cos(player.yaw);
  entity.startAttack({ x: player.x, z: player.z }, player.yaw, { x: fwdX, z: fwdZ });
  entity.root.updateMatrixWorld(true);

  audio.jumpscare();
  audio.setChase(0);
  audio.setEntityVoice(0, 0);
  audio.setAmbientLevel(0.18);
  player.flashlightOn = false;
  flashlight.intensity = 0;
  G.fear = 1;
  G.terror = 1;
  G.pulse = 1;
  if (document.pointerLockElement) document.exitPointerLock();
  document.body.style.cursor = 'default';
}

function die() {
  G.state = 'dead';
  if (ui.downedPanel) ui.downedPanel.classList.add('hidden');
  resetDownedState();
  audio.setProximity(0);
  ui.fade.style.transition = 'opacity 0.45s ease';
  ui.fade.style.opacity = '0';
  ui.fade.style.background = '#050101';
  ui.hud.classList.add('hidden');
  ui.signal.classList.remove('show');
  ui.prompt.classList.remove('show');
  ui.deathTime.textContent = formatShort(G.runTime);
  ui.deathFuses.textContent = `${G.fuses} / 3`;
  ui.deathBatteries.textContent = String(G.batteriesUsed);
  if (ui.deathNotes) ui.deathNotes.textContent = `${G.notesRead} / ${NOTE_DOCS.length} · 磁带 ${G.tapes} / ${TAPE_DOCS.length}`;
  if (ui.btnRetry) ui.btnRetry.classList.toggle('hidden', !!(net && net.active));
  // 多人模式下主机即使倒下，实体也要继续追猎存活队友
  if (net && net.active && net.isHost && entity.state === 'attack') {
    entity.recoverFromAttack();
    entity.feintCooldown = G.time + 5;
    entity._pickPatrolGoal();
    G.entityTargetId = '';
  }
  const spectating = startSpectate();
  ui.death.classList.toggle('spectating', spectating);
  if (ui.spectatePanel) ui.spectatePanel.classList.toggle('hidden', !spectating);
  ui.death.classList.remove('hidden');
  audio.setChase(0);
  audio.setEntityVoice(0, 0);
  audio.setAmbientLevel(spectating ? 0.26 : 0.12);
  audio.setPaused(false);
  keys.clear();
  if (net && net.active && net.isHost) net.sendAll({ t: 'host-dead' });
  if (document.pointerLockElement) document.exitPointerLock();
  document.body.style.cursor = spectating ? 'grab' : 'default';
}

function beginWin() {
  if (G.state !== 'playing') return;
  if (net && net.active && net.isHost) net.sendAll({ t: 'win' });
  G.state = 'winning';
  G.winTime = 0;
  if (G.holdoutActive) {
    G.holdoutActive = false;
    G.holdoutTime = 0;
    if (ui.holdout) ui.holdout.classList.add('hidden');
  }
  hideKeyHelp();
  keys.clear();
  dragging = false;
  G.traceTimer = 0;
  G.holdProgress = 0;
  G.holdId = null;
  ui.hud.classList.add('hidden');
  ui.prompt.classList.remove('show');
  ui.signal.classList.remove('show');
  ui.crosshair.classList.remove('active');
  ui.toast.classList.remove('show');

  G.winFromPos.copy(camera.position);
  G.winFromYaw = player.yaw;
  G.winFromPitch = player.pitch;
  G.winToPos.set(0, 1.56, 1.62);
  world.exit.group.localToWorld(G.winToPos);

  entity.deactivate();
  world.openExit();
  world.flickerSurge(1.9);
  audio.setChase(0);
  audio.setEntityVoice(0, 0);
  audio.setAmbientLevel(0.32);
  audio.powerUp();
  audio.doorCreak(1.5);
  player.flashlightOn = false;
  flashlight.intensity = 0;
  if (document.pointerLockElement) document.exitPointerLock();
  document.body.style.cursor = 'default';
}

function showWin() {
  G.state = 'won';
  G.completedLevels |= 1 << G.levelId;
  saveSettings();
  syncSettingsUI();
  ui.fade.style.transition = 'opacity 0.5s ease';
  ui.fade.style.opacity = '0';
  ui.win.classList.remove('hidden');
  ui.winTime.textContent = formatShort(G.runTime);
  ui.winBatteries.textContent = String(G.batteriesUsed);
  if (ui.winNotes) ui.winNotes.textContent = `${G.notesRead} / ${NOTE_DOCS.length} · 磁带 ${G.tapes} / ${TAPE_DOCS.length}`;
  if (ui.btnAgain) ui.btnAgain.classList.toggle('hidden', !!(net && net.active));
  if (ui.btnContinue) {
    const next = LEVELS[(G.levelId + 1) % LEVELS.length];
    const label = ui.btnContinue.querySelector('.btn-label');
    if (label) label.textContent = G.levelId === LEVELS.length - 1 ? `返回 ${next.code} · ${next.name}` : `进入 ${next.code} · ${next.name}`;
    ui.btnContinue.classList.toggle('hidden', !!(net && net.active));
  }
  post.params.flash = 0;
  post.params.terror = 0;
  post.params.pulse = 0;
  post.params.dead = 0;
  audio.setChase(0);
  audio.setAmbientLevel(0.0);
  keys.clear();
  if (document.pointerLockElement) document.exitPointerLock();
}

// 环境事件回调（音频系统触发）
function onAmbientEvent(kind) {
  if (G.state === 'playing') {
    if (kind === 'zap') world.flickerSurge(1.5);
    else if (kind === 'thud') {
      player.addShake(0.6);
      world.flickerSurge(0.45);
    } else if (kind === 'clang') player.addShake(0.22);
    else if (kind === 'slam') {
      world.flickerSurge(0.85);
      player.addShake(0.4);
      pushToast('……某扇门在身后自己关上了。', 2.4, 'amber');
    }
  } else if (G.state === 'title' || G.state === 'intro' || G.state === 'paused') {
    if (kind === 'zap' || kind === 'thud' || kind === 'clang' || kind === 'slam') world.flickerSurge(1.1);
  }
}

// ============================================================================
// 每帧更新
// ============================================================================

function updateTitle(dt) {
  G.titleTime += dt;
  const v = world.titleView;
  const t = G.titleTime;
  const fwdX = -Math.sin(v.yaw);
  const fwdZ = -Math.cos(v.yaw);
  const rx = Math.cos(v.yaw);
  const rz = -Math.sin(v.yaw);
  const drift = 0.28 + Math.sin(t * 0.055) * 0.24;
  camera.fov = damp(camera.fov, 66, 2, dt);
  camera.updateProjectionMatrix();
  camera.position.set(
    v.x + fwdX * drift + rx * Math.sin(t * 0.09) * 0.08,
    1.56 + Math.sin(t * 0.33) * 0.025,
    v.z + fwdZ * drift + rz * Math.sin(t * 0.09) * 0.08
  );
  camera.rotation.set(
    0.014 + Math.sin(t * 0.21) * 0.012,
    v.yaw + Math.sin(t * 0.08) * 0.05 + Math.sin(t * 0.19) * 0.012,
    Math.sin(t * 0.13) * 0.008
  );
  flashlight.intensity = 0;
  world.update(dt, G.time, camera.position, { title: true, hideDust: G.hideDust });
  if (audio.ready) audio.update(dt, { fear: 0, active: true });
  post.params.terror = 0.04;
  post.params.pulse = 0;
  post.params.dead = 0;
  post.params.flash = 0;
}

function updateIntro(dt) {
  G.introTime += dt;
  world.update(dt, G.time, camera.position, { hideDust: G.hideDust });
  if (audio.ready) audio.update(dt, { fear: 0, active: true });
  post.params.terror = 0;
  post.params.pulse = 0;
  post.params.dead = 0;
  post.params.flash = 0;
  if (G.introTime > 5.5) endIntro();
}

function updatePlaying(dt) {
  G.runTime += dt;
  updateRules(dt);

  // 实体登场倒计时（客户端只接收主机快照，不自行激活实体）
  if (G.entityGrace > 0 && !(net && net.active && !net.isHost)) {
    G.entityGrace -= dt;
    if (G.entityGrace <= 0 && !G.entityActive) {
      entity.activate();
      G.entityActive = true;
      world.flickerSurge(1.3);
      pushToast('……远处走廊里的灯，忽然暗了一下。', 3.2, 'amber');
    }
  }

  if (G.traceCooldown > 0) G.traceCooldown -= dt;
  if (G.traceTimer > 0) {
    G.traceTimer -= dt;
    if (G.traceTimer <= 0) ui.signal.classList.remove('show');
  }
  if (G.denyCooldown > 0) G.denyCooldown -= dt;

  // 玩家（躲进储物柜时使用柜内固定视角）
  if (G.hiding && hideState.locker) {
    const lk = hideState.locker;
    hideState.cooldown = Math.max(0, hideState.cooldown - dt);
    player.vx = 0;
    player.vz = 0;
    player.speed = 0;
    player.moving = false;
    player.sprinting = false;
    player.stamina = Math.min(100, player.stamina + 9 * dt);
    player.eyeCur = 1.5;
    camera.position.set(lk.x - lk.frontX * 0.05, 1.5 + Math.sin(G.time * 1.25) * 0.007, lk.z - lk.frontZ * 0.05);
    camera.rotation.order = 'YXZ';
    camera.rotation.set(hideState.pitch, lk.hideYaw + hideState.yawOffset, Math.sin(G.time * 1.4) * 0.004);
    camera.fov = damp(camera.fov, 64, 5, dt);
    camera.updateProjectionMatrix();
    flashlight.intensity = 0;
    if (!keys.has('KeyE')) hideState.releaseWait = false;
    if (keys.has('KeyE') && !hideState.releaseWait && hideState.cooldown <= 0) leaveLocker(false);
  } else {
    const ev = player.update(dt, keys, world, G.time);
    if (ev.stepped) audio.footstep(ev.stepped);
    if (ev.batteryEmpty) {
      audio.emptyBattery();
      pushToast('手电电量耗尽。', 2.6, 'danger', true);
    }
    if (ev.lowTick) audio.lowBatteryTick();
    flashlight.intensity = damp(flashlight.intensity, player.flashlightOn ? 58 * player.flashFactor : 0, 18, dt);

    const fovT = G.fov + (player.sprinting ? 3.4 : 0) - (player.crouching ? 1.2 : 0);
    camera.fov = damp(camera.fov, fovT, 6, dt);
    camera.updateProjectionMatrix();
  }
  if (audio.ready) audio.setListener(camera.position.x, camera.position.y, camera.position.z, camera.rotation.y, camera.rotation.x);
  updateThrowables(dt);

  // 动态压力导演：保险丝越多、存活越久、越常奔跑，走廊越危险
  const pressureTarget = clamp(
    (G.fuses / 3) * 0.55 + clamp(G.runTime / 210, 0, 0.22) + (player.sprinting ? 0.1 : 0),
    0,
    1
  );
  G.pressure = damp(G.pressure, pressureTarget, 0.4, dt);
  world.pressure = G.pressure;
  let aggBoost = 0;
  if (G.ruleActive && G.rule && (G.rule.id === 'blackout' || G.rule.id === 'enrage')) aggBoost += 0.35;
  if (G.holdoutActive) aggBoost += 0.4;
  entity.aggression = clamp(G.pressure + aggBoost, 0, 1.4);

  // 联机同步：主机广播快照，客户端上报自身状态
  if (net && net.active) {
    if (net.isHost) {
      G.snapTimer -= dt;
      if (G.snapTimer <= 0) {
        G.snapTimer = 0.08;
        broadcastSnapshot();
      }
    } else {
      G.netSendTimer -= dt;
      if (G.netSendTimer <= 0) {
        G.netSendTimer = 0.06;
        net.sendToHost({
          t: 'p',
          x: +player.x.toFixed(2),
          z: +player.z.toFixed(2),
          yaw: +player.yaw.toFixed(2),
          nr: +player.noiseRadius().toFixed(2),
          flash: player.flashlightOn && player.flashFactor > 0.4,
          crouch: player.crouching,
          sprint: player.sprinting,
          dead: false,
          downed: false,
          hidden: !!player.hidden,
          revive: reviveTargetId || null,
        });
      }
    }
  }

  // 实体感知
  const yaw = player.yaw;
  const rightX = Math.cos(yaw);
  const rightZ = -Math.sin(yaw);
  const fwdX = -Math.sin(yaw);
  const fwdZ = -Math.cos(yaw);
  let flashDot = 0;
  if (entity.active) {
    const ex = entity.x - player.x;
    const ez = entity.z - player.z;
    const ed = Math.hypot(ex, ez) || 1;
    flashDot = (ex * fwdX + ez * fwdZ) / ed;
  }
  const senses = {
    noiseRadius: player.hidden ? 0 : player.noiseRadius() * (1 + 0.22 * G.pressure),
    rightX,
    rightZ,
    flashlightOn: !player.hidden && player.flashlightOn && player.flashFactor > 0.45,
    flashOnEntity: flashDot,
    hidden: !!player.hidden,
  };
  let info;
  if (net && net.active && !net.isHost) {
    info = updateRemoteEntity(dt, G.time);
  } else if (net && net.active && net.isHost) {
    const res = stepHostEntity(dt, senses, false);
    info = res.info;
    if (res.attackSelf) {
      if (G.hiding) leaveLocker(true);
      beginAttack();
      return;
    }
  } else {
    const soloSenses = { ...senses, noiseRadius: senses.noiseRadius * ruleNoiseMul() };
    info = entity.update(dt, G.time, { x: player.x, z: player.z, hidden: !!player.hidden }, soloSenses, audio);
  }
  if (info.active && info.state !== G.prevEntityState) {
    if (info.state === 'feint') pushToast('……脚步声忽然远去了。', 2.4, 'amber');
    G.prevEntityState = info.state;
  }
  if (info.attack && (G.hiding || !(net && net.active))) {
    if (G.hiding) leaveLocker(true);
    beginAttack();
    return;
  }
  // 实体贴近时手电受干扰闪烁
  if (info.active && player.flashlightOn && flashlight.intensity > 4 && info.dist < 8.5 && !player.hidden) {
    const n = Math.sin(G.time * 43 + player.flashFlickerSeed) * Math.sin(G.time * 71 + player.flashFlickerSeed * 0.7);
    if (n > 0.05) flashlight.intensity *= 0.42;
  }

  // 实体声音（HRTF 空间定位 + 隔墙闷响）
  if (info.active) {
    const d = info.dist;
    const occluded = !info.los;
    if (d < 21) {
      const dirX = (entity.x - player.x) / Math.max(d, 0.01);
      const dirZ = (entity.z - player.z) / Math.max(d, 0.01);
      const pan = clamp(dirX * rightX + dirZ * rightZ, -1, 1);
      const vol = Math.pow(clamp(1 - d / 21, 0, 1), 1.5) * (entity.state === 'hunt' ? 0.66 : 0.32);
      audio.setEntityVoice(vol, pan, { x: entity.x, z: entity.z, occluded });
    } else {
      audio.setEntityVoice(0, 0, { x: entity.x, z: entity.z, occluded: true });
    }
    audio.setChase(entity.state === 'hunt' ? 1 : 0);
    audio.setProximity(clamp(1 - d / 9.5, 0, 1) * (entity.state === 'hunt' ? 1 : 0.55));
  } else {
    audio.setEntityVoice(0, 0, { x: entity.x, z: entity.z, occluded: true });
    audio.setChase(0);
    audio.setProximity(0);
  }

  // 恐惧值驱动后处理、心跳与音效
  let fearTarget = 0;
  if (info.active && Number.isFinite(info.dist)) {
    const d = info.dist;
    if (info.state === 'hunt') fearTarget = 1;
    else if (info.state === 'investigate' || info.state === 'search') {
      fearTarget = clamp(1 - d / 14, 0.16, 0.82) * (info.los ? 1.05 : 0.72);
    } else {
      fearTarget = clamp(1 - d / 11, 0, 0.5) * (info.los ? 1 : 0.5);
    }
  }
  if (G.holdoutActive) fearTarget = Math.max(fearTarget, 0.58);
  if (G.ruleActive && G.rule && G.rule.id !== 'echo') fearTarget = Math.max(fearTarget, 0.3);
  fearTarget = clamp(fearTarget, 0, 1);
  G.fear = damp(G.fear, fearTarget, fearTarget > G.fear ? 2.8 : 0.8, dt);
  const huntBoost = info.active && entity.state === 'hunt' ? 0.12 : 0;
  G.terror = damp(G.terror, clamp(G.fear * 0.88 + huntBoost, 0, 1), 1.9, dt);
  const beatRate = 2.2 + G.fear * 4.2;
  G.pulse = Math.pow(0.5 + 0.5 * Math.sin(G.time * beatRate - Math.PI / 2), 2.4) * G.fear;

  // 场景
  world.update(dt, G.time, camera.position, {
    entityPos: info.active ? { x: entity.x, z: entity.z } : null,
    entityHunting: entity.state === 'hunt' || entity.state === 'search',
    hideDust: G.hideDust,
  });

  updateInteractions(dt);
  if (G.state !== 'playing') return;
  updateHoldout(dt);
  if (G.state !== 'playing') return;
  if (net && net.active) updateAvatars(dt);
  updateSignal();
  updateHud(dt);
  updateToast(dt);
  audio.update(dt, { fear: G.fear, active: true });

  post.params.terror = G.terror;
  post.params.pulse = G.pulse;
  post.params.dead = 0;
  post.params.flash = 0;
}

function updateAttacking(dt) {
  G.attackTime += dt;
  const t = G.time;
  entity.updateAttack(dt, t);
  entity.root.updateMatrixWorld(true);

  const fxK = G.reducedFx ? 0.25 : 1;
  camera.position.set(
    player.x + (Math.sin(t * 57) * 0.016 + Math.sin(t * 91) * 0.008) * fxK,
    1.62 + Math.sin(t * 49) * 0.022 * fxK,
    player.z + Math.cos(t * 61) * 0.016 * fxK
  );
  tmpV.set(0, -0.01, 0.17);
  entity.head.localToWorld(tmpV);
  camera.up.set(0, 1, 0);
  camera.lookAt(tmpV);
  camera.rotateZ((Math.sin(t * 43) * 0.035 + Math.sin(t * 67) * 0.02) * fxK);
  camera.fov = damp(camera.fov, 57, 9, dt);
  camera.updateProjectionMatrix();

  world.update(dt, t, camera.position, { entityPos: { x: entity.x, z: entity.z }, entityHunting: true, hideDust: true });

  G.fear = 1;
  G.terror = 1;
  G.pulse = 1;
  post.params.terror = 1;
  post.params.pulse = 1;
  post.params.flash = Math.max(0, 1 - G.attackTime * 6) * 0.45 * fxK;
  post.params.dead = 0;

  const f = smoothstep(0.95, 1.32, G.attackTime);
  ui.fade.style.background = '#050101';
  ui.fade.style.transition = 'none';
  ui.fade.style.opacity = String(f * 0.9);

  if (G.attackTime > 1.4) {
    if (G.pendingDowned) enterDowned();
    else die();
  }
}

// ============================================================================
// 倒地与救援：单机按住 E 挣脱；联机可等队友扶起，也可自己缓慢挣扎
// ============================================================================

function enterDowned() {
  G.state = 'downed';
  G.downed = true;
  G.pendingDowned = false;
  downedState.progress = 0;
  downedState.helper = false;
  downedState.uiKey = '';
  downedState.sendTimer = 0;
  const solo = !(net && net.active);
  downedState.total = solo ? 6.0 : 30.0;
  downedState.timer = downedState.total;
  if (solo) G.selfRescueUsed = true;
  keys.clear();
  dragging = false;
  ui.prompt.classList.remove('show');
  ui.crosshair.classList.remove('active');
  ui.signal.classList.remove('show');
  ui.fade.style.opacity = '0';
  ui.fade.style.background = '#000';
  ui.hud.classList.remove('hidden');
  if (ui.hideOverlay) ui.hideOverlay.classList.add('hidden');
  if (ui.downedPanel) ui.downedPanel.classList.remove('hidden');
  if (!net || !net.active || net.isHost) {
    if (entity.state === 'attack') entity.recoverFromAttack();
    entity.backOff(G.time, player.x, player.z);
  }
  audio.setChase(0);
  audio.setEntityVoice(0, 0);
  audio.setProximity(0);
  audio.setAmbientLevel(0.24);
  audio.downed();
  flashlight.intensity = 0;
  player.flashlightOn = false;
  player.flashFactor = 0;
  post.params.dead = 0.1;
  pushToast(
    solo
      ? '你被扑倒了！按住 E 挣脱（本局仅一次机会）'
      : '你倒下了！等队友靠近按住 E 救援，或按住 E 挣扎',
    3.8,
    'danger',
    true
  );
}

function reviveFromDowned() {
  G.state = 'playing';
  G.downed = false;
  downedState.progress = 0;
  if (ui.downedPanel) ui.downedPanel.classList.add('hidden');
  player.stamina = Math.max(player.stamina, 62);
  player.exhausted = false;
  player.pitch = 0;
  player.hidden = false;
  if (ui.hideOverlay) ui.hideOverlay.classList.add('hidden');
  audio.revive();
  pushToast('你撑起身子，重新站了起来。', 2.6, 'amber', true);
  if (net && net.active) {
    if (net.isHost) entity.backOff(G.time, player.x, player.z);
    else {
      net.sendToHost({ t: 'revived' });
      entity.backOff(G.time, player.x, player.z);
    }
  } else {
    entity.backOff(G.time, player.x, player.z);
  }
  entity.pacifyUntil = Math.max(entity.pacifyUntil || 0, G.time + 7);
  keys.clear();
  G.lockSkip = 0;
  clockLast = performance.now();
  requestLock();
}

function updateDowned(dt) {
  const solo = !(net && net.active);
  updateRules(dt);
  downedState.timer -= dt;
  // 检测是否有队友正按住 E 施救
  let helper = false;
  if (!solo) {
    for (const link of net.peers.values()) {
      const st = link.state;
      if (!st || st.dead || st.downed) continue;
      if (st.revive === net.selfId && typeof st.x === 'number' && Math.hypot(st.x - player.x, st.z - player.z) < 2.8) {
        helper = true;
        break;
      }
    }
  }
  const struggling = keys.has('KeyE');
  if (helper) downedState.progress += dt / 2.4;
  else if (struggling) downedState.progress += dt / (solo ? 2.4 : 7.5);
  else downedState.progress = Math.max(0, downedState.progress - dt * 0.12);
  downedState.helper = helper;

  // 低视角镜头
  const t = G.time;
  camera.position.set(player.x + Math.sin(t * 0.53) * 0.015, 0.44 + Math.sin(t * 0.9) * 0.012, player.z + Math.cos(t * 0.47) * 0.015);
  camera.rotation.order = 'YXZ';
  camera.rotation.set(0.1 + Math.sin(t * 0.7) * 0.03, player.yaw + Math.sin(t * 0.33) * 0.22, 0.5 + Math.sin(t * 0.9) * 0.06);
  camera.fov = damp(camera.fov, 70, 5, dt);
  camera.updateProjectionMatrix();
  flashlight.intensity = 0;

  // 实体：主机继续推进 AI；客户端用快照；单机则让它自行走远
  let info = { active: false, state: 'dormant', dist: Infinity, los: false };
  const rx = Math.cos(player.yaw);
  const rz = -Math.sin(player.yaw);
  if (solo) {
    info = entity.update(
      dt,
      G.time,
      { x: player.x, z: player.z, hidden: true },
      { noiseRadius: 0, flashlightOn: false, flashOnEntity: 0, rightX: rx, rightZ: rz, hidden: true },
      audio
    );
  } else if (net.isHost) {
    const res = stepHostEntity(dt, { noiseRadius: 0, rightX: rx, rightZ: rz, flashlightOn: false, flashOnEntity: 0 }, true);
    info = res.info;
    G.snapTimer -= dt;
    if (G.snapTimer <= 0) {
      G.snapTimer = 0.08;
      broadcastSnapshot();
    }
  } else {
    info = updateRemoteEntity(dt, G.time);
    downedState.sendTimer -= dt;
    if (downedState.sendTimer <= 0) {
      downedState.sendTimer = 0.1;
      net.sendToHost({
        t: 'p',
        x: +player.x.toFixed(2),
        z: +player.z.toFixed(2),
        yaw: +player.yaw.toFixed(2),
        nr: 0,
        flash: false,
        crouch: true,
        sprint: false,
        dead: false,
        downed: true,
        hidden: false,
        revive: null,
      });
    }
  }
  if (net && net.active) updateAvatars(dt);

  if (info.active) {
    const d = info.dist;
    const dirX = (entity.x - player.x) / Math.max(d, 0.01);
    const dirZ = (entity.z - player.z) / Math.max(d, 0.01);
    const pan = clamp(dirX * rx + dirZ * rz, -1, 1);
    const vol = Math.pow(clamp(1 - d / 21, 0, 1), 1.5) * 0.4;
    audio.setEntityVoice(vol, pan, { x: entity.x, z: entity.z, occluded: !info.los });
    audio.setChase(0);
    audio.setProximity(clamp(1 - d / 9.5, 0, 1) * 0.6);
  } else {
    audio.setEntityVoice(0, 0, { x: entity.x, z: entity.z, occluded: true });
    audio.setChase(0);
    audio.setProximity(0);
  }
  G.fear = damp(G.fear, 0.72, 2.2, dt);
  G.terror = damp(G.terror, 0.55, 1.8, dt);
  const beatRate = 2.2 + G.fear * 4.2;
  G.pulse = Math.pow(0.5 + 0.5 * Math.sin(G.time * beatRate - Math.PI / 2), 2.4) * G.fear;

  world.update(dt, G.time, camera.position, {
    entityPos: info.active ? { x: entity.x, z: entity.z } : null,
    entityHunting: false,
    hideDust: G.hideDust,
  });
  updateHoldout(dt);
  updateHud(dt);
  updateToast(dt);
  audio.update(dt, { fear: G.fear, active: true });
  post.params.terror = G.terror;
  post.params.pulse = G.pulse;
  post.params.dead = 0.12;
  post.params.flash = 0;

  if (ui.downedSub) {
    const sub = helper
      ? '队友正在把你扶起来……'
      : solo
        ? '按住 E 挣脱'
        : '按住 E 挣扎 · 队友靠近并按住 E 可快速救援';
    if (ui.downedSub.textContent !== sub) ui.downedSub.textContent = sub;
  }
  if (ui.downedTimer) {
    const tt = `${Math.max(0, downedState.timer).toFixed(1)}s`;
    if (ui.downedTimer.textContent !== tt) ui.downedTimer.textContent = tt;
  }
  if (ui.downedBar) ui.downedBar.style.width = `${clamp(downedState.progress, 0, 1) * 100}%`;
  if (ui.downedPanel) ui.downedPanel.classList.toggle('help', helper);

  if (downedState.progress >= 1) {
    reviveFromDowned();
    return;
  }
  if (downedState.timer <= 0) {
    if (net && net.active) {
      if (net.isHost) {
        die();
      } else {
        net.sendToHost({ t: 'downed-dead' });
        die();
      }
    } else {
      die();
    }
  }
}

function updateDead(dt) {
  if (spec.active) {
    updateSpectate(dt);
    return;
  }
  world.update(dt, G.time, camera.position, { hideDust: true });
  if (audio.ready) audio.update(dt, { fear: 0, active: false });
  post.params.terror = 0.12;
  post.params.pulse = 0;
  post.params.flash = 0;
  post.params.dead = 0.95;
}

function updateWinning(dt) {
  G.winTime += dt;
  const ex = world.exit;
  const doorYaw = ex.group.rotation.y;
  const k = smoothstep(0, 2.4, G.winTime);
  camera.position.lerpVectors(G.winFromPos, G.winToPos, k);
  camera.position.y += Math.sin(G.time * 1.6) * 0.006;
  camera.rotation.order = 'YXZ';
  camera.rotation.set(
    lerp(G.winFromPitch, 0.02, k),
    G.winFromYaw + angleShortest(G.winFromYaw, doorYaw) * k,
    Math.sin(k * Math.PI) * 0.006
  );
  camera.fov = damp(camera.fov, 63, 2.5, dt);
  camera.updateProjectionMatrix();
  flashlight.intensity = 0;

  world.update(dt, G.time, camera.position, { hideDust: G.hideDust });
  if (audio.ready) audio.update(dt, { fear: 0, active: false });

  G.terror = damp(G.terror, 0.04, 1.5, dt);
  G.fear = damp(G.fear, 0, 2.5, dt);
  G.pulse = 0;
  post.params.terror = G.terror * (1 - k);
  post.params.pulse = 0;
  post.params.dead = 0;
  post.params.flash = smoothstep(2.25, 3.05, G.winTime) * 0.92;

  ui.fade.style.background = '#f4ead2';
  ui.fade.style.transition = 'none';
  ui.fade.style.opacity = String(smoothstep(2.65, 3.3, G.winTime));

  if (G.winTime > 3.3) showWin();
}

function updateWon(dt) {
  world.update(dt, G.time, camera.position, { hideDust: true });
  if (audio.ready) audio.update(dt, { fear: 0, active: false });
  post.params.terror = 0;
  post.params.pulse = 0;
  post.params.flash = 0;
  post.params.dead = 0;
}

function updateReading(dt) {
  world.update(dt, G.time, camera.position, { hideDust: G.hideDust });
  if (audio.ready) audio.update(dt, { fear: 0, active: true });
  G.fear = damp(G.fear, 0, 2.2, dt);
  G.terror = damp(G.terror, 0.04, 2.0, dt);
  G.pulse = 0;
  post.params.terror = G.terror;
  post.params.pulse = 0;
  post.params.dead = 0;
  post.params.flash = 0;
}

function loop(now) {
  requestAnimationFrame(loop);
  // 「限制 60 帧」：高刷屏上跳过多余渲染帧，逻辑步长仍按真实时间累积
  if (G.fps60 && !document.hidden) {
    if (frameGateLast && now - frameGateLast < 15.2) return;
    frameGateLast = now;
  } else {
    frameGateLast = now;
  }
  const raw = (now - clockLast) / 1000;
  clockLast = now;
  const dt = clamp(Number.isFinite(raw) ? raw : 0.016, 0.0001, 0.06);
  G.time += dt;
  G.dt = dt;

  switch (G.state) {
    case 'title':
      updateTitle(dt);
      break;
    case 'intro':
      updateIntro(dt);
      break;
    case 'playing':
      updatePlaying(dt);
      break;
    case 'reading':
      updateReading(dt);
      break;
    case 'attacking':
      updateAttacking(dt);
      break;
    case 'downed':
      updateDowned(dt);
      break;
    case 'dead':
      updateDead(dt);
      break;
    case 'winning':
      updateWinning(dt);
      break;
    case 'won':
      updateWon(dt);
      break;
    case 'paused':
    default:
      break;
  }

  // 主机：为开局后才连上的新队友补发 start 与当前进度
  if (net && net.active && net.isHost) maybeSendLateJoins();

  // 帧率监测：持续低于约 31 FPS 时自动降一档画质（忽略切后台/极端卡顿造成的超长帧）
  if (G.state === 'playing' || G.state === 'title' || G.state === 'intro') {
    if (raw > 0.0001 && raw < 0.2) {
      if (raw > 1 / 31) G.perfSlow += raw;
      else G.perfSlow = Math.max(0, G.perfSlow - raw * 0.5);
      if (G.perfSlow > 3.5 && !G.autoDowngraded && G.quality !== 'low') {
        G.autoDowngraded = true;
        G.perfSlow = 0;
        const next = G.quality === 'high' ? 'medium' : 'low';
        applyQuality(next);
        if (G.state === 'playing') pushToast(`检测到帧率偏低，已自动切换到「${QUALITY[next].label}」画质`, 3.2, 'amber', true);
      }
    } else if (raw >= 0.2) {
      G.perfSlow = Math.max(0, G.perfSlow - raw * 0.25);
    }
  }

  // 音频监听器跟随镜头
  if (audio && camera) {
    audio.setListener(camera.position.x, camera.position.y, camera.position.z, camera.rotation.y, camera.rotation.x);
  }
  // 队友语音按距离衰减（游玩中与观战时按当前镜头位置可听见）
  if (net && net.active) {
    const listening = G.state === 'playing' || (G.state === 'dead' && spec.active);
    const voicePos = spec.active ? camera.position : player;
    net.updateVoice(dt, voicePos, listening);
  }

  post.params.time = G.time;
  post.render(dt);
}

// ============================================================================
// 启动
// ============================================================================

function boot() {
  cacheUI();
  loadSettings();
  // 仅调试模式可通过 ?scheme=fuses|generator|valves 强制目标方案（自动化测试用）
  const isDebug = /[?&]debug\b/.test(location.search) || location.hash.includes('debug');
  if (isDebug) {
    try {
      setForcedScheme(new URLSearchParams(location.search).get('scheme'));
    } catch (e) {
      /* ignore */
    }
  }
  ui.bootNote.textContent = '正在校准磁带信号…';
  // 让加载界面先完成一次绘制，再执行重计算
  requestAnimationFrame(() => {
    setTimeout(() => {
      try {
        ui.bootNote.textContent = `正在生成 ${getLevel(G.levelId).code} 的场景与灯光…`;
        initEngine();
        G.seed = makeSeed();
        world.build(G.seed, G.levelId);
        initNet();
        bindEvents();
        syncSettingsUI();
        G.state = 'title';
        enterTitle(true);
        clockLast = performance.now();
        requestAnimationFrame(loop);
        // 仅在显式带 debug 参数时暴露自动化调试接口，正式游玩不挂载
        if (isDebug) exposeDebug();
      } catch (err) {
        console.error(err);
        ui.bootNote.textContent = '初始化失败：' + (err && err.message ? err.message : err);
        ui.bootNote.style.color = '#e07a60';
      }
    }, 60);
  });
}

// 调试 / 自动化测试接口
function exposeDebug() {
  window.__game = {
    G,
    get state() {
      return G.state;
    },
    get player() {
      return player;
    },
    get world() {
      return world;
    },
    get entity() {
      return entity;
    },
    get audio() {
      return audio;
    },
    get post() {
      return post;
    },
    get camera() {
      return camera;
    },
    get net() {
      return net;
    },
    get avatars() {
      return avatars;
    },
    get spec() {
      return spec;
    },
    get hideState() {
      return hideState;
    },
    get downedState() {
      return downedState;
    },
    enterLocker,
    leaveLocker,
    throwBottle,
    takeLoot,
    enterDowned,
    reviveFromDowned,
    spectateTargets: getSpectateTargets,
    cycleSpectate,
    toggleSpectateView,
    keys,
    startRun,
    endIntro,
    pauseGame,
    resumeGame,
    returnToTitle,
    triggerPulse,
    toggleFlash,
    beginAttack,
    teleport(x, z, yaw, pitch = 0) {
      player.x = x;
      player.z = z;
      if (typeof yaw === 'number') player.yaw = yaw;
      player.pitch = pitch;
      player.vx = 0;
      player.vz = 0;
      player.applyCamera(0, 0);
    },
    tpFuse(i = 0, pitch = null) {
      // 兼容三种目标方案：定位到第 i 个未完成的目标机关/保险丝前
      const list = world.tasks.filter((t) => !t.done);
      const task = list[clamp(i, 0, list.length - 1)];
      if (!task) return null;
      const horizontal = 1.15;
      const c = world.maze.worldToCell(task.x, task.z);
      const cc = world.maze.cellCenter(c.i, c.j);
      let dx = cc.x - task.x;
      let dz = cc.z - task.z;
      const len = Math.hypot(dx, dz) || 1;
      dx /= len;
      dz /= len;
      const px = task.x + dx * horizontal;
      const pz = task.z + dz * horizontal;
      const fx = task.x - px;
      const fz = task.z - pz;
      const autoPitch = Math.atan2(task.target.y - 1.62, horizontal);
      this.teleport(px, pz, Math.atan2(-fx, -fz), pitch === null ? clamp(autoPitch * 0.9, -1.1, 0.6) : pitch);
      return task;
    },
    tpNote(i = 0, pitch = -0.95) {
      const list = world.notes.filter((nt) => !nt.collected);
      const nt = list[clamp(i, 0, list.length - 1)];
      if (!nt) return null;
      const c = world.maze.worldToCell(nt.x, nt.z);
      const cc = world.maze.cellCenter(c.i, c.j);
      const dx = cc.x - nt.x;
      const dz = cc.z - nt.z;
      const len = Math.hypot(dx, dz) || 1;
      const px = nt.x + (dx / len) * 0.95;
      const pz = nt.z + (dz / len) * 0.95;
      const fx = nt.x - px;
      const fz = nt.z - pz;
      this.teleport(px, pz, Math.atan2(-fx, -fz), pitch);
      return nt;
    },
    tpExit() {
      const ip = world.exit.interactPos;
      const dir = new THREE.Vector3(0, 0, 1).applyQuaternion(world.exit.group.quaternion);
      player.x = ip.x + dir.x * 1.2;
      player.z = ip.z + dir.z * 1.2;
      const fx = ip.x - player.x;
      const fz = ip.z - player.z;
      this.teleport(player.x, player.z, Math.atan2(-fx, -fz), 0.02);
      return { x: player.x, z: player.z };
    },
    tpEntityNear(cellsAhead = 2) {
      const c = world.maze.worldToCell(player.x, player.z);
      // 优先沿玩家当前视线方向，其次四个轴向；要求沿途所有格子都可通行
      const fx = -Math.sin(player.yaw);
      const fz = -Math.cos(player.yaw);
      const first = Math.abs(fx) > Math.abs(fz) ? [Math.sign(fx) || 1, 0] : [0, Math.sign(fz) || -1];
      const dirs = [first, [1, 0], [-1, 0], [0, 1], [0, -1]];
      for (let ahead = cellsAhead; ahead >= 1; ahead--) {
        for (const [dx, dz] of dirs) {
          let ok = true;
          for (let k = 1; k <= ahead; k++) {
            if (!world.maze.isOpen(c.i + dx * k, c.j + dz * k)) {
              ok = false;
              break;
            }
          }
          if (!ok) continue;
          const p = world.maze.cellCenter(c.i + dx * ahead, c.j + dz * ahead);
          entity.x = p.x;
          entity.z = p.z;
          entity.yaw = Math.atan2(player.x - p.x, player.z - p.z);
          entity.targetYaw = entity.yaw;
          if (!entity.active) {
            entity.activate();
            G.entityActive = true;
            G.entityGrace = 0;
          }
          entity.state = 'hunt';
          entity.lastKnown = { x: player.x, z: player.z };
          entity.lastSeenTime = G.time;
          entity.replanTimer = 0;
          entity._setPathTo(player.x, player.z);
          // 让玩家面向实体，便于观察/截图
          player.yaw = Math.atan2(-(p.x - player.x), -(p.z - player.z));
          player.pitch = 0.06;
          player.applyCamera(0, 0);
          return p;
        }
      }
      return null;
    },
    setKey(code, down) {
      if (down) keys.add(code);
      else keys.delete(code);
    },
    forceFuses(n) {
      while (G.fuses < n) {
        const task = world.tasks.find((t) => !t.done);
        if (!task) break;
        completeTask(task);
      }
    },
    // 调试用：不依赖 rAF 帧率，直接推进指定秒数的游戏逻辑
    advance(seconds, step = 1 / 60) {
      const n = Math.max(1, Math.round(seconds / step));
      for (let i = 0; i < n; i++) {
        G.time += step;
        G.dt = step;
        if (G.state === 'intro') updateIntro(step);
        else if (G.state === 'playing') {
          updatePlaying(step);
          if (G.state !== 'playing') break;
        } else if (G.state === 'attacking') updateAttacking(step);
        else if (G.state === 'winning') updateWinning(step);
        else if (G.state === 'downed') updateDowned(step);
        else if (G.state === 'dead') updateDead(step);
        else if (G.state === 'won') updateWon(step);
        else if (G.state === 'reading') updateReading(step);
      }
      clockLast = performance.now();
      return G.state;
    },
  };
}

window.addEventListener('DOMContentLoaded', boot);

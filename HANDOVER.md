# THE BACKROOMS · LEVEL 0 — 项目交接文档

> 最后更新：2026-12-16
> 当前状态：可运行版本已构建完成，单机与局域网联机（含阵亡观战、第一/第三人称切换、语音）均已通过自动化回归测试。

---

## 1. 项目概述

基于 Three.js 的第一人称 3D 后室（Backrooms Level 0）恐怖游戏，纯浏览器运行，无外部美术资源。所有墙纸、地毯、吊顶、便条、贴花、手电光斑等贴图均由 Canvas 程序化生成，音效与环境声由 WebAudio 程序化合成。

核心玩法：

- 探索 25×25 程序化迷宫，寻找 3 处目标并开启出口。
- 目标方案按种子随机，共 3 种：`fuses`（保险丝）、`generator`（发电机）、`valves`（阀门）。
- 实体有 3 种变体：`smiler`（笑魇）、`mimic`（模仿者）、`crawler`（爬行者）。
- 实体会听声、看手电、追踪、搜索、假撤离（feint）与扑杀。
- 单机 / 局域网最多 4 人合作；近距离语音基于 WebRTC 音频轨。
- 资源：手电电量、备用电池、5 张可阅读便条、动态压力导演系统。
- 画面：HDR 后期、Bloom、胶片颗粒、暗角、色散、扫描线、低饱和冷暖分离调色。
- 联机阵亡后可观战存活队友，并切换第一 / 第三人称视角。

---

## 2. 快速启动

### 2.1 一键启动（推荐）

双击项目根目录的 `一键启动.bat`：

1. 自动查找 Node.js：优先 `runtime\node.exe`，其次系统 PATH、Program Files、LocalAppData、Trae 内置 Node（`.trae-cn\binaries\node\versions\*`）。
2. 检查 `node_modules\ws` 与 `node_modules\selfsigned`；若缺失，会用找到的 Node 对应 npm 执行 `npm install --omit=dev`。
3. 运行 `node server.js --open`，启动 HTTP/HTTPS 服务器并自动打开本机浏览器。
4. 若服务器已在运行（端口被占用且探测到同款响应头 `X-Backrooms-Server: lan`），不会报错，直接打开页面。

终端会打印：

- 本机：`https://localhost:8443/`
- 局域网其他设备：`https://<本机局域网IP>:8443/`
- 首次打开 HTTPS 会提示自签名证书风险，点击「高级 → 继续前往」。

关闭终端窗口或按 `Ctrl+C` 停止服务器。

### 2.2 手动命令

```bash
npm install
npm run lan     # 只启动服务器：HTTP 8765 / HTTPS 8443
npm start       # 启动服务器并自动打开浏览器（等价于 node server.js --open）
```

端口可用环境变量覆盖：`PORT`（默认 8765）、`SECURE_PORT`（默认 8443）。

单机也可以直接双击 `index.html`（依赖 `./game.js` 与 `./styles.css`；`file://` 下无法使用联机信号服务器，但单机可运行）。

### 2.3 局域网联机步骤

1. 主机打开 `https://localhost:8443/`，点击「局域网联机」→ 填代号 →「创建房间（主机）」。
2. 队友在浏览器打开终端显示的 `https://<主机局域网IP>:8443/`（首次接受自签名证书）。
3. 队友点击「局域网联机」→ 填代号与 4 位房间号 →「加入房间」。
4. 主机点击「开始合作」。最多 4 人。

语音需要：通过 HTTPS 打开页面 + 允许浏览器麦克风权限。语音在游玩与观战时按镜头/角色距离（<3m 满音量，<11m 平方衰减）播放；菜单与暂停时静音。

---

## 3. 目录结构

```text
mx/
├─ index.html            页面结构、HUD、标题、大厅、死亡/观战、设置等 DOM
├─ styles.css            全部界面样式（含联机大厅、观战面板）
├─ game.js               构建产物（当前为压缩版，约 694 KB）
├─ server.js             静态文件托管 + WebSocket 信令 + HTTPS 自签证书 + --open
├─ 一键启动.bat          Windows 一键启动脚本（CRLF + UTF-8）
├─ package.json          npm 脚本与依赖
├─ package-lock.json
├─ HANDOVER.md           本交接文档
├─ src/
│  ├─ main.js            主流程、状态机、联机逻辑、观战、HUD、交互、调试接口
│  ├─ config.js          全局常量：格子尺寸、墙高、FOV、颜色
│  ├─ rng.js             可复现随机、tileNoise、tileFbm、damp、clamp 等
│  ├─ maze.js            迷宫生成、目标/电池/便条/实体刷点、方案与变体选择
│  ├─ world.js           场景构建：墙/地/吊顶/灯具/道具/机关/出口/贴花/水洼/尘埃
│  ├─ textures.js        Canvas 程序化贴图：墙纸、地毯、吊顶、灯具、门、便条、手电光斑等
│  ├─ player.js          第一人称移动、碰撞、体力、手电电量、蹲伏、镜头
│  ├─ entity.js          实体模型、变体、AI（巡逻/调查/追猎/搜索/假撤离/攻击）、姿态动画
│  ├─ audio.js           程序化音效、HRTF 空间声、隔墙低通、环境声
│  ├─ post.js            后处理管线与调色 Shader
│  └─ net.js             联机客户端：WS 信令、WebRTC 网状连接、DataChannel、语音
├─ node_modules/         已安装依赖
├─ .screenshots/         历史截图素材目录
└─ .trae-html-share-packages/  （工具生成目录，可忽略）
```

> 项目当前没有初始化 Git 仓库（无 `.git`）；如需版本管理，建议先 `git init` 并添加 `.gitignore`（至少忽略 `node_modules/`、`*.map`）。

---

## 4. 构建与开发

### 4.1 构建命令

```bash
npm run build       # esbuild 打包压缩到 game.js（发布用）
npm run build:dev   # 非压缩 + sourcemap，调试用
npm run watch       # 监听源码改动持续构建
```

`index.html` 直接引用 `./game.js`，修改 `src/*` 后必须重新构建才会生效。

### 4.2 当前环境注意事项（重要）

本机 PowerShell 会话的 `PATH` 中未必有全局 `node` / `npm`（一键启动脚本会自动查找 Trae 内置 Node）。如果终端提示 `node` / `npm` 不是命令，可直接使用：

```powershell
# Trae 内置 Node 路径（当前机器）
$node = 'C:\Users\zzy\.trae-cn\binaries\node\versions\26.14.0\node.exe'

# 构建
& $node 'node_modules\esbuild\bin\esbuild' src/main.js --bundle --format=iife --target=es2020 --outfile=game.js --minify

# 启动服务器
& $node server.js --open
```

`一键启动.bat` 已内置多路径探测，不依赖当前终端 PATH。

发布构建后如果生成 `game.js.map`，交付前可删除（当前已删除）。

---

## 5. 操作方式

| 按键 | 功能 |
| --- | --- |
| `W A S D` | 移动 |
| 鼠标 | 环顾（点击画面后锁定指针；无法锁定时可按住左键拖动） |
| `Shift` | 奔跑（消耗体力、噪音大） |
| `C` | 蹲伏（可在设置中切换为按住 / 切换） |
| `F` | 手电开关 |
| `Q` | 信号追踪（指向最近目标/出口） |
| `E` | 按住交互：拾取 / 操作机关 / 阅读便条 / 开启出口 |
| `Esc` / `P` | 暂停 |
| `M` | 静音 |

观战模式（联机阵亡后）：

| 操作 | 功能 |
| --- | --- |
| `A` / `←`，`D` / `→` / `Tab` | 上一位 / 下一位存活队友（也可点面板按钮） |
| `V` | 切换第一人称 / 第三人称 |
| 鼠标拖动 | 环顾（第三人称环绕被观战者，第一人称自由视角） |
| 滚轮 | 第三人称拉近 / 拉远 |
| `Esc` 或「返回标题」 | 退出本局 |

---

## 6. 核心系统说明

### 6.1 迷宫与目标（`src/maze.js`）

- 常量来自 `src/config.js`：`CELL = 3.2`、`GRID = 25`、`WALL_H = 3.0`。
- `Maze.generate()` 步骤：
  1. 生成房间/走廊网格。
  2. BFS 求距起点距离，选最远可达格作为出口。
  3. 放置 3 个目标点（`this.fuses`，按距离带分布并互相远离）。
  4. 放置 3 个电池（`this.batteries`）、5 张便条（`this.notes`）。
  5. 放置实体初始点 `this.entitySpawn`：要求在中远段（距离比 0.32~0.64）、离出口 ≥ 18m、避开 `taken` 关键格，且与目标/电池保持 ≥ 12m、与便条 ≥ 6m，避免一开局就刷在交互点上。
  6. 选择 `this.scheme`（fuses/generator/valves）与 `this.entityVariant`（smiler/mimic/crawler）。
- 调试强制方案：URL 加 `?debug=1&scheme=fuses|generator|valves`（`setForcedScheme`，仅调试模式生效）。

### 6.2 主流程与状态机（`src/main.js`）

全局状态 `G.state` 主要取值：

- `boot` → `title` → `intro` → `playing` ↔ `paused` / `reading`
- `playing` → `attacking` → `dead`（单机死亡界面 / 联机观战）
- `playing` → `winning` → `won`
- 联机中途掉线/主机离开 → `returnToTitle()`

关键函数：

- `boot()`：加载设置、创建引擎、构建世界、初始化 `Net`、绑定事件、进入标题。
- `startRun(buildNewWorld, forcedSeed)`：重置全局状态、出生点（联机时出生格内环形分布）、实体、HUD、开始 `intro`。
- `endIntro()`：进入 `playing`，开始 12 秒实体登场倒计时。
- `updatePlaying(dt)`：每帧核心更新：玩家、镜头、压力、联机同步、实体感知、音频、场景、交互、观战驱动。
- `beginAttack()` / `updateAttacking()` / `die()`：扑脸演出与死亡结算。
- `beginWin()` / `updateWinning()` / `showWin()`：出口开门、通关、结算。
- `pauseGame()` / `resumeGame()` / `returnToTitle()`：暂停与返回标题清理。
- `completeTask(task, peerName)` / `collectItem(it)` / `collectNote(note)`：目标、电池、便条，联机时主机广播。
- `updateInteractions(dt)`：每帧选取交互目标、长按进度、提示 UI、驱动门禁。

### 6.3 玩家（`src/player.js`）

- 眼高约 1.66m / 蹲伏约 1.06m；FOV 74°，奔跑/蹲伏有微调。
- 移动碰撞由 `world.collides(x, z, r)` 处理（墙格、柱子、道具 AABB）。
- 手电电量、体力、`noiseRadius()`、镜头抖动/呼吸/步伐晃动均在此模块。
- 灵敏度范围 0.3~2.2，设置保存在 `localStorage` 的 `backrooms_level0_settings_v1`。

### 6.4 实体（`src/entity.js`）

- `VARIANTS` 定义三种变体参数（速度、噪音倍率、姿态、面部贴图、灯光、缩放等）。
- 状态机：`dormant → patrol → investigate → hunt → search → feint → attack`。
- 感知：听觉（噪音半径）、视觉（距离、视线、手电直射 `flashOnEntity`）。
- 假撤离（`feint`）：假装离开再绕回最后已知位置。
- `_updatePose(dt, time, moved, dist, los)` 支持远端驱动：联机客户端用主机快照更新实体后调用此方法做姿态动画。
- `hearDisturbance(x, z, strength, time)`：完成机关/开门时制造声响。
- 攻击触发：`update()` 返回 `info.attack`。

### 6.5 场景与画面（`src/world.js`、`src/textures.js`、`src/post.js`）

世界组成：

- 墙体：按 3 种墙纸变体合并为 3 个缓冲几何网格；每块墙对应 3.2m×3.0m。
- 地面：整张平面 + 地毯材质；吊顶：矿棉板材质。
- 接触阴影条 + 深色踢脚线增强落地感。
- 灯具使用 `InstancedMesh` 面板 + 灯罩 + 加色光晕平面；动态 `PointLight` 对象池只点亮离玩家最近的若干盏（画质档位控制数量）。
- 道具 36 个（纸箱、桌子、货架、椅子、纸散、水桶、小心地滑牌）配置碰撞体。
- 其它：水洼（反射环境）、贴花、5 张便条、流动尘埃、出口门与红色 EXIT 灯。

画面升级要点（当前版本）：

- 墙纸 768×1152，重做水渍/霉斑/水线/顶部压暗；天花板 1024 矿棉板与水渍；手电镜片污渍光斑 `flashlightCookie`。
- 环境光 `HemisphereLight` 强度 0.16，雾密度 0.04，曝光 1.04；手电强度约 58（满电）。
- 后期调色：低饱和、冷暗部/暖高光分离、胶片 S 曲线、轻微色散、暗角、颗粒、扫描线、Bloom。

画质档位在 `main.js` 的 `QUALITY`：

- `high`：像素比上限 1.75、9 盏动态灯、尘埃、Bloom 0.46
- `medium`：1.35、6 盏、尘埃、Bloom 0.43
- `low`：1.0、4 盏、无尘埃、Bloom 0.36

持续约 31 FPS 以下会自动降一档（`G.perfSlow`）；`reducedFx` 为光敏感友好模式（降低闪烁、色散、镜头抖动等）。

### 6.6 音频（`src/audio.js`）

- 全部程序化：环境嗡鸣、脚步、心跳、实体呼吸/追逐、门、发电机、阀门、拾取、便条、电池耗尽等。
- 使用 `PannerNode`（HRTF）做实体/脚步空间定位；隔墙用低通滤波；监听器跟随镜头每帧更新（`loop()` 末尾）。
- 设置静音状态与后台标签页挂起逻辑在 `main.js`。

---

## 7. 局域网联机架构

### 7.1 传输模型

```text
浏览器 A（主机） ──WebSocket 仅信令──> server.js ──WebSocket──> 浏览器 B/C/D
       │                                                              │
       └──────────────── WebRTC 网状连接（DataChannel + 音频轨）─────┘
```

- 信令服务器：`server.js`，同时托管静态文件。
  - HTTP：`0.0.0.0:8765`
  - HTTPS：`0.0.0.0:8443`（启动时用 `selfsigned` 动态生成自签证书，供局域网 `getUserMedia` 安全上下文使用）
  - WS 消息：客户端→服务端 `create`（带 name）、`join`（带 code/name）、`signal`（带 to/data）、`leave`；服务端→客户端 `room`、`peer-joined`、`peer-left`、`room-closed`、`error`、`signal`。
  - 房间上限 4 人；主机断开即关闭房间并通知其他成员 `room-closed`。
- 客户端网络层：`src/net.js` 的 `class Net`
  - `iceServers: []`，面向同一局域网直连；每个 peer 一条 `RTCPeerConnection` + ordered DataChannel `'backrooms'` + 本地麦克风音轨。
  - 已有成员收到 `peer-joined` 后向新成员发起 offer；`ontrack` 创建 `<audio>` 播放远端声音；`updateVoice()` 按距离调整音量。
  - 连接建立顺序：`hostRoom/joinRoom` → 打开 WS → `await initVoice()`（如开启语音）→ 发送 create/join。
  - 页面为 `file:` 时 `_openSocket` 会提示先运行服务器。
  - `peer.state` 保存每个远端玩家最新状态（由主机快照或 `p` 消息更新）。

### 7.2 主机权威（Host-Authoritative）

- 主机持有真实种子、运行实体 AI 与任务进度。
- 主机每 0.08s 广播：
  ```json
  { "t": "snap", "players": [...], "tasks": [...], "fuses": n,
    "ent": { "active": bool, "x": n, "z": n, "yaw": n, "state": "..." } }
  ```
- 客户端每 0.06s 上报自身：
  ```json
  { "t": "p", "x": n, "z": n, "yaw": n, "nr": noiseRadius, "flash": bool,
    "crouch": bool, "sprint": bool, "dead": bool }
  ```
- 其它消息：
  - `start {seed}`：主机开局同步种子。
  - `task-done {id}`：客户端完成目标 → 主机校验后 `completeTask` 再广播快照。
  - `note-taken/note`、`batt-taken/batt`：便条/电池同步。
  - `win-req`：客户端到出口请求通关；主机 `fuses>=3` 则 `win` 或主机直接 `beginWin()`；否则回 toast。
  - `win`：主机广播通关，客户端进入 `winning`。
  - `caught {id}`：主机扑杀远端玩家 → 目标客户端播放扑脸并死亡。
  - `host-dead`：主机阵亡提示。
  - `toast {text}`：提示文本。
- 客户端不本地模拟实体，而是 `updateRemoteEntity(dt, time)` 用 `net.entitySnap` 插值位置/朝向、设置 `entity.state`、调用 `entity._updatePose()`。
- `updatePlaying` 中：主机用 `pickCoopTarget(senses)` 从自己与未死亡客户端里选实体目标；`hunt/feint` 时保持当前 `G.entityTargetId`；远端被抓时把该 link.state.dead 置 true、发 `caught`、实体重置 `patrol` 并广播。
- 主机阵亡后（观战状态）仍在 `updateSpectate()` 中继续广播快照，使其他客户端能看到主机已倒下并保持状态同步。

### 7.3 远端化身

- `avatars: Map<peerId, Avatar>`；`createAvatar` 用基础几何体拼接出头、躯干、四肢、手电光晕、Canvas 名字牌。
- `updateAvatars(dt)`：按 `link.state` 平滑位置/朝向，摆腿摆臂、蹲伏缩放、名字牌距离淡化；死亡隐藏。
- 出生时联机玩家按 `[selfId, ...peerIds].sort()` 的顺序在出生格半径 0.62m 圆环上分布，避免重叠。

### 7.4 阵亡观战

- `main.js` 中 `spec` 全局对象：
  ```js
  { active, targetId, mode: 'third' | 'first', yawOffset, pitch, zoom,
    dragging, camInit, camX/Y/Z, uiKey }
  ```
- 联机阵亡流程：`die()` → `startSpectate()`：
  - 从 `net.peers` 里收集存活队友（`link.state` 存在且 `!dead`），房主优先排序。
  - 若没有存活队友（或单机）→ 返回 false，保持原版死亡结算界面。
  - 成功 → `#death` 添加 `.spectating` 类（隐藏原结算卡，透明化背景），显示 `#spectatePanel` 观战控制栏。
- 镜头：
  - 第三人称：以被观战者为中心球面环绕（`camYaw = target.yaw + yawOffset`，`elev = 0.26 - pitch`），默认距离 3.2m，滚轮范围 -1.6~+2.6；使用 `world.maze.lineOfSight` 二分收缩避免穿墙；平滑跟随；隐藏/显示化身对应切换。
  - 第一人称：位于目标眼睛高度（蹲伏 1.06 / 站立 1.66），朝向 `target.yaw + yawOffset`，第一人称时隐藏目标化身避免穿模。
- UI 函数：`updateSpectateUI()`、`cycleSpectate(dir)`、`toggleSpectateView()`、`updateSpectateCamera(dt)`、`updateSpectate(dt)`；`stopSpectate()` 在开局/返回标题/房间关闭时清理。
- 观战时语音监听位置改用 `camera.position`，且 `listening = G.state === 'playing' || (G.state === 'dead' && spec.active)`。

---

## 8. 调试接口与自动化测试

### 8.1 调试模式

只有 URL 带 `?debug=1` 或 `#debug` 时才暴露 `window.__game`；正常访问不暴露。常用入口：

- 快捷 URL：`https://localhost:8443/?debug=1&scheme=fuses`（方案可换 `generator` / `valves`）。
- `window.__game` 提供：
  - getter：`state`、`player`、`world`、`entity`、`audio`、`post`、`camera`、`net`、`avatars`、`spec`、`G`
  - 方法：`startRun()`、`endIntro()`、`pauseGame()`、`resumeGame()`、`returnToTitle()`、`teleport(x,z,yaw,pitch)`、`tpFuse(i)`、`tpNote(i)`、`tpExit()`、`tpEntityNear(cellsAhead)`、`triggerPulse()`、`toggleFlash()`、`beginAttack()`、`forceFuses(n)`、`setKey(code,down)`、`spectateTargets()`、`cycleSpectate(dir)`、`toggleSpectateView()`、`advance(seconds, step=1/60)`
- `advance()` 不依赖 rAF 帧率，直接推进逻辑，适合自动化测试。

### 8.2 测试脚本位置

测试脚本目前放在工作区外临时目录，避免污染项目：

```text
C:\Users\zzy\AppData\Local\Temp\br-test\
├─ logic.js          设置同步、移动、实体巡逻/听觉/搜索、电量等逻辑回归（页面驱动）
├─ flow.js           完整单机流程：标题/设置/互动/保险丝/出口/通关/实体追逐/死亡/暂停
├─ features.js       设置持久化、画质/减少闪烁、便条、干扰、压力、假撤离、空间音频等
├─ variants.js       发电机/阀门方案、三种实体变体
├─ smoke.js          file:// 单机冒烟 + 压缩版可玩性
├─ lan-test.js       双端联机：大厅/同步/任务/实体/语音/通关/阵亡
├─ spectator-test.js 三人联机：阵亡观战、切人、第一/第三人称、拖动、房主观战与快照、单人不变
├─ visual-check.js   新画面截图检查
└─ out/              测试截图输出
```

运行注意：

- `logic.js / flow.js / features.js / variants.js / smoke.js` 等多数需要本地服务器或 `file://`；`lan-test.js / spectator-test.js` 需要服务器运行在 `8443`（HTTPS）与 `8765`（HTTP）。
- 当前机器使用 Trae 内置 Node 运行：
  ```powershell
  $node = 'C:\Users\zzy\.trae-cn\binaries\node\versions\26.14.0\node.exe'
  & $node 'C:\Users\zzy\AppData\Local\Temp\br-test\lan-test.js'
  ```
- 临时测试目录不是项目的一部分；如希望长期保留测试资产，建议整理搬迁到项目 `tests/` 并纳入版本管理。
- 测试使用 Playwright `playwright-core` + 本机 `C:/Program Files/Google/Chrome/Application/chrome.exe`（headless + SwiftShader）。多开 WebGL 页面较吃 CPU，必要时先关闭旧页面再启动新页面。

### 8.3 最近一次回归结果

- 压缩构建 `game.js` 约 694 KB，无 sourcemap。
- `logic.js / flow.js / features.js / variants.js / smoke.js / lan-test.js / spectator-test.js` 全部通过，无控制台报错。
- 已验证：三种目标方案、三种实体变体、完整单机流程、联机同步、语音距离衰减、阵亡观战与视角切换、房主阵亡后继续广播、返回标题清理、单机死亡原界面不变。

---

## 9. 已知限制与后续建议

1. **主机阵亡后实体 AI 暂停**：主机进入观战会继续广播快照，但实体 AI 不再由主机运行（客户端仍按最后快照显示）。若需要“主机死亡后队友继续被实体追猎”，可把实体模拟从 `updatePlaying` 抽成对任意存活玩家集合运行的函数。
2. **仅限局域网**：`iceServers: []` 面向同一 Wi-Fi/局域网；跨公网需要 STUN/TURN（租服务器或自建 coturn），当前未实现。
3. **HTTPS 自签名证书**：每次 `server.js` 启动会重新生成临时证书；浏览器首次需要手动信任；音视频权限依赖 HTTPS。
4. **没有 SSAO/GTAO/体积光**：当前靠接触阴影、贴图明暗、灯光池与后期营造质感；`three/examples/jsm/postprocessing/GTAOPass.js` 已在依赖中，可评估性能后接入。
5. **无移动端触控**：仅支持桌面键盘鼠标；有竖屏提示。
6. **无 Git 历史**：当前无 `.git`，建议接手后初始化仓库并补充 `.gitignore`。
7. **测试脚本在工作区外临时目录**：可能被系统清理，长期维护建议搬入项目并加入脚本命令。
8. **观战视角默认第三人称**：每次阵亡重置；如需记忆偏好可在设置中新增字段。

---

## 10. 交接检查清单

- [x] 源码在 `src/`，构建产物 `game.js` 为最新压缩版
- [x] `一键启动.bat` 可一键启动服务器并打开浏览器，支持重复启动检测
- [x] 单机可直接 `index.html` 或联机服务器访问
- [x] 联机/语音/观战功能已通过双端与三端自动化测试
- [x] 画面质感已升级（墙纸/吊顶/灯光光晕/手电光斑/后期调色）
- [ ] 如继续迭代：建议先 `git init`，再把 `br-test` 测试脚本整理进项目
- [ ] 如要面向公网联机：补充 STUN/TURN 配置并考虑部署信令服务器

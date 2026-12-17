# THE BACKROOMS · LEVEL 0

一款基于 **Three.js** 的第一人称 3D 后室（Backrooms Level 0）恐怖游戏。纯浏览器运行，**零外部美术资源**——所有墙纸、地毯、吊顶、便条、贴花、手电光斑都由 Canvas 程序化生成，音效与环境声由 WebAudio 实时合成。

**支持单机游玩，也支持最多 4 人跨公网联机合作（含近距离语音）。**

---

## 在线玩

直接打开，无需安装：

**https://yunyin-music.github.io/the-backrooms-level0/**

仓库：https://github.com/yunyin-music/the-backrooms-level0

联机不需要自建服务器，双通道自动择优：

1. **P2P 直连（首选）**：房间通过 **PeerJS 公共云信令** 建立，数据与语音走 **WebRTC P2P**（内置多组 STUN，自动 NAT 穿透）。延迟最低，语音可用。
2. **中继兜底**：双方 NAT 都严格、打洞失败时，自动切到 **公共 MQTT broker**（`broker.emqx.io` 的 wss）转发数据。房间号不变，任何网络都能连；中继模式下语音不可用，会在大厅提示。

> 语音需要 HTTPS 页面（Pages 默认就是 HTTPS）+ 浏览器麦克风授权。
> 排查连通性时可在地址后加 `?relay=1` 强制走中继。

---

## 玩法

- 探索 **25×25 程序化迷宫**，找齐 3 处目标并开启出口。
- 目标方案按种子随机：`fuses`（保险丝）/ `generator`（发电机）/ `valves`（阀门）。
- 实体三种变体：`smiler`（笑魇）/ `mimic`（模仿者）/ `crawler`（爬行者），会听声、看手电、追踪、搜索、假撤离与扑杀。
- 资源系统：手电电量、备用电池、5 张可阅读便条、动态压力导演。
- 画面：HDR 后期、Bloom、胶片颗粒、暗角、色散、扫描线、低饱和冷暖分离调色。
- 联机阵亡后可观战存活队友，并切换第一 / 第三人称。

### 联机步骤

1. 房主：标题页点「联机合作」→ 填代号 → **创建房间（主机）**，拿到 4 位房间号。
2. 队友：打开**同一个页面地址** → 「联机合作」→ 填代号与房间号 → **加入房间**。
3. 房主点 **开始合作**，3 秒倒计时后所有人一起进入同一张地图。

房间上限 4 人；房主离开会解散房间（有二次确认）。

连接建立顺序：先试 P2P 直连（约 7 秒超时），失败自动转中继。大厅底部会显示当前通道，`transport: relay` 时语音不可用。

---

## 本地运行

```bash
npm install
npm run build     # 打包 src/main.js -> game.js
npm run serve     # 本地静态服务器 http://localhost:8765
```

也可以直接双击 `index.html`（单机可玩；`file://` 下无麦克风权限，语音不可用）。

### 局域网 / 自建服务器模式

`server.js` 保留了一套自带 WebSocket 信令 + 自签 HTTPS 的局域网服务器：

```bash
npm run lan       # HTTP 8765 / HTTPS 8443
npm start         # 同上，并自动打开浏览器
```

端口可用环境变量覆盖：`PORT`、`SECURE_PORT`。

---

## 目录结构

```text
mx/
├─ index.html            页面结构、HUD、标题、大厅、死亡/观战、设置等 DOM
├─ styles.css            全部界面样式
├─ game.js               构建产物（esbuild 打包压缩）
├─ server.js             局域网模式：静态托管 + WebSocket 信令 + 自签 HTTPS
├─ vendor/
│  └─ peerjs.min.js      PeerJS 客户端（公网信令，MIT）
├─ src/
│  ├─ main.js            主流程、状态机、联机逻辑、观战、HUD、交互
│  ├─ net.js             网络层：PeerJS 信令 + WebRTC 全网状 + MQTT 中继 + 语音
│  ├─ mqtt.js            极简 MQTT 3.1.1 over WebSocket 客户端（中继通道用）
│  ├─ world.js           世界构建、迷宫装配、灯光
│  ├─ maze.js            迷宫生成
│  ├─ entity.js          实体 AI（听觉/视觉/追踪/扑杀）
│  ├─ player.js          玩家控制器
│  ├─ audio.js           WebAudio 程序化音效
│  ├─ textures.js        Canvas 程序化贴图
│  ├─ scenery.js         场景道具
│  ├─ post.js            后期处理
│  ├─ levels.js          关卡定义
│  ├─ rng.js             可复现随机数
│  └─ config.js          全局常量
├─ .github/workflows/deploy.yml   GitHub Pages 自动构建发布
└─ HANDOVER.md           项目交接文档（详细技术说明）
```

---

## 部署到 GitHub Pages

仓库已内置 workflow：推送到 `main` 即自动 `npm ci` → `npm run build` → 发布 `dist/`。

首次需要在仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。

---

## 许可

MIT。PeerJS 遵循其自身 MIT 许可（见 `vendor/peerjs.LICENSE.txt`）。

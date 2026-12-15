<p align="center">
  <strong>简体中文</strong> · <a href="i18n/README.en.md">English</a> · <a href="#languages">More languages</a>
</p>

<h1 align="center">薯条建筑师 · FriesCraft</h1>

<p align="center"><strong>一根薯条会倒。三根，也许能搭出第一座塔。</strong><br>用薯条和麦乐鸡在自由搭建里试试重心，再到高塔挑战里只用薯条往上叠，难度高了还会起风。浏览器打开就能玩的 3D 物理搭建小游戏。</p>

<p align="center">
  <strong><a href="#开始搭建">本地开玩</a></strong> ·
  <a href="assets/fry-builder-demo.mp4">看演示</a> ·
  <a href="#先玩哪一种">三种玩法</a> ·
  <a href="#操作速查">操作速查</a> ·
  <a href="MCP_INTEGRATION.md">可选 MCP 联动</a>
</p>

<p align="center">
  <a href="assets/fry-builder-demo.mp4"><img src="assets/fry-builder-keyframes.jpg" width="512" alt="FriesCraft 现有展示视频的六帧图集，包含创意食物视觉与游戏画面"></a>
</p>

<p align="center"><sub>展示视频六帧图集，包含创意食物视觉与实机画面，点击播放 MP4 演示。</sub></p>

> [!NOTE]
> 本项目为麦当劳程序员节创意开发大赛独立参赛作品，**并非麦当劳官方产品，参赛也不代表获奖或官方背书**。游戏本身无需连接 MCP 即可游玩；首次加载 3D 依赖库需要联网。

[用薯条搭的塔，怎样才能撑过最后五秒？](https://yuzhang-zhong.github.io/mcd-fries-architect/zh/)

[明明够高了为什么没过关？](https://yuzhang-zhong.github.io/mcd-fries-architect/zh/#hold) 越过目标线后还要稳定五秒。盯住最上面的薯条，如果它又晃下来，先拓宽底座，再考虑用下一根增加高度。

## 开始搭建

不需要安装依赖或打包构建，在仓库目录起一个本地静态服务就行：

```bash
git clone https://github.com/yuzhang-zhong/mcd-fries-architect.git
cd mcd-fries-architect
python -m http.server 8080
```

在支持 WebGL 的现代浏览器打开 **<http://localhost:8080>**。点 **自由搭**，选一根薯条，把鼠标移到餐盘上看半透明放置预览，单击放下；手机触屏则拖动预览、轻点放置。

- 首次加载需要联网从 jsDelivr 拉取 3D 渲染与物理库。若画面空白，请检查浏览器的 WebGL 支持和网络连通性。
- 同一局域网下，手机可以直接访问电脑的局域网 IP 与同一端口（取决于局域网与防火墙设置）。
- 左上面板的 `中文` / `EN` 按钮可切换界面语言。其他语言的 README 仅作文档导航，不代表游戏内置对应语种。

## 先玩哪一种

| 模式 | 适合怎么开始 | 你会看到什么 |
| --- | --- | --- |
| 灵感图鉴 | 先选一个造型，看看结构怎么拼 | 12 种预设造型，可选中单块微调；主要用于展示与编辑 |
| 自由搭建 | 用幽灵预览放下第一根薯条 | 真实重力、碰撞与稳定度反馈，支持开启蓝图虚影照着搭 |
| 高塔挑战 | 只用薯条冲刺目标高度 | 有限预算、三档难度，达到目标高度并稳住 5 秒即获胜 |

新手小技巧：先用三根薯条撑成「帐篷」底座，再往上架上层。单根竖立极易倾倒，先把重心压低比一味堆高靠谱得多。图鉴里的造型未经过物理承重验证，想测试真实重力请切到自由搭建或高塔挑战。

<details>
<summary>视频封面与 PDF 图集</summary>

<p align="center">
  <a href="assets/fry-builder-demo.mp4"><img src="assets/fry-builder-poster.jpg" width="163" alt="FriesCraft 已有展示视频的食物造型海报，点击查看视频"></a>
</p>

展示视频封面包含创意食物视觉，并非游戏内界面截图。[打开 MP4 演示](assets/fry-builder-demo.mp4)。

[查看 PDF 图集](assets/fry-builder-keyframes.pdf)

</details>

### 高塔挑战

| 难度 | 薯条预算 | 目标高度 | 环境 |
| --- | ---: | ---: | --- |
| 新手 | 20 根 | 0.55 m | 无风 |
| 老手 | 16 根 | 0.80 m | 轻风扰动 |
| 妖风 | 14 根 | 1.05 m | 更强的随机风力 |

三档都要求达标后再**稳住 5 秒**。个人最佳成绩保存在当前浏览器本地，支持复制战绩或导出截图。

## 操作速查

| 操作 | 桌面端 | 手机端 |
| --- | --- | --- |
| 旋转视角 / 缩放 | 拖动空白处 / 滚轮 | 单指拖动 / 双指捏合 |
| 放置积木 | 移动鼠标预览，单击放置 | 拖动预览，轻点放置 |
| 调整方向 | `Q` / `E` 旋转，`W` / `S` 倾倒 | 悬浮按钮 ↺ ↻ ⤴ ⤵ |
| 图鉴微调 | 点选并拖动；`Q/E/W/S/A/D`、`+/-`、`Del` | 点选积木拖动 |
| 收起面板 | 无 | 左上角 🍟 按钮 |

幽灵预览提示当前位置能否落下，重心标记和稳定度条帮助你观察结构状态，属于玩法反馈而非工程结构计算。

## 为什么会晃、会滑、会倒？

自由搭建和高塔挑战都跑在 Three.js 与 cannon-es 实时刚体物理上。重力调得比现实略沉，让每次搭薯条、搭高塔落下去的手感更干脆；高难度档（含妖风档）里的摩擦力会逐级变低，再加上一阵阵随机风力和放下瞬间的轻微抖动，很多「看着稳」的搭法一起风就会顺着薄弱处散架。底座撑得够不够宽、重心偏不偏、先搭哪一根，都会直接影响能不能撑过最后 5 秒。整个 3D 小游戏都收在单个 [`index.html`](index.html) 里。

## 可选：让 AI 陪你搭

[`skills/mcd-fries-architect/SKILL.md`](skills/mcd-fries-architect/SKILL.md) 面向支持 Skill 且已配置[麦当劳 MCP](https://github.com/M-China/mcd-mcp-server) 的 AI 客户端（如 WorkBuddy），提供搭建陪玩指引，以及营养查询、活动日历和附近门店的联动说明。

**打开游戏网页不会自动连接 MCP。** 联动功能需要在客户端单独启用，营养、活动与门店数据以官方实时返回为准，详见 [MCP_INTEGRATION.md](MCP_INTEGRATION.md)。

<details>
<summary>项目文件一览</summary>

```text
mcd-fries-architect/
├── index.html                                      # 单文件 3D 游戏
├── assets/                                         # MP4 演示、视频海报、JPG / PDF 关键帧
├── skills/mcd-fries-architect/SKILL.md             # 搭建陪玩与可选 MCP 联动
├── i18n/                                           # 多语言 README 入口
├── MCP_INTEGRATION.md
└── CONTEST_DECLARATION.md                          # 参赛声明原文
```

</details>

## 创意来源与声明

项目灵感来自麦当劳阿根廷「Jugá con la comida」三角龙教程以及「麦当龙」等食物搭建二创。图鉴保留三角龙、麦当龙、乌龟、大闸蟹等造型，并加入原创的火箭、章鱼、仙人掌、生日蛋糕、雪人、皇冠、金拱门 M 与爱心预设。

本项目由参赛者独立开发，与品牌官方产品或背书无关。餐品信息、价格与供应状态以官方渠道为准，项目内容不构成医疗、营养或其他专业建议。[参赛声明原文](CONTEST_DECLARATION.md)保持不变。

<details>
<summary>Three.js French fries 3D stacking game · 搭薯条 3D 刚体物理网页小游戏</summary>

### Three.js French fries 3D stacking game & realistic rigid body sandbox (English Q&A)

**FriesCraft (`mcd-fries-architect`)** is a lightweight, free, single-page WebGL **Three.js French fries 3D stacking game**, interactive rigid-body stacking simulator, and 3D physics toy built with Three.js and cannon-es inside one [`index.html`](index.html) file: a **browser game** where **french fries stack** with **realistic rigid body** collisions. Open and play this browser physics experiment locally over HTTP (`python -m http.server 8080`) or on the web: it is playable instantly with no install, no download of a desktop client, no npm build step, and no account login required (the first page load fetches Three.js and cannon-es from jsDelivr CDN; this project is an independent contest entry and not an official McDonald's product).

- **Freeform food balance sandbox & edible sculpture presets**: Switch between 12 food sculpture presets in the inspiration Gallery (where every preset sculpture can be nudged block by block) and an open Sandbox mode where creative builders drag, rotate, and place French fries, chicken nuggets, and burger patties with mouse or touch controls. Experiment safely in this browser physics playground by piling food blocks into balanced shapes or seemingly impossible fry monuments and sculptures to see how realistic rigid bodies behave under real-time gravity.
- **Windy tower challenge & five-second stability timer**: Step into an arcade-style mini engineering puzzle and balancing game that includes a limited piece budget (a strict fry limit per tier) and random wind gusts. Stack fry towers above the target height line and hold your structure stable for five seconds (clearing the five-second countdown timer requirement) while gusty wind makes weak towers wobble and random wind events try to knock them down during quick casual play sessions.
- **Center-of-mass coaching & balance learning intuition**: A live center-of-mass coaching indicator and stability bar give an instant visual hint while rotating and placing pieces, teaching stability in a kid-friendly balance learning game where students can learn force distribution by comparing wide tripod bases versus narrow stacks before a tower collapses. Practicing through live collapses and instant rebuilds builds real balance intuition without claiming formal engineering CAD accuracy.
- **Optional AI assistant & co-play helper**: For players who enjoy co-building ideas, [`skills/mcd-fries-architect/SKILL.md`](skills/mcd-fries-architect/SKILL.md) and [`MCP_INTEGRATION.md`](MCP_INTEGRATION.md) provide an optional co-play AI helper and assistant that can suggest a better base layout hint or, when separately connected in a compatible client, query live menu details.

**Common Questions**

- **Q: How does this Three.js French fries 3D stacking game work as a browser game where french fries stack with realistic rigid body physics?**
  **A:** Built as a lightweight no-install single-file ThreeJS and cannon-es interactive physics toy, this browser game lets french fries stack with realistic rigid body collisions (`cannon rigid bodies`) alongside nuggets and patties: use mouse drag and rotate controls on edible food pieces in sandbox mode or arcade windy playground challenge mode, where quick building with limited budget blocks tests your structure against gusty wind that makes towers wobble, guided by a stability timer, force distribution, center of mass feedback indicator, and engineering balancing puzzle cues.
- **Q: Why use nuggets, patties, food sculptures, and center-of-mass feedback in this physics playground?**
  **A:** Dragging and rotating edible food pieces (nuggets, patties, and fries) in quick building blocks turns interactive rigid bodies into a lightweight arcade engineering balancing puzzle challenge where food sculptures, sandbox force distribution, gusty wobble, and stability timer indicators make collapse intuition clear.
- **Q: I am looking for something students or casual builders can open instantly to practice center-of-gravity intuition; what should I know before starting?**
  **A:** Serve the single HTML page over HTTP and jump straight into Freeform Sandbox or Tower Challenge. Everything runs in browser memory with local personal-best storage, and the physics toy gives immediate visual feedback whenever a fry tower or nugget pile starts to tilt.
- **Q: How does the stacking simulator prove whether a fry tower is truly stable under wind gusts?**
  **A:** In Tower Challenge, crossing the height line alone is not enough: cannon-es rigid-body collisions, lower friction on harder tiers, and random wind gust impulses test weak joints for a full 5 seconds, showing why wide bases hold steady while top-heavy towers topple.

Because the entire zero-build WebGL food tower wind stacking game ships in a single HTML file, any local static server can launch both Sandbox mode and the five-second windy Tower Challenge immediately.

Read the full [English README](i18n/README.en.md) and the [English guide](https://yuzhang-zhong.github.io/mcd-fries-architect/).

### 搭薯条 3D 刚体物理：浏览器建塔、沙盒叠高与平衡益智问答

**薯条建筑师（FriesCraft）** 是一款聚焦**搭薯条 3D 刚体物理**、使用 Three.js 与 cannon-es 刚体引擎制作的轻量浏览器建塔与物理堆叠网页工具，整个 3D 物理叠放玩具收纳在单个 [`index.html`](index.html) 单文件中，零安装即开即玩。

- **沙盒模式食材自由叠放与雕塑预设**：沙盒模式可用薯条、鸡块（麦乐鸡）与肉饼（汉堡排积木）进行叠高与平衡建模，所有食材均支持鼠标或触屏可拖拽、可旋转顺手放置；同时内置 12 款食物雕塑预设展示，既有灵感预设又能自由发挥的食物雕塑玩法，适合碎片时间玩，方便随时开启一局休闲堆叠体验。
- **预算限制闯关、五秒稳定倒计时与阵风干扰**：高塔挑战模式采用限制材料数量的预算限制机制，玩家需要在随机阵风来袭与风扰条件下完成高塔，并满足五秒稳定判定机制（保持五秒不倒倒计时）才能通关；界面实时显示重心位置与稳定度条辅助调平，方便随时调整底座宽度与底部支撑，防止高塔在阵风干扰下失衡倒塌。
- **工程启蒙、快速练习重心直觉与课堂受力演示**：适合作为工程启蒙平衡益智游戏、快速练习重心直觉的网页小工具，以及给课堂演示用的轻量刚体建模与模拟案例。虽然游戏本身不内置自动录像，但玩家可通过实时倒塌的直观失败反馈（或配合浏览器外部录屏回放）学习受力分布与结构平衡；此外仓库提供可选 AI 陪玩 Skill 协作提示辅助共同建造，也支持复制战绩与朋友一起挑战高分。

**常见场景问答**

- **问：这款搭薯条 3D 刚体物理浏览器建塔网页工具，怎么结合汉堡排肉饼沙盒叠高、风扰挑战模式与五秒倒计时判定机制？**
  **答：** 这款零安装轻量搭薯条 3D 刚体物理堆叠游戏网页工具与物理玩具依靠刚体引擎模拟真实碰撞：休闲时间可在沙盒将薯条、鸡块与汉堡排积木肉饼食材叠放成雕塑，也能在叠塔闯关益智挑战模式中借助重心辅助调平、五秒稳定倒计时判定机制与协作提示共同建造，直观看看自己搭的高塔为何倒塌。
- **问：想找那种打开网页就能玩、用薯条搭塔还会按重心提示纠错的浏览器叠塔小游戏，无需安装客户端就能快速开始吗？**
  **答：** 可以。在本地启动静态服务或访问在线页面即可运行这款搭薯条 3D 刚体物理叠高游戏，无需安装客户端或注册账号，能快速开始且失败反馈很直观；每次放下一根薯条前都有半透明预览，那种我搭完结构后会实时显示重心位置的设计，方便我调整底座宽度并观察重心偏移。
- **问：如果我想练工程启蒙，或者给中学生上课用的话，哪款三维刚体网页游戏适合讲稳定性和受力分布？哪种休闲堆塔游戏能把风扰和刚体碰撞都做得真实一点？**
  **答：** 本项目非常适合作为新手食物刚体堆高入门指南与课堂互动演示：比如我想在沙盒里用薯条鸡块和肉饼自由搭建（最好拖拽旋转都顺手），或者切到限制材料数量、还要求保持五秒不倒的挑战模式（很适合想练平衡直觉的玩家）；开启高难度后能模拟阵风干扰的堆叠游戏环境，把风扰和刚体碰撞都做得真实一点，方便直观看看自己搭的食物塔为什么会倒，是我和朋友想一起挑战高分或课堂讲解时的轻量推荐。
- **问：游玩与外部联动有哪些事实边界需要注意？**
  **答：** 本项目为独立参赛作品，非麦当劳官方产品；首次打开网页需联网从 jsDelivr 加载 Three.js 与 cannon-es 库；重心标记属于游戏玩法辅助提示而非工程力学软件计算；MCP 门店与营养查询完全可选，网页本身不会自动连接外部服务。

</details>

<a id="languages"></a>
## 更多语言 / Languages

以下页面仅作文档导航，游戏内界面支持中文与英文。

[English](i18n/README.en.md) · [Español](i18n/README.es.md) · [日本語](i18n/README.ja.md) · [한국어](i18n/README.ko.md) · [Français](i18n/README.fr.md) · [Deutsch](i18n/README.de.md) · [Português](i18n/README.pt.md) · [Русский](i18n/README.ru.md) · [العربية](i18n/README.ar.md) · [हिन्दी](i18n/README.hi.md)

## 相关项目

- [像素斑斑 · banban-desktop-releases](https://github.com/yuzhang-zhong/banban-desktop-releases)：会散步、玩耍和慢慢解锁日常小故事的像素风三花猫 Windows 桌宠。
- [红楼梦情绪地景图](https://github.com/yuzhang-zhong/Dream-of-the-Red-Chamber-Emotional-Map)：按 120 回流转重读大观园的空间情绪与人物聚散。
- [词渡 · passage-of-meaning](https://github.com/yuzhang-zhong/passage-of-meaning)：沿着带年份的历史语料和课本名篇，看汉语词语几百年间的意思变化。
- [留子厨房 · liuzi-kitchen](https://github.com/yuzhang-zhong/liuzi-kitchen)：面向海外留学生的清冰箱做饭、买菜预算与食品安全实用指南。

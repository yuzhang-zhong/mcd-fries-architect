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

## 常见问题

**薯条建筑师是什么？**
一个浏览器里就能玩的 3D 物理搭建小游戏：用薯条、麦乐鸡和肉饼搭塔，靠重心和底座让它站稳。整个游戏是一个 `index.html`，用 Three.js 渲染、cannon-es 做刚体物理，不用安装，也不用注册账号。

**要怎么才算通关？**
在高塔挑战里，只用限定数量的薯条叠过目标线，还要稳住五秒。难度越高摩擦越小，还会有随机阵风。底座越宽越稳，头重脚轻的塔最容易倒。

**能离线玩吗？**
第一次打开需要联网，从 jsDelivr 加载 Three.js 和 cannon-es。之后成绩只存在你自己的浏览器里，不上传。

**适合拿来上课讲重心吗？**
可以当课堂演示：画面会实时显示重心位置和稳定度，方便对比宽底座和窄底座。它是游戏里的提示，不是工程力学计算软件。

**和麦当劳官方有关系吗？**
没有。这是麦当劳程序员节创意开发大赛的独立参赛作品，不是官方产品。可选的 MCP 联动需要你另外连接，游戏本身不会自动连外部服务。

<details>
<summary>FAQ in English</summary>

**What is FriesCraft?**
A free 3D physics stacking game that runs in the browser. You build towers from French fries, nuggets and patties and keep them balanced. The whole game is one `index.html` built with Three.js and cannon-es, with no install, build step or account.

**How do I clear the tower challenge?**
Stack a limited number of fries past the target line and keep the tower standing for five seconds. Harder tiers lower the friction and add random wind gusts, so wide bases win and top-heavy towers fall.

**Does it work offline?**
The first load fetches Three.js and cannon-es from jsDelivr. Personal bests stay in your browser's local storage.

**Is it an official McDonald's game?**
No. It is an independent entry to a McDonald's programmer-day creative contest. See the [English README](i18n/README.en.md) and the [English guide](https://yuzhang-zhong.github.io/mcd-fries-architect/).

</details>

## 创意来源与声明

项目灵感来自麦当劳阿根廷「Jugá con la comida」三角龙教程以及「麦当龙」等食物搭建二创。图鉴保留三角龙、麦当龙、乌龟、大闸蟹等造型，并加入原创的火箭、章鱼、仙人掌、生日蛋糕、雪人、皇冠、金拱门 M 与爱心预设。

本项目由参赛者独立开发，与品牌官方产品或背书无关。餐品信息、价格与供应状态以官方渠道为准，项目内容不构成医疗、营养或其他专业建议。[参赛声明原文](CONTEST_DECLARATION.md)保持不变。


<a id="languages"></a>
## 更多语言 / Languages

以下页面仅作文档导航，游戏内界面支持中文与英文。

[English](i18n/README.en.md) · [Español](i18n/README.es.md) · [日本語](i18n/README.ja.md) · [한국어](i18n/README.ko.md) · [Français](i18n/README.fr.md) · [Deutsch](i18n/README.de.md) · [Português](i18n/README.pt.md) · [Русский](i18n/README.ru.md) · [العربية](i18n/README.ar.md) · [हिन्दी](i18n/README.hi.md)

## 相关项目

- [像素斑斑 · banban-desktop-releases](https://github.com/yuzhang-zhong/banban-desktop-releases)：会散步、玩耍和慢慢解锁日常小故事的像素风三花猫 Windows 桌宠。
- [红楼梦情绪地景图](https://github.com/yuzhang-zhong/Dream-of-the-Red-Chamber-Emotional-Map)：按 120 回流转重读大观园的空间情绪与人物聚散。
- [词渡 · passage-of-meaning](https://github.com/yuzhang-zhong/passage-of-meaning)：沿着带年份的历史语料和课本名篇，看汉语词语几百年间的意思变化。
- [留子厨房 · liuzi-kitchen](https://github.com/yuzhang-zhong/liuzi-kitchen)：面向海外留学生的清冰箱做饭、买菜预算与食品安全实用指南。

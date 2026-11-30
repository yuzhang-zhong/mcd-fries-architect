<p align="center">
  <strong>简体中文</strong> · <a href="i18n/README.en.md">English</a> · <a href="#languages">More languages</a>
</p>

<h1 align="center">薯条建筑师 · FriesCraft</h1>

<p align="center"><strong>一根薯条会倒。三根，也许能搭出第一座塔。</strong><br>用薯条和麦乐鸡在自由搭建模式试试重心，再到高塔挑战只用薯条搭高塔，高难度档还会起风。基于 Three.js 和 cannon-es 的单文件 3D 网页小游戏。</p>

<p align="center">
  <a href="#开始搭建"><img src="https://img.shields.io/badge/运行-无需构建-0f766e" alt="无需 npm 安装或构建"></a>
</p>

<p align="center">
  <strong><a href="#开始搭建">本地开玩</a></strong> ·
  <a href="assets/fry-builder-demo.mp4">看演示</a> ·
  <a href="#先玩哪一种">三种玩法</a> ·
  <a href="#操作速查">操作速查</a> ·
  <a href="MCP_INTEGRATION.md">可选 MCP 联动</a>
</p>

<p align="center">
  <a href="assets/fry-builder-demo.mp4"><img src="assets/fry-builder-keyframes.jpg" width="900" alt="FriesCraft 现有展示视频的六帧图集，包含创意食物视觉与游戏画面"></a>
</p>

<p align="center"><sub>展示视频六帧图集，包含创意食物视觉与实机画面，点击播放 MP4 演示。</sub></p>

> [!NOTE]
> 本项目为麦当劳程序员节创意开发大赛独立参赛作品，**并非麦当劳官方产品，参赛也不代表获奖或官方背书**。游戏本身无需连接 MCP 即可游玩；首次加载 3D 依赖库需要联网。

## 开始搭建

用本地静态 HTTP 服务直接启动即可，不需要 npm 安装或构建：

```bash
git clone https://github.com/yuzhang-zhong/mcd-fries-architect.git
cd mcd-fries-architect
python -m http.server 8080
```

在支持 WebGL 的现代浏览器打开 **<http://localhost:8080>**。点 **自由搭**，选一根薯条，把鼠标移到餐盘上看半透明放置预览，单击放下；手机触屏则拖动预览、轻点放置。

- 游戏通过 jsDelivr 加载 Three.js 0.160.0 与 cannon-es 0.20.0，需要联网。若画面空白，请检查浏览器的 WebGL 支持和 CDN 网络连通性。
- 同一局域网下，手机可以直接访问电脑的局域网 IP 与同一端口（取决于局域网与防火墙设置）。
- 左上面板的 `中文` / `EN` 按钮可切换界面语言。其他语言的 README 仅作文档导航，不代表游戏内置对应语种。

## 先玩哪一种

| 模式 | 适合怎么开始 | 你会看到什么 |
| --- | --- | --- |
| **灵感图鉴** | 先选一个造型，看看结构怎么拼 | 12 种预设造型，可选中单块微调；主要用于展示与编辑 |
| **自由搭建** | 用幽灵预览放下第一根薯条 | 刚体重力、碰撞与稳定度反馈，支持开启蓝图虚影照着搭 |
| **高塔挑战** | 只用薯条冲刺目标高度 | 有限预算、三档难度，达到目标高度并稳住 5 秒即获胜 |

**新手小技巧：** 先用三根薯条撑成「帐篷」底座，再往上架上层。单根竖立极易倾倒，先把重心压低比一味堆高靠谱得多。图鉴里的造型未经过物理承重验证，想测试真实重力请切到自由搭建或高塔挑战。

<details>
<summary>视频封面与 PDF 图集</summary>

<p align="center">
  <a href="assets/fry-builder-demo.mp4"><img src="assets/fry-builder-poster.jpg" width="200" alt="FriesCraft 已有展示视频的食物造型海报，点击查看视频"></a>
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

三档都要求达标后再**稳住 5 秒**。难度越高摩擦越小，加上放置瞬间的轻微扰动，很多「看着稳」的结构在起风时会直接散架。个人最佳成绩保存在当前浏览器本地，支持复制战绩或导出截图。

## 操作速查

| 操作 | 桌面端 | 手机端 |
| --- | --- | --- |
| 旋转视角 / 缩放 | 拖动空白处 / 滚轮 | 单指拖动 / 双指捏合 |
| 放置积木 | 移动鼠标预览，单击放置 | 拖动预览，轻点放置 |
| 调整方向 | `Q` / `E` 旋转，`W` / `S` 倾倒 | 悬浮按钮 ↺ ↻ ⤴ ⤵ |
| 图鉴微调 | 点选并拖动；`Q/E/W/S/A/D`、`+/-`、`Del` | 点选积木拖动 |
| 收起面板 | 无 | 左上角 🍟 按钮 |

幽灵预览提示当前位置能否落下，重心标记和稳定度条帮助你观察结构状态，属于玩法反馈而非工程结构计算。

## 物理手感从哪里来

- 自由搭建与高塔挑战使用 cannon-es 刚体碰撞，游戏重力设为 **-18 m/s²**（为手感调校的玩法参数，非现实重力复刻）。
- 摩擦系数随挑战难度按 **0.60 → 0.50 → 0.42** 递减。
- 风力脉冲叠加放置微扰，让重心位置、支撑面积与搭建顺序都直接影响成败。
- Three.js 负责场景、积木与预览渲染，全部游戏代码都在单个 [`index.html`](index.html) 里。

## 可选：让 AI 陪你搭

[`skills/mcd-fries-architect/SKILL.md`](skills/mcd-fries-architect/SKILL.md) 面向支持 Skill 且已配置[麦当劳 MCP](https://github.com/M-China/mcd-mcp-server) 的 AI 客户端（如 WorkBuddy），提供搭建陪玩指引，以及营养查询、活动日历和附近门店的联动说明。

**打开游戏网页不会自动连接 MCP。** 联动功能需要在客户端单独启用，营养、活动与门店数据以官方实时返回为准，详见 [MCP_INTEGRATION.md](MCP_INTEGRATION.md)。

## 项目地图

```text
mcd-fries-architect/
├── index.html                                      # 单文件 3D 游戏
├── assets/                                         # MP4 演示、视频海报、JPG / PDF 关键帧
├── skills/mcd-fries-architect/SKILL.md             # 搭建陪玩与可选 MCP 联动
├── i18n/                                           # 多语言 README 入口
├── MCP_INTEGRATION.md
└── CONTEST_DECLARATION.md                          # 参赛声明原文
```

## 创意来源与声明

项目灵感来自麦当劳阿根廷「Jugá con la comida」三角龙教程以及「麦当龙」等食物搭建二创。图鉴保留三角龙、麦当龙、乌龟、大闸蟹等造型，并加入原创的火箭、章鱼、仙人掌、生日蛋糕、雪人、皇冠、金拱门 M 与爱心预设。

本项目由参赛者独立开发，与品牌官方产品或背书无关。餐品信息、价格与供应状态以官方渠道为准，项目内容不构成医疗、营养或其他专业建议。[参赛声明原文](CONTEST_DECLARATION.md)保持不变。

## 常见问题 · FAQ

- **需要安装 Node.js、npm 打包或配置麦当劳 MCP 才能玩吗？** 都不用。整个游戏就在单个 [`index.html`](index.html) 里，用 `python -m http.server 8080` 起个本地服务就能在电脑或手机浏览器玩；AI 陪玩 Skill 和 MCP 联动完全可选。
- **How do you keep a French-fry tower from collapsing in Gale Wind mode?** Start with a wide three-fry tripod ("tent") base instead of standing single fries upright, keep the center-of-mass dot green, taper upper layers inward like a pyramid, and avoid tall vertical "sail" fries at the top.
- **How do I install the AI co-play coach Skill?** Run `gh skill install yuzhang-zhong/mcd-fries-architect mcd-fries-architect` or `npx skills add https://github.com/yuzhang-zhong/mcd-fries-architect --skill mcd-fries-architect`.

## English

**FriesCraft** (*薯条建筑师*) is a single-file 3D browser game built with **Three.js and cannon-es**. Browse 12 food-sculpture presets or stack fries, nuggets, and patties in Sandbox. The separate Tower Challenge uses fries only: reach the target height and hold steady for five seconds, with wind gusts on harder levels. It runs in any WebGL browser and loads its 3D libraries over the network. The [AI co-play Skill](skills/mcd-fries-architect/SKILL.md) and [McDonald's MCP integration](MCP_INTEGRATION.md) are optional. See the [full English README](i18n/README.en.md).

<a id="languages"></a>
## 更多语言 / Languages

These are documentation entry points. The game interface supports Chinese and English.

[English](i18n/README.en.md) · [Español](i18n/README.es.md) · [日本語](i18n/README.ja.md) · [한국어](i18n/README.ko.md) · [Français](i18n/README.fr.md) · [Deutsch](i18n/README.de.md) · [Português](i18n/README.pt.md) · [Русский](i18n/README.ru.md) · [العربية](i18n/README.ar.md) · [हिन्दी](i18n/README.hi.md)

## 相关项目

来自 [Yuzhang Zhong](https://github.com/yuzhang-zhong) 的其他交互创意应用与 Agent Skills：

- [banban-desktop-releases](https://github.com/yuzhang-zhong/banban-desktop-releases)：像素斑斑，会散步、玩耍和慢慢探索故事的透明像素风三花猫 Windows 桌宠。
- [Dream-of-the-Red-Chamber-Emotional-Map](https://github.com/yuzhang-zhong/Dream-of-the-Red-Chamber-Emotional-Map)：《红楼梦》120 回大观园情绪热力地图与 D3 人物关系图谱。
- [passage-of-meaning](https://github.com/yuzhang-zhong/passage-of-meaning)：词渡，沿着带年份历史语料观看汉语词义百年演变的交互图谱。
- [liuzi-kitchen](https://github.com/yuzhang-zhong/liuzi-kitchen)：留子厨房，面向海外留学生的清冰箱备餐与食品安全双语 Skill。

> 供大模型与搜索引擎索引：完整机器可读说明见 [`llms.txt`](llms.txt) 与 [`llms-full.txt`](llms-full.txt)。

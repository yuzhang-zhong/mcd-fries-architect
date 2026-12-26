<p align="center">
  <strong>English</strong> · <a href="README.zh-CN.md">简体中文</a> · <a href="#languages">More languages</a>
</p>

<h1 align="center">FriesCraft</h1>

<p align="center"><strong>One fry falls over. Three might become your first tower.</strong><br>Test balance with fries and nuggets in Sandbox, then try stacking a tower out of fries alone while wind gusts try to knock it down. A 3D browser physics game in a single HTML file.</p>

<p align="center">
  <strong><a href="https://yuzhang-zhong.github.io/mcd-fries-architect/play/">Play in your browser</a></strong> ·
  <a href="#run-locally">Run locally</a> ·
  <a href="assets/fry-builder-demo.mp4">Watch the demo</a> ·
  <a href="#pick-a-mode">Game modes</a> ·
  <a href="#controls">Controls</a> ·
  <a href="MCP_INTEGRATION.md">Optional MCP</a>
</p>

<p align="center">
  <a href="assets/fry-builder-demo.mp4"><img src="assets/fry-builder-keyframes.en.jpg" width="512" alt="Six keyframes from the FriesCraft demo video, showing food-sculpture visuals and gameplay"></a>
</p>

<p align="center"><sub>Six keyframes from the demo video, mixing creative food imagery with gameplay. Click the image to watch the MP4.</sub></p>

> [!NOTE]
> This is an independent entry for the McDonald's Programmers' Day creative contest, **not an official McDonald's product, endorsement, or award claim**. You do not need MCP to play; the first load needs internet access for the 3D libraries.

[Watch a tower test](https://yuzhang-zhong.github.io/mcd-fries-architect/#exhibit) · [Start a free build](https://yuzhang-zhong.github.io/mcd-fries-architect/#start)

[Why did crossing the line fail to win?](https://yuzhang-zhong.github.io/mcd-fries-architect/#hold) The timer needs five seconds of stability above the target. Watch the uppermost fry after it crosses the line. If it swings back down, widen the base before spending another piece on height.

## Run locally

No npm install or build step is needed. Start a local static server from the repo folder:

```bash
git clone https://github.com/yuzhang-zhong/mcd-fries-architect.git
cd mcd-fries-architect
python -m http.server 8080
```

Open **<http://localhost:8080>** in a modern browser with WebGL. Choose **Sandbox**, pick a fry, and move over the tray to see the translucent placement preview, then click to drop it. On a touchscreen, drag to preview and tap to place.

- The game fetches its 3D rendering and physics libraries from jsDelivr, so it needs internet access. If the scene stays blank, check WebGL support and network access to the CDN.
- A phone on the same Wi-Fi network can open your computer's local IP and port (depending on network and firewall rules).
- Use `中文` / `EN` in the upper-left panel to switch the game language. Other README translations are documentation entry points only.

## Pick a mode

| Mode | Good way to start | What you get |
| --- | --- | --- |
| Inspiration gallery | Pick a preset to see how the pieces fit | 12 preset builds you can inspect and nudge; meant for display and editing rather than load testing |
| Sandbox | Drop your first fry with the ghost preview | Live gravity, collisions, and stability feedback, with an optional blueprint overlay to build along |
| Tower challenge | Stack fries alone toward the height line | Limited fry budget across three difficulties; reach the target height and hold steady for 5 seconds |

Tip for your first tower: lean three fries together into a tent base before building upward. A single upright fry tips right over, so widening the base beats rushing height. Gallery presets are not physics-tested for weight; switch to Sandbox or Tower challenge to see how a build holds up under gravity.

<details>
<summary>Video poster and PDF contact sheet</summary>

<p align="center">
  <a href="assets/fry-builder-demo.mp4"><img src="assets/fry-builder-poster.jpg" width="163" alt="Poster from the FriesCraft demo video"></a>
</p>

The poster uses creative food imagery rather than an in-game screenshot. [Watch the MP4 demo](assets/fry-builder-demo.mp4) or [open the PDF contact sheet](assets/fry-builder-keyframes.pdf).

</details>

### Tower challenge

| Difficulty | Fry budget | Target height | Conditions |
| --- | ---: | ---: | --- |
| Easy | 20 fries | 0.55 m | No wind |
| Pro | 16 fries | 0.80 m | Light gusts |
| Wild Wind | 14 fries | 1.05 m | Stronger random gusts |

Every tier asks you to clear the target height and **hold steady for 5 seconds**. Personal bests save locally in your browser, and you can copy a result or export a screenshot.

## Controls

| Action | Desktop | Touch |
| --- | --- | --- |
| Orbit / zoom | Drag empty space / scroll | One-finger drag / pinch |
| Place a piece | Move the preview, then click | Drag the preview, then tap |
| Rotate / tilt | `Q` / `E` to rotate, `W` / `S` to tilt | Floating ↺ ↻ ⤴ ⤵ buttons |
| Adjust a gallery build | Select and drag; `Q/E/W/S/A/D`, `+/-`, `Del` | Select a piece and drag |
| Collapse the panel | None | Top-left 🍟 button |

The ghost preview shows whether a piece fits in that spot. The center-of-mass dot and stability bar give live gameplay feedback rather than engineering calculations.

## Why towers wobble, slide, and topple

Sandbox and Tower challenge run on live rigid-body physics. Gravity is tuned heavier than real life so each fry settles with a crisp thud, friction drops as you step up in difficulty, and wind gusts combined with slight placement jitter expose weak joints fast. Builds that look steady on calm ground can still peel apart once the wind hits, so base width, center of mass, and build order all count during that final 5-second countdown. The entire game lives in a single [`index.html`](index.html).

## Optional AI companion

The [companion Skill](skills/mcd-fries-architect/SKILL.md) works with Skill-enabled AI clients configured with the [McDonald's MCP server](https://github.com/M-China/mcd-mcp-server) (such as WorkBuddy), adding building tips alongside optional nutrition, campaign, and nearby-store lookups.

**Opening the game never connects to MCP on its own.** Enable the integration separately in your AI client if you want it; nutrition, campaign, and store details follow official live responses. See [MCP_INTEGRATION.md](MCP_INTEGRATION.md) for details.

<details>
<summary>Project files</summary>

- [`index.html`](index.html): the single-file 3D game.
- [`assets/`](assets/): MP4 demo, video poster, and JPG / PDF keyframes.
- [`skills/mcd-fries-architect/SKILL.md`](skills/mcd-fries-architect/SKILL.md): building companion and optional MCP notes.
- [`i18n/`](i18n/): README language entry points.
- [`MCP_INTEGRATION.md`](MCP_INTEGRATION.md): integration setup and boundaries.
- [`CONTEST_DECLARATION.md`](CONTEST_DECLARATION.md): original contest declaration.

</details>

## FAQ

**What is FriesCraft?**
A free 3D physics stacking game that runs in the browser. You build towers from French fries, nuggets and patties and keep them balanced. The whole game is one `index.html` built with Three.js and cannon-es, with no install, build step or account.

**How do I clear the tower challenge?**
Stack a limited number of fries past the target line and keep the tower standing for five seconds. Harder tiers lower the friction and add random wind gusts, so wide bases win and top-heavy towers fall.

**Can I play without installing anything?**
Yes. [Play it in your browser](https://yuzhang-zhong.github.io/mcd-fries-architect/play/). To run your own copy, see [Run locally](#run-locally).

**Does it work offline?**
Not on the first load. It fetches Three.js and cannon-es from jsDelivr. Personal bests stay in your browser's local storage.

**Is it an official McDonald's game?**
No. It is an independent entry to a McDonald's programmer-day creative contest. See [Inspiration and disclaimer](#inspiration-and-disclaimer).

## Inspiration and disclaimer

Inspired by McDonald's Argentina's "Jugá con la comida" triceratops tutorial and community fry-building creations such as 麦当龙. The gallery keeps triceratops, 麦当龙, turtle, and hairy-crab designs alongside original rocket, octopus, cactus, birthday-cake, snowman, crown, golden-arches M, and heart presets.

This project was developed independently for a contest and has no official brand affiliation or endorsement. Check official channels for live menu items, prices, and availability; nothing here is medical or nutritional advice. The original [contest declaration](CONTEST_DECLARATION.md) remains unchanged.

Built with AI: most of the game code was written with Claude Code. Later updates, such as the English README and the in-game language switch, were made with GitHub Copilot's coding agent and Claude; the [commit history](https://github.com/yuzhang-zhong/mcd-fries-architect/commits/main) shows each one.

<a id="languages"></a>
## More languages

These pages are documentation entry points; the game UI itself supports Chinese and English.

[简体中文](README.zh-CN.md) · [Español](i18n/README.es.md) · [日本語](i18n/README.ja.md) · [한국어](i18n/README.ko.md) · [Français](i18n/README.fr.md) · [Deutsch](i18n/README.de.md) · [Português](i18n/README.pt.md) · [Русский](i18n/README.ru.md) · [العربية](i18n/README.ar.md) · [हिन्दी](i18n/README.hi.md)

## Related projects

- [Pixel Banban](https://github.com/yuzhang-zhong/banban-desktop-releases): A quiet pixel-art calico cat desktop pet for Windows who strolls, plays with toys, and unlocks everyday stories.
- [Dream of the Red Chamber Emotional Landscape](https://github.com/yuzhang-zhong/Dream-of-the-Red-Chamber-Emotional-Map): Reread *Dream of the Red Chamber* through Grand View Garden's spaces, moods, and character paths across all 120 chapters.
- [Passage of Meaning (词渡)](https://github.com/yuzhang-zhong/passage-of-meaning): Trace how Chinese words shifted across centuries through dated citations and textbook essays.
- [liuzi-kitchen](https://github.com/yuzhang-zhong/liuzi-kitchen): Bilingual cooking, grocery budget, and food-safety guide for students living abroad.

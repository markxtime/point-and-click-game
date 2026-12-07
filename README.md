[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/markxtime/point-and-click-game/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/markxtime/point-and-click-game/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

# The Twelve O'Clock Letter

一款完整原创的点按冒险游戏：你是小信使 Pip，雨夜来到钟表匠 Alder 的作坊。
午夜邮船靠大座钟的十二下报时出发，可钟停在了 11:47，上弦钥匙挂在高处够不着，
而作坊的猫 Marmalade 正把它当玩具。

桌面 Chrome 打开 `game/index.html` 即可离线游玩，零网络请求，
全部画面与音效都是手写代码画出来的（vanilla JS + Canvas + WebAudio），不用任何外部库。

## 玩法

- **点按行走**：点房间里的东西，Pip 会走过去再动手；鼠标悬停时光标旁会直接写明
  这一点的动作（"Talk to Mr. Alder"、"Wind the Clock with the Winding Key"），不用猜。
- **故事驱动的谜题**：开饼干罐 → 拿鱼饼干 → 喂猫 → 猫把钥匙拨下地板 → 捡钥匙 →
  给大座钟上弦 → 十二点钟声响起、邮船灯亮 → 把密封信交给 Alder。
  每一步都有合乎故事的理由，不是"把所有东西互相组合一遍"。
- **会记事的 NPC**：Alder 的台词随你的进度变化——没见过钥匙时他讲钥匙在哪，
  猫吃上饼干后他催你快捡钥匙，钟响之后他等着收信。
- **错误的组合也有回答**：没上弦就递信，他会说"船可不会等一座停了的钟"；
  怀表、钥匙、饼干用错地方，各有一句自己的台词。
- **胜利**：信赶上邮船，按用时与点击数结算，可重玩。

## 操作

| 鼠标 / 键盘 | 作用 |
| --- | --- |
| 点击房间里的东西 | 走过去并使用 / 查看 / 交谈 |
| 点击空地板 | 走到那里 |
| 点击物品栏里的物品 | 拿起它；再点一次放下 |
| 拿起物品后点击东西 | 把物品用在那东西上 |
| 点击对话条 | 听下一句 |
| M | 静音，Esc 放下手里的物品 |

## 文件结构

```
main.ts            make.fun 入口：复制 game/ 与 screenshots/ 到输出目录并生成 dossier.json
serve.ts           本地静态服务器（node serve.ts，打开 http://localhost:8080）
shots.json         截图与 ?scene= 预设的对应关系
game/
  index.html       页面壳：canvas + 脚本引入，无外部引用
  src/config.js    画布尺寸、配色、热点位置
  src/state.js     游戏状态、物品栏、物品目录
  src/art.js       全部画面：作坊、雨窗、座钟、茶壶、猫、Alder（程序化绘制）
  src/player.js    Pip 的行走与绘制
  src/hotspots.js  热点定义、命中检测、光标动作标签
  src/dialogue.js  全部台词、Alder 的"记忆"
  src/puzzles.js   谜题链：开罐、喂猫、捡钥匙、上弦、送信
  src/inventory.js 物品栏模型与绘制
  src/input.js     鼠标/键盘、点按行走、对话推进
  src/audio.js     WebAudio 程序化音效（无音频文件）
  src/render.js    每一帧：房间、人物、热点光晕、对话条、物品栏、覆盖画面
  src/scenes.js    截图预设（?scene=，用同一套游戏逻辑摆出真实状态）
  src/main.js      启动与主循环
screenshots/      真实运行游戏截取的画面（见下）
vendor/           官方 kit 文件 makefun-game.ts 的位置（随 kit 提供）
```

## 本地运行

```bash
# 直接用浏览器打开（离线可玩）
node serve.ts            # 打开 http://localhost:8080
# 或：python3 -m http.server --directory game 8000
```

截图场景（调试用，`?scene=` 只是用同一套游戏逻辑摆出真实状态）：

- `game/index.html?scene=play` —— 游玩中：Alder 的开场白、Pip 站在座钟旁
- `game/index.html?scene=cat` —— 谜题转折：猫吃饼干、钥匙掉在地板上
- `game/index.html?scene=finale` —— 胜利：十二点钟声、信赶上邮船
- `game/index.html?scene=title` —— 标题画面
- `game/index.html`（无参数）—— 标题画面

## 提交入口

```bash
node main.ts
# 本地验证：MAKEFUN_OUTPUT_DIR=/tmp/pnc-out node main.ts
```

`main.ts` 只用 Node 标准库，把 `game/` 与 `screenshots/` 复制到输出目录，
再调用 `vendor/makefun-game.ts` 的 `buildDossier` 写出 `dossier.json`。

## 截图

`screenshots/` 里的 4 张图全部由 headless Chrome 真实运行游戏代码截取，
未经过编辑或合成：

- `01-cover.jpg` —— 游玩中（封面）：彩绘作坊、Pip 与 Alder、热点标签、对话、物品栏两件物品
- `02-cat.jpg` —— 猫把钥匙拨下地板
- `03-finale.jpg` —— 胜利画面
- `04-title.jpg` —— 标题画面

## License

MIT，见 [LICENSE](LICENSE)。

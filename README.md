# 🎮 闪闪乐园 Twinkle Park

给孩子的免费网页小游戏合集：https://games.toolkitpal.com/

## 目录结构
- `index.html`：门户首页（中英文切换）
- `games.js`：游戏列表，加新游戏改这里
- `vercel.json`：把 `/游戏名/` 转发到各游戏自己的仓库（GitHub Pages）
- `assets/`：封面图、图标

## 加一个新游戏（3 步）
1. 新游戏单独建一个 GitHub 仓库并开启 GitHub Pages，例如 `apollo2099/new-game`。
   游戏里的图片、脚本都用**相对路径**（`assets/xx.png`，不要用 `/assets/xx.png`）。
2. 在 `vercel.json` 里照着 bunny-catcher 加 3 条规则（1 条 redirect、2 条 rewrite），把 `bunny-catcher` 换成新游戏名。
3. 在 `games.js` 的 `GAMES` 里复制一项，改链接、封面和中英文介绍；封面放进 `assets/`。
推送后 Vercel 自动更新。

## 现有游戏
| 游戏 | 网址 | 源码仓库 |
|---|---|---|
| 🐰 抓兔子大作战 | https://games.toolkitpal.com/bunny-catcher/ | https://github.com/apollo2099/bunny-catcher |
| 🃏 兔兔记忆翻牌 | https://games.toolkitpal.com/bunny-memory/ | 本仓库 `bunny-memory/` 文件夹（直接放在门户仓库里，不需要转发规则） |
| 🧩 兔兔回家迷宫 | https://games.toolkitpal.com/bunny-maze/ | 本仓库 `bunny-maze/` 文件夹 |
| 🔗 兔兔连连看 | https://games.toolkitpal.com/bunny-link/ | 本仓库 `bunny-link/` 文件夹 |
| 🌻 花园保卫战 | https://games.toolkitpal.com/garden-guard/ | 本仓库 `garden-guard/` 文件夹 |
| 🍉 水果消消乐 | https://games.toolkitpal.com/fruit-pop/ | 本仓库 `fruit-pop/` 文件夹 |
| 🔢 兔兔合合乐 | https://games.toolkitpal.com/bunny-merge/ | 本仓库 `bunny-merge/` 文件夹 |
| 🥕 兔兔搬运队 | https://games.toolkitpal.com/bunny-carry/ | 本仓库 `bunny-carry/` 文件夹 |
| 🔍 找不同 | https://games.toolkitpal.com/spot-the-difference/ | 本仓库 `spot-the-difference/` 文件夹 |
| 🎨 儿童涂色 | https://games.toolkitpal.com/coloring/ | 本仓库 `coloring/` 文件夹 |
| 🐇 兔子跑酷 | https://games.toolkitpal.com/bunny-run/ | 本仓库 `bunny-run/` 文件夹 |
| ➕ 兔兔口算 | https://games.toolkitpal.com/bunny-math/ | 本仓库 `bunny-math/` 文件夹 |
| 🖼️ 儿童拼图 | https://games.toolkitpal.com/jigsaw/ | 本仓库 `jigsaw/` 文件夹 |
| 🔨 打地鼠 | https://games.toolkitpal.com/whack-a-bunny/ | 本仓库 `whack-a-bunny/` 文件夹 |

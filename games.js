/* =========================================================
   游戏列表：以后加新游戏，只要在 GAMES 里复制一项改一改
   ---------------------------------------------------------
   play    "开始玩"按钮链接（{lang} 会自动换成 zh 或 en）
   home    "了解更多"按钮链接（可不填，可以按语言分开写）
   cover   封面图（建议 1200x630），icon 小图标（正方形）
   status  'live' 已上线 · 'soon' 制作中（按钮变灰）
   isNew   true 时封面显示 NEW 角标
   新游戏还要在 vercel.json 里加一条转发规则，见 README.md
   ========================================================= */
window.SITE = {
  zh: { name: '闪闪乐园', slogan: '给孩子的免费小游戏 · 无广告 · 打开就能玩' },
  en: { name: 'Twinkle Park', slogan: 'Free little games for kids · No ads · Play in your browser' }
};

window.GAMES = [
  {
    id: 'bunny-maze',
    play: '/bunny-maze/play.html?lang={lang}',
    home: { zh: '/bunny-maze/', en: '/bunny-maze/en.html' },
    cover: 'assets/bunny-maze.jpg',
    cover_en: 'assets/bunny-maze-en.jpg',
    icon: 'assets/bunny-maze-icon.png',
    status: 'live',
    isNew: true,
    ages: '4–10',
    players: '1',
    zh: { title: '兔兔回家迷宫', desc: '带迷路的小兔子穿过树篱迷宫回家！路上捡胡萝卜、找钥匙开栅栏，还有夜晚迷雾关卡和每日迷宫，锻炼空间感。', tags: ['益智', '迷宫', '每日挑战'] },
    en: { title: 'Bunny Maze', desc: 'Guide a lost bunny home through hedge mazes! Collect carrots, find keys to open gates, explore foggy night levels and a daily maze.', tags: ['Puzzle', 'Maze', 'Daily Challenge'] }
  },
  {
    id: 'bunny-memory',
    play: '/bunny-memory/play.html?lang={lang}',
    home: { zh: '/bunny-memory/', en: '/bunny-memory/en.html' },
    cover: 'assets/bunny-memory.jpg',
    cover_en: 'assets/bunny-memory-en.jpg',
    icon: 'assets/bunny-memory-icon.png',
    status: 'live',
    isNew: false,
    ages: '3–10',
    players: '1',
    zh: { title: '兔兔记忆翻牌', desc: '翻开两张一样的兔兔牌就能消掉！12 个关卡从 2×2 到 6×6，还有每日挑战和兔兔图鉴，锻炼记忆力和专注力。', tags: ['益智', '记忆力', '每日挑战'] },
    en: { title: 'Bunny Memory', desc: 'Flip two matching bunny cards to clear them! 12 levels from 2×2 to 6×6, a daily challenge and a bunny book. Great for memory and focus.', tags: ['Puzzle', 'Memory', 'Daily Challenge'] }
  },
  {
    id: 'bunny-catcher',
    play: '/bunny-catcher/play.html?lang={lang}',
    home: { zh: '/bunny-catcher/', en: '/bunny-catcher/en.html' },
    cover: 'assets/bunny-catcher.jpg',
    cover_en: 'assets/bunny-catcher-en.jpg',
    icon: 'assets/bunny-catcher-icon.png',
    status: 'live',
    isNew: false,
    ages: '3–12',
    players: '1–2',
    zh: { title: '抓兔子大作战', desc: '当上兔兔救助站的救兔队长，抓回森林里的流浪兔，帮它们找到温暖的新家。21 种萌兔、天气昼夜、兔王挑战。', tags: ['救助经营', '收集', '双人同屏'] },
    en: { title: 'Bunny Catcher', desc: 'Become the captain of the Bunny Rescue Station: catch lost bunnies and find them loving homes. 21 breeds, weather, a Bunny King challenge.', tags: ['Rescue & Manage', 'Collecting', '2 Players'] }
  }
];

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
  zh: { name: '小小游戏乐园', slogan: '给孩子的免费小游戏 · 无广告 · 打开就能玩' },
  en: { name: 'Tiny Play Park', slogan: 'Free little games for kids · No ads · Play in your browser' }
};

window.GAMES = [
  {
    id: 'bunny-catcher',
    play: '/bunny-catcher/play.html?lang={lang}',
    home: { zh: '/bunny-catcher/', en: '/bunny-catcher/en.html' },
    cover: 'assets/bunny-catcher.jpg',
    icon: 'assets/bunny-catcher-icon.png',
    status: 'live',
    isNew: true,
    ages: '3–12',
    players: '1–2',
    zh: { title: '抓兔子大作战', desc: '当上兔兔救助站的救兔队长，抓回森林里的流浪兔，帮它们找到温暖的新家。21 种萌兔、天气昼夜、兔王挑战。', tags: ['救助经营', '收集', '双人同屏'] },
    en: { title: 'Bunny Catcher', desc: 'Become the captain of the Bunny Rescue Station: catch lost bunnies and find them loving homes. 21 breeds, weather, a Bunny King challenge.', tags: ['Rescue & Manage', 'Collecting', '2 Players'] }
  },
  {
    id: 'next-game',
    status: 'soon',
    zh: { title: '新游戏制作中…', desc: '下一个好玩的小游戏正在路上，敬请期待！', tags: ['敬请期待'] },
    en: { title: 'New game coming…', desc: 'The next fun little game is on its way. Stay tuned!', tags: ['Coming soon'] }
  }
];

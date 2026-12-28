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
    home: { zh: '/bunny-maze/zh.html', en: '/bunny-maze/' },
    cover: 'assets/bunny-maze.jpg',
    cover_en: 'assets/bunny-maze-en.jpg',
    icon: 'assets/bunny-maze-icon.png',
    status: 'live',
    isNew: false,
    ages: '4–10',
    players: '1',
    zh: { title: '兔兔回家迷宫', desc: '带迷路的小兔子穿过树篱迷宫回家！路上捡胡萝卜、找钥匙开栅栏，还有夜晚迷雾关卡和每日迷宫，锻炼空间感。', tags: ['益智', '迷宫', '每日挑战'] },
    en: { title: 'Bunny Maze', desc: 'Guide a lost bunny home through hedge mazes! Collect carrots, find keys to open gates, explore foggy night levels and a daily maze.', tags: ['Puzzle', 'Maze', 'Daily Challenge'] }
  },
  {
    id: 'bunny-memory',
    play: '/bunny-memory/play.html?lang={lang}',
    home: { zh: '/bunny-memory/zh.html', en: '/bunny-memory/' },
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
    home: { zh: '/bunny-catcher/zh.html', en: '/bunny-catcher/' },
    cover: 'assets/bunny-catcher.jpg',
    cover_en: 'assets/bunny-catcher-en.jpg',
    icon: 'assets/bunny-catcher-icon.png',
    status: 'live',
    isNew: false,
    ages: '3–12',
    players: '1–2',
    zh: { title: '抓兔子大作战', desc: '当上兔兔救助站的救兔队长，抓回森林里的流浪兔，帮它们找到温暖的新家。21 种萌兔、天气昼夜、兔王挑战。', tags: ['救助经营', '收集', '双人同屏'] },
    en: { title: 'Bunny Catcher', desc: 'Become the captain of the Bunny Rescue Station: catch lost bunnies and find them loving homes. 21 breeds, weather, a Bunny King challenge.', tags: ['Rescue & Manage', 'Collecting', '2 Players'] }
  },
  {
    id: 'garden-guard',
    play: '/garden-guard/play.html?lang={lang}',
    home: { zh: '/garden-guard/zh.html', en: '/garden-guard/' },
    cover: 'assets/garden-guard.jpg',
    cover_en: 'assets/garden-guard-en.jpg',
    icon: 'assets/garden-guard-icon.png',
    status: 'live',
    isNew: true,
    ages: '5–12',
    players: '1',
    zh: { title: '花园保卫战', desc: '虫虫要来偷吃草莓啦！建造 6 种防御塔守住花园，16 块花园、6 种场景、下雨技能和无尽模式，锻炼规划和策略。', tags: ['策略', '塔防', '无尽模式']} ,
    en: {'title': 'Garden Guard', 'desc': 'The bugs are coming for the strawberries! Build 6 kinds of towers across 16 gardens and 6 scenes, with a rain skill and Endless Mode.', 'tags': ['Strategy', 'Tower Defense', 'Endless Mode']}
  },
  {
    id: 'bunny-link',
    play: '/bunny-link/play.html?lang={lang}',
    home: { zh: '/bunny-link/zh.html', en: '/bunny-link/' },
    cover: 'assets/bunny-link.jpg',
    cover_en: 'assets/bunny-link-en.jpg',
    icon: 'assets/bunny-link-icon.png',
    status: 'live',
    isNew: true,
    ages: '3–10',
    players: '1',
    zh: { title: '兔兔连连看', desc: '找到两张一样的兔兔牌，能用最多拐两个弯的线连上就消掉！15 关从 6 对牌开始，有提示、自动洗牌、每日挑战和兔兔图鉴。', tags: ['益智', '连连看', '每日挑战'] },
    en: { title: 'Bunny Link', desc: 'Find two matching bunny tiles and link them with a line of up to two turns to pop them! 15 levels from just 6 pairs, with hints, shuffles, a daily challenge and a bunny book.', tags: ['Puzzle', 'Matching', 'Daily Challenge'] }
  },
  {
    id: 'fruit-pop',
    play: '/fruit-pop/play.html?lang={lang}',
    home: { zh: '/fruit-pop/zh.html', en: '/fruit-pop/' },
    cover: 'assets/fruit-pop.jpg',
    cover_en: 'assets/fruit-pop-en.jpg',
    icon: 'assets/fruit-pop-icon.png',
    status: 'live',
    isNew: true,
    ages: '4–10',
    players: '1',
    zh: { title: '水果消消乐', desc: '三个一样的水果连成一排就消掉！连 4 变条纹、L/T 形变炸弹、连 5 变彩虹球。15 关加轻松模式，有提示、自动洗牌。', tags: ['益智', '三消', '轻松模式'] },
    en: { title: 'Fruit Pop', desc: 'Line up three matching fruits to pop them! Match 4 for stripes, L/T for bombs, 5 for a rainbow. 15 levels plus Relax mode, with hints and auto-shuffle.', tags: ['Puzzle', 'Match 3', 'Relax Mode'] }
  },
  {
    id: 'bunny-merge',
    play: '/bunny-merge/play.html?lang={lang}',
    home: { zh: '/bunny-merge/zh.html', en: '/bunny-merge/' },
    cover: 'assets/bunny-merge.jpg',
    cover_en: 'assets/bunny-merge-en.jpg',
    icon: 'assets/bunny-merge-icon.png',
    status: 'live',
    isNew: true,
    ages: '5–12',
    players: '1',
    zh: { title: '兔兔合合乐', desc: '儿童版 2048：滑一滑，把两个一样的推到一起合成更高级的兔兔，从胡萝卜种子一路合成到兔兔王冠！11 个角色图鉴、撤销 3 次、3 种棋盘。', tags: ['益智', '合成', '2048'] },
    en: { title: 'Bunny Merge', desc: 'A kids version of 2048: slide to merge matching tiles, from a carrot seed up to the Bunny Crown! 11 characters, 3 undos and 3 board sizes.', tags: ['Puzzle', 'Merge', '2048'] }
  }
];

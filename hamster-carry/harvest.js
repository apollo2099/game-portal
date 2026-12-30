// Gameplay art is shared by the English and Chinese pages.
const harvestArt = (() => {
  const images = {};
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const sources = {
    cream: '../assets/friends/players/cream.webp',
    honey: '../assets/friends/players/honey.webp',
    carrot: '../assets/friends/carrot.webp',
    meadow: '../assets/friends/park/meadow.webp',
    empty: 'art/empty.webp',
    full: 'art/full.webp',
    royal: 'art/royal.webp',
    'cream-load': 'art/cream-load.webp',
    'honey-load': 'art/honey-load.webp'
  };
  for (const player of ['cream','honey']) {
    sources[player + '-rest'] = 'art/poses/' + player + '-rest.webp';
    sources[player + '-jump'] = 'art/poses/' + player + '-jump.webp';
  }
  for (const [name, src] of Object.entries(sources)) {
    const image = new Image();
    image.onload = () => { images[name] = image; };
    image.src = src;
  }

  function sprite(ctx, name, width, fallback) {
    const image = images[name];
    if (!image) {
      // Keep the field playable while artwork is downloading.
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = Math.round(width * .68) + 'px sans-serif';
      ctx.fillText(fallback, 0, 0);
      return;
    }
    const height = width * image.height / image.width;
    ctx.drawImage(image, -width / 2, -height / 2, width, height);
  }

  function shadow(ctx, x, y, radius) {
    ctx.fillStyle = 'rgba(75,67,24,.21)';
    ctx.beginPath();
    ctx.ellipse(x, y, radius, radius * .26, 0, 0, 2 * Math.PI);
    ctx.fill();
  }

  function field(ctx, width, height) {
    if (!images.meadow) {
      ctx.fillStyle = '#b8df78';
      ctx.fillRect(0, 0, width, height);
      return;
    }
    ctx.save();
    // Rotate the border on portrait phones so flowers keep their proportions.
    if (height > width) {
      ctx.translate(width, 0);
      ctx.rotate(Math.PI / 2);
      ctx.drawImage(images.meadow, 0, 0, height, width);
    } else {
      ctx.drawImage(images.meadow, 0, 0, width, height);
    }
    ctx.restore();
  }

  function basket(ctx, game, scale) {
    const pulse = reduced.matches ? 0 : Math.sin(Math.PI * game.delivery / .36);
    const width = 106 * scale * (1 + .12 * pulse);
    ctx.save();
    ctx.translate(game.bx, game.by);
    shadow(ctx, 0, width * .32, width * .5);
    ctx.translate(0, -width * .16);
    sprite(ctx, game.got ? 'full' : 'empty', width, '🧺');
    ctx.restore();
  }

  function carrot(ctx, item, time, scale, royal) {
    const wave = reduced.matches ? 0 : Math.sin(time * 3 + item.ph);
    const width = (royal ? 100 : 47) * scale;
    ctx.save();
    ctx.translate(item.x, item.y);
    shadow(ctx, 0, width * .32, width * .38);
    ctx.translate(0, wave * 2);
    if (royal) {
      ctx.shadowColor = '#fff09c';
      ctx.shadowBlur = 12 + wave * 4;
    } else {
      ctx.rotate(-.77 + Math.sin(item.ph) * .28 + wave * .05);
    }
    sprite(ctx, royal ? 'royal' : 'carrot', width, '🥕');
    ctx.restore();
  }

  function team(ctx, players, time, scale, joint, capacity, translate) {
    const [a, b] = players;
    const gap = Math.abs(a.x - b.x);
    const close = gap < 72 && Math.abs(a.y - b.y) < 55;
    const middle = Math.max(70, Math.min(ctx.canvas.clientWidth - 70, (a.x + b.x) / 2));
    for (const p of players) {
      // Separate the labels when both children stand on the same target.
      const side = (p === a) === (a.x <= b.x) ? -1 : 1;
      const labelX = close ? middle + side * 36 : p.x;
      const facing = joint ? -side : p.face;
      hamster(ctx, p, labelX, facing, time, scale, joint, capacity, translate);
    }
  }

  function hamster(ctx, p, labelX, facing, time, scale, joint, capacity, translate) {
    const stride = p.moving && !reduced.matches ? Math.sin(p.step) : 0;
    const hop = reduced.matches ? 0 : Math.abs(stride) * 6 + Math.sin(p.pickup * Math.PI / .32) * 10;
    const breath = reduced.matches ? 0 : Math.sin(time * 3 + p.id) * .018;
    const loaded = p.carry > 0 && !joint;
    let key = p.spr + '-rest';
    if (loaded) {
      key = p.spr + '-load';
    } else if (p.cheer > 0 && !reduced.matches) {
      key = p.spr + '-jump';
    } else if (p.moving && (reduced.matches || stride > -.35)) {
      key = p.spr;
    }
    if (!images[key]) key = p.spr;
    const height = 90 * scale;
    const width = images[key] ? height * images[key].width / images[key].height : height * .8;
    ctx.save();
    ctx.translate(p.x, p.y);
    shadow(ctx, 0, height * .36, width * .39);
    ctx.save();
    ctx.translate(0, height * .36 - hop - (reduced.matches ? 0 : 12 * Math.sin(Math.PI * p.cheer / .48)));
    ctx.scale(facing * (1 - breath), 1 + breath);
    ctx.rotate(.09 * stride);
    ctx.translate(0, -height / 2);
    sprite(ctx, key, width, '🐹');
    ctx.restore();

    const full = p.carry === capacity;
    const label = translate(p.tag) + '  ' + p.carry + '/' + capacity;
    const left = Math.max(2, Math.min(labelX - 32, ctx.canvas.clientWidth - 66)) - p.x;
    const top = -height * .64 - 34;
    ctx.fillStyle = full ? '#b65509' : p.id ? '#236db3' : '#c73e79';
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(left, top, 64, 22, 11);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.textAlign = 'center';
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText(label, left + 32, top + 16);
    ctx.restore();
  }

  function together(ctx, players, scale, time) {
    const [a, b] = players;
    const width = 113 * scale;
    const centerX = (a.x + b.x) / 2;
    const centerY = (a.y + b.y) / 2;
    const x = Math.max(width / 2, Math.min(ctx.canvas.clientWidth - width / 2, centerX));
    const y = Math.min(ctx.canvas.clientHeight - width * .31, centerY + 14 * scale);
    ctx.save();
    // The straps keep both players visibly attached even when walking in different directions.
    ctx.strokeStyle = '#99501e';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (const p of players) {
      ctx.moveTo(p.x, p.y + 4);
      ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.translate(x, y);
    if (!reduced.matches) ctx.rotate(.045 * Math.sin(time * 5));
    sprite(ctx, 'royal', width, '🥕');
    ctx.restore();
  }

  return {field, basket, carrot, team, together};
})();

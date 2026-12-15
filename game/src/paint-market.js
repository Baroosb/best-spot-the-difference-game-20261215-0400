// Scene 2 — Night Market: lantern strings, two stalls, rooftops and a cobbled lane.
import { seeded, grad, circle, ellipse, rect, roundRect, poly, line, star, lantern } from './paint-kit.js';

export function paintMarket(ctx, diffs) {
  const rnd = seeded(90210);
  rect(ctx, 0, 0, 560, 420, grad(ctx, 0, 0, 0, 420, [[0, '#141a3e'], [0.55, '#2a2456'], [1, '#3d2a52']]));
  for (let i = 0; i < 90; i++) circle(ctx, rnd() * 560, rnd() * 190, rnd() * 1.7 + 0.5, `rgba(255,246,214,${0.35 + rnd() * 0.6})`);
  // moon (the twin adds a bright star beside it)
  circle(ctx, 494, 56, 34, 'rgba(255,232,160,.18)');
  circle(ctx, 494, 56, 24, '#ffe89a');
  circle(ctx, 484, 48, 20, '#1c2148');
  if (diffs.has('moonstar')) star(ctx, 448, 84, 11, '#ffd66e');

  // rooftops & buildings
  const building = (x, y, w, h, wall, roof) => {
    rect(ctx, x, y, w, h, wall);
    poly(ctx, [[x - 8, y], [x + w + 8, y], [x + w - 14, y - 26], [x + 14, y - 26]], roof);
    for (let i = 0; i < 5; i++) line(ctx, x + 6 + i * (w / 5), y - 4, x + 14 + i * (w / 5), y - 24, 'rgba(0,0,0,.25)', 2);
  };
  building(6, 128, 128, 190, '#4a3560', '#2c2145');
  building(150, 104, 118, 214, '#5a3d5e', '#33254d');
  building(408, 118, 142, 200, '#46325c', '#2c2145');
  const litWin = (x, y, w = 18, h = 24) => { rect(ctx, x, y, w, h, '#ffd66e'); line(ctx, x + w / 2, y, x + w / 2, y + h, '#8a5a2b', 2); line(ctx, x, y + h / 2, x + w, y + h / 2, '#8a5a2b', 2); };
  litWin(28, 152); litWin(78, 152); litWin(28, 206); rect(ctx, 78, 206, 18, 24, '#241c40');
  litWin(176, 132); rect(ctx, 222, 132, 18, 24, '#241c40'); litWin(200, 182);
  litWin(436, 146); litWin(492, 146); rect(ctx, 436, 200, 18, 24, '#241c40');
  // window-box flowers (twin: pink instead of red)
  rect(ctx, 488, 232, 30, 9, '#6b4630');
  const flower = diffs.has('flowers') ? '#ff9fd6' : '#ff5c5c';
  [493, 503, 513].forEach((x) => { circle(ctx, x, 228, 5, flower); circle(ctx, x, 228, 2, '#ffe89a'); });
  litWin(494, 206, 18, 24);
  // cat on the middle roof
  ellipse(ctx, 232, 84, 16, 9, '#191426'); circle(ctx, 246, 76, 8, '#191426');
  poly(ctx, [[240, 70], [242, 61], [247, 69]], '#191426'); poly(ctx, [[248, 69], [253, 61], [254, 70]], '#191426');
  circle(ctx, 244, 75, 1.6, '#ffd66e'); circle(ctx, 250, 75, 1.6, '#ffd66e');
  ctx.beginPath(); ctx.arc(218, 80, 11, Math.PI * 0.5, Math.PI * 1.6); ctx.strokeStyle = '#191426'; ctx.lineWidth = 4; ctx.stroke();

  // lantern strings across the lane
  const stringLights = (y0, sag, bulbs, skipIndex = -1) => {
    ctx.beginPath(); ctx.moveTo(-6, y0);
    ctx.quadraticCurveTo(280, y0 + sag * 2, 566, y0 - 8);
    ctx.strokeStyle = 'rgba(20,14,34,.9)'; ctx.lineWidth = 2; ctx.stroke();
    bulbs.forEach(([x, color], i) => {
      if (i === skipIndex) return;
      const t = (x + 6) / 572, y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (y0 + sag * 2) + t * t * (y0 - 8);
      line(ctx, x, y, x, y + 8, '#191426', 1.6);
      lantern(ctx, x, y + 20, 10, 'rgba(255,190,90,.16)', color);
    });
  };
  stringLights(66, 34, [[70, '#ff6b6b'], [140, diffs.has('lantern') ? '#2ee6c8' : '#ffb84d'], [212, '#ff8fab'], [286, '#ffd66e'], [358, '#ff6b6b'], [430, '#ffb84d']]);
  stringLights(128, 26, [[96, '#ffd66e'], [176, '#ff8fab'], [252, '#ffb84d'], [330, '#2ee6c8'], [404, '#ff6b6b'], [478, '#ffd66e']],
    diffs.has('bulb') ? 2 : -1); // one lantern missing on the twin

  // hanging shop sign (twin: round instead of square)
  line(ctx, 300, 150, 300, 164, '#191426', 3);
  if (diffs.has('sign')) { circle(ctx, 300, 182, 17, '#0d7a66'); star(ctx, 300, 182, 9, '#ffe89a'); }
  else { roundRect(ctx, 284, 164, 32, 34, 5, '#0d7a66'); star(ctx, 300, 181, 9, '#ffe89a'); }

  // cobbled lane
  poly(ctx, [[0, 420], [0, 336], [560, 336], [560, 420]], '#33284d');
  for (let i = 0; i < 70; i++) {
    const x = rnd() * 560, y = 342 + rnd() * 72;
    ellipse(ctx, x, y, 13 + rnd() * 16, 5 + rnd() * 4, `rgba(255,220,170,${0.05 + rnd() * 0.09})`);
  }
  ellipse(ctx, 280, 392, 190, 20, 'rgba(255,190,90,.10)');

  // left stall — fruit
  const stall = (x, awningA, awningB) => {
    rect(ctx, x, 268, 168, 12, '#6b4630');
    rect(ctx, x + 8, 280, 10, 62, '#54382a'); rect(ctx, x + 150, 280, 10, 62, '#54382a');
    for (let i = 0; i < 6; i++) poly(ctx, [[x - 8 + i * 31, 224], [x + 23 + i * 31, 224], [x + 17 + i * 31, 196], [x - 2 + i * 31, 196]], i % 2 ? awningB : awningA);
    for (let i = 0; i < 6; i++) circle(ctx, x + 8 + i * 31, 226, 8, i % 2 ? awningB : awningA);
    line(ctx, x + 4, 224, x + 4, 268, '#54382a', 5); line(ctx, x + 164, 224, x + 164, 268, '#54382a', 5);
  };
  stall(22, diffs.has('awning') ? '#2e7fd6' : '#d94f3d', '#f7ead2');
  const fruitPile = (x, y, color, leaf) => {
    [[0, 0], [17, 0], [34, 0], [8, -14], [25, -14], [17, -27]].forEach(([dx, dy]) => {
      circle(ctx, x + dx, y + dy, 10, color); ellipse(ctx, x + dx + 4, y + dy - 9, 5, 3, leaf, -0.5);
    });
    poly(ctx, [[x - 16, y + 8], [x + 52, y + 8], [x + 44, y + 24], [x - 8, y + 24]], '#8a6544');
  };
  fruitPile(58, 250, diffs.has('fruit') ? '#7ac74f' : '#ff9f43', '#2f7a3d'); // oranges → green apples
  fruitPile(126, 250, '#d94f6b', '#2f7a3d');
  // vendor behind the fruit stall
  circle(ctx, 104, 238, 13, '#f2c49b');
  poly(ctx, [[88, 232], [120, 232], [104, 214]], '#ffc94d');
  roundRect(ctx, 90, 250, 28, 22, 6, '#2e7fd6');

  // right stall — jars & vases
  stall(372, '#0d7a66', '#f7ead2');
  const jar = (x, y, body, lid) => {
    roundRect(ctx, x, y, 26, 34, 8, body);
    rect(ctx, x + 4, y - 7, 18, 8, lid);
    ellipse(ctx, x + 8, y + 12, 4, 9, 'rgba(255,255,255,.35)');
  };
  jar(392, 238, '#b8578a', '#ffd66e');
  jar(428, 232, diffs.has('jar') ? '#2e7fd6' : '#e07840', '#7a4a2b'); // tall jar changes colour
  jar(464, 240, '#5a8f5a', '#ffd66e');
  jar(500, 236, '#7a6fd0', '#f7ead2');
  circle(ctx, 470, 238, 12, '#c98a5e');
  poly(ctx, [[455, 232], [485, 232], [470, 216]], '#ff8fab');
  roundRect(ctx, 457, 249, 26, 21, 6, '#d94f3d');

  // banner flags between stalls (twin: middle flag turns purple)
  line(ctx, 196, 252, 368, 252, '#191426', 2);
  const flagColors = ['#ff6b6b', '#ffd66e', diffs.has('banner') ? '#9b5de5' : '#2ee6c8', '#ff8fab', '#ffb84d'];
  flagColors.forEach((c, i) => poly(ctx, [[208 + i * 34, 252], [234 + i * 34, 252], [221 + i * 34, 276]], c));

  // shoppers in the lane
  const shopper = (x, y, coat, hat) => {
    roundRect(ctx, x - 13, y, 26, 42, 10, coat);
    circle(ctx, x, y - 12, 11, '#f2c49b');
    ellipse(ctx, x, y - 20, 15, 5, hat);
    rect(ctx, x - 8, y + 40, 6, 18, '#2c2145'); rect(ctx, x + 3, y + 40, 6, 18, '#2c2145');
    roundRect(ctx, x + 14, y + 16, 16, 20, 3, '#c99a5e');
  };
  shopper(258, 322, '#d94f6b', '#ffd66e');
  shopper(322, 330, '#2e7fd6', '#f7ead2');
  // basket of bread (missing on the twin)
  if (!diffs.has('basket')) {
    poly(ctx, [[282, 386], [322, 386], [314, 406], [290, 406]], '#a87c52');
    ellipse(ctx, 294, 382, 11, 7, '#e8b06a', -0.3); ellipse(ctx, 308, 380, 11, 7, '#d99a4e', 0.3);
    line(ctx, 286, 386, 302, 368, '#8a6544', 3); line(ctx, 318, 386, 302, 368, '#8a6544', 3);
  }
  // paper lanterns on poles flanking the lane
  for (const x of [206, 356]) {
    line(ctx, x, 404, x, 300, '#241c40', 5);
    lantern(ctx, x, 288, 13, 'rgba(255,190,90,.20)', '#ff8a5c');
  }
}

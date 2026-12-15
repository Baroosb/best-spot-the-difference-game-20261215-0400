// Scene 1 — Harbor Dawn: sunrise over a fishing harbor, lighthouse, boats and a pier.
// `diffs` is the set of difference ids active in this panel (empty for the original).
import { seeded, grad, circle, ellipse, rect, roundRect, poly, line, cloud, bird } from './paint-kit.js';

export function paintHarbor(ctx, diffs) {
  const rnd = seeded(7101);
  rect(ctx, 0, 0, 560, 420, grad(ctx, 0, 0, 0, 270, [[0, '#7ec8e8'], [0.55, '#cdeef2'], [1, '#ffe3ae']]));
  circle(ctx, 452, 74, 52, 'rgba(255,214,110,.35)');
  circle(ctx, 452, 74, 31, '#ffd66e');
  circle(ctx, 452, 74, 25, '#ffe89a');
  cloud(ctx, 108, 56, 1.15, 'rgba(255,255,255,.95)');
  cloud(ctx, 292, 40, 0.85, 'rgba(255,255,255,.9)');
  if (!diffs.has('cloud')) cloud(ctx, 208, 96, 0.62, 'rgba(255,251,238,.95)');
  cloud(ctx, 392, 118, 0.55, 'rgba(255,255,255,.75)');
  bird(ctx, 356, 68, 1, '#33506b'); bird(ctx, 286, 112, 0.8, '#33506b'); bird(ctx, 392, 96, 0.7, '#33506b');
  if (!diffs.has('bird')) bird(ctx, 320, 88, 1.15, '#223d55');

  // distant headlands
  poly(ctx, [[0, 252], [0, 196], [70, 158], [150, 196], [218, 252]], '#5d84a6');
  poly(ctx, [[0, 252], [0, 216], [60, 182], [132, 216], [190, 252]], '#476e8f');
  poly(ctx, [[560, 252], [560, 188], [492, 150], [420, 200], [372, 252]], '#5d84a6');
  for (let i = 0; i < 26; i++) { const x = rnd() * 200, y = 190 + rnd() * 52; poly(ctx, [[x, y], [x + 7, y], [x + 3.5, y - 12]], '#33506b'); }

  // sea
  rect(ctx, 0, 252, 560, 168, grad(ctx, 0, 252, 0, 420, [[0, '#3f9db8'], [0.4, '#2b7fa3'], [1, '#175a7d']]));
  for (let i = 0; i < 90; i++) {
    const x = rnd() * 560, y = 260 + rnd() * 150, w = 8 + rnd() * 26;
    line(ctx, x, y, x + w, y, `rgba(255,255,255,${0.1 + rnd() * 0.22})`, 2);
  }
  for (let i = 0; i < 22; i++) { // sun glitter path
    const y = 262 + i * 7, w = 14 + rnd() * 44;
    line(ctx, 452 - w / 2 + (rnd() - 0.5) * 26, y, 452 + w / 2, y, 'rgba(255,214,110,.55)', 3);
  }

  // shore houses (left)
  const house = (x, y, w, h, wall, roof) => {
    rect(ctx, x, y, w, h, wall);
    poly(ctx, [[x - 6, y], [x + w + 6, y], [x + w / 2, y - h * 0.52]], roof);
    rect(ctx, x + w * 0.62, y - h * 0.52, 9, 18, '#8a5a44');
  };
  house(18, 206, 62, 52, '#f2d5a0', '#c2543a');
  house(88, 196, 70, 62, '#f7ead2', '#a8432f');
  house(164, 212, 54, 46, '#cfe3d8', '#7a4a8f');
  const win = (x, y, lit) => { rect(ctx, x, y, 13, 16, lit ? '#ffd66e' : '#33506b'); rect(ctx, x + 5.5, y, 2, 16, 'rgba(255,255,255,.5)'); };
  win(30, 220, true); win(54, 220, false); win(128, 212, true); win(176, 226, false); win(196, 226, true);
  win(86, 214, diffs.has('window')); // the twin lights this window
  rect(ctx, 108, 232, 15, 26, '#7a4a2b'); circle(ctx, 120, 246, 2, '#ffd66e');
  // washing line between houses
  line(ctx, 80, 200, 164, 208, '#5b4632', 1.6);
  [['#ff6b6b', 96], ['#2ee6c8', 116], ['#ffc94d', 136]].forEach(([c, x]) => rect(ctx, x, 202 + (x - 80) * 0.09, 13, 16, c));

  // lighthouse on its rock (right)
  poly(ctx, [[430, 420], [448, 300], [486, 272], [524, 300], [548, 420]], '#4a5a6b');
  poly(ctx, [[452, 420], [466, 316], [500, 292], [528, 330], [540, 420]], '#5d7185');
  const stripe = diffs.has('lighthouse') ? '#1f9d8f' : '#d94f3d';
  poly(ctx, [[470, 276], [502, 276], [498, 206], [474, 206]], '#f7ead2');
  poly(ctx, [[472, 252], [500, 252], [499, 230], [473, 230]], stripe);
  poly(ctx, [[474, 206], [498, 206], [497, 186], [475, 186]], stripe);
  rect(ctx, 482, 258, 9, 14, '#33506b');
  rect(ctx, 468, 172, 36, 14, '#33506b');
  rect(ctx, 476, 150, 20, 22, '#ffd66e');
  line(ctx, 486, 150, 486, 172, '#33506b', 2);
  poly(ctx, [[470, 150], [502, 150], [486, 130]], '#d94f3d');
  circle(ctx, 486, 126, 4, '#33506b');
  poly(ctx, [[476, 158], [330, 128], [330, 168]], 'rgba(255,230,150,.20)');

  // sailboat (centre-left)
  const sail = diffs.has('sail') ? '#ff8a5c' : '#fff6e0';
  line(ctx, 176, 322, 176, 238, '#6b4630', 4);
  poly(ctx, [[180, 244], [180, 314], [224, 314]], sail);
  poly(ctx, [[172, 252], [172, 314], [138, 314]], diffs.has('sail') ? '#ffe3ae' : '#f2d5a0');
  line(ctx, 176, 238, 224, 314, 'rgba(60,40,20,.5)', 1.4);
  line(ctx, 176, 238, 138, 314, 'rgba(60,40,20,.5)', 1.4);
  poly(ctx, [[132, 318], [230, 318], [214, 340], [148, 340]], '#a8432f');
  rect(ctx, 132, 314, 98, 6, '#7a3325');
  circle(ctx, 166, 328, 4, '#ffd66e'); circle(ctx, 186, 328, 4, '#ffd66e'); circle(ctx, 206, 328, 4, '#ffd66e');
  ellipse(ctx, 181, 348, 52, 6, 'rgba(255,255,255,.28)');

  // little fishing boat (centre-right)
  poly(ctx, [[300, 330], [372, 330], [358, 348], [314, 348]], '#1f7a6d');
  rect(ctx, 322, 312, 30, 18, '#f7ead2'); rect(ctx, 328, 317, 8, 8, '#33506b'); rect(ctx, 341, 317, 8, 8, '#33506b');
  line(ctx, 358, 330, 358, 296, '#6b4630', 3);
  poly(ctx, [[358, 296], [376, 302], [358, 308]], '#ffc94d');
  ellipse(ctx, 336, 354, 40, 5, 'rgba(255,255,255,.25)');

  // buoy
  const buoyStripe = diffs.has('buoy') ? '#2ee6c8' : '#ffffff';
  poly(ctx, [[318, 384], [346, 384], [338, 358], [326, 358]], '#d94f3d');
  poly(ctx, [[322, 374], [342, 374], [340, 366], [324, 366]], buoyStripe);
  circle(ctx, 332, 354, 5, '#ffd66e');
  ellipse(ctx, 332, 388, 22, 4, 'rgba(255,255,255,.3)');

  // pier (foreground)
  poly(ctx, [[0, 420], [0, 372], [300, 356], [560, 380], [560, 420]], '#8a6544');
  for (let i = 0; i < 12; i++) line(ctx, i * 48, 420, i * 48 + 26, 366 + (i % 3) * 4, 'rgba(70,45,25,.45)', 2);
  line(ctx, 0, 372, 300, 356, '#a87c52', 5); line(ctx, 300, 356, 560, 380, '#a87c52', 5);
  for (const x of [40, 140, 240, 420]) rect(ctx, x, 368, 10, 40, '#6b4630');
  // crates & barrels
  const crate = (x, y, s) => { rect(ctx, x, y, s, s, '#c99a5e'); rect(ctx, x, y, s, 5, '#a87c52'); line(ctx, x, y, x + s, y + s, '#a87c52', 2.4); line(ctx, x + s, y, x, y + s, '#a87c52', 2.4); };
  crate(34, 338, 34); crate(70, 344, 28);
  if (diffs.has('crates')) crate(48, 306, 30); // extra crate stacked on the twin
  const barrel = (x, y) => { roundRect(ctx, x, y, 24, 34, 7, '#7a4a2b'); rect(ctx, x, y + 7, 24, 4, '#4a2f1a'); rect(ctx, x, y + 23, 24, 4, '#4a2f1a'); };
  barrel(112, 340); barrel(140, 346);
  // coiled rope + lantern on the pier
  ctx.beginPath(); ctx.arc(206, 376, 15, 0, Math.PI * 2); ctx.strokeStyle = '#d9b878'; ctx.lineWidth = 5; ctx.stroke();
  ctx.beginPath(); ctx.arc(206, 376, 8, 0, Math.PI * 2); ctx.stroke();
  roundRect(ctx, 248, 338, 16, 22, 3, '#33506b'); rect(ctx, 252, 343, 8, 12, '#ffd66e');
  // gull on a post
  rect(ctx, 408, 352, 8, 34, '#6b4630');
  ellipse(ctx, 412, 344, 14, 9, '#ffffff'); circle(ctx, 424, 336, 7, '#ffffff');
  poly(ctx, [[430, 336], [440, 339], [430, 342]], '#ff9f43'); circle(ctx, 426, 334, 1.8, '#22303c');
  poly(ctx, [[400, 342], [386, 336], [398, 350]], '#c8d6e2');
  // flag pole (right)
  line(ctx, 522, 384, 522, 272, '#5b4632', 4);
  circle(ctx, 522, 268, 4, '#ffd66e');
  poly(ctx, [[522, 276], [552, 284], [522, 294]], diffs.has('flag') ? '#7a4a8f' : '#2ee6c8');
  // cat asleep by the crates
  ellipse(ctx, 196, 356, 17, 9, '#3c3c4c'); circle(ctx, 212, 350, 8, '#3c3c4c');
  poly(ctx, [[206, 344], [208, 336], [213, 343]], '#3c3c4c'); poly(ctx, [[214, 343], [218, 336], [220, 344]], '#3c3c4c');
  ctx.beginPath(); ctx.arc(182, 352, 10, Math.PI * 0.4, Math.PI * 1.5); ctx.strokeStyle = '#3c3c4c'; ctx.lineWidth = 4; ctx.stroke();
}

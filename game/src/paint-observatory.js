// Scene 3 — The Observatory: aurora, a domed telescope house, cabin and snowy pines.
import { seeded, grad, circle, ellipse, rect, roundRect, poly, line, star, pine, lantern } from './paint-kit.js';

export function paintObservatory(ctx, diffs) {
  const rnd = seeded(4242);
  rect(ctx, 0, 0, 560, 420, grad(ctx, 0, 0, 0, 420, [[0, '#0a1230'], [0.6, '#16255c'], [1, '#27407a']]));
  // aurora ribbons
  for (const [y, color, amp] of [[52, 'rgba(46,230,200,.20)', 26], [78, 'rgba(120,255,190,.14)', 34], [104, 'rgba(155,93,229,.13)', 22]]) {
    ctx.beginPath(); ctx.moveTo(-10, y);
    for (let x = 0; x <= 570; x += 30) ctx.lineTo(x, y + Math.sin(x / 90) * amp * 0.4);
    ctx.lineTo(570, y + 34); ctx.lineTo(-10, y + 34); ctx.closePath();
    ctx.fillStyle = color; ctx.fill();
  }
  for (let i = 0; i < 130; i++) circle(ctx, rnd() * 560, rnd() * 250, rnd() * 1.6 + 0.4, `rgba(255,250,230,${0.3 + rnd() * 0.7})`);
  // constellation (one star missing on the twin)
  const con = [[96, 62], [132, 44], [166, 66], [196, 48], [224, 78]];
  for (let i = 0; i < con.length - 1; i++) line(ctx, con[i][0], con[i][1], con[i + 1][0], con[i + 1][1], 'rgba(180,220,255,.4)', 1.4);
  con.forEach(([x, y], i) => { if (!(diffs.has('constellation') && i === 2)) star(ctx, x, y, i === 2 ? 8 : 6, '#fff3c4'); });
  // ringed planet (ring changes colour)
  circle(ctx, 282, 96, 17, '#e8a2c0');
  ellipse(ctx, 282, 90, 17, 6, 'rgba(255,255,255,.35)');
  ctx.beginPath(); ctx.ellipse(282, 98, 34, 9, -0.28, 0, Math.PI * 2);
  ctx.strokeStyle = diffs.has('planet') ? '#2ee6c8' : '#ffd66e'; ctx.lineWidth = 5; ctx.stroke();
  // shooting star (absent on the twin)
  if (!diffs.has('comet')) {
    line(ctx, 372, 52, 424, 84, 'rgba(255,255,255,.9)', 3);
    line(ctx, 384, 46, 424, 84, 'rgba(160,220,255,.55)', 2);
    star(ctx, 428, 87, 8, '#ffffff');
  }
  circle(ctx, 512, 48, 20, '#f4ecd8'); circle(ctx, 504, 42, 17, '#101a42');

  // snowy peaks
  poly(ctx, [[0, 300], [0, 210], [90, 140], [180, 226], [250, 300]], '#33477d');
  poly(ctx, [[62, 168], [90, 140], [120, 170], [102, 162], [90, 176], [76, 160]], '#eaf2ff');
  poly(ctx, [[300, 300], [392, 176], [470, 240], [560, 190], [560, 300]], '#2a3c6e');
  poly(ctx, [[368, 204], [392, 176], [418, 206], [400, 198], [390, 212], [378, 196]], '#eaf2ff');
  // snow field
  poly(ctx, [[0, 420], [0, 318], [180, 298], [380, 310], [560, 296], [560, 420]], grad(ctx, 0, 300, 0, 420, [[0, '#dfeaff'], [1, '#a9c4ea']]));
  for (let i = 0; i < 46; i++) star(ctx, rnd() * 560, 318 + rnd() * 94, 2.4, 'rgba(255,255,255,.8)');
  // winding path
  ctx.beginPath(); ctx.moveTo(150, 420);
  ctx.bezierCurveTo(210, 382, 300, 388, 348, 352);
  ctx.bezierCurveTo(386, 324, 420, 330, 448, 318);
  ctx.strokeStyle = 'rgba(140,170,220,.65)'; ctx.lineWidth = 17; ctx.lineCap = 'round'; ctx.stroke();

  // cabin (left)
  rect(ctx, 56, 262, 118, 74, '#7a4a2b');
  for (let i = 0; i < 5; i++) line(ctx, 56, 276 + i * 14, 174, 276 + i * 14, 'rgba(50,30,15,.5)', 2.4);
  poly(ctx, [[44, 264], [186, 264], [150, 224], [80, 224]], '#54382a');
  poly(ctx, [[44, 264], [186, 264], [172, 248], [58, 248]], '#eaf2ff');
  rect(ctx, 138, 204, 16, 30, '#8a5a44'); rect(ctx, 134, 198, 24, 9, '#eaf2ff');
  if (!diffs.has('smoke')) { // chimney smoke curls
    circle(ctx, 150, 186, 8, 'rgba(240,246,255,.85)');
    circle(ctx, 160, 170, 11, 'rgba(240,246,255,.7)');
    circle(ctx, 176, 152, 14, 'rgba(240,246,255,.5)');
  }
  const cabinWin = (x, lit) => { rect(ctx, x, 282, 20, 22, lit ? '#ffd66e' : '#22355c'); line(ctx, x + 10, 282, x + 10, 304, '#54382a', 2); };
  cabinWin(68, true);
  cabinWin(140, !diffs.has('cabinwindow')); // twin: this window goes dark
  rect(ctx, 102, 288, 22, 48, '#54382a'); circle(ctx, 119, 314, 2.4, '#ffd66e');
  star(ctx, 113, 300, 6, '#ffd66e');
  // wood pile + sled
  for (let i = 0; i < 6; i++) { circle(ctx, 192 + (i % 3) * 15, 330 - Math.floor(i / 3) * 14, 7, '#c99a5e'); circle(ctx, 192 + (i % 3) * 15, 330 - Math.floor(i / 3) * 14, 3, '#a87c52'); }
  line(ctx, 66, 356, 116, 356, '#d94f3d', 4); line(ctx, 76, 356, 82, 344, '#d94f3d', 3); line(ctx, 106, 356, 100, 344, '#d94f3d', 3);
  rect(ctx, 74, 338, 36, 7, '#a8432f');

  // observatory (right): tower, dome, telescope
  rect(ctx, 392, 238, 112, 96, '#8d99b8');
  for (let i = 0; i < 6; i++) line(ctx, 392, 254 + i * 15, 504, 254 + i * 15, 'rgba(50,60,90,.35)', 2);
  rect(ctx, 434, 288, 26, 46, '#33477d'); circle(ctx, 455, 312, 2.4, '#ffd66e');
  rect(ctx, 406, 262, 16, 20, '#ffd66e'); rect(ctx, 474, 262, 16, 20, '#22355c');
  ctx.beginPath(); ctx.arc(448, 238, 62, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = grad(ctx, 386, 176, 510, 238, [[0, '#c7d2ea'], [1, '#7e8fb5']]); ctx.fill();
  ctx.beginPath(); ctx.arc(448, 238, 62, Math.PI, 0); ctx.strokeStyle = 'rgba(40,55,95,.5)'; ctx.lineWidth = 2.4; ctx.stroke();
  for (const dx of [-40, -20, 20, 40]) { ctx.beginPath(); ctx.arc(448 + dx * 0.4, 238, 62 - Math.abs(dx) * 0.55, Math.PI, 0); ctx.strokeStyle = 'rgba(40,55,95,.25)'; ctx.stroke(); }
  // dome slit (twin: slit closed, no light)
  if (diffs.has('dome')) poly(ctx, [[440, 238], [458, 238], [454, 180], [444, 180]], '#5d6f96');
  else { poly(ctx, [[438, 238], [460, 238], [455, 178], [443, 178]], '#101a42'); poly(ctx, [[443, 200], [455, 200], [454, 184], [444, 184]], 'rgba(255,214,110,.85)'); }
  // telescope poking from a side platform (twin: brass instead of teal)
  rect(ctx, 330, 262, 58, 8, '#54382a'); line(ctx, 340, 270, 336, 306, '#54382a', 5); line(ctx, 378, 270, 384, 306, '#54382a', 5);
  line(ctx, 356, 262, 344, 232, '#33477d', 5); line(ctx, 356, 262, 370, 232, '#33477d', 5); line(ctx, 356, 262, 356, 236, '#33477d', 5);
  ctx.save(); ctx.translate(356, 232); ctx.rotate(-0.62);
  roundRect(ctx, -12, -52, 24, 62, 9, diffs.has('telescope') ? '#c9932e' : '#1f7a8c');
  rect(ctx, -12, -52, 24, 10, '#ffd66e'); rect(ctx, -8, 8, 16, 12, '#33477d');
  circle(ctx, 0, -47, 7, '#bfe9ff');
  ctx.restore();

  // pines (one small pine missing on the twin)
  pine(ctx, 30, 352, 96, '#1d4a3a', '#2a6b50');
  pine(ctx, 248, 330, 74, '#1d4a3a', '#2a6b50');
  pine(ctx, 528, 348, 104, '#1d4a3a', '#2a6b50');
  if (!diffs.has('pine')) pine(ctx, 84, 392, 58, '#1d4a3a', '#2a6b50');
  for (const [x, y] of [[30, 300], [248, 292], [528, 292]]) ellipse(ctx, x, y, 16, 6, 'rgba(234,242,255,.85)');
  // owl on a branch (absent on the twin)
  line(ctx, 492, 268, 548, 256, '#54382a', 6);
  if (!diffs.has('owl')) {
    ellipse(ctx, 518, 240, 13, 17, '#8a6544'); circle(ctx, 518, 224, 11, '#a87c52');
    circle(ctx, 514, 223, 4.6, '#fff6e0'); circle(ctx, 523, 223, 4.6, '#fff6e0');
    circle(ctx, 514, 223, 2, '#191426'); circle(ctx, 523, 223, 2, '#191426');
    poly(ctx, [[515, 228], [521, 228], [518, 233]], '#ff9f43');
    ellipse(ctx, 518, 244, 8, 11, '#d9b878');
  }
  // snowman (scarf changes colour)
  circle(ctx, 196, 382, 24, '#ffffff'); circle(ctx, 196, 344, 17, '#ffffff');
  circle(ctx, 190, 340, 2.2, '#191426'); circle(ctx, 202, 340, 2.2, '#191426');
  poly(ctx, [[196, 344], [214, 348], [196, 350]], '#ff9f43');
  rect(ctx, 178, 322, 36, 7, '#33477d'); rect(ctx, 186, 302, 20, 21, '#33477d'); rect(ctx, 186, 316, 20, 6, '#d94f3d');
  roundRect(ctx, 180, 356, 32, 9, 4, diffs.has('snowman') ? '#2ee6c8' : '#d94f3d');
  rect(ctx, 204, 362, 9, 20, diffs.has('snowman') ? '#2ee6c8' : '#d94f3d');
  circle(ctx, 196, 376, 2.6, '#191426'); circle(ctx, 196, 388, 2.6, '#191426');
  line(ctx, 176, 366, 152, 350, '#6b4630', 3.4); line(ctx, 216, 366, 240, 352, '#6b4630', 3.4);
  // path lantern (twin: unlit)
  line(ctx, 302, 398, 302, 356, '#33477d', 5);
  if (diffs.has('pathlantern')) { roundRect(ctx, 292, 336, 20, 24, 4, '#22355c'); rect(ctx, 297, 342, 10, 12, '#33477d'); }
  else lantern(ctx, 302, 348, 11, 'rgba(255,200,100,.22)', '#ffb84d');
  // signpost (twin: arrow points the other way)
  line(ctx, 466, 402, 466, 348, '#6b4630', 6);
  if (diffs.has('signpost')) poly(ctx, [[466, 352], [428, 352], [428, 366], [466, 366], [452, 359]], '#c99a5e');
  else poly(ctx, [[466, 352], [504, 352], [504, 366], [466, 366], [480, 359]], '#c99a5e');
  star(ctx, diffs.has('signpost') ? 440 : 492, 359, 5, '#7a4a2b');
  // footprints + a fox
  for (let i = 0; i < 7; i++) ellipse(ctx, 168 + i * 26, 404 - (i % 2) * 9, 6, 3.4, 'rgba(120,155,205,.55)', 0.4);
  ellipse(ctx, 392, 384, 22, 12, '#e07840'); circle(ctx, 414, 374, 10, '#e07840');
  poly(ctx, [[406, 366], [408, 356], [414, 364]], '#e07840'); poly(ctx, [[416, 364], [422, 356], [424, 366]], '#e07840');
  poly(ctx, [[372, 380], [348, 368], [366, 392]], '#e07840'); poly(ctx, [[356, 374], [348, 368], [358, 382]], '#ffffff');
  circle(ctx, 418, 372, 1.8, '#191426');
  rect(ctx, 380, 392, 5, 12, '#8a4a24'); rect(ctx, 402, 392, 5, 12, '#8a4a24');
}

// Shared painting helpers: seeded scatter, shapes and gradients for the three scenes.
export function seeded(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
export function grad(ctx, x0, y0, x1, y1, stops) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  for (const [at, color] of stops) g.addColorStop(at, color);
  return g;
}
export function circle(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = fill; ctx.fill();
}
export function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); ctx.fillStyle = fill; ctx.fill();
}
export function rect(ctx, x, y, w, h, fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); }
export function roundRect(ctx, x, y, w, h, r, fill) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = fill; ctx.fill();
}
export function poly(ctx, points, fill) {
  ctx.beginPath();
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
}
export function line(ctx, x0, y0, x1, y1, stroke, width = 2) {
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1);
  ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.stroke();
}
export function cloud(ctx, x, y, scale, fill) {
  ellipse(ctx, x, y, 34 * scale, 13 * scale, fill);
  ellipse(ctx, x - 22 * scale, y + 4 * scale, 22 * scale, 10 * scale, fill);
  ellipse(ctx, x + 24 * scale, y + 4 * scale, 24 * scale, 11 * scale, fill);
  ellipse(ctx, x + 2 * scale, y - 9 * scale, 20 * scale, 12 * scale, fill);
}
export function bird(ctx, x, y, scale, stroke) {
  ctx.beginPath();
  ctx.arc(x - 7 * scale, y, 7 * scale, Math.PI * 1.15, Math.PI * 1.95);
  ctx.arc(x + 7 * scale, y, 7 * scale, Math.PI * 1.05, Math.PI * 1.85);
  ctx.strokeStyle = stroke; ctx.lineWidth = 2.2 * scale; ctx.lineCap = 'round'; ctx.stroke();
}
export function star(ctx, x, y, r, fill) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? r * 0.45 : r, a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
  }
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
}
export function pine(ctx, x, y, h, dark, light) {
  rect(ctx, x - 3, y - h * 0.16, 6, h * 0.16, '#5b3a24');
  for (let i = 0; i < 3; i++) {
    const w = h * (0.42 - i * 0.09), top = y - h * (0.32 + i * 0.26);
    poly(ctx, [[x - w / 2, top + h * 0.3], [x + w / 2, top + h * 0.3], [x, top]], i % 2 ? light : dark);
  }
}
export function lantern(ctx, x, y, r, glow, body) {
  circle(ctx, x, y, r * 2.1, glow);
  ellipse(ctx, x, y, r, r * 1.18, body);
  line(ctx, x - r * 0.55, y - r * 1.05, x - r * 0.55, y + r * 1.05, 'rgba(90,40,10,.35)', 1.4);
  line(ctx, x + r * 0.55, y - r * 1.05, x + r * 0.55, y + r * 1.05, 'rgba(90,40,10,.35)', 1.4);
  rect(ctx, x - r * 0.45, y - r * 1.32, r * 0.9, r * 0.28, '#7a4a1e');
  rect(ctx, x - r * 0.45, y + r * 1.06, r * 0.9, r * 0.28, '#7a4a1e');
}

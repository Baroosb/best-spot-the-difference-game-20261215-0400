// Mirror Harbor — game state, input, markers, timer, hints and scoring.
// Two panels show the same painted scene; the twin carries the scene's differences.
import { SCENES } from './scenes.js';
import { sfx } from './audio.js';

const $ = (id) => document.getElementById(id);
const panels = [$('left'), $('right')];
const ctxs = panels.map((c) => c.getContext('2d'));
const W = 560, H = 420;

const game = {
  level: 0, found: new Set(), score: 0, streak: 0, bestStreak: 0,
  mistakes: 0, hintsUsed: 0, timeLeft: 0, playing: false, finished: false,
  hint: null, particles: [], ripples: [], shakeUntil: 0,
  reticle: { panel: 1, x: 280, y: 210, visible: false },
  lastTickSecond: -1,
};
const scene = () => SCENES[game.level];
const remaining = () => scene().diffs.length - game.found.size;

function startLevel(level, keepScore = true) {
  game.level = level;
  game.found = new Set();
  game.streak = 0; game.mistakes = 0; game.hintsUsed = 0;
  if (!keepScore) { game.score = 0; game.bestStreak = 0; }
  game.timeLeft = scene().time;
  game.playing = true; game.finished = false;
  game.hint = null; game.particles = []; game.ripples = [];
  game.reticle = { panel: 1, x: 280, y: 210, visible: false };
  $('overlay').hidden = true;
  document.querySelectorAll('.level-btn').forEach((b) =>
    b.classList.toggle('active', Number(b.dataset.level) === level));
  $('scene-name').textContent = scene().name;
  $('diff-label').textContent = `${scene().diffs.length} differences hide here`;
  say(`${scene().blurb} Find all ${scene().diffs.length} before time runs out.`);
  syncHud();
}

function say(text) { $('message').textContent = text; }

function syncHud() {
  $('remaining').textContent = remaining();
  $('found').textContent = `${game.found.size} / ${scene().diffs.length}`;
  $('score').textContent = game.score.toLocaleString();
  $('streak').textContent = `×${game.streak}`;
  const t = Math.max(0, Math.ceil(game.timeLeft));
  $('time').textContent = `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
  const bar = $('timer-bar');
  bar.style.width = `${Math.max(0, (game.timeLeft / scene().time) * 100)}%`;
  bar.classList.toggle('low', game.timeLeft < 30);
  $('found-chips').innerHTML = scene().diffs
    .filter((d) => game.found.has(d.id))
    .map((d) => `<span class="chip">✓ ${d.label}</span>`).join('');
}

// ---- marking a difference -------------------------------------------------
function mark(panel, x, y) {
  if (!game.playing || game.finished) return;
  const hit = scene().diffs.find((d) =>
    !game.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r);
  if (hit) {
    game.found.add(hit.id);
    game.streak += 1;
    game.bestStreak = Math.max(game.bestStreak, game.streak);
    const gained = 100 + (game.streak - 1) * 25;
    game.score += gained;
    if (game.hint && game.hint.id === hit.id) game.hint = null;
    burst(hit.x, hit.y);
    sfx.found(game.streak);
    say(`✓ ${hit.label}! +${gained} points${game.streak > 1 ? ` · streak ×${game.streak}` : ''}. ${remaining()} to go.`);
    if (remaining() === 0) finishScene();
  } else {
    const already = scene().diffs.some((d) =>
      game.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r);
    if (already) { say('Already found that one — keep hunting.'); return; }
    game.mistakes += 1;
    game.streak = 0;
    game.timeLeft = Math.max(0, game.timeLeft - 5);
    game.shakeUntil = performance.now() + 320;
    game.ripples.push({ panel, x, y, born: performance.now(), bad: true });
    sfx.miss();
    say('✗ Nothing different there. −5 seconds. Compare the two pictures edge by edge.');
    if (game.timeLeft <= 0) timeUp();
  }
  syncHud();
}

function finishScene() {
  game.finished = true; game.playing = false;
  const timeBonus = Math.round(game.timeLeft) * 5;
  game.score += timeBonus;
  sfx.win();
  scene().diffs.forEach((d, i) => setTimeout(() => burst(d.x, d.y), i * 90));
  const stars = game.mistakes === 0 && game.hintsUsed === 0 ? 3
    : game.mistakes <= 3 ? 2 : 1;
  const last = game.level === SCENES.length - 1;
  $('overlay-eyebrow').textContent = last ? 'ALL SCENES COMPLETE' : 'SCENE COMPLETE';
  $('overlay-title').textContent = last ? 'Master of the Mirror Harbor!' : 'Every difference found!';
  $('stars').textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
  $('overlay-text').textContent =
    `${scene().name} cleared with ${Math.ceil(game.timeLeft)}s to spare (+${timeBonus} time bonus), ` +
    `${game.mistakes} wrong clicks, best streak ×${game.bestStreak}. Score ${game.score.toLocaleString()}.`;
  $('overlay-btn').textContent = last ? '↻ Play again from Harbor Dawn' : `Next scene: ${SCENES[game.level + 1].name} →`;
  setTimeout(() => { $('overlay').hidden = false; $('overlay-btn').focus(); }, 650);
  syncHud();
}

function timeUp() {
  game.playing = false; game.finished = true;
  $('overlay-eyebrow').textContent = 'TIME UP';
  $('overlay-title').textContent = `${remaining()} still hiding…`;
  $('stars').textContent = '☆☆☆';
  $('overlay-text').textContent =
    `The clock beat you in ${scene().name} — you found ${game.found.size} of ${scene().diffs.length}. ` +
    'The pulsing rings now reveal the rest. Study them, then try again.';
  $('overlay-btn').textContent = '↻ Try this scene again';
  $('overlay').hidden = false;
  syncHud();
}

function useHint() {
  if (!game.playing || game.finished || remaining() === 0) return;
  const pool = scene().diffs.filter((d) => !game.found.has(d.id));
  const pick = pool[Math.floor(Math.random() * pool.length)];
  game.hint = { id: pick.id, x: pick.x, y: pick.y, until: performance.now() + 2600 };
  game.hintsUsed += 1;
  game.score = Math.max(0, game.score - 50);
  game.streak = 0;
  sfx.hint();
  say('💡 A hint ring pulses on both pictures (−50 points). Look inside the ring!');
  syncHud();
}

function burst(x, y) {
  const colors = ['#ffc94d', '#2ee6c8', '#ff8fab', '#ffffff'];
  for (let panel = 0; panel < 2; panel++) {
    for (let i = 0; i < 22; i++) {
      const a = Math.random() * Math.PI * 2, v = 0.6 + Math.random() * 2.4;
      game.particles.push({
        panel, x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1.2,
        life: 1, color: colors[i % colors.length], r: 2 + Math.random() * 3,
      });
    }
  }
  game.ripples.push({ panel: 0, x, y, born: performance.now(), bad: false });
  game.ripples.push({ panel: 1, x, y, born: performance.now(), bad: false });
}

// ---- drawing --------------------------------------------------------------
function drawPanel(panel, now) {
  const ctx = ctxs[panel];
  ctx.save();
  if (now < game.shakeUntil) {
    const s = Math.sin(now / 18) * 4;
    ctx.translate(s, 0);
  }
  scene().paint(ctx, panel === 1 ? new Set(scene().diffs.map((d) => d.id)) : new Set());
  ctx.restore();

  // found markers: gold ring + check on both pictures
  for (const d of scene().diffs) {
    if (!game.found.has(d.id)) continue;
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r * 0.82, 0, Math.PI * 2);
    ctx.strokeStyle = '#ffc94d'; ctx.lineWidth = 4; ctx.stroke();
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r * 0.82, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 1.6;
    ctx.setLineDash([5, 6]); ctx.stroke(); ctx.setLineDash([]);
    ctx.beginPath(); ctx.arc(d.x + d.r * 0.58, d.y - d.r * 0.58, 11, 0, Math.PI * 2);
    ctx.fillStyle = '#0d7a66'; ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(d.x + d.r * 0.58 - 5, d.y - d.r * 0.58);
    ctx.lineTo(d.x + d.r * 0.58 - 1.5, d.y - d.r * 0.58 + 4);
    ctx.lineTo(d.x + d.r * 0.58 + 5.5, d.y - d.r * 0.58 - 4.5);
    ctx.stroke();
  }
  // hint ring / reveal rings after time up
  const reveal = !game.playing && game.finished && remaining() > 0;
  const rings = reveal
    ? scene().diffs.filter((d) => !game.found.has(d.id)).map((d) => ({ x: d.x, y: d.y, r: d.r }))
    : game.hint && now < game.hint.until ? [{ x: game.hint.x, y: game.hint.y, r: 46 }] : [];
  for (const ring of rings) {
    const pulse = ring.r + Math.sin(now / 160) * 6;
    ctx.beginPath(); ctx.arc(ring.x, ring.y, pulse, 0, Math.PI * 2);
    ctx.strokeStyle = reveal ? '#ff6b6b' : '#2ee6c8'; ctx.lineWidth = 3.4;
    ctx.setLineDash([9, 7]); ctx.stroke(); ctx.setLineDash([]);
  }
  // click ripples
  game.ripples = game.ripples.filter((r) => now - r.born < 520);
  for (const r of game.ripples) {
    if (r.panel !== panel) continue;
    const t = (now - r.born) / 520;
    ctx.beginPath(); ctx.arc(r.x, r.y, 8 + t * 34, 0, Math.PI * 2);
    ctx.strokeStyle = r.bad ? `rgba(255,107,107,${1 - t})` : `rgba(255,201,77,${1 - t})`;
    ctx.lineWidth = 3; ctx.stroke();
    if (r.bad) {
      ctx.strokeStyle = `rgba(255,107,107,${1 - t})`; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(r.x - 8, r.y - 8); ctx.lineTo(r.x + 8, r.y + 8);
      ctx.moveTo(r.x + 8, r.y - 8); ctx.lineTo(r.x - 8, r.y + 8);
      ctx.stroke();
    }
  }
  // particles
  for (const p of game.particles) {
    if (p.panel !== panel) continue;
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.color; ctx.fill();
    ctx.globalAlpha = 1;
  }
  // keyboard reticle
  if (game.reticle.visible && game.reticle.panel === panel) {
    const { x, y } = game.reticle;
    ctx.strokeStyle = '#ffc94d'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(x, y, 17, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 26, y); ctx.lineTo(x - 9, y); ctx.moveTo(x + 9, y); ctx.lineTo(x + 26, y);
    ctx.moveTo(x, y - 26); ctx.lineTo(x, y - 9); ctx.moveTo(x, y + 9); ctx.lineTo(x, y + 26);
    ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y, 2.6, 0, Math.PI * 2); ctx.fillStyle = '#ffc94d'; ctx.fill();
  }
}

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;
  if (game.playing && !game.finished) {
    game.timeLeft -= dt;
    const sec = Math.ceil(game.timeLeft);
    if (sec !== game.lastTickSecond) {
      game.lastTickSecond = sec;
      if (sec <= 10 && sec > 0) sfx.tick();
      syncHud();
    }
    if (game.timeLeft <= 0) { game.timeLeft = 0; timeUp(); }
  }
  for (const p of game.particles) {
    p.x += p.vx; p.y += p.vy; p.vy += 0.07; p.life -= dt * 1.5;
  }
  game.particles = game.particles.filter((p) => p.life > 0);
  drawPanel(0, now);
  drawPanel(1, now);
  requestAnimationFrame(frame);
}

// ---- input ----------------------------------------------------------------
panels.forEach((canvas, panel) => {
  canvas.addEventListener('pointerdown', (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * W;
    const y = ((e.clientY - rect.top) / rect.height) * H;
    game.reticle = { panel, x, y, visible: false };
    mark(panel, x, y);
  });
});
document.querySelectorAll('.level-btn').forEach((b) =>
  b.addEventListener('click', () => startLevel(Number(b.dataset.level))));
$('hint-btn').addEventListener('click', useHint);
$('restart-btn').addEventListener('click', () => startLevel(game.level));
$('sound-btn').addEventListener('click', toggleSound);
$('overlay-btn').addEventListener('click', () => {
  if (remaining() > 0) startLevel(game.level);
  else if (game.level < SCENES.length - 1) startLevel(game.level + 1);
  else startLevel(0, false);
});
function toggleSound() {
  const muted = sfx.toggle();
  $('sound-btn').innerHTML = muted ? '♪ Muted <kbd>M</kbd>' : '♪ Sound <kbd>M</kbd>';
}
window.addEventListener('keydown', (e) => {
  const step = e.shiftKey ? 34 : 14;
  const r = game.reticle;
  switch (e.key) {
    case 'ArrowLeft': r.x = Math.max(8, r.x - step); r.visible = true; e.preventDefault(); break;
    case 'ArrowRight': r.x = Math.min(W - 8, r.x + step); r.visible = true; e.preventDefault(); break;
    case 'ArrowUp': r.y = Math.max(8, r.y - step); r.visible = true; e.preventDefault(); break;
    case 'ArrowDown': r.y = Math.min(H - 8, r.y + step); r.visible = true; e.preventDefault(); break;
    case 'Tab': r.panel = 1 - r.panel; r.visible = true; panels[r.panel].focus(); e.preventDefault(); break;
    case 'Enter': case ' ': if (r.visible) { mark(r.panel, r.x, r.y); e.preventDefault(); } break;
    case 'h': case 'H': useHint(); break;
    case 'r': case 'R': startLevel(game.level); break;
    case 'm': case 'M': toggleSound(); break;
    case '1': case '2': case '3': startLevel(Number(e.key) - 1); break;
  }
});

// ---- screenshot staging (?shot=cover|market|observatory|complete) ---------
function stageShot(name) {
  const presets = {
    cover: { level: 0, found: ['sail', 'lighthouse', 'crates'], score: 375, streak: 3, time: 132, hintId: 'window' },
    market: { level: 1, found: ['lantern', 'awning', 'fruit', 'jar'], score: 1150, streak: 4, time: 148, hintId: 'sign' },
    observatory: { level: 2, found: ['planet', 'telescope', 'owl', 'snowman', 'dome'], score: 2400, streak: 5, time: 171, hintId: 'comet' },
    complete: { level: 0, found: SCENES[0].diffs.map((d) => d.id), score: 1625, streak: 8, time: 74 },
  };
  const p = presets[name];
  if (!p) return false;
  startLevel(p.level, false);
  game.found = new Set(p.found);
  game.score = p.score; game.streak = p.streak; game.bestStreak = p.streak;
  game.timeLeft = p.time;
  if (p.hintId) {
    const d = scene().diffs.find((x) => x.id === p.hintId);
    game.hint = { id: d.id, x: d.x, y: d.y, until: performance.now() + 60000 };
  }
  game.reticle = { panel: 1, x: 300, y: 150, visible: name !== 'complete' };
  if (name === 'complete') {
    game.finished = true; game.playing = false;
    $('overlay-eyebrow').textContent = 'SCENE COMPLETE';
    $('overlay-title').textContent = 'Every difference found!';
    $('stars').textContent = '★★★';
    $('overlay-text').textContent =
      `Harbor Dawn cleared with 74s to spare (+370 time bonus), 0 wrong clicks, best streak ×8. Score ${game.score.toLocaleString()}.`;
    $('overlay-btn').textContent = 'Next scene: Night Market →';
    $('overlay').hidden = false;
  }
  say(name === 'complete'
    ? '✓ The pier flag turned purple! +275 points · streak ×8. 0 to go.'
    : `✓ ${scene().diffs.find((d) => d.id === p.found[p.found.length - 1]).label}! ${remaining()} differences still hiding — hint ring is pulsing.`);
  syncHud();
  return true;
}

const shot = new URLSearchParams(location.search).get('shot');
if (!shot || !stageShot(shot)) startLevel(0, false);
requestAnimationFrame(frame);

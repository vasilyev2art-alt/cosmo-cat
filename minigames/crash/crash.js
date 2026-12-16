// ============================================================================
// 🎛️ ПУЛЬТ УПРАВЛЕНИЯ МИНИ-ИГРОЙ: КОСМО-РАКЕТА
// ============================================================================
const CRASH_CONFIG = {
  timeToBreakEvenSec: 5.0,
  secPerExtraMult: 3.0,
  maxJackpotMult: 10.0,
  sprites: {
    rocket: 'minigames/crash/img/rocket.webp',
    boom:   'minigames/crash/img/boom.webp',
    meteors: [
      'minigames/flight/img/meteor1.webp',
      'minigames/flight/img/meteor2.webp',
      'minigames/flight/img/meteor3.webp',
      'minigames/flight/img/meteor4.webp',
      'minigames/flight/img/meteor5.webp',
      'minigames/flight/img/meteor6.webp'
    ]
  }
};

const crashImages = { rocket: null, boom: null, meteors: [] };
(function initCrashAssets() {
  const load = (src, cb) => {
    const img = new Image();
    img.onload = () => cb(img);
    img.onerror = () => {};
    img.src = src;
  };
  load(CRASH_CONFIG.sprites.rocket, img => { crashImages.rocket = img; });
  load(CRASH_CONFIG.sprites.boom, img => { crashImages.boom = img; });
  CRASH_CONFIG.sprites.meteors.forEach(src => load(src, img => crashImages.meteors.push(img)));
})();

const crashState = {
  running: false,
  rafId: null,
  startTs: 0,
  lastTs: 0,
  bet: 0,
  currentMult: 0,
  crashPoint: 1.0,
  stars: [],
  meteors: [],
  sparks: [],
  debris: []
};

function generateCrashPoint(bet, balanceBeforeBet) {
  const ratio = balanceBeforeBet > 0 ? (bet / balanceBeforeBet) : 1;
  const r = Math.random();

  // 1. КРУПНАЯ СТАВКА (> 35% от баланса или ALL-IN):
  // Шанс на большой X = 0.0000000001% (1e-12), иначе всегда маленький X
  if (ratio > 0.35) {
    if (r < 1e-12) {
      return +(5.00 + Math.random() * (CRASH_CONFIG.maxJackpotMult - 5.00)).toFixed(2);
    }
    if (r < 0.72) return +(0.15 + Math.random() * 0.75).toFixed(2); // 72% — взрыв до окупаемости (x0.15..x0.90)
    return +(0.91 + Math.random() * 0.34).toFixed(2);               // 28% — микро-плюс (x0.91..x1.25)
  }

  // 2. МАЛЕНЬКАЯ СТАВКА (<= 10% от баланса): щедрый режим с большими X
  if (ratio <= 0.10) {
    if (r < 0.08) return +(0.35 + Math.random() * 0.64).toFixed(2);
    if (r < 0.25) return +(1.20 + Math.random() * 1.30).toFixed(2);
    if (r < 0.55) return +(2.50 + Math.random() * 2.50).toFixed(2);
    if (r < 0.85) return +(5.00 + Math.random() * 3.50).toFixed(2);
    if (r < 0.96) return +(8.50 + Math.random() * 1.49).toFixed(2);
    return CRASH_CONFIG.maxJackpotMult;
  }

  // 3. СРЕДНЯЯ СТАВКА (10% - 35% от баланса): умеренный баланс
  if (r < 0.35) return +(0.25 + Math.random() * 0.74).toFixed(2);
  if (r < 0.78) return +(1.00 + Math.random() * 1.15).toFixed(2);
  if (r < 0.95) return +(2.15 + Math.random() * 1.50).toFixed(2);
  return +(3.65 + Math.random() * 2.35).toFixed(2);
}

function getCrashAttemptCost() {
  const now = Date.now();
  if (now - (state.crashResetTs || 0) >= 24 * 3600 * 1000) {
    state.crashResetTs = now;
    state.crashPlays = 0;
  }
  return 20 + (state.crashPlays || 0) * 2;
}

function updateCrashBalanceUI() {
  const cost = getCrashAttemptCost();
  document.getElementById('crashBalance').innerText = Math.floor(state.spaceCrystals || 0).toLocaleString();
  const costHud = document.getElementById('crashBetCostHud');
  if (costHud) costHud.innerText = cost + ' 💎';
  if (!crashState.running) {
    const actionBtn = document.getElementById('btnCrashAction');
    if (actionBtn) actionBtn.innerText = '🚀 ЗАПУСТИТЬ РАКЕТУ (' + cost + ' 💎)';
  }
}

function spawnCrashExplosion(x, y) {
  for (let i = 0; i < 28; i++) {
    const ang = Math.random() * Math.PI * 2;
    const spd = 70 + Math.random() * 210;
    crashState.sparks.push({
      x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
      life: 0.6 + Math.random() * 0.35, maxLife: 0.95,
      color: i % 2 === 0 ? '#f97316' : '#fef08a', size: 3 + Math.random() * 3
    });
  }
  for (let i = 0; i < 12; i++) {
    const ang = Math.random() * Math.PI * 2;
    const spd = 50 + Math.random() * 140;
    crashState.debris.push({
      x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
      r: 5 + Math.random() * 6, rot: Math.random() * 6, vrot: (Math.random() - 0.5) * 12,
      life: 0.8 + Math.random() * 0.4, maxLife: 1.2, color: '#64748b'
    });
  }
}

function drawCrashScene(mult, exploded = false, dt = 0.016) {
  const canvas = document.getElementById('crashCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  ctx.clearRect(0, 0, w, h);

  const speedMult = crashState.running ? (1.2 + Math.pow(mult, 1.35) * 1.6) : 0.4;

  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  crashState.stars.forEach(st => {
    st.y += st.v * 95 * speedMult * dt;
    st.x -= st.v * 38 * speedMult * dt;
    if (st.y > h) { st.y = -5; st.x = Math.random() * w; }
    if (st.x < 0) { st.x = w; }
    const streak = crashState.running ? Math.min(22, speedMult * 2.2) : st.s;
    ctx.fillRect(st.x, st.y, st.s, streak);
  });

  const now = performance.now();
  const progress = Math.min(1, mult / 5.5);
  const dodgeWave = crashState.running ? Math.sin(now * 0.0055) * 26 + Math.cos(now * 0.011) * 10 : 0;
  const rx = w * 0.34 + progress * (w * 0.28) + dodgeWave;
  const ry = h * 0.74 - progress * (h * 0.36) + (crashState.running ? Math.cos(now * 0.007) * 10 : 0);
  const tilt = crashState.running ? 0.38 + Math.cos(now * 0.0055) * 0.16 : 0.38;

  if (crashState.running && Math.random() < Math.min(0.22, 0.04 + mult * 0.018)) {
    crashState.meteors.push({
      x: Math.random() * (w + 60),
      y: -30,
      vx: -90 * speedMult * 0.45,
      vy: (180 + Math.random() * 140) * speedMult * 0.65,
      r: 12 + Math.random() * 16,
      rot: Math.random() * 6,
      vrot: (Math.random() - 0.5) * 6,
      img: crashImages.meteors[Math.floor(Math.random() * crashImages.meteors.length)] || null
    });
  }

  for (let i = crashState.meteors.length - 1; i >= 0; i--) {
    const m = crashState.meteors[i];
    m.x += m.vx * dt;
    m.y += m.vy * dt;
    m.rot += m.vrot * dt;
    if (m.y > h + 40 || m.x < -40) { crashState.meteors.splice(i, 1); continue; }

    ctx.save();
    ctx.translate(m.x, m.y);
    ctx.rotate(m.rot);
    if (m.img) {
      ctx.drawImage(m.img, -m.r, -m.r, m.r * 2, m.r * 2);
    } else {
      ctx.fillStyle = '#475569';
      ctx.beginPath();
      ctx.arc(0, 0, m.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  if (crashState.running && !exploded) {
    for (let k = 0; k < 2; k++) {
      crashState.sparks.push({
        x: rx - 16 + (Math.random() - 0.5) * 8,
        y: ry + 20 + (Math.random() - 0.5) * 8,
        vx: -85 - Math.random() * 70 * speedMult * 0.4,
        vy: 130 + Math.random() * 110 * speedMult * 0.5,
        life: 0.35 + Math.random() * 0.2,
        maxLife: 0.55,
        color: Math.random() < 0.5 ? '#38bdf8' : '#fb923c',
        size: 2.5 + Math.random() * 2.5
      });
    }
  }

  for (let i = crashState.debris.length - 1; i >= 0; i--) {
    const d = crashState.debris[i];
    d.x += d.vx * dt;
    d.y += d.vy * dt;
    d.rot += d.vrot * dt;
    d.life -= dt;
    if (d.life <= 0) { crashState.debris.splice(i, 1); continue; }
    ctx.save();
    ctx.translate(d.x, d.y);
    ctx.rotate(d.rot);
    ctx.globalAlpha = Math.max(0, d.life / d.maxLife);
    ctx.fillStyle = d.color;
    ctx.fillRect(-d.r / 2, -d.r / 2, d.r, d.r * 0.7);
    ctx.restore();
  }

  for (let i = crashState.sparks.length - 1; i >= 0; i--) {
    const sp = crashState.sparks[i];
    sp.x += sp.vx * dt;
    sp.y += sp.vy * dt;
    sp.life -= dt;
    if (sp.life <= 0) { crashState.sparks.splice(i, 1); continue; }
    ctx.globalAlpha = Math.max(0, sp.life / sp.maxLife);
    ctx.fillStyle = sp.color;
    ctx.fillRect(sp.x, sp.y, sp.size, sp.size);
    ctx.globalAlpha = 1;
  }

  if (!exploded) {
    ctx.save();
    ctx.translate(rx, ry);
    ctx.rotate(tilt - 0.55);
    if (crashImages.rocket) {
      ctx.drawImage(crashImages.rocket, -38, -46, 76, 92);
    } else {
      ctx.font = '48px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('🚀', 0, 0);
    }
    ctx.restore();
  }
}

function startCrashRound() {
  const bet = getCrashAttemptCost();
  const available = Math.floor(state.spaceCrystals || 0);

  if (available < bet) {
    alert('Нужно минимум ' + bet + ' 💎 для этой попытки!');
    return;
  }

  state.spaceCrystals -= bet;
  state.crashPlays = (state.crashPlays || 0) + 1;
  updateUI();
  updateCrashBalanceUI();

  const canvas = document.getElementById('crashCanvas');
  const rect = canvas.parentElement.getBoundingClientRect();
  canvas.width = Math.max(260, Math.floor(rect.width));
  canvas.height = Math.max(200, Math.floor(rect.height));

  crashState.running = true;
  crashState.startTs = performance.now();
  crashState.lastTs = crashState.startTs;
  crashState.bet = bet;
  crashState.currentMult = 0.0;
  crashState.crashPoint = generateCrashPoint(bet, available);
  crashState.meteors = [];
  crashState.sparks = [];
  crashState.debris = [];
  crashState.stars = Array.from({ length: 28 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    s: 1.5 + Math.random() * 2,
    v: 0.8 + Math.random() * 1.5
  }));

  const multEl = document.getElementById('crashMultText');
  multEl.className = 'crash-mult-display';
  multEl.innerText = 'x0.00';

    const actionBtn = document.getElementById('btnCrashAction');
  actionBtn.classList.add('stop-mode');
  actionBtn.innerText = '🛑 СТОП! ЗАБРАТЬ 0 🪙';

  playSound(260, 620, 0.2);
  cancelAnimationFrame(crashState.rafId);
  crashState.rafId = requestAnimationFrame(loopCrashGame);
}

function getCrashCoinBasePrize() {
  return Math.max(200, Math.round(350 * Math.pow(1.23, state.level - 1) * getGoldMultiplier()));
}

function stopCrashRound(isJackpot = false) {
  if (!crashState.running) return;
  crashState.running = false;
  cancelAnimationFrame(crashState.rafId);

  const finalMult = isJackpot ? CRASH_CONFIG.maxJackpotMult : crashState.currentMult;
  const winCoins = Math.round(getCrashCoinBasePrize() * finalMult);
  state.coins += winCoins;
  updateUI();
  updateCrashBalanceUI();

  const multEl = document.getElementById('crashMultText');
  multEl.className = 'crash-mult-display profit';
  multEl.innerText = `x${finalMult.toFixed(2)}`;

  document.getElementById('crashStatusText').innerText = isJackpot
    ? `👑 ДЖЕКПОТ x${CRASH_CONFIG.maxJackpotMult}! Выигрыш: +${winCoins.toLocaleString()} 🪙!`
    : `✅ Успел! Выигрыш: +${winCoins.toLocaleString()} 🪙`;

  const actionBtn = document.getElementById('btnCrashAction');
  actionBtn.classList.remove('stop-mode');
  actionBtn.innerText = '🚀 ЗАПУСТИТЬ РАКЕТУ (' + getCrashAttemptCost() + ' 💎)';

  playSound(450, 980, 0.3);
  triggerHaptic('notification', 'success');
  drawCrashScene(finalMult, false, 0.016);
}

function explodeCrashRound() {
  crashState.running = false;
  cancelAnimationFrame(crashState.rafId);

  const multEl = document.getElementById('crashMultText');
  multEl.className = 'crash-mult-display crashed';
  multEl.innerText = `💥 x${crashState.crashPoint.toFixed(2)}`;

  document.getElementById('crashStatusText').innerText = 'Ракета взорвалась! Потеряно ' + crashState.bet + ' 💎';

  const actionBtn = document.getElementById('btnCrashAction');
  actionBtn.classList.remove('stop-mode');
  actionBtn.innerText = '🚀 ЗАПУСТИТЬ СНОВА (' + getCrashAttemptCost() + ' 💎)';

  playSound(190, 65, 0.4);
  triggerHaptic('notification', 'error');

  const canvas = document.getElementById('crashCanvas');
  spawnCrashExplosion(canvas.width * 0.48, canvas.height * 0.52);
  drawCrashScene(crashState.crashPoint, true, 0.016);
}

function loopCrashGame(ts) {
  if (!crashState.running) return;
  const dt = Math.min(0.05, (ts - crashState.lastTs) / 1000);
  crashState.lastTs = ts;
  const elapsed = (ts - crashState.startTs) / 1000;

  const mult = elapsed <= CRASH_CONFIG.timeToBreakEvenSec
    ? (elapsed / CRASH_CONFIG.timeToBreakEvenSec)
    : (1.0 + (elapsed - CRASH_CONFIG.timeToBreakEvenSec) / CRASH_CONFIG.secPerExtraMult);

  crashState.currentMult = +mult.toFixed(2);

  if (crashState.currentMult >= crashState.crashPoint && crashState.crashPoint < CRASH_CONFIG.maxJackpotMult) {
    explodeCrashRound();
    return;
  }

  if (crashState.currentMult >= CRASH_CONFIG.maxJackpotMult) {
    stopCrashRound(true);
    return;
  }

  const multEl = document.getElementById('crashMultText');
  multEl.innerText = `x${crashState.currentMult.toFixed(2)}`;
  if (crashState.currentMult >= 1.0) multEl.classList.add('profit');

  const potentialWin = Math.round(getCrashCoinBasePrize() * crashState.currentMult);
  document.getElementById('crashStatusText').innerText = crashState.currentMult < 1.0
    ? '⏳ Разгон до x1.00...'
    : '🔥 В плюсе! Жми СТОП!';
  document.getElementById('btnCrashAction').innerText = `🛑 СТОП! ЗАБРАТЬ ${potentialWin.toLocaleString()} 🪙`;

  drawCrashScene(crashState.currentMult, false, dt);
  crashState.rafId = requestAnimationFrame(loopCrashGame);
}

document.getElementById('btnCrashAction').addEventListener('click', () => {
  if (crashState.running) stopCrashRound(false);
  else startCrashRound();
});

document.querySelectorAll('.crash-chip-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    if (crashState.running) return;
    const input = document.getElementById('crashBetInput');
    const maxCoins = Math.floor(state.coins);
    const cur = Math.floor(Number(input.value)) || 10;
    const mode = btn.dataset.bet;
    if (mode === 'half') input.value = Math.max(1, Math.floor(cur / 2));
    if (mode === 'double') input.value = Math.min(maxCoins, cur * 2);
    if (mode === 'max') input.value = Math.max(1, maxCoins);
  });
});

document.getElementById('btnCloseCrashIntro').addEventListener('click', () => {
  document.getElementById('crashIntroScreen').classList.remove('open');
});

document.getElementById('btnHubLaunchCrash').addEventListener('click', () => {
  document.getElementById('gamesHubModal').classList.remove('open');
  isPaused = true;
  updateCrashBalanceUI();
  document.getElementById('crashIntroScreen').classList.add('open');
  document.getElementById('crashModal').classList.add('open');
  const canvas = document.getElementById('crashCanvas');
  const rect = canvas.parentElement.getBoundingClientRect();
  canvas.width = Math.max(260, Math.floor(rect.width));
  canvas.height = Math.max(200, Math.floor(rect.height));
  crashState.stars = Array.from({ length: 28 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    s: 1.5 + Math.random() * 2,
    v: 0.8 + Math.random() * 1.5
  }));
  drawCrashScene(0, false, 0.016);
});

document.getElementById('btnCloseCrash').addEventListener('click', () => {
  if (crashState.running) {
    alert('Сначала нажми СТОП, чтобы забрать ставку!');
    return;
  }
  isPaused = false;
  document.getElementById('crashModal').classList.remove('open');
});

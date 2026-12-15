// ============================================================================
// 🎛️ ПУЛЬТ УПРАВЛЕНИЯ МИНИ-ИГРОЙ: КОСМО-РАКЕТА
// ============================================================================
const CRASH_CONFIG = {
  timeToBreakEvenSec: 5.0,    // За сколько секунд множитель доходит до x1.00
  secPerExtraMult: 3.0,       // За сколько секунд прибавляется +1.00 после x1.00
  maxJackpotMult: 10.0,       // Максимальный джекпот
  sprites: {
    rocket: 'minigames/crash/img/rocket.webp',
    boom:   'minigames/crash/img/boom.webp'
  }
};

const crashImages = { rocket: null, boom: null };
(function initCrashAssets() {
  Object.entries(CRASH_CONFIG.sprites).forEach(([key, src]) => {
    const img = new Image();
    img.onload = () => { crashImages[key] = img; };
    img.onerror = () => {};
    img.src = src;
  });
})();

const crashState = {
  running: false,
  rafId: null,
  startTs: 0,
  bet: 0,
  currentMult: 0,
  crashPoint: 1.0,
  stars: []
};

function generateCrashPoint() {
  const r = Math.random();
  if (r < 0.250) return +(0.15 + Math.random() * 0.84).toFixed(2);
  if (r < 0.480) return +(1.00 + Math.random() * 0.99).toFixed(2);
  if (r < 0.640) return +(2.00 + Math.random() * 0.99).toFixed(2);
  if (r < 0.755) return +(3.00 + Math.random() * 0.99).toFixed(2);
  if (r < 0.805) return +(4.00 + Math.random() * 0.99).toFixed(2);
  if (r < 0.850) return +(5.00 + Math.random() * 0.99).toFixed(2);
  if (r < 0.890) return +(6.00 + Math.random() * 0.99).toFixed(2);
  if (r < 0.925) return +(7.00 + Math.random() * 0.99).toFixed(2);
  if (r < 0.955) return +(8.00 + Math.random() * 0.99).toFixed(2);
  if (r < 0.980) return +(9.00 + Math.random() * 0.99).toFixed(2);
  return CRASH_CONFIG.maxJackpotMult;
}

function updateCrashBalanceUI() {
  document.getElementById('crashBalance').innerText = Math.floor(state.coins).toLocaleString();
}
function drawCrashScene(mult, exploded = false) {
  const canvas = document.getElementById('crashCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  ctx.clearRect(0, 0, w, h);

  const speed = crashState.running ? (1.5 + mult * 2.5) : 0.4;
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  crashState.stars.forEach(st => {
    st.y += st.v * speed;
    st.x -= st.v * speed * 0.35;
    if (st.y > h) { st.y = 0; st.x = Math.random() * w; }
    if (st.x < 0) { st.x = w; }
    ctx.fillRect(st.x, st.y, st.s, st.s);
  });

  const progress = Math.min(1, mult / 5.0);
  const rx = w * 0.25 + progress * (w * 0.45);
  const ry = h * 0.78 - progress * (h * 0.48) + (crashState.running ? Math.sin(performance.now() * 0.03) * 2.5 : 0);

  const sprite = exploded ? crashImages.boom : crashImages.rocket;
  if (sprite) {
    ctx.drawImage(sprite, rx - 28, ry - 28, 56, 56);
  } else {
    ctx.font = '46px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(exploded ? '💥' : '🚀', rx, ry);
  }
}

function startCrashRound() {
  const input = document.getElementById('crashBetInput');
  const bet = Math.floor(Number(input.value));
  const available = Math.floor(state.coins);

  if (!bet || bet <= 0 || bet > available) {
    alert('Введи корректную ставку не больше твоего баланса!');
    return;
  }

  state.coins -= bet;
  updateUI();
  updateCrashBalanceUI();

  const canvas = document.getElementById('crashCanvas');
  const rect = canvas.parentElement.getBoundingClientRect();
  canvas.width = Math.max(260, Math.floor(rect.width));
  canvas.height = Math.max(200, Math.floor(rect.height));

  crashState.running = true;
  crashState.startTs = performance.now();
  crashState.bet = bet;
  crashState.currentMult = 0.0;
  crashState.crashPoint = generateCrashPoint();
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
  actionBtn.innerText = `🛑 СТОП! ЗАБРАТЬ 0 🪙`;
  input.disabled = true;

  playSound(260, 620, 0.2);
  cancelAnimationFrame(crashState.rafId);
  crashState.rafId = requestAnimationFrame(loopCrashGame);
}

function stopCrashRound(isJackpot = false) {
  if (!crashState.running) return;
  crashState.running = false;
  cancelAnimationFrame(crashState.rafId);

  const finalMult = isJackpot ? CRASH_CONFIG.maxJackpotMult : crashState.currentMult;
  const winAmount = Math.round(crashState.bet * finalMult);
  state.coins += winAmount;
  updateUI();
  updateCrashBalanceUI();

  const multEl = document.getElementById('crashMultText');
  multEl.className = 'crash-mult-display profit';
  multEl.innerText = `x${finalMult.toFixed(2)}`;

  document.getElementById('crashStatusText').innerText = isJackpot
    ? `👑 ДЖЕКПОТ x${CRASH_CONFIG.maxJackpotMult}! Выигрыш: +${winAmount.toLocaleString()} 🪙!`
    : `✅ Успел! Выигрыш: +${winAmount.toLocaleString()} 🪙`;

  const actionBtn = document.getElementById('btnCrashAction');
  actionBtn.classList.remove('stop-mode');
  actionBtn.innerText = '🚀 ЗАПУСТИТЬ РАКЕТУ';
  document.getElementById('crashBetInput').disabled = false;

  playSound(450, 980, 0.3);
  triggerHaptic('notification', 'success');
  drawCrashScene(finalMult, false);
}
function explodeCrashRound() {
  crashState.running = false;
  cancelAnimationFrame(crashState.rafId);

  const multEl = document.getElementById('crashMultText');
  multEl.className = 'crash-mult-display crashed';
  multEl.innerText = `💥 x${crashState.crashPoint.toFixed(2)}`;

  document.getElementById('crashStatusText').innerText = `Ракета взорвалась! Потеряно ${crashState.bet.toLocaleString()} 🪙`;

  const actionBtn = document.getElementById('btnCrashAction');
  actionBtn.classList.remove('stop-mode');
  actionBtn.innerText = '🚀 ЗАПУСТИТЬ СНОВА';
  document.getElementById('crashBetInput').disabled = false;

  playSound(190, 65, 0.4);
  triggerHaptic('notification', 'error');
  drawCrashScene(crashState.crashPoint, true);
}

function loopCrashGame(ts) {
  if (!crashState.running) return;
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

  const potentialWin = Math.round(crashState.bet * crashState.currentMult);
  document.getElementById('crashStatusText').innerText = crashState.currentMult < 1.0
    ? '⏳ Разгон до x1.00 (окупаемость)...'
    : `🔥 В плюсе! Жми СТОП!`;
  document.getElementById('btnCrashAction').innerText = `🛑 СТОП! ЗАБРАТЬ ${potentialWin.toLocaleString()} 🪙`;

  drawCrashScene(crashState.currentMult, false);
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
  drawCrashScene(0, false);
});

document.getElementById('btnCloseCrash').addEventListener('click', () => {
  if (crashState.running) {
    alert('Сначала нажми СТОП, чтобы забрать ставку!');
    return;
  }
  isPaused = false;
  document.getElementById('crashModal').classList.remove('open');
});


// ============================================================================
// 🎯 МИНИ-ИГРА: КОСМО-ТИР (ВХОД 30 💎 ЗА ПОПЫТКУ)
// ============================================================================
const tirState = {
  running: false,
  rafId: null,
  lastTs: 0,
  timeLeft: 20.0,
  coins: 0,
  crystals: 0,
  targets: [],
  spawnCd: 0
};

function startTirGame() {
  if ((state.spaceCrystals || 0) < 30) {
    alert('Нужно 30 💎 для запуска Космо-Тира!');
    return;
  }
  state.spaceCrystals -= 30;
  updateUI();

  const canvas = document.getElementById('tirCanvas');
  const rect = canvas.parentElement.getBoundingClientRect();
  canvas.width = Math.max(260, Math.floor(rect.width));
  canvas.height = Math.max(300, Math.floor(rect.height));

  tirState.running = true;
  tirState.lastTs = performance.now();
  tirState.timeLeft = 20.0;
  tirState.coins = 0;
  tirState.crystals = 0;
  tirState.targets = [];
  tirState.spawnCd = 0.2;

  document.getElementById('tirIntroScreen').classList.remove('open');
  document.getElementById('tirResultScreen').classList.remove('open');
  cancelAnimationFrame(tirState.rafId);
  tirState.rafId = requestAnimationFrame(loopTirGame);
}

function finishTirGame() {
  if (!tirState.running) return;
  tirState.running = false;
  cancelAnimationFrame(tirState.rafId);

  state.coins += tirState.coins;
  state.spaceCrystals = (state.spaceCrystals || 0) + tirState.crystals;
  updateUI();

  document.getElementById('tirEndStats').innerHTML =
    'Добыча: <b style="color:#fbbf24;">+' + tirState.coins.toLocaleString() + ' 🪙</b> и <b style="color:#38bdf8;">+' + tirState.crystals + ' 💎</b>';
  document.getElementById('tirResultScreen').classList.add('open');
}

function loopTirGame(ts) {
  if (!tirState.running) return;
  const dt = Math.min(0.05, (ts - tirState.lastTs) / 1000);
  tirState.lastTs = ts;
  tirState.timeLeft = Math.max(0, tirState.timeLeft - dt);

  if (tirState.timeLeft <= 0) {
    finishTirGame();
    return;
  }

  const canvas = document.getElementById('tirCanvas');
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  tirState.spawnCd -= dt;
  if (tirState.spawnCd <= 0) {
    tirState.spawnCd = 0.42;
    const roll = Math.random();
    const kind = roll < 0.22 ? 'bomb' : (roll < 0.52 ? 'gold' : 'ufo');
    const fromLeft = Math.random() < 0.5;
    tirState.targets.push({
      x: fromLeft ? -25 : w + 25,
      y: 45 + Math.random() * (h - 90),
      vx: (fromLeft ? 1 : -1) * (120 + Math.random() * 140),
      r: kind === 'gold' ? 20 : 25,
      kind: kind
    });
  }

  ctx.clearRect(0, 0, w, h);
  for (let i = tirState.targets.length - 1; i >= 0; i--) {
    const t = tirState.targets[i];
    t.x += t.vx * dt;
    if (t.x < -50 || t.x > w + 50) { tirState.targets.splice(i, 1); continue; }

    ctx.font = (t.r * 1.6) + 'px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(t.kind === 'bomb' ? '💣' : (t.kind === 'gold' ? '👑' : '🛸'), t.x, t.y);
  }

  document.getElementById('tirTimeHud').innerText = tirState.timeLeft.toFixed(1) + 'с';
  document.getElementById('tirCoinsHud').innerText = tirState.coins.toLocaleString();
  document.getElementById('tirCrHud').innerText = tirState.crystals;
  tirState.rafId = requestAnimationFrame(loopTirGame);
}

document.getElementById('tirCanvas')?.addEventListener('pointerdown', (e) => {
  if (!tirState.running) return;
  const rect = e.target.getBoundingClientRect();
  const px = e.clientX - rect.left;
  const py = e.clientY - rect.top;

  for (let i = tirState.targets.length - 1; i >= 0; i--) {
    const t = tirState.targets[i];
    if (Math.hypot(px - t.x, py - t.y) <= t.r + 12) {
      tirState.targets.splice(i, 1);
      if (t.kind === 'bomb') {
        tirState.timeLeft = Math.max(0, tirState.timeLeft - 3.0);
        playSound(160, 70, 0.25);
        triggerHaptic('notification', 'error');
      } else if (t.kind === 'gold') {
        tirState.crystals += 4 + Math.floor(Math.random() * 5);
        playSound(520, 1120, 0.15);
        triggerHaptic('impact', 'medium');
      } else {
        tirState.coins += Math.round(90 * Math.pow(1.22, state.level - 1) * getGoldMultiplier());
        playSound(420, 840, 0.1);
        triggerHaptic('impact', 'light');
      }
      break;
    }
  }
});

document.getElementById('btnHubLaunchTir')?.addEventListener('click', () => {
  document.getElementById('gamesHubModal').classList.remove('open');
  isPaused = true;
  document.getElementById('tirIntroScreen').classList.add('open');
  document.getElementById('tirResultScreen').classList.remove('open');
  document.getElementById('tirModal').classList.add('open');
});
document.getElementById('btnStartTir')?.addEventListener('click', startTirGame);
document.getElementById('btnRestartTir')?.addEventListener('click', startTirGame);
document.getElementById('btnCloseTir')?.addEventListener('click', () => {
  if (tirState.running) finishTirGame();
  isPaused = false;
  document.getElementById('tirModal').classList.remove('open');
});

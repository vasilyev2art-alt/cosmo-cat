// ============================================================================
// 🎛️ ПУЛЬТ УПРАВЛЕНИЯ МИНИ-ИГРОЙ: КОСМО-ПРЫЖОК
// ============================================================================
const JUMP_CONFIG = {
  gravity: 1180,              // Сила притяжения
  jumpVelocity: -575,         // Скорость обычного прыжка
  springVelocity: -880,       // Скорость прыжка от пружины
  jetpackVelocity: -820,      // Скорость полёта на ранце
  jetpackDuration: 2.6,       // Длительность ранца (сек)
  movingPlatformChance: 0.22, // Шанс синей движущейся платформы
  fragilePlatformChance: 0.14,// Шанс коричневой хрупкой платформы
  jetpackChance: 0.06,        // Шанс ранца на платформе
  springChance: 0.10,         // Шанс пружины на платформе
  coinChance: 0.45,           // Шанс монеты над платформой
  sprites: {
    coin: 'minigames/jump/img/coin.webp',
    jetpack: 'minigames/jump/img/jetpack.webp'
  }
};

const jumpImages = { coin: null, jetpack: null };
(function initJumpAssets() {
  Object.entries(JUMP_CONFIG.sprites).forEach(([key, src]) => {
    const img = new Image();
    img.onload = () => { jumpImages[key] = img; };
    img.onerror = () => {};
    img.src = src;
  });
})();

const jumpState = {
  running: false,
  rafId: null,
  lastTs: 0,
  px: 160,
  py: 300,
  targetX: 160,
  vy: 0,
  heightMeters: 0,
  earned: 0,
  jetpackTimer: 0,
  platforms: [],
  coins: [],
  stars: []
};

function getJumpCoinValue() {
  return Math.max(5, Math.round(16 * Math.pow(1.24, state.level - 1) * getGoldMultiplier()));
}

function spawnJumpPlatform(y, w) {
  const pw = 66;
  const r = Math.random();
  let type = 'normal';
  if (r < JUMP_CONFIG.movingPlatformChance) type = 'moving';
  else if (r < JUMP_CONFIG.movingPlatformChance + JUMP_CONFIG.fragilePlatformChance) type = 'fragile';

  let item = null;
  if (type !== 'fragile') {
    const ir = Math.random();
    if (ir < JUMP_CONFIG.jetpackChance) item = 'jetpack';
    else if (ir < JUMP_CONFIG.jetpackChance + JUMP_CONFIG.springChance) item = 'spring';
  }

  return {
    x: 10 + Math.random() * (w - pw - 20),
    y,
    w: pw,
    h: 13,
    type,
    vx: type === 'moving' ? (Math.random() < 0.5 ? 75 : -75) : 0,
    broken: false,
    item
  };
}

function startJumpGame() {
  const canvas = document.getElementById('jumpCanvas');
  const rect = canvas.parentElement.getBoundingClientRect();
  const w = Math.max(260, Math.floor(rect.width));
  const h = Math.max(320, Math.floor(rect.height));
  canvas.width = w;
  canvas.height = h;

  jumpState.running = true;
  jumpState.lastTs = performance.now();
  jumpState.px = w / 2;
  jumpState.targetX = w / 2;
  jumpState.py = h - 90;
  jumpState.vy = JUMP_CONFIG.jumpVelocity;
  jumpState.heightMeters = 0;
  jumpState.earned = 0;
  jumpState.jetpackTimer = 0;
  jumpState.platforms = [];
  jumpState.coins = [];
  jumpState.stars = Array.from({ length: 30 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    s: 1 + Math.random() * 2
  }));

  jumpState.platforms.push({
    x: w / 2 - 50,
    y: h - 55,
    w: 100,
    h: 14,
    type: 'normal',
    vx: 0,
    broken: false,
    item: null
  });

  for (let y = h - 125; y > -40; y -= 68) {
    const pl = spawnJumpPlatform(y, w);
    jumpState.platforms.push(pl);
    if (Math.random() < JUMP_CONFIG.coinChance) {
      jumpState.coins.push({ x: pl.x + pl.w / 2, y: pl.y - 22, r: 11 });
    }
  }

  document.getElementById('jumpResult').classList.remove('open');
  document.getElementById('jumpHeightHud').innerText = '0 м';
  document.getElementById('jumpRewardHud').innerText = '0';

  cancelAnimationFrame(jumpState.rafId);
  jumpState.rafId = requestAnimationFrame(loopJumpGame);
}

function finishJumpGame(fellDown = true) {
  if (!jumpState.running) return;
  jumpState.running = false;
  cancelAnimationFrame(jumpState.rafId);

  const heightBonus = Math.round((jumpState.heightMeters / 10) * (getJumpCoinValue() * 0.4));
  const totalPrize = jumpState.earned + heightBonus;
  state.coins += totalPrize;
  updateUI();

  if (fellDown) {
    playSound(210, 80, 0.35);
    triggerHaptic('notification', 'error');
  } else {
    playSound(450, 900, 0.25);
    triggerHaptic('notification', 'success');
  }

  document.getElementById('jumpEndStats').innerHTML = `
    Высота подъёма: <b>${jumpState.heightMeters} м</b><br>
    Собрано + бонус высоты: <b style="color:#fbbf24;">+${totalPrize.toLocaleString()} 🪙</b>
  `;
  document.getElementById('jumpResult').classList.add('open');
}

function loopJumpGame(ts) {
  if (!jumpState.running) return;
  const dt = Math.min(0.05, (ts - jumpState.lastTs) / 1000);
  jumpState.lastTs = ts;

  const canvas = document.getElementById('jumpCanvas');
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  jumpState.px += (jumpState.targetX - jumpState.px) * Math.min(1, dt * 15);
  if (jumpState.px < -15) { jumpState.px = w + 15; jumpState.targetX = jumpState.px; }
  if (jumpState.px > w + 15) { jumpState.px = -15; jumpState.targetX = jumpState.px; }

  if (jumpState.jetpackTimer > 0) {
    jumpState.jetpackTimer -= dt;
    jumpState.vy = JUMP_CONFIG.jetpackVelocity;
  } else {
    jumpState.vy += JUMP_CONFIG.gravity * dt;
  }
  jumpState.py += jumpState.vy * dt;

  if (jumpState.py < h * 0.42) {
    const dy = (h * 0.42) - jumpState.py;
    jumpState.py = h * 0.42;
    jumpState.heightMeters += Math.round(dy * 0.12);

    jumpState.stars.forEach(st => {
      st.y += dy * 0.35;
      if (st.y > h) { st.y = 0; st.x = Math.random() * w; }
    });

    jumpState.platforms.forEach(pl => { pl.y += dy; });
    jumpState.coins.forEach(c => { c.y += dy; });

    let minY = h;
    jumpState.platforms.forEach(pl => { if (pl.y < minY) minY = pl.y; });
    while (minY > 68) {
      minY -= (64 + Math.random() * 14);
      const newPl = spawnJumpPlatform(minY, w);
      jumpState.platforms.push(newPl);
      if (Math.random() < JUMP_CONFIG.coinChance) {
        jumpState.coins.push({ x: newPl.x + newPl.w / 2, y: newPl.y - 22, r: 11 });
      }
    }
  }

  jumpState.platforms.forEach(pl => {
    if (pl.type === 'moving') {
      pl.x += pl.vx * dt;
      if (pl.x <= 6 || pl.x + pl.w >= w - 6) pl.vx *= -1;
    }

    if (!pl.broken && jumpState.vy > 0) {
      const footY = jumpState.py + 18;
      const prevFootY = footY - jumpState.vy * dt;
      if (
        jumpState.px + 12 > pl.x &&
        jumpState.px - 12 < pl.x + pl.w &&
        prevFootY <= pl.y + 6 &&
        footY >= pl.y
      ) {
        if (pl.type === 'fragile') {
          pl.broken = true;
          playSound(170, 95, 0.12);
        } else if (pl.item === 'jetpack') {
          pl.item = null;
          jumpState.jetpackTimer = JUMP_CONFIG.jetpackDuration;
          playSound(380, 1100, 0.25);
          triggerHaptic('notification', 'success');
        } else if (pl.item === 'spring') {
          jumpState.vy = JUMP_CONFIG.springVelocity;
          playSound(350, 880, 0.16);
          triggerHaptic('impact', 'medium');
        } else {
          jumpState.vy = JUMP_CONFIG.jumpVelocity;
          playSound(280, 520, 0.08);
          triggerHaptic('impact', 'light');
        }
      }
    }
  });

  jumpState.platforms = jumpState.platforms.filter(pl => pl.y < h + 40 && !pl.broken);

  for (let i = jumpState.coins.length - 1; i >= 0; i--) {
    const c = jumpState.coins[i];
    if (c.y > h + 30) { jumpState.coins.splice(i, 1); continue; }
    if (Math.hypot(c.x - jumpState.px, c.y - jumpState.py) < 28) {
      jumpState.earned += getJumpCoinValue();
      playSound(540, 940, 0.08);
      triggerHaptic('impact', 'light');
      jumpState.coins.splice(i, 1);
    }
  }

  if (jumpState.py > h + 35) {
    finishJumpGame(true);
    return;
  }

  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  jumpState.stars.forEach(st => ctx.fillRect(st.x, st.y, st.s, st.s));

  jumpState.platforms.forEach(pl => {
    ctx.fillStyle = pl.type === 'moving' ? '#38bdf8' : (pl.type === 'fragile' ? '#b45309' : '#22c55e');
    ctx.beginPath();
    ctx.roundRect(pl.x, pl.y, pl.w, pl.h, 6);
    ctx.fill();

    if (pl.item === 'spring') {
      ctx.fillStyle = '#facc15';
      ctx.fillRect(pl.x + pl.w / 2 - 8, pl.y - 7, 16, 7);
    } else if (pl.item === 'jetpack') {
      if (jumpImages.jetpack) {
        ctx.drawImage(jumpImages.jetpack, pl.x + pl.w / 2 - 12, pl.y - 24, 24, 24);
      } else {
        ctx.font = '18px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('🚀', pl.x + pl.w / 2, pl.y - 6);
      }
    }
  });

  jumpState.coins.forEach(c => {
    if (jumpImages.coin) {
      ctx.drawImage(jumpImages.coin, c.x - c.r, c.y - c.r, c.r * 2, c.r * 2);
    } else {
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
      ctx.fillStyle = '#fbbf24';
      ctx.fill();
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('🪙', c.x, c.y + 1);
    }
  });

  const heroIcon = getCurrentHeroStage().icon || '🐱';
  if (jumpState.jetpackTimer > 0) {
    ctx.font = '24px sans-serif';
    ctx.fillText('🔥', jumpState.px, jumpState.py + 22);
  }
  ctx.font = '34px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(heroIcon, jumpState.px, jumpState.py);

  const liveBonus = Math.round((jumpState.heightMeters / 10) * (getJumpCoinValue() * 0.4));
  document.getElementById('jumpHeightHud').innerText = `${jumpState.heightMeters} м`;
  document.getElementById('jumpRewardHud').innerText = (jumpState.earned + liveBonus).toLocaleString();

  jumpState.rafId = requestAnimationFrame(loopJumpGame);
}

const jumpCanvasEl = document.getElementById('jumpCanvas');
function updateJumpTargetFromEvent(e) {
  const rect = jumpCanvasEl.getBoundingClientRect();
  const clientX = e.touches ? e.touches[0].clientX : e.clientX;
  jumpState.targetX = clientX - rect.left;
}
jumpCanvasEl.addEventListener('pointerdown', updateJumpTargetFromEvent);
jumpCanvasEl.addEventListener('pointermove', (e) => {
  if (e.buttons > 0 || e.pointerType === 'touch') updateJumpTargetFromEvent(e);
});

document.getElementById('btnHubLaunchJump').addEventListener('click', () => {
  document.getElementById('gamesHubModal').classList.remove('open');
  isPaused = true;
  jumpState.running = false;
  cancelAnimationFrame(jumpState.rafId);
  document.getElementById('jumpResult').classList.remove('open');
  document.getElementById('jumpIntroScreen').classList.add('open');
  document.getElementById('jumpModal').classList.add('open');
});

document.getElementById('btnStartJumpIntro').addEventListener('click', () => {
  document.getElementById('jumpIntroScreen').classList.remove('open');
  startJumpGame();
});

document.getElementById('btnRestartJump').addEventListener('click', () => startJumpGame());

document.getElementById('btnCloseJump').addEventListener('click', () => {
  if (jumpState.running) finishJumpGame(false);
  isPaused = false;
  document.getElementById('jumpModal').classList.remove('open');
});

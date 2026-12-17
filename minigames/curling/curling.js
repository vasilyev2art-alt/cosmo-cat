// ============================================================================
// 🥌 МИНИ-ИГРА: КОСМО-КЁРЛИНГ (СТАРТ 20 💎 + 2 💎 ЗА КАЖДЫЙ БРОСОК)
// ============================================================================
const curlingDiskImg = new Image();
curlingDiskImg.src = 'minigames/curling/img/disk.webp';

const curlingState = {
  moving: false,
  rafId: null,
  lastTs: 0,
  bet: 20,
  diskY: 320,
  vy: 0
};

function getCurlingAttemptCost() {
  return 10;
}

function updateCurlingCostUI() {
  const cost = getCurlingAttemptCost();
  document.getElementById('curlingBalHud').innerText = Math.floor(state.spaceCrystals || 0).toLocaleString();
  const costHud = document.getElementById('curlingBetCostHud');
  if (costHud) costHud.innerText = cost + ' 💎';
  const btn = document.getElementById('btnLaunchCurling');
  if (btn) btn.innerText = '🥌 ТОЛКНУТЬ ДИСК (' + cost + ' 💎)';
}

function drawCurlingArena() {
  const canvas = document.getElementById('curlingCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(w * 0.2, 10, w * 0.6, h - 20);

  const zones = [
    { y: 20,  h: 35, color: 'rgba(239,68,68,0.45)',  label: '💥 ПРОПАСТЬ (0x)' },
    { y: 55,  h: 40, color: 'rgba(251,191,36,0.55)', label: '👑 ЗОЛОТО x5' },
    { y: 95,  h: 45, color: 'rgba(56,189,248,0.45)', label: '💎 СЕКТОР x3' },
    { y: 140, h: 50, color: 'rgba(34,197,94,0.35)',  label: '✅ ЗОНА x1.5' }
  ];
  zones.forEach(z => {
    ctx.fillStyle = z.color;
    ctx.fillRect(w * 0.2, z.y, w * 0.6, z.h);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 12px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(z.label, w / 2, z.y + z.h / 2 + 4);
  });

   if (curlingDiskImg.complete && curlingDiskImg.naturalWidth > 0) {
    ctx.drawImage(curlingDiskImg, w / 2 - 22, curlingState.diskY - 22, 44, 44);
  } else {
    ctx.beginPath();
    ctx.arc(w / 2, curlingState.diskY, 18, 0, Math.PI * 2);
    ctx.fillStyle = '#38bdf8';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#fbbf24';
    ctx.stroke();
  }
}


function loopCurling(ts) {
  if (!curlingState.moving) return;
  const dt = Math.min(0.05, (ts - curlingState.lastTs) / 1000);
  curlingState.lastTs = ts;

  curlingState.diskY -= curlingState.vy * dt;
  curlingState.vy = Math.max(0, curlingState.vy - 260 * dt);
  drawCurlingArena();

  if (curlingState.diskY <= 48 || curlingState.vy <= 0) {
    curlingState.moving = false;
    let mult = 0;
    if (curlingState.diskY > 48 && curlingState.diskY <= 95) mult = 5;
    else if (curlingState.diskY > 95 && curlingState.diskY <= 140) mult = 3;
    else if (curlingState.diskY > 140 && curlingState.diskY <= 190) mult = 1.5;

      const baseCoins = Math.max(250, Math.round(450 * Math.pow(1.23, state.level - 1) * getGoldMultiplier()));
    const win = Math.round(baseCoins * mult);
    state.coins += win;
    updateUI();
    updateCurlingCostUI();
    document.getElementById('btnLaunchCurling').disabled = false;
    playSound(win > 0 ? 480 : 180, win > 0 ? 980 : 75, 0.25);
    alert(win > 0 ? '🥌 Отличный бросок! Выигрыш: +' + win.toLocaleString() + ' 🪙 (x' + mult + ')!' : '💥 Диск улетел в пропасть или не доехал! Потеряно ' + curlingState.bet + ' 💎.');

    return;
  }
  curlingState.rafId = requestAnimationFrame(loopCurling);
}

document.getElementById('btnLaunchCurling')?.addEventListener('click', () => {
  if (curlingState.moving) return;
  const bet = getCurlingAttemptCost();
  if ((state.spaceCrystals || 0) < bet) {
    alert('Нужно минимум ' + bet + ' 💎 для этой попытки!');
    return;
  }

  state.spaceCrystals -= bet;
  state.curlingPlays = (state.curlingPlays || 0) + 1;
  updateUI();
  updateCurlingCostUI();

   const canvas = document.getElementById('curlingCanvas');
  const startY = canvas.height - 40;
  const roll = Math.random();
  let targetY;

  if (roll < 0.05) {
    // 5% шанс: Золотая зона x5 (y: 55..95)
    targetY = 60 + Math.random() * 30;
  } else if (roll < 0.13) {
    // 8% шанс: Сектор x3 (y: 95..140)
    targetY = 100 + Math.random() * 35;
  } else if (roll < 0.48) {
    // 35% шанс: Зона x1.5 (y: 140..190)
    targetY = 145 + Math.random() * 40;
  } else if (roll < 0.74) {
    // 26% шанс: Недолёт до призовых зон (y: 196..255)
    targetY = 196 + Math.random() * 55;
  } else {
    // 26% шанс: Перелёт в пропасть 0x (y <= 48)
    targetY = 25 + Math.random() * 18;
  }

  const dist = Math.max(20, startY - targetY);
  curlingState.bet = bet;
  curlingState.diskY = startY;
  curlingState.vy = Math.sqrt(2 * 260 * dist);
  curlingState.moving = true;
  curlingState.lastTs = performance.now();
  document.getElementById('btnLaunchCurling').disabled = true;
  curlingState.rafId = requestAnimationFrame(loopCurling);
});

document.getElementById('btnHubLaunchCurling')?.addEventListener('click', () => {
  document.getElementById('gamesHubModal').classList.remove('open');
  isPaused = true;
  updateCurlingCostUI();
  document.getElementById('curlingModal').classList.add('open');
  const canvas = document.getElementById('curlingCanvas');
  const rect = canvas.parentElement.getBoundingClientRect();
  canvas.width = Math.max(260, Math.floor(rect.width));
  canvas.height = Math.max(300, Math.floor(rect.height));
  curlingState.diskY = canvas.height - 40;
  drawCurlingArena();
});

document.getElementById('btnCloseCurling')?.addEventListener('click', () => {
  if (curlingState.moving) return;
  isPaused = false;
  document.getElementById('curlingModal').classList.remove('open');
});

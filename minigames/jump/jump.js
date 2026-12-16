// ============================================================================
// 🎛️ ПУЛЬТ УПРАВЛЕНИЯ МИНИ-ИГРОЙ: КОСМО-ПРЫЖОК
// ============================================================================
const JUMP_CONFIG = {
  gravity: 1150,
  jumpVelocity: -585,
  springVelocity: -920,
  energyBoostDuration: 4.5,
  energyJumpMult: 1.32,
  doubleJumpCooldown: 3.0,
  neonFlipInterval: 3.0,
  sprites: {
    plat1: 'minigames/jump/img/plat1.webp', // Ржавая ветхая
    plat2: 'minigames/jump/img/plat2.webp', // С двигателями
    plat3: 'minigames/jump/img/plat3.webp', // Батут
    plat4: 'minigames/jump/img/plat4.webp', // Неоновая перевёртыш
    plat5: 'minigames/jump/img/plat5.webp', // Техногенная
    plat6: 'minigames/jump/img/plat6.webp', // Липкая со слизью
    energy: 'minigames/flight/img/energy.webp',
    chest: 'img/gift.webp',
    coin: 'minigames/jump/img/coin.webp'
  }
};

const jumpImages = {};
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
  energyTimer: 0,
  doubleJumpCd: 0,
  stuckPlatform: null,
  platforms: [],
  items: [],
  particles: [],
  stars: []
};

function getJumpCoinValue() {
  const heightMult = 1 + Math.floor(jumpState.heightMeters / 250) * 0.25;
  return Math.max(3, Math.round(8 * Math.pow(1.24, state.level - 1) * getGoldMultiplier() * heightMult));
}

function spawnJumpPlatform(y, w) {
  const pw = 76;
  const hFactor = Math.min(1, jumpState.heightMeters / 1200);
  const r = Math.random();

  let type = 'normal';
  const fragileW = 0.08 + hFactor * 0.22;
  const neonW    = 0.05 + hFactor * 0.24;
  const movingW  = 0.16 + hFactor * 0.08;
  const stickyW  = 0.08 + hFactor * 0.08;
  const bounceW  = Math.max(0.06, 0.18 - hFactor * 0.10);

  if (r < fragileW) type = 'fragile';
  else if (r < fragileW + neonW) type = 'neon';
  else if (r < fragileW + neonW + movingW) type = 'moving';
  else if (r < fragileW + neonW + movingW + stickyW) type = 'sticky';
  else if (r < fragileW + neonW + movingW + stickyW + bounceW) type = 'bounce';

  const pl = {
    x: 10 + Math.random() * (w - pw - 20),
    y,
    w: pw,
    h: 22,
    type,
    vx: type === 'moving' ? (Math.random() < 0.5 ? 85 : -85) : 0,
    flipTimer: Math.random() * JUMP_CONFIG.neonFlipInterval,
    spikesUp: false,
    broken: false
  };

  if (type !== 'fragile' && type !== 'neon') {
    const ir = Math.random();
    if (ir < 0.035) {
      jumpState.items.push({ x: pl.x + pw / 2, y: pl.y - 22, r: 15, kind: 'chest' });
    } else if (ir < 0.10) {
      jumpState.items.push({ x: pl.x + pw / 2, y: pl.y - 20, r: 13, kind: 'energy' });
    } else if (ir < 0.42) {
      jumpState.items.push({ x: pl.x + pw / 2, y: pl.y - 18, r: 11, kind: 'coin' });
    }
  }
  return pl;
}

function spawnBreakParticles(x, y, color) {
  for (let i = 0; i < 14; i++) {
    const ang = Math.random() * Math.PI * 2;
    const spd = 60 + Math.random() * 140;
    jumpState.particles.push({
      x, y,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd,
      life: 0.45 + Math.random() * 0.25,
      maxLife: 0.7,
      color: i % 2 === 0 ? color : '#fef08a',
      size: 3 + Math.random() * 3
    });
  }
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
  jumpState.py = h - 95;
  jumpState.vy = JUMP_CONFIG.jumpVelocity;
  jumpState.heightMeters = 0;
  jumpState.earned = 0;
  jumpState.energyTimer = 0;
  jumpState.doubleJumpCd = 0;
  jumpState.stuckPlatform = null;
  jumpState.platforms = [];
  jumpState.items = [];
  jumpState.particles = [];
  jumpState.stars = Array.from({ length: 34 }, () => ({
    x: Math.random() * w, y: Math.random() * h, s: 1 + Math.random() * 2
  }));

  jumpState.platforms.push({
    x: w / 2 - 55, y: h - 55, w: 110, h: 24,
    type: 'normal', vx: 0, flipTimer: 0, spikesUp: false, broken: false
  });

  for (let y = h - 125; y > -40; y -= 68) {
    jumpState.platforms.push(spawnJumpPlatform(y, w));
  }

  document.getElementById('jumpResult').classList.remove('open');
  cancelAnimationFrame(jumpState.rafId);
  jumpState.rafId = requestAnimationFrame(loopJumpGame);
}

function finishJumpGame(fellDown = true) {
  if (!jumpState.running) return;
  jumpState.running = false;
  cancelAnimationFrame(jumpState.rafId);

  const heightBonus = Math.round((jumpState.heightMeters / 8) * (getJumpCoinValue() * 0.5));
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

function triggerJumpTapAction() {
  if (!jumpState.running) return;

  if (jumpState.stuckPlatform) {
    jumpState.stuckPlatform = null;
    const boost = jumpState.energyTimer > 0 ? JUMP_CONFIG.energyJumpMult : 1;
    jumpState.vy = JUMP_CONFIG.jumpVelocity * boost;
    playSound(310, 620, 0.1);
    triggerHaptic('impact', 'medium');
    return;
  }

  if (jumpState.doubleJumpCd <= 0) {
    jumpState.doubleJumpCd = JUMP_CONFIG.doubleJumpCooldown;
    const boost = jumpState.energyTimer > 0 ? JUMP_CONFIG.energyJumpMult : 1;
    jumpState.vy = JUMP_CONFIG.jumpVelocity * 0.95 * boost;
    spawnBreakParticles(jumpState.px, jumpState.py + 18, '#38bdf8');
    playSound(420, 860, 0.14);
    triggerHaptic('impact', 'medium');
  }
}

function loopJumpGame(ts) {
  if (!jumpState.running) return;
  const dt = Math.min(0.05, (ts - jumpState.lastTs) / 1000);
  jumpState.lastTs = ts;

  const canvas = document.getElementById('jumpCanvas');
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  if (jumpState.energyTimer > 0) jumpState.energyTimer = Math.max(0, jumpState.energyTimer - dt);
  if (jumpState.doubleJumpCd > 0) jumpState.doubleJumpCd = Math.max(0, jumpState.doubleJumpCd - dt);

  jumpState.px += (jumpState.targetX - jumpState.px) * Math.min(1, dt * 15);
  if (jumpState.px < -15) { jumpState.px = w + 15; jumpState.targetX = jumpState.px; }
  if (jumpState.px > w + 15) { jumpState.px = -15; jumpState.targetX = jumpState.px; }

  if (jumpState.stuckPlatform) {
    const sp = jumpState.stuckPlatform;
    const offPlatform = jumpState.px < sp.x - 10 || jumpState.px > sp.x + sp.w + 10;
    if (offPlatform || sp.y > h + 20) {
      jumpState.stuckPlatform = null;
      jumpState.vy = 40;
    } else {
      jumpState.vy = 0;
      jumpState.py = sp.y - 20;
    }
  } else {
    jumpState.vy += JUMP_CONFIG.gravity * dt;
    jumpState.py += jumpState.vy * dt;
  }

  if (jumpState.py < h * 0.42) {
    const dy = (h * 0.42) - jumpState.py;
    jumpState.py = h * 0.42;
    jumpState.heightMeters += Math.round(dy * 0.12);

    jumpState.stars.forEach(st => {
      st.y += dy * 0.35;
      if (st.y > h) { st.y = 0; st.x = Math.random() * w; }
    });
    jumpState.platforms.forEach(pl => { pl.y += dy; });
    jumpState.items.forEach(it => { it.y += dy; });

    let minY = h;
    jumpState.platforms.forEach(pl => { if (pl.y < minY) minY = pl.y; });
    while (minY > 68) {
      minY -= (64 + Math.random() * 14);
      jumpState.platforms.push(spawnJumpPlatform(minY, w));
    }
  }

  const jumpMult = jumpState.energyTimer > 0 ? JUMP_CONFIG.energyJumpMult : 1.0;

  for (const pl of jumpState.platforms) {
    if (pl.type === 'moving') {
      pl.x += pl.vx * dt;
      if (pl.x <= 6 || pl.x + pl.w >= w - 6) pl.vx *= -1;
    }
    if (pl.type === 'neon') {
      pl.flipTimer += dt;
      if (pl.flipTimer >= JUMP_CONFIG.neonFlipInterval) {
        pl.flipTimer = 0;
        pl.spikesUp = !pl.spikesUp;
      }
    }

    if (!pl.broken && !jumpState.stuckPlatform && jumpState.vy > 0) {
      const footY = jumpState.py + 20;
      const prevFootY = footY - jumpState.vy * dt;
      if (jumpState.px + 14 > pl.x && jumpState.px - 14 < pl.x + pl.w && prevFootY <= pl.y + 8 && footY >= pl.y) {
        if (pl.type === 'neon' && pl.spikesUp) {
          spawnBreakParticles(jumpState.px, jumpState.py, '#f43f5e');
          finishJumpGame(true);
          return;
        } else if (pl.type === 'fragile') {
          jumpState.vy = JUMP_CONFIG.jumpVelocity * jumpMult;
          pl.broken = true;
          spawnBreakParticles(pl.x + pl.w / 2, pl.y + 8, '#ea580c');
          playSound(210, 110, 0.16);
          triggerHaptic('impact', 'medium');
        } else if (pl.type === 'bounce') {
          jumpState.vy = JUMP_CONFIG.springVelocity * jumpMult;
          spawnBreakParticles(pl.x + pl.w / 2, pl.y, '#38bdf8');
          playSound(360, 920, 0.16);
          triggerHaptic('impact', 'medium');
        } else if (pl.type === 'sticky') {
          jumpState.stuckPlatform = pl;
          jumpState.vy = 0;
          playSound(190, 260, 0.1);
        } else {
          jumpState.vy = JUMP_CONFIG.jumpVelocity * jumpMult;
          playSound(280, 520, 0.08);
          triggerHaptic('impact', 'light');
        }
      }
    }
  }

  jumpState.platforms = jumpState.platforms.filter(pl => pl.y < h + 45 && !pl.broken);

  for (let i = jumpState.items.length - 1; i >= 0; i--) {
    const it = jumpState.items[i];
    if (it.y > h + 30) { jumpState.items.splice(i, 1); continue; }
    if (Math.hypot(it.x - jumpState.px, it.y - jumpState.py) < 30) {
      if (it.kind === 'coin') {
        jumpState.earned += getJumpCoinValue();
        playSound(540, 940, 0.08);
      } else if (it.kind === 'energy') {
        jumpState.energyTimer = JUMP_CONFIG.energyBoostDuration;
        jumpState.vy = Math.min(jumpState.vy, JUMP_CONFIG.jumpVelocity * JUMP_CONFIG.energyJumpMult);
        playSound(420, 1120, 0.22);
      } else if (it.kind === 'chest') {
        const chestPrize = getJumpCoinValue() * 14;
        jumpState.earned += chestPrize;
        spawnBreakParticles(it.x, it.y, '#fbbf24');
        playSound(460, 1080, 0.28);
      }
      triggerHaptic('impact', 'light');
      jumpState.items.splice(i, 1);
    }
  }

  if (jumpState.py > h + 38) {
    finishJumpGame(true);
    return;
  }

  const alarmPct = Math.min(1, jumpState.heightMeters / 1500);
  const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
  bgGrad.addColorStop(0, `rgb(${Math.round(15 + alarmPct * 65)}, ${Math.round(23 - alarmPct * 15)}, ${Math.round(42 - alarmPct * 18)})`);
  bgGrad.addColorStop(1, '#05070d');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  jumpState.stars.forEach(st => ctx.fillRect(st.x, st.y, st.s, st.s));

  const spriteKeyMap = {
    fragile: 'plat1', moving: 'plat2', bounce: 'plat3',
    neon: 'plat4', normal: 'plat5', sticky: 'plat6'
  };
  jumpState.platforms.forEach(pl => {
    const img = jumpImages[spriteKeyMap[pl.type]];
    ctx.save();
    ctx.translate(pl.x + pl.w / 2, pl.y + pl.h / 2);
    if (pl.type === 'neon' && !pl.spikesUp) {
      ctx.scale(1, -1);
    }
    if (img) {
      ctx.drawImage(img, -pl.w / 2, -pl.h / 2 - 4, pl.w, pl.h + 10);
    } else {
      ctx.fillStyle = pl.type === 'neon' ? (pl.spikesUp ? '#ef4444' : '#38bdf8') : '#22c55e';
      ctx.fillRect(-pl.w / 2, -pl.h / 2, pl.w, pl.h);
    }
    ctx.restore();
  });

  jumpState.items.forEach(it => {
    const img = jumpImages[it.kind];
    if (img) {
      ctx.drawImage(img, it.x - it.r, it.y - it.r, it.r * 2, it.r * 2);
    } else {
      ctx.font = '20px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(it.kind === 'chest' ? '🎁' : (it.kind === 'energy' ? '⚡' : '🪙'), it.x, it.y);
    }
  });

  for (let i = jumpState.particles.length - 1; i >= 0; i--) {
    const pt = jumpState.particles[i];
    pt.x += pt.vx * dt;
    pt.y += pt.vy * dt;
    pt.life -= dt;
    if (pt.life <= 0) { jumpState.particles.splice(i, 1); continue; }
    ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
    ctx.fillStyle = pt.color;
    ctx.fillRect(pt.x, pt.y, pt.size, pt.size);
    ctx.globalAlpha = 1;
  }

  if (jumpState.energyTimer > 0) {
    const pulseR = 28 + Math.sin(ts * 0.02) * 4;
    ctx.beginPath();
    ctx.arc(jumpState.px, jumpState.py, pulseR, 0, Math.PI * 2);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = 'rgba(56, 189, 248, 0.18)';
    ctx.fill();
  }

  const heroStage = getCurrentHeroStage();
  const baseHeroImg = document.querySelector('#catVisual .hero-base-img');
  if (baseHeroImg && baseHeroImg.complete && baseHeroImg.naturalWidth > 0) {
    ctx.drawImage(baseHeroImg, jumpState.px - 24, jumpState.py - 26, 48, 52);
  } else {
    ctx.font = '34px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(heroStage.icon || '🐱', jumpState.px, jumpState.py);
  }

  const liveBonus = Math.round((jumpState.heightMeters / 8) * (getJumpCoinValue() * 0.5));
  const totalLive = jumpState.earned + liveBonus;
  ctx.fillStyle = 'rgba(15, 23, 42, 0.65)';
  ctx.fillRect(8, 8, w - 16, 36);
  ctx.font = 'bold 16px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillStyle = '#38bdf8';
  ctx.fillText(`⬆️ ${jumpState.heightMeters} м`, 16, 31);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#fbbf24';
  ctx.fillText(`${totalLive.toLocaleString()} 🪙`, w - 16, 31);

   ctx.textAlign = 'center';
  ctx.font = 'bold 12px sans-serif';
  if (jumpState.stuckPlatform) {
    ctx.fillStyle = '#4ade80';
    ctx.fillText('🟢 ТАПНИ, ЧТОБЫ ОТЛИПНУТЬ!', w / 2, 30);
  } else {
    ctx.fillStyle = jumpState.doubleJumpCd <= 0 ? '#4ade80' : '#94a3b8';
    ctx.fillText(jumpState.doubleJumpCd <= 0 ? '🦘 2x ПРЫЖОК ГОТОВ' : `⏳ ${jumpState.doubleJumpCd.toFixed(1)}с`, w / 2, 30);
  }

  document.getElementById('jumpHeightHud').innerText = `${jumpState.heightMeters} м`;
  document.getElementById('jumpRewardHud').innerText = totalLive.toLocaleString();

  jumpState.rafId = requestAnimationFrame(loopJumpGame);
}

const jumpCanvasEl = document.getElementById('jumpCanvas');
function updateJumpTargetFromEvent(e) {
  const rect = jumpCanvasEl.getBoundingClientRect();
  const clientX = e.touches ? e.touches[0].clientX : e.clientX;
  jumpState.targetX = clientX - rect.left;
}
jumpCanvasEl.addEventListener('pointerdown', (e) => {
  updateJumpTargetFromEvent(e);
  triggerJumpTapAction();
});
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

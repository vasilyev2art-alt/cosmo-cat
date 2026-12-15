// ============================================================================
// 🎛️ ПУЛЬТ УПРАВЛЕНИЯ МИНИ-ИГРОЙ: МЕТЕОРИТНЫЙ ПОТОК
// ============================================================================
const FLIGHT_CONFIG = {
  // 1. Скорость и разгон
  baseSpeedMult: 0.85,        // Стартовая скорость потока
  accelPerSec: 0.015,         // Плавный разгон в секунду
  maxSpeedMult: 2.3,          // Потолок разгона от времени
  shipFollowSmooth: 15,       // Плавность следования корабля за пальцем

  // 2. Вращение метеоритов (медленное и солидное)
  bigMeteorRotSpeed: 0.7,     // Макс. скорость вращения больших метеоритов (рад/с)
  smallMeteorRotSpeed: 1.4,   // Макс. скорость вращения осколков (рад/с)

  // 3. Оружие и бонусы времени
  baseLaserCd: 3.5,           // Базовая перезарядка лазера (сек)
  minLaserCd: 0.9,            // Минимальная перезарядка при макс. прокачке
  hyperBeamDuration: 5.0,     // Длительность прямого Гипер-Луча (сек)
  hyperBeamChanceFrom5: 0.25, // Шанс Гипер-Луча из метеора 5 (остальное — батарея лазера)
  slowClockFactor: 0.55,      // Во сколько раз Часики ⏳ замедляют полёт
  slowClockDuration: 5.5,     // Длительность замедления от Часиков (сек)
  energyBoostFactor: 1.45,    // Во сколько раз Энергия ⚡ ускоряет полёт
  energyBoostDuration: 4.5,   // Длительность ускорения от Энергии (сек)
  energyLootMult: 2.0,        // Множитель монет/кристаллов во время Энергии ⚡

  // 4. Параметры метеоритов 1–6
  spawnIntervalStart: 0.95,
  spawnIntervalMin: 0.38,
  armoredMeteor2Hp: 3,        // Сколько попаданий до сброса брони у метеора 2 (затем он становится 3)
  bigMeteorHp: 2,             // Прочность остальных больших метеоритов
  bigMeteorRadiusMin: 25,
  bigMeteorRadiusMax: 33,
  smallMeteorRadiusMin: 13,
  smallMeteorRadiusMax: 17,
  splitCountMin: 2,
  splitCountMax: 3,

  // Веса появления метеоритов 1..6 (чем больше число, тем чаще летит)
  meteorWeights: [
    { type: 6, weight: 28 },  // 6 (лавовый) — мешки с монетами
    { type: 3, weight: 22 },  // 3 (каменный) — базовый
    { type: 4, weight: 20 },  // 4 (кристальный) — кристаллы 💎
    { type: 1, weight: 12 },  // 1 (энергетический) — часики ⏳ и энергия ⚡
    { type: 2, weight: 10 },  // 2 (бронированный) — теряет броню и становится 3
    { type: 5, weight: 8 }    // 5 (с антеннами) — апгрейды лазера 🔋 / 🔆
  ],

  // 5. Графика (папка minigames/flight/img/)
  sprites: {
    ship: 'minigames/flight/img/ship.webp',
    meteors: {
      1: 'minigames/flight/img/meteor1.webp',
      2: 'minigames/flight/img/meteor2.webp',
      3: 'minigames/flight/img/meteor3.webp',
      4: 'minigames/flight/img/meteor4.webp',
      5: 'minigames/flight/img/meteor5.webp',
      6: 'minigames/flight/img/meteor6.webp'
    },
    moneyBag: 'minigames/flight/img/BagOfMoney.webp',
    crystal:  'minigames/flight/img/crystal.webp',
    clock:    'minigames/flight/img/clock.webp',
    energy:   'minigames/flight/img/energy.webp'
  }
};
const flightImages = { ship: null, meteors: {}, moneyBag: null, crystal: null, clock: null, energy: null };

function loadFlightSprite(src, onReady) {
  if (!src) return;
  const img = new Image();
  img.onload = () => onReady(img);
  img.onerror = () => {};
  img.src = src;
}

(function initFlightAssets() {
  loadFlightSprite(FLIGHT_CONFIG.sprites.ship, img => { flightImages.ship = img; });
  loadFlightSprite(FLIGHT_CONFIG.sprites.moneyBag, img => { flightImages.moneyBag = img; });
  loadFlightSprite(FLIGHT_CONFIG.sprites.crystal, img => { flightImages.crystal = img; });
  loadFlightSprite(FLIGHT_CONFIG.sprites.clock, img => { flightImages.clock = img; });
  loadFlightSprite(FLIGHT_CONFIG.sprites.energy, img => { flightImages.energy = img; });
  Object.entries(FLIGHT_CONFIG.sprites.meteors).forEach(([num, src]) => {
    loadFlightSprite(src, img => { flightImages.meteors[num] = img; });
  });
})();

const flightState = {
  running: false,
  paused: false,
  rafId: null,
  lastTs: 0,
  elapsed: 0,
  earned: 0,
  shipX: 160,
  targetX: 160,
  shipY: 380,
  shipR: 18,
  shipTilt: 0,
  laserCount: 1,
  obstacles: [],
  drops: [],
  lasers: [],
  particles: [],
  stars: [],
  spawnTimer: 0,
  laserTimer: 1.5,
  beamTimer: 0,
  slowTimer: 0,
  energyTimer: 0
};

function getFlightLaserCd() {
  return Math.max(FLIGHT_CONFIG.minLaserCd, +(FLIGHT_CONFIG.baseLaserCd - ((state.flFireLvl || 1) - 1) * 0.25).toFixed(2));
}

function getFlightMagnetRadius() {
  return 26 + ((state.flMagLvl || 1) - 1) * 15;
}

function getFlightCoinValue() {
  const valMult = 1 + ((state.flValLvl || 1) - 1) * 0.25;
  const energyMult = flightState.energyTimer > 0 ? FLIGHT_CONFIG.energyLootMult : 1;
  return Math.max(8, Math.round(24 * Math.pow(1.25, state.level - 1) * getGoldMultiplier() * valMult * energyMult));
}

function getFlightUpgradeCosts() {
  return {
    fire: Math.round(10 * Math.pow(1.45, (state.flFireLvl || 1) - 1)),
    mag:  Math.round(12 * Math.pow(1.45, (state.flMagLvl || 1) - 1)),
    val:  Math.round(15 * Math.pow(1.50, (state.flValLvl || 1) - 1))
  };
}

function getTotalFlightBudget() {
  return Math.floor(state.spaceCrystals || 0);
}

function spendFlightCoins(amount) {
  state.spaceCrystals = Math.max(0, (state.spaceCrystals || 0) - amount);
}
function toggleFlightPause(forceState = null) {
  if (!flightState.running) return;
  flightState.paused = forceState !== null ? forceState : !flightState.paused;

  const pauseBtn = document.getElementById('btnPauseFlight');
  const pauseScreen = document.getElementById('flightPauseScreen');

  if (flightState.paused) {
    cancelAnimationFrame(flightState.rafId);
    pauseBtn.innerText = '▶️ Пуск';
    pauseBtn.style.background = '#16a34a';
    pauseScreen.classList.add('open');
    updateFlightUpgradesUI();
  } else {
    pauseBtn.innerText = '⏸️ Пауза';
    pauseBtn.style.background = '#f59e0b';
    pauseScreen.classList.remove('open');
    flightState.lastTs = performance.now();
    flightState.rafId = requestAnimationFrame(loopFlightGame);
  }
}

function updateFlightUpgradesUI() {
  const costs = getFlightUpgradeCosts();
  const fireLvl = state.flFireLvl || 1;
  const magLvl = state.flMagLvl || 1;
  const valLvl = state.flValLvl || 1;
  const budget = getTotalFlightBudget();

  const hudCr = document.getElementById('flightCrystalsHud');
  if (hudCr) hudCr.innerText = budget.toLocaleString();

  document.getElementById('flFireLvl').innerText = `Ур. ${fireLvl}`;
  document.getElementById('flFireCd').innerText = getFlightLaserCd().toFixed(2);
  document.getElementById('flFireCost').innerText = fireLvl >= 11 ? 'MAX' : `${costs.fire.toLocaleString()} 💎`;
  document.getElementById('btnFlightFireRate').disabled = fireLvl >= 11 || budget < costs.fire;

  document.getElementById('flMagLvl').innerText = `Ур. ${magLvl}`;
  document.getElementById('flMagCost').innerText = magLvl >= 10 ? 'MAX' : `${costs.mag.toLocaleString()} 💎`;
  document.getElementById('btnFlightMagnet').disabled = magLvl >= 10 || budget < costs.mag;

  document.getElementById('flValLvl').innerText = `Ур. ${valLvl}`;
  document.getElementById('flValCost').innerText = `${costs.val.toLocaleString()} 💎`;
  document.getElementById('btnFlightValue').disabled = budget < costs.val;
}

function pickWeightedMeteorType() {
  const list = FLIGHT_CONFIG.meteorWeights;
  const total = list.reduce((sum, item) => sum + item.weight, 0);
  let roll = Math.random() * total;
  for (const item of list) {
    if (roll < item.weight) return item.type;
    roll -= item.weight;
  }
  return 3;
}

function spawnBigMeteor(w) {
  const meteorType = pickWeightedMeteorType();
  const isArmored = meteorType === 2;
  const r = FLIGHT_CONFIG.bigMeteorRadiusMin + Math.random() * (FLIGHT_CONFIG.bigMeteorRadiusMax - FLIGHT_CONFIG.bigMeteorRadiusMin);

  flightState.obstacles.push({
    x: r + 8 + Math.random() * (w - (r + 8) * 2),
    y: -r - 12,
    r,
    meteorType,
    isBig: true,
    hp: isArmored ? FLIGHT_CONFIG.armoredMeteor2Hp : FLIGHT_CONFIG.bigMeteorHp,
    hitFlash: 0,
    vx: (Math.random() - 0.5) * 32,
    vy: 130 + Math.random() * 50,
    rot: Math.random() * Math.PI * 2,
    vrot: (Math.random() - 0.5) * 2 * FLIGHT_CONFIG.bigMeteorRotSpeed
  });
}

function splitMeteorIntoSmall(bigOb) {
  const count = FLIGHT_CONFIG.splitCountMin + Math.floor(Math.random() * (FLIGHT_CONFIG.splitCountMax - FLIGHT_CONFIG.splitCountMin + 1));
  for (let i = 0; i < count; i++) {
    const spread = (i - (count - 1) / 2) * 70 + (Math.random() - 0.5) * 22;
    const r = FLIGHT_CONFIG.smallMeteorRadiusMin + Math.random() * (FLIGHT_CONFIG.smallMeteorRadiusMax - FLIGHT_CONFIG.smallMeteorRadiusMin);
    flightState.obstacles.push({
      x: bigOb.x + (Math.random() - 0.5) * 14,
      y: bigOb.y + (Math.random() - 0.5) * 10,
      r,
      meteorType: bigOb.meteorType,
      isBig: false,
      hp: 1,
      hitFlash: 0,
      vx: spread,
      vy: bigOb.vy * (0.95 + Math.random() * 0.2),
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 2 * FLIGHT_CONFIG.smallMeteorRotSpeed
    });
  }
}
function spawnLootFromSmallMeteor(ob) {
  let dropType = null;

  if (ob.meteorType === 6) {
    // Метеор 6 (лавовый) -> Мешки с монетами
    dropType = 'moneyBag';
  } else if (ob.meteorType === 4) {
    // Метеор 4 (кристальный) -> Кристаллы
    dropType = 'crystal';
  } else if (ob.meteorType === 1) {
    // Метеор 1 (синий энергетический) -> Часики (замедление) или Энергия (ускорение)
    dropType = Math.random() < 0.55 ? 'clock' : 'energy';
  } else if (ob.meteorType === 5) {
    // Метеор 5 (с антеннами) -> Апгрейды корабля (ствол лазера или Гипер-Луч)
    dropType = Math.random() < FLIGHT_CONFIG.hyperBeamChanceFrom5 ? 'hyperBeam' : 'battery';
  } else {
    // Метеор 3 (обычный каменный) -> с шансом 60% падает мелкий лут (монеты или кристалл)
    if (Math.random() < 0.60) {
      dropType = Math.random() < 0.75 ? 'moneyBag' : 'crystal';
    }
  }

  if (!dropType) return;

  flightState.drops.push({
    x: ob.x,
    y: ob.y,
    r: 15,
    vx: (Math.random() - 0.5) * 35,
    vy: 130,
    type: dropType
  });
}

function spawnHitParticles(x, y, color, count = 6) {
  for (let i = 0; i < count; i++) {
    const ang = Math.random() * Math.PI * 2;
    const spd = 50 + Math.random() * 110;
    flightState.particles.push({
      x,
      y,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd,
      life: 0.35 + Math.random() * 0.2,
      maxLife: 0.55,
      color
    });
  }
}

function damageMeteor(index) {
  const ob = flightState.obstacles[index];
  if (!ob) return;
  ob.hp -= 1;
  ob.hitFlash = 0.14;

  // Спец-механика Метеора 2: броня отлетает, и он превращается в Метеор 3!
  if (ob.isBig && ob.meteorType === 2 && ob.hp <= 0) {
    ob.meteorType = 3;
    ob.hp = FLIGHT_CONFIG.bigMeteorHp;
    ob.r = Math.max(22, ob.r * 0.9);
    spawnHitParticles(ob.x, ob.y, '#94a3b8', 12);
    spawnHitParticles(ob.x, ob.y, '#facc15', 6);
    playSound(260, 130, 0.16);
    triggerHaptic('impact', 'medium');
    return;
  }

  if (ob.hp > 0) {
    spawnHitParticles(ob.x, ob.y, ob.meteorType === 2 ? '#cbd5e1' : '#fb923c', 5);
    playSound(310, 180, 0.08);
    triggerHaptic('impact', 'light');
    return;
  }

  // Метеорит разрушен
  flightState.obstacles.splice(index, 1);
  if (ob.isBig) {
    spawnHitParticles(ob.x, ob.y, '#f97316', 10);
    splitMeteorIntoSmall(ob);
    playSound(240, 100, 0.14);
    triggerHaptic('impact', 'medium');
  } else {
    spawnHitParticles(ob.x, ob.y, '#38bdf8', 8);
    spawnLootFromSmallMeteor(ob);
    playSound(380, 140, 0.11);
    triggerHaptic('impact', 'light');
  }
}
function startFlightGame() {
  const canvas = document.getElementById('flightCanvas');
  const rect = canvas.parentElement.getBoundingClientRect();
  canvas.width = Math.max(260, Math.floor(rect.width));
  canvas.height = Math.max(260, Math.floor(rect.height));

  flightState.running = true;
  flightState.paused = false;
  flightState.lastTs = performance.now();
  flightState.elapsed = 0;
  flightState.earned = 0;
  flightState.laserCount = 1;
  flightState.shipX = canvas.width / 2;
  flightState.targetX = canvas.width / 2;
  flightState.shipY = canvas.height - 54;
  flightState.shipTilt = 0;
  flightState.obstacles = [];
  flightState.drops = [];
  flightState.lasers = [];
  flightState.particles = [];
  flightState.spawnTimer = 0.4;
  flightState.laserTimer = Math.min(1.0, getFlightLaserCd());
  flightState.beamTimer = 0;
  flightState.slowTimer = 0;
  flightState.energyTimer = 0;

  flightState.stars = Array.from({ length: 34 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    s: 1 + Math.random() * 2,
    v: 55 + Math.random() * 120
  }));

  document.getElementById('flightResult').classList.remove('open');
  document.getElementById('flightPauseScreen').classList.remove('open');
  const pauseBtn = document.getElementById('btnPauseFlight');
  pauseBtn.innerText = '⏸️ Пауза';
  pauseBtn.style.background = '#f59e0b';
  document.getElementById('flightTime').innerText = '0.0с';
  document.getElementById('flightReward').innerText = '0';
  updateFlightUpgradesUI();

  cancelAnimationFrame(flightState.rafId);
  flightState.rafId = requestAnimationFrame(loopFlightGame);
}

function finishFlightGame(crashed = true) {
  if (!flightState.running) return;
  flightState.running = false;
  cancelAnimationFrame(flightState.rafId);

  const totalPrize = flightState.earned;
  state.coins += totalPrize;
  updateUI();
  updateFlightUpgradesUI();

  if (crashed) {
    playSound(180, 75, 0.35);
    triggerHaptic('notification', 'error');
  } else {
    playSound(450, 900, 0.25);
    triggerHaptic('notification', 'success');
  }

  document.getElementById('flightEndTitle').innerText = crashed ? '💥 Столкновение с астероидом!' : '🏁 Полёт завершён!';
  document.getElementById('flightEndStats').innerHTML = `
    Продержался: <b>${flightState.elapsed.toFixed(1)} сек</b> • Лазеров: <b>${flightState.laserCount}/3</b><br>
    Собрано на счёт: <b style="color:#fbbf24;">+${totalPrize.toLocaleString()} 🪙</b>
  `;
  document.getElementById('flightResult').classList.add('open');
}

function loopFlightGame(ts) {
  if (!flightState.running || flightState.paused) return;
  const dt = Math.min(0.05, (ts - flightState.lastTs) / 1000);
  flightState.lastTs = ts;
  flightState.elapsed += dt;

  const canvas = document.getElementById('flightCanvas');
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  const magR = getFlightMagnetRadius();
  const cd = getFlightLaserCd();

  if (flightState.slowTimer > 0) flightState.slowTimer = Math.max(0, flightState.slowTimer - dt);
  if (flightState.energyTimer > 0) flightState.energyTimer = Math.max(0, flightState.energyTimer - dt);

  let timeModifier = 1.0;
  if (flightState.slowTimer > 0) timeModifier *= FLIGHT_CONFIG.slowClockFactor;
  if (flightState.energyTimer > 0) timeModifier *= FLIGHT_CONFIG.energyBoostFactor;

  const baseProgression = Math.min(FLIGHT_CONFIG.maxSpeedMult, FLIGHT_CONFIG.baseSpeedMult + flightState.elapsed * FLIGHT_CONFIG.accelPerSec);
  const speedMult = baseProgression * timeModifier;

  const prevX = flightState.shipX;
  flightState.shipX += (flightState.targetX - flightState.shipX) * Math.min(1, dt * FLIGHT_CONFIG.shipFollowSmooth);
  flightState.shipX = Math.max(26, Math.min(w - 26, flightState.shipX));
  const targetTilt = Math.max(-0.35, Math.min(0.35, (flightState.shipX - prevX) * 0.04));
  flightState.shipTilt += (targetTilt - flightState.shipTilt) * Math.min(1, dt * 12);

  flightState.spawnTimer -= dt * timeModifier;
  if (flightState.spawnTimer <= 0) {
    spawnBigMeteor(w);
    flightState.spawnTimer = Math.max(
      FLIGHT_CONFIG.spawnIntervalMin,
      FLIGHT_CONFIG.spawnIntervalStart - flightState.elapsed * 0.008
    );
  }

  ctx.clearRect(0, 0, w, h);
  if (flightState.slowTimer > 0) {
    ctx.fillStyle = 'rgba(56, 189, 248, 0.07)';
    ctx.fillRect(0, 0, w, h);
  } else if (flightState.energyTimer > 0) {
    ctx.fillStyle = 'rgba(250, 204, 21, 0.08)';
    ctx.fillRect(0, 0, w, h);
  }

  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  flightState.stars.forEach(st => {
    st.y += st.v * speedMult * dt;
    if (st.y > h) { st.y = 0; st.x = Math.random() * w; }
    ctx.fillRect(st.x, st.y, st.s, st.s);
  });

  if (flightState.beamTimer > 0) {
    flightState.beamTimer = Math.max(0, flightState.beamTimer - dt);
    const sx = flightState.shipX;
    const sy = flightState.shipY - 22;
    const beamHalfWidth = 15;

    for (let j = flightState.obstacles.length - 1; j >= 0; j--) {
      const ob = flightState.obstacles[j];
      if (ob.y < sy && Math.abs(ob.x - sx) < ob.r + beamHalfWidth) {
        damageMeteor(j);
      }
    }

    const pulse = Math.sin(ts * 0.03) * 3;
    ctx.save();
    ctx.fillStyle = 'rgba(56, 189, 248, 0.28)';
    ctx.fillRect(sx - (beamHalfWidth + pulse), 0, (beamHalfWidth + pulse) * 2, sy);
    ctx.fillStyle = '#e0f2fe';
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 16;
    ctx.fillRect(sx - 4, 0, 8, sy);
    ctx.restore();
  }

  flightState.laserTimer -= dt;
  if (flightState.laserTimer <= 0) {
    const sx = flightState.shipX;
    const sy = flightState.shipY - 22;
    if (flightState.laserCount === 1) {
      flightState.lasers.push({ x: sx, y: sy, vx: 0, vy: 580 });
    } else if (flightState.laserCount === 2) {
      flightState.lasers.push({ x: sx - 11, y: sy + 6, vx: 0, vy: 580 });
      flightState.lasers.push({ x: sx + 11, y: sy + 6, vx: 0, vy: 580 });
    } else {
      flightState.lasers.push({ x: sx, y: sy, vx: 0, vy: 580 });
      flightState.lasers.push({ x: sx - 12, y: sy + 6, vx: -65, vy: 575 });
      flightState.lasers.push({ x: sx + 12, y: sy + 6, vx: 65, vy: 575 });
    }
    flightState.laserTimer = cd;
    playSound(680, 260, 0.09);
  }

  for (let i = flightState.lasers.length - 1; i >= 0; i--) {
    const lz = flightState.lasers[i];
    lz.x += lz.vx * dt;
    lz.y -= lz.vy * dt;
    if (lz.y < -30 || lz.x < -20 || lz.x > w + 20) { flightState.lasers.splice(i, 1); continue; }
    let hit = false;
    for (let j = flightState.obstacles.length - 1; j >= 0; j--) {
      const ob = flightState.obstacles[j];
      if (Math.hypot(lz.x - ob.x, lz.y - ob.y) < ob.r + 7) {
        damageMeteor(j);
        hit = true;
        break;
      }
    }
    if (hit) { flightState.lasers.splice(i, 1); continue; }
    ctx.fillStyle = '#f43f5e';
    ctx.fillRect(lz.x - 2.5, lz.y - 16, 5, 22);
  }
  for (let i = flightState.drops.length - 1; i >= 0; i--) {
    const d = flightState.drops[i];
    d.x += d.vx * dt;
    d.y += d.vy * speedMult * dt;
    if (d.x < 18 || d.x > w - 18) d.vx *= -1;

    const dist = Math.hypot(d.x - flightState.shipX, d.y - flightState.shipY);
    if (dist < magR + 10) {
      d.x += (flightState.shipX - d.x) * Math.min(1, dt * 10);
      d.y += (flightState.shipY - d.y) * Math.min(1, dt * 10);
    }

    if (dist < d.r + flightState.shipR) {
      if (d.type === 'moneyBag') {
        flightState.earned += getFlightCoinValue();
        playSound(520, 920, 0.09);
        triggerHaptic('impact', 'light');
      } else if (d.type === 'crystal') {
        const crGain = flightState.energyTimer > 0 ? 4 : 2;
        state.spaceCrystals = (state.spaceCrystals || 0) + crGain;
        updateFlightUpgradesUI();
        playSound(640, 1120, 0.11);
        triggerHaptic('impact', 'light');
      } else if (d.type === 'battery') {
        if (flightState.laserCount < 3) flightState.laserCount += 1;
        else flightState.earned += getFlightCoinValue() * 2;
        playSound(450, 1050, 0.16);
        triggerHaptic('notification', 'success');
      } else if (d.type === 'clock') {
        flightState.slowTimer = FLIGHT_CONFIG.slowClockDuration;
        playSound(600, 280, 0.25);
        triggerHaptic('notification', 'success');
      } else if (d.type === 'energy') {
        flightState.energyTimer = FLIGHT_CONFIG.energyBoostDuration;
        playSound(340, 1150, 0.25);
        triggerHaptic('notification', 'success');
      } else if (d.type === 'hyperBeam') {
        flightState.beamTimer = FLIGHT_CONFIG.hyperBeamDuration;
        playSound(380, 1250, 0.3);
        triggerHaptic('notification', 'success');
      }
      flightState.drops.splice(i, 1);
      continue;
    }

    if (d.y > h + 30) { flightState.drops.splice(i, 1); continue; }

    const spriteMap = {
      moneyBag: { img: flightImages.moneyBag, icon: '💰', stroke: '#fef08a', fill: '#ca8a04' },
      crystal:  { img: flightImages.crystal,  icon: '💎', stroke: '#7dd3fc', fill: '#0284c7' },
      clock:    { img: flightImages.clock,    icon: '⏳', stroke: '#38bdf8', fill: '#1e3a8a' },
      energy:   { img: flightImages.energy,   icon: '⚡', stroke: '#facc15', fill: '#854d0e' },
      battery:  { img: null,                  icon: '🔋', stroke: '#fb7185', fill: '#881337' },
      hyperBeam:{ img: null,                  icon: '🔆', stroke: '#38bdf8', fill: '#0c4a6e' }
    };
    const visual = spriteMap[d.type] || spriteMap.moneyBag;
    if (visual.img) {
      ctx.drawImage(visual.img, d.x - d.r, d.y - d.r, d.r * 2, d.r * 2);
    } else {
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = visual.fill;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = visual.stroke;
      ctx.stroke();
      ctx.font = 'bold 14px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(visual.icon, d.x, d.y + 1);
    }
  }

  for (let i = flightState.obstacles.length - 1; i >= 0; i--) {
    const ob = flightState.obstacles[i];
    ob.x += ob.vx * speedMult * dt;
    ob.y += ob.vy * speedMult * dt;
    ob.rot += ob.vrot * dt;
    if (ob.hitFlash > 0) ob.hitFlash = Math.max(0, ob.hitFlash - dt);

    if (ob.x < ob.r || ob.x > w - ob.r) ob.vx *= -1;

    if (Math.hypot(ob.x - flightState.shipX, ob.y - flightState.shipY) < ob.r * 0.82 + flightState.shipR * 0.82) {
      finishFlightGame(true);
      return;
    }
    if (ob.y > h + 45) { flightState.obstacles.splice(i, 1); continue; }

    ctx.save();
    ctx.translate(ob.x, ob.y);
    ctx.rotate(ob.rot);

    const meteorImg = flightImages.meteors[ob.meteorType];
    if (meteorImg) {
      if (ob.hitFlash > 0) ctx.filter = 'brightness(1.8)';
      ctx.drawImage(meteorImg, -ob.r, -ob.r, ob.r * 2, ob.r * 2);
      ctx.filter = 'none';
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, ob.r, 0, Math.PI * 2);
      ctx.fillStyle = ob.hitFlash > 0 ? '#fb923c' : (ob.isBig ? '#475569' : '#64748b');
      ctx.fill();
      ctx.lineWidth = ob.isBig ? 3 : 2;
      ctx.strokeStyle = ob.isBig ? '#f97316' : '#cbd5e1';
      ctx.stroke();
    }
    ctx.restore();
  }

  for (let i = flightState.particles.length - 1; i >= 0; i--) {
    const pt = flightState.particles[i];
    pt.x += pt.vx * dt;
    pt.y += pt.vy * dt;
    pt.life -= dt;
    if (pt.life <= 0) { flightState.particles.splice(i, 1); continue; }
    ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
    ctx.fillStyle = pt.color;
    ctx.fillRect(pt.x - 2, pt.y - 2, 4, 4);
    ctx.globalAlpha = 1;
  }

  const sx = flightState.shipX;
  const sy = flightState.shipY;
  if (magR > 28) {
    ctx.beginPath();
    ctx.arc(sx, sy, magR, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.14)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  ctx.save();
  ctx.translate(sx, sy);
  ctx.rotate(flightState.shipTilt);

  if (flightImages.ship) {
    ctx.drawImage(flightImages.ship, -26, -34, 52, 68);
  } else {
    ctx.beginPath();
    ctx.moveTo(-6, 16);
    ctx.lineTo(0, 26 + Math.random() * 8);
    ctx.lineTo(6, 16);
    ctx.fillStyle = '#38bdf8';
    ctx.fill();

    if (flightState.laserCount >= 2) {
      ctx.fillStyle = '#fb7185';
      ctx.fillRect(-13, -6, 3, 14);
      ctx.fillRect(10, -6, 3, 14);
    }
    ctx.beginPath();
    ctx.moveTo(0, -22);
    ctx.lineTo(17, 16);
    ctx.lineTo(0, 10);
    ctx.lineTo(-17, 16);
    ctx.closePath();
    ctx.fillStyle = '#e2e8f0';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#38bdf8';
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(0, -2, 5, 9, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#0284c7';
    ctx.fill();
  }
  ctx.restore();

  let statusTags = `🔫${flightState.laserCount}/3`;
  if (flightState.beamTimer > 0) statusTags += ` • 🔆${flightState.beamTimer.toFixed(1)}с`;
  if (flightState.slowTimer > 0) statusTags += ` • ⏳${flightState.slowTimer.toFixed(1)}с`;
  if (flightState.energyTimer > 0) statusTags += ` • ⚡×2 (${flightState.energyTimer.toFixed(1)}с)`;

  document.getElementById('flightTime').innerText = `${flightState.elapsed.toFixed(1)}с • ${statusTags}`;
  document.getElementById('flightReward').innerText = flightState.earned.toLocaleString();
  flightState.rafId = requestAnimationFrame(loopFlightGame);
}

const flightCanvasEl = document.getElementById('flightCanvas');
function updateShipTargetFromEvent(e) {
  const rect = flightCanvasEl.getBoundingClientRect();
  const clientX = e.touches ? e.touches[0].clientX : e.clientX;
  flightState.targetX = clientX - rect.left;
}
flightCanvasEl.addEventListener('pointerdown', updateShipTargetFromEvent);
flightCanvasEl.addEventListener('pointermove', (e) => {
  if (e.buttons > 0 || e.pointerType === 'touch') updateShipTargetFromEvent(e);
});

document.getElementById('btnPauseFlight').addEventListener('click', () => toggleFlightPause());
document.getElementById('btnResumeFlight').addEventListener('click', () => toggleFlightPause(false));

document.getElementById('btnFlightFireRate').addEventListener('click', () => {
  const costs = getFlightUpgradeCosts();
  if ((state.flFireLvl || 1) < 11 && getTotalFlightBudget() >= costs.fire) {
    spendFlightCoins(costs.fire);
    state.flFireLvl = (state.flFireLvl || 1) + 1;
    playSound(450, 850, 0.15);
    updateUI();
    updateFlightUpgradesUI();
  }
});
document.getElementById('btnFlightMagnet').addEventListener('click', () => {
  const costs = getFlightUpgradeCosts();
  if ((state.flMagLvl || 1) < 10 && getTotalFlightBudget() >= costs.mag) {
    spendFlightCoins(costs.mag);
    state.flMagLvl = (state.flMagLvl || 1) + 1;
    playSound(450, 850, 0.15);
    updateUI();
    updateFlightUpgradesUI();
  }
});
document.getElementById('btnFlightValue').addEventListener('click', () => {
  const costs = getFlightUpgradeCosts();
  if (getTotalFlightBudget() >= costs.val) {
    spendFlightCoins(costs.val);
    state.flValLvl = (state.flValLvl || 1) + 1;
    playSound(450, 850, 0.15);
    updateUI();
    updateFlightUpgradesUI();
  }
});

document.getElementById('btnHubLaunchFlight').addEventListener('click', () => {
  document.getElementById('gamesHubModal').classList.remove('open');
  isPaused = true;
  flightState.running = false;
  cancelAnimationFrame(flightState.rafId);
  document.getElementById('flightResult').classList.remove('open');
  document.getElementById('flightPauseScreen').classList.remove('open');
  document.getElementById('flightIntroScreen').classList.add('open');
  updateFlightUpgradesUI();
  document.getElementById('flightModal').classList.add('open');
});

document.getElementById('btnStartFlightIntro').addEventListener('click', () => {
  document.getElementById('flightIntroScreen').classList.remove('open');
  startFlightGame();
});

document.getElementById('btnRestartFlight').addEventListener('click', () => startFlightGame());
document.getElementById('btnCloseFlight').addEventListener('click', () => {
  if (flightState.running) finishFlightGame(false);
  isPaused = false;
  document.getElementById('flightModal').classList.remove('open');
});


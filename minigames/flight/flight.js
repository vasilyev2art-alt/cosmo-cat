// ============================================================================
// 🎛️ ПУЛЬТ УПРАВЛЕНИЯ МИНИ-ИГРОЙ: МЕТЕОРИТНЫЙ ПОТОК
// ============================================================================
const FLIGHT_CONFIG = {
  // 1. Скорость и разгон
  baseSpeedMult: 0.85,
  accelPerSec: 0.014,
  maxSpeedMult: 2.3,
  shipFollowSmooth: 16,

  // 2. Стрельба (в 3 раза быстрее при удержании + бонусный выстрел за тап)
  baseLaserCd: 1.15,          // Было 3.5с -> стало 1.15с
  minLaserCd: 0.30,           // Потолок прокачки
  tapShotCooldown: 0.14,      // Анти-спам задержка для тап-выстрела (сек)

  // 3. Здоровье и щит корабля
  maxShipHp: 3,
  invulnDuration: 1.25,       // Неуязвимость после удара (сек)
  weaponDuration: 10.0,       // Длительность сюрприз-пушек (сек)

  // 4. Импульсный лазер (жарит, потом остывает)
  pulseLaserFireTime: 1.2,    // Сколько секунд жарит лучом
  pulseLaserCoolTime: 1.4,    // Сколько секунд остывает
  pulseLaserTickCd: 0.14,     // Интервал тика урона
  pulseLaserTickDmg: 0.45,    // Урон за один тик прожарки

  // 5. Временные эффекты
  slowClockFactor: 0.55,
  slowClockDuration: 5.5,
  energyBoostFactor: 1.45,
  energyBoostDuration: 4.5,
  energyLootMult: 2.0,

  // 6. Три класса метеоритов (малые, средние, огромные)
  spawnIntervalStart: 0.95,
  spawnIntervalMin: 0.38,
  meteorClasses: {
    small: {
      hp: 1.0,
      shipDmg: 1,
      rMin: 12, rMax: 16,
      vyMin: 185, vyMax: 245,
      rotMax: 2.4,
      splitCount: 0,
      lootChance: 0.72
    },
    medium: {
      hp: 2.0,
      shipDmg: 2,
      rMin: 22, rMax: 28,
      vyMin: 135, vyMax: 175,
      rotMax: 1.15,
      splitCount: 2,
      lootChance: 0.45
    },
    huge: {
      hp: 3.5,
      shipDmg: 3,
      rMin: 34, rMax: 42,
      vyMin: 90, vyMax: 125,
      rotMax: 0.55,
      splitCount: 3,
      lootChance: 0.85
    }
  },

  meteorWeights: [
    { type: 6, weight: 28 },  // Лавовый — монеты
    { type: 3, weight: 22 },  // Каменный — базовый
    { type: 4, weight: 20 },  // Кристальный — кристаллы
    { type: 1, weight: 12 },  // Синий — часики / энергия / щит
    { type: 2, weight: 10 },  // Бронированный
    { type: 5, weight: 8 }    // Техно с антеннами — сюрприз-пушки
  ],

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

const WEAPON_META = {
  normal:      { name: 'Плазма',          icon: '🔫', color: '#f43f5e' },
  spread:      { name: 'Веер x4',         icon: '🔱', color: '#fb923c' },
  homing:      { name: 'Самонаводка',     icon: '🎯', color: '#a855f7' },
  wave:        { name: 'Плазма-Волна',    icon: '🌊', color: '#38bdf8' },
  multiaxis:   { name: 'Круговой залп',   icon: '✳️', color: '#facc15' },
  wallBounce:  { name: 'Рикошет (стены)', icon: '📐', color: '#4ade80' },
  chainBounce: { name: 'Цепной рикошет',  icon: '⚡', color: '#22d3ee' },
  piercing:    { name: 'Рельсотрон x2',   icon: '☄️', color: '#e879f9' },
  shotgun:     { name: 'Дробовик',        icon: '💥', color: '#f97316' },
  pulseLaser:  { name: 'Импульс-Лазер',   icon: '🔆', color: '#38bdf8' }
};

const FLIGHT_SHIPS = [
  { id: 's0', bossUnlock: 0, name: 'Кадет-Стандарт',  weapon: 'normal',      weaponDesc: 'Классическая плазма 🔫',                baseImg: 'minigames/flight/img/ship.webp',  evoImg: 'minigames/flight/img/ship.webp' },
  { id: 's1', bossUnlock: 1, name: 'Полумесяц-X',     weapon: 'chainBounce', weaponDesc: 'Цепной рикошет ⚡ (прыгает по целям)', baseImg: 'minigames/flight/img/ship1.webp', evoImg: 'minigames/flight/img/ship1_evo.webp' },
  { id: 's2', bossUnlock: 2, name: 'Перехватчик-V',   weapon: 'wave',        weaponDesc: 'Плазма-Волна 🌊 (широкий разряд)',    baseImg: 'minigames/flight/img/ship2.webp', evoImg: 'minigames/flight/img/ship2_evo.webp' },
  { id: 's3', bossUnlock: 4, name: 'Сфера-Омега',     weapon: 'multiaxis',   weaponDesc: 'Круговой залп ✳️ (лучи во все стороны)',baseImg: 'minigames/flight/img/ship3.webp', evoImg: 'minigames/flight/img/ship3_evo.webp' },
  { id: 's4', bossUnlock: 5, name: 'Сборщик-Альфа',   weapon: 'homing',      weaponDesc: 'Самонаводка 🎯 (ракеты сами наводятся)',baseImg: 'minigames/flight/img/ship4.webp', evoImg: 'minigames/flight/img/ship4_evo.webp' },
  { id: 's5', bossUnlock: 7, name: 'Штурмовик-Титан', weapon: 'shotgun',     weaponDesc: 'Дробовик 💥 (мощный ближний залп)',    baseImg: 'minigames/flight/img/ship5.webp', evoImg: 'minigames/flight/img/ship5_evo.webp' },
  { id: 's6', bossUnlock: 8, name: 'Флагман Небулы',  weapon: 'spread',      weaponDesc: 'Веер x4 🔱 (широкий 4-ствольный залп)', baseImg: 'minigames/flight/img/ship6.webp', evoImg: 'minigames/flight/img/ship6_evo.webp' }
];

const flightImages = { ship: null, meteors: {}, moneyBag: null, crystal: null, clock: null, energy: null, ships: {}, bosses: [], slime: null };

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
  FLIGHT_SHIPS.forEach(s => {
    loadFlightSprite(s.baseImg, img => { flightImages.ships[s.baseImg] = img; });
    loadFlightSprite(s.evoImg, img => { flightImages.ships[s.evoImg] = img; });
  });
  for (let b = 1; b <= 8; b++) {
    loadFlightSprite('minigames/flight/img/boss' + b + '.webp', img => { flightImages.bosses[b] = img; });
  }
  loadFlightSprite('minigames/flight/img/slime1.webp', img => { flightImages.slime = img; });
})();

function getEquippedFlightShip() {
  const id = state.selectedFlightShip || 's0';
  return FLIGHT_SHIPS.find(s => s.id === id) || FLIGHT_SHIPS[0];
}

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
  targetY: 380,
  isFullscreen: true,
  shipR: 18,
  shipTilt: 0,
  shipHp: 3,
  hasShield: false,
  invulnTimer: 0,
  isPointerDown: false,
  tapCooldown: 0,
  weaponType: 'normal',
  weaponTimer: 0,
  pulsePhaseTimer: 0,
  pulseCooling: false,
  pulseTickTimer: 0,
  obstacles: [],
  drops: [],
  lasers: [],
  particles: [],
  shards: [],
  waves: [],
  stars: [],
   spawnTimer: 0,
  laserTimer: 0.4,
  slowTimer: 0,
  energyTimer: 0,
  recordBeatenThisRun: false,
  heat: 0,
  overheated: false,
  boss: null,
  bossShots: [],
  nextBossTime: 100
};

function getFlightLaserCd() {
  return Math.max(FLIGHT_CONFIG.minLaserCd, +(FLIGHT_CONFIG.baseLaserCd - ((state.flFireLvl || 1) - 1) * 0.085).toFixed(2));
}

function getFlightMagnetRadius() {
  return 28 + ((state.flMagLvl || 1) - 1) * 16;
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

function setFlightCombatFullscreen(active) {
  flightState.isFullscreen = active;
  const modal = document.getElementById('flightModal');
  if (modal) modal.classList.toggle('combat-fullscreen', active);
  const fsBtn = document.getElementById('btnToggleFlightFullscreen');
  if (fsBtn) fsBtn.innerText = active ? '🗗' : '⛶';

  requestAnimationFrame(() => {
    const canvas = document.getElementById('flightCanvas');
    if (!canvas || !canvas.parentElement) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    if (rect.width > 50 && rect.height > 50) {
      canvas.width = Math.floor(rect.width);
      canvas.height = Math.floor(rect.height);
      flightState.shipX = Math.max(26, Math.min(canvas.width - 26, flightState.shipX));
      flightState.targetX = Math.max(26, Math.min(canvas.width - 26, flightState.targetX));
      flightState.shipY = Math.max(54, Math.min(canvas.height - 34, flightState.shipY));
      flightState.targetY = Math.max(54, Math.min(canvas.height - 34, flightState.targetY));
    }
  });
}

function getFlightMaxHp() {
  return Math.min(5, Math.max(3, Number(state.flMaxHp || 3)));
}

function getFlightHullUpgradeCost() {
  const cur = getFlightMaxHp();
  if (cur === 3) return 400;
  if (cur === 4) return 500;
  return 0;
}

function updateFlightHpHud() {
  const hpEl = document.getElementById('flightHpHud');
  if (!hpEl) return;
  const maxHp = getFlightMaxHp();
  const hearts = '❤️'.repeat(Math.max(0, flightState.shipHp)) + '🖤'.repeat(Math.max(0, maxHp - flightState.shipHp));
  hpEl.innerText = flightState.hasShield ? `${hearts}🛡️` : hearts;
}


function toggleFlightPause(forceState = null) {
  if (!flightState.running) return;
  flightState.paused = forceState !== null ? forceState : !flightState.paused;

  const pauseBtn = document.getElementById('btnPauseFlight');
  const pauseScreen = document.getElementById('flightPauseScreen');

  if (flightState.paused) {
    cancelAnimationFrame(flightState.rafId);
    setFlightCombatFullscreen(false);
    pauseBtn.innerText = '▶️ Пуск';
    pauseBtn.style.background = '#16a34a';
    pauseScreen.classList.add('open');
    updateFlightUpgradesUI();
  } else {
    pauseBtn.innerText = '⏸️ Пауза';
    pauseBtn.style.background = '#f59e0b';
    pauseScreen.classList.remove('open');
    setFlightCombatFullscreen(true);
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

  const curMaxHp = getFlightMaxHp();
  const hullCost = getFlightHullUpgradeCost();
  const hullTextEl = document.getElementById('flHullHpText');
  const hullCostEl = document.getElementById('flHullHpCost');
  const hullBtnEl = document.getElementById('btnFlightHullHp');
  if (hullTextEl) hullTextEl.innerText = `${curMaxHp} / 5 HP`;
  if (hullCostEl) hullCostEl.innerText = curMaxHp >= 5 ? 'MAX' : `${hullCost} 💎`;
  if (hullBtnEl) hullBtnEl.disabled = curMaxHp >= 5 || budget < hullCost;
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

function spawnMeteor(w, forcedClass = null, opts = {}) {
  const meteorType = opts.meteorType || pickWeightedMeteorType();
  let sizeClass = forcedClass;
  if (!sizeClass) {
    const roll = Math.random();
    if (roll < 0.16) sizeClass = 'huge';
    else if (roll < 0.56) sizeClass = 'medium';
    else sizeClass = 'small';
  }

  const cfg = FLIGHT_CONFIG.meteorClasses[sizeClass];
  const r = cfg.rMin + Math.random() * (cfg.rMax - cfg.rMin);
  const isArmored = meteorType === 2 && sizeClass !== 'small';

  flightState.obstacles.push({
    x: opts.x !== undefined ? opts.x : r + 10 + Math.random() * (w - (r + 10) * 2),
    y: opts.y !== undefined ? opts.y : -r - 14,
    r,
    meteorType,
    sizeClass,
    shipDmg: cfg.shipDmg,
    hp: isArmored ? cfg.hp + 1.5 : cfg.hp,
    maxHp: isArmored ? cfg.hp + 1.5 : cfg.hp,
    isEmptyShard: Boolean(opts.isEmptyShard),
    lootChance: cfg.lootChance * (opts.fromSplit ? 1.25 : 1.0),
    hitFlash: 0,
    vx: opts.vx !== undefined ? opts.vx : (Math.random() - 0.5) * (sizeClass === 'small' ? 55 : 28),
    vy: opts.vy !== undefined ? opts.vy : cfg.vyMin + Math.random() * (cfg.vyMax - cfg.vyMin),
    rot: Math.random() * Math.PI * 2,
    vrot: (Math.random() < 0.5 ? -1 : 1) * (0.4 + Math.random() * 0.6) * cfg.rotMax
  });
}

function spawnExplosionFx(x, y, baseColor, scale = 1) {
  flightState.waves.push({ x, y, r: 6, maxR: 34 * scale, alpha: 0.85, color: baseColor });

  const sparkCount = Math.round(12 * scale);
  for (let i = 0; i < sparkCount; i++) {
    const ang = Math.random() * Math.PI * 2;
    const spd = (65 + Math.random() * 145) * scale;
    flightState.particles.push({
      x, y,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd,
      size: 2 + Math.random() * 2.5,
      life: 0.35 + Math.random() * 0.25,
      maxLife: 0.6,
      color: i % 2 === 0 ? baseColor : '#fef08a'
    });
  }

  const shardCount = Math.round(5 * scale);
  for (let i = 0; i < shardCount; i++) {
    const ang = (Math.PI * 2 * i) / shardCount + (Math.random() - 0.5) * 0.5;
    const spd = (45 + Math.random() * 90) * scale;
    flightState.shards.push({
      x, y,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd,
      r: (4 + Math.random() * 4) * scale,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 10,
      life: 0.45 + Math.random() * 0.25,
      maxLife: 0.7,
      color: baseColor
    });
  }
}

function splitMeteorIntoSmall(parentOb) {
  const count = FLIGHT_CONFIG.meteorClasses[parentOb.sizeClass]?.splitCount || 0;
  if (count <= 0) return;
  const w = document.getElementById('flightCanvas').width;

  for (let i = 0; i < count; i++) {
    const spreadVx = (i - (count - 1) / 2) * 95 + (Math.random() - 0.5) * 28;
    const isEmpty = Math.random() < 0.3;
    spawnMeteor(w, 'small', {
      x: parentOb.x + (Math.random() - 0.5) * 16,
      y: parentOb.y + (Math.random() - 0.5) * 12,
      vx: spreadVx,
      vy: parentOb.vy * (1.15 + Math.random() * 0.25),
      meteorType: isEmpty ? 3 : parentOb.meteorType,
      isEmptyShard: isEmpty,
      fromSplit: true
    });
  }
}

function spawnLootFromMeteor(ob) {
  if (ob.isEmptyShard || Math.random() > ob.lootChance) return;

  let dropType = null;
  if (ob.meteorType === 6) {
    dropType = 'moneyBag';
  } else if (ob.meteorType === 4) {
    dropType = 'crystal';
  } else if (ob.meteorType === 1) {
    const r = Math.random();
    if (r < 0.35) dropType = 'shield';
    else if (r < 0.70) dropType = 'clock';
    else dropType = 'energy';
  } else if (ob.meteorType === 5) {
    dropType = 'weaponBox';
  } else {
    dropType = Math.random() < 0.75 ? 'moneyBag' : 'crystal';
  }

  flightState.drops.push({
    x: ob.x,
    y: ob.y,
    r: 15,
    vx: (Math.random() - 0.5) * 35,
    vy: 135,
    type: dropType
  });
}

function damageMeteor(index, dmg = 1.0, silent = false) {
  const ob = flightState.obstacles[index];
  if (!ob) return false;

  ob.hp -= dmg;
  ob.hitFlash = 0.12;

  // Сброс брони у метеора 2
  if (ob.sizeClass !== 'small' && ob.meteorType === 2 && ob.hp <= 0) {
    ob.meteorType = 3;
    ob.hp = FLIGHT_CONFIG.meteorClasses[ob.sizeClass].hp;
    ob.r = Math.max(18, ob.r * 0.88);
    spawnExplosionFx(ob.x, ob.y, '#cbd5e1', 0.9);
    if (!silent) {
      playSound(260, 130, 0.14);
      triggerHaptic('impact', 'medium');
    }
    return false;
  }

  if (ob.hp > 0) {
    if (!silent) {
      spawnExplosionFx(ob.x, ob.y, '#fb923c', 0.45);
      playSound(320, 190, 0.06);
    }
    return false;
  }

  // Полное разрушение метеорита
  flightState.obstacles.splice(index, 1);
  if (ob.sizeClass === 'huge') {
    spawnExplosionFx(ob.x, ob.y, '#f97316', 1.45);
    splitMeteorIntoSmall(ob);
    spawnLootFromMeteor(ob);
    playSound(190, 80, 0.18);
    triggerHaptic('impact', 'heavy');
  } else if (ob.sizeClass === 'medium') {
    spawnExplosionFx(ob.x, ob.y, '#fb923c', 1.05);
    splitMeteorIntoSmall(ob);
    playSound(250, 110, 0.13);
    triggerHaptic('impact', 'medium');
  } else {
    spawnExplosionFx(ob.x, ob.y, '#38bdf8', 0.75);
    spawnLootFromMeteor(ob);
    playSound(380, 150, 0.09);
    triggerHaptic('impact', 'light');
  }
  return true;
}

function fireShipWeapons() {
  if (flightState.overheated) return;

  const sx = flightState.shipX;
  const sy = flightState.shipY - 22;
  const wp = flightState.weaponType;
  const ship = getEquippedFlightShip();
  const isEvo = Boolean(state.evoFlightShips && state.evoFlightShips[ship.id]);
  const evoDmgMult = isEvo ? 1.65 : 1.0;

  if (wp === 'pulseLaser') return;

  // Нагрев стволов (у Evo-версии греется на 25% медленнее)
  flightState.heat = Math.min(100, (flightState.heat || 0) + (isEvo ? 9.5 : 13));
  if (flightState.heat >= 100) {
    flightState.overheated = true;
    playSound(160, 75, 0.25);
    return;
  }

  const beforeLen = flightState.lasers.length;

  if (wp === 'spread') {
    [-110, -36, 36, 110].forEach(vx => {
      flightState.lasers.push({ x: sx, y: sy, vx, vy: 610, dmg: 1.0, kind: 'spread', color: '#fb923c' });
    });
  } else if (wp === 'homing') {
    [-12, 12].forEach(offset => {
      flightState.lasers.push({ x: sx + offset, y: sy + 4, vx: offset * 4, vy: 520, dmg: 1.0, kind: 'homing', color: '#c084fc' });
    });
  } else if (wp === 'wave') {
    flightState.lasers.push({ x: sx, y: sy, baseX: sx, age: 0, vx: 0, vy: 540, dmg: 1.2, kind: 'wave', color: '#38bdf8' });
  } else if (wp === 'multiaxis') {
    [
      { vx: 0, vy: 610 },
      { vx: -220, vy: 540 },
      { vx: 220, vy: 540 },
      { vx: -420, vy: 320 },
      { vx: 420, vy: 320 }
    ].forEach(dir => {
      flightState.lasers.push({ x: sx, y: sy, vx: dir.vx, vy: dir.vy, dmg: 1.0, kind: 'normal', color: '#facc15' });
    });
  } else if (wp === 'wallBounce') {
    [-260, 260].forEach(vx => {
      flightState.lasers.push({ x: sx, y: sy, vx, vy: 560, dmg: 1.0, kind: 'wallBounce', bounces: 3, color: '#4ade80' });
    });
  } else if (wp === 'chainBounce') {
    flightState.lasers.push({ x: sx, y: sy, vx: 0, vy: 620, dmg: 1.0, kind: 'chainBounce', jumpsLeft: 3, hitIds: [], color: '#22d3ee' });
  } else if (wp === 'piercing') {
    flightState.lasers.push({ x: sx, y: sy, vx: 0, vy: 760, dmg: 2.0, kind: 'piercing', pierceLeft: 2, hitIds: [], color: '#e879f9' });
  } else if (wp === 'shotgun') {
    for (let i = 0; i < 7; i++) {
      const vx = (Math.random() - 0.5) * 340;
      const vy = 520 + Math.random() * 140;
      flightState.lasers.push({ x: sx, y: sy, vx, vy, dmg: 0.5, kind: 'shotgun', life: 0.55, color: '#f97316' });
    }
   } else {
    flightState.lasers.push({ x: sx, y: sy, vx: 0, vy: 620, dmg: 1.0, kind: 'normal', color: '#f43f5e' });
  }

  if (evoDmgMult > 1) {
    for (let k = beforeLen; k < flightState.lasers.length; k++) {
      flightState.lasers[k].dmg *= evoDmgMult;
    }
  }

  playSound(wp === 'shotgun' ? 240 : 680, wp === 'shotgun' ? 95 : 260, 0.08);
}

function updateLasersAndCollisions(dt, w) {
  for (let i = flightState.lasers.length - 1; i >= 0; i--) {
    const lz = flightState.lasers[i];
    if (lz.life !== undefined) {
      lz.life -= dt;
      if (lz.life <= 0) { flightState.lasers.splice(i, 1); continue; }
    }

    if (lz.kind === 'wave') {
      lz.age += dt;
      lz.y -= lz.vy * dt;
      lz.x = lz.baseX + Math.sin(lz.age * 14) * 42;
    } else if (lz.kind === 'homing') {
      let nearest = null;
      let minDist = 320;
      for (const ob of flightState.obstacles) {
        if (ob.y > lz.y + 40) continue;
        const d = Math.hypot(ob.x - lz.x, ob.y - lz.y);
        if (d < minDist) { minDist = d; nearest = ob; }
      }
      if (nearest) {
        const ang = Math.atan2(nearest.y - lz.y, nearest.x - lz.x);
        const spd = 560;
        lz.vx += (Math.cos(ang) * spd - lz.vx) * Math.min(1, dt * 8);
        lz.vy += (-Math.sin(ang) * spd - lz.vy) * Math.min(1, dt * 8);
      }
      lz.x += lz.vx * dt;
      lz.y -= lz.vy * dt;
    } else {
      lz.x += lz.vx * dt;
      lz.y -= lz.vy * dt;
    }

    if (lz.kind === 'wallBounce' && lz.bounces > 0) {
      if (lz.x <= 6 || lz.x >= w - 6) {
        lz.vx *= -1;
        lz.x = Math.max(7, Math.min(w - 7, lz.x));
        lz.bounces -= 1;
        spawnExplosionFx(lz.x, lz.y, '#4ade80', 0.35);
      }
    }

      if (lz.y < -35 || lz.y > 1200 || lz.x < -30 || lz.x > w + 30) {
      flightState.lasers.splice(i, 1);
      continue;
    }

    // Попадание по Боссу-кораблю
    if (flightState.boss && Math.hypot(lz.x - flightState.boss.x, lz.y - flightState.boss.y) < 48) {
      flightState.boss.hp -= lz.dmg;
      flightState.boss.hitFlash = 0.1;
      spawnExplosionFx(lz.x, lz.y, '#fbbf24', 0.45);
      flightState.lasers.splice(i, 1);
      if (flightState.boss.hp <= 0) {
        const defeatedNum = flightState.boss.num;
        spawnExplosionFx(flightState.boss.x, flightState.boss.y, '#f43f5e', 2.2);
        flightState.boss = null;
        flightState.bossShots = [];
        flightState.nextBossTime = flightState.elapsed + 100;
        playSound(180, 65, 0.45);
        triggerHaptic('notification', 'success');
        handleFlightBossDefeated(defeatedNum);
      }
      continue;
    }

    let removeLaser = false;
    for (let j = flightState.obstacles.length - 1; j >= 0; j--) {
      const ob = flightState.obstacles[j];
      if (lz.hitIds && lz.hitIds.includes(ob)) continue;

      const hitR = lz.kind === 'wave' ? ob.r + 22 : ob.r + 7;
      if (Math.hypot(lz.x - ob.x, lz.y - ob.y) < hitR) {
        if (lz.hitIds) lz.hitIds.push(ob);
        damageMeteor(j, lz.dmg);

        if (lz.kind === 'piercing' && lz.pierceLeft > 1) {
          lz.pierceLeft -= 1;
        } else if (lz.kind === 'chainBounce' && lz.jumpsLeft > 0) {
          lz.jumpsLeft -= 1;
          let nextTarget = null;
          let bestD = 200;
          for (const cand of flightState.obstacles) {
            if (cand === ob || lz.hitIds.includes(cand)) continue;
            const d = Math.hypot(cand.x - lz.x, cand.y - lz.y);
            if (d < bestD) { bestD = d; nextTarget = cand; }
          }
          if (nextTarget) {
            const ang = Math.atan2(nextTarget.y - lz.y, nextTarget.x - lz.x);
            lz.vx = Math.cos(ang) * 640;
            lz.vy = -Math.sin(ang) * 640;
          } else {
            removeLaser = true;
          }
        } else {
          removeLaser = true;
        }
        break;
      }
    }
    if (removeLaser) flightState.lasers.splice(i, 1);
  }
}

function startFlightGame() {
  setFlightCombatFullscreen(true);
  const canvas = document.getElementById('flightCanvas');
  const rect = canvas.parentElement.getBoundingClientRect();
  canvas.width = Math.max(260, Math.floor(rect.width));
  canvas.height = Math.max(260, Math.floor(rect.height));

    flightState.running = true;
  flightState.paused = false;
  flightState.lastTs = performance.now();
  flightState.elapsed = 0;
  flightState.earned = 0;
  flightState.recordBeatenThisRun = false;
  const bestHudEl = document.getElementById('flightBestHud');
  if (bestHudEl) bestHudEl.innerText = `${Number(state.bestFlightTime || 0).toFixed(1)}с`;
    flightState.shipHp = getFlightMaxHp();
  flightState.hasShield = false;
  flightState.invulnTimer = 0;
  flightState.weaponType = getEquippedFlightShip().weapon;
  flightState.weaponTimer = 0;
  flightState.heat = 0;
  flightState.overheated = false;
  flightState.boss = null;
  flightState.bossShots = [];
  flightState.nextBossTime = 100;
  flightState.pulsePhaseTimer = FLIGHT_CONFIG.pulseLaserFireTime;
  flightState.pulseCooling = false;
  flightState.shipX = canvas.width / 2;
  flightState.targetX = canvas.width / 2;
  flightState.shipY = canvas.height - 70;
  flightState.targetY = canvas.height - 70;
  flightState.shipTilt = 0;
  flightState.obstacles = [];
  flightState.drops = [];
  flightState.lasers = [];
  flightState.particles = [];
  flightState.shards = [];
  flightState.waves = [];
  flightState.spawnTimer = 0.35;
  flightState.laserTimer = 0.25;
  flightState.slowTimer = 0;
  flightState.energyTimer = 0;

  flightState.stars = Array.from({ length: 38 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    s: 1 + Math.random() * 2,
    v: 55 + Math.random() * 120
  }));

  document.getElementById('flightResult').classList.remove('open');
  document.getElementById('flightPauseScreen').classList.remove('open');
  document.getElementById('flightTime').innerText = '0.0с';
  document.getElementById('flightReward').innerText = '0';
  updateFlightHpHud();
  updateFlightUpgradesUI();

  cancelAnimationFrame(flightState.rafId);
  flightState.rafId = requestAnimationFrame(loopFlightGame);
}

function finishFlightGame(crashed = true) {
  if (!flightState.running) return;
  flightState.running = false;
  cancelAnimationFrame(flightState.rafId);
  setFlightCombatFullscreen(false);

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

    const prevBest = Number(state.bestFlightTime || 0);
  const currentSec = +flightState.elapsed.toFixed(1);
  const isNewRecord = currentSec > prevBest && currentSec > 0;
  if (isNewRecord) {
    state.bestFlightTime = currentSec;
    updateUI();
  }
  const bestNow = Number(state.bestFlightTime || 0);
  const bestHudEl = document.getElementById('flightBestHud');
  if (bestHudEl) bestHudEl.innerText = `${bestNow.toFixed(1)}с`;

  document.getElementById('flightEndTitle').innerText = isNewRecord
    ? '🏆 НОВЫЙ РЕКОРД!'
    : (crashed ? '💥 Корабль уничтожен!' : '🏁 Полёт завершён!');
  document.getElementById('flightEndStats').innerHTML = `
    Продержался: <b>${currentSec.toFixed(1)} сек</b> • ЛУЧШИЙ: <b style="color:#38bdf8;">${bestNow.toFixed(1)} сек</b><br>
    Собрано на счёт: <b style="color:#fbbf24;">+${totalPrize.toLocaleString()} 🪙</b>
  `;
  document.getElementById('flightResult').classList.add('open');
}

function handleShipCollision(obIndex) {
  const ob = flightState.obstacles[obIndex];
  if (!ob) return false;

  if (flightState.invulnTimer > 0) return false;

  // Разбиваем задетый метеорит при столкновении
  flightState.obstacles.splice(obIndex, 1);
  spawnExplosionFx(ob.x, ob.y, '#ef4444', 1.2);

  if (flightState.hasShield) {
    flightState.hasShield = false;
    flightState.invulnTimer = FLIGHT_CONFIG.invulnDuration;
    updateFlightHpHud();
    playSound(520, 220, 0.22);
    triggerHaptic('notification', 'warning');
    return false;
  }

  flightState.shipHp = Math.max(0, flightState.shipHp - (ob.shipDmg || 1));
  flightState.invulnTimer = FLIGHT_CONFIG.invulnDuration;
  updateFlightHpHud();
  playSound(210, 90, 0.25);
  triggerHaptic('notification', 'error');

  if (flightState.shipHp <= 0) {
    finishFlightGame(true);
    return true;
  }
  return false;
}

function loopFlightGame(ts) {
  if (!flightState.running || flightState.paused) return;
  const dt = Math.min(0.05, (ts - flightState.lastTs) / 1000);
  flightState.lastTs = ts;
  flightState.elapsed += dt;

  const savedBest = Number(state.bestFlightTime || 0);
  if (!flightState.recordBeatenThisRun && savedBest > 0 && flightState.elapsed > savedBest) {
    flightState.recordBeatenThisRun = true;
    spawnExplosionFx(flightState.shipX, flightState.shipY - 35, '#fbbf24', 1.5);
    playSound(520, 1180, 0.3);
    triggerHaptic('notification', 'success');
    showFloatingText('🏆 НОВЫЙ РЕКОРД!', window.innerWidth / 2 - 75, window.innerHeight * 0.25, true);
  }
  if (flightState.recordBeatenThisRun) {
    const bestHudEl = document.getElementById('flightBestHud');
    if (bestHudEl) bestHudEl.innerText = `${flightState.elapsed.toFixed(1)}с 🔥`;
  }

  // Освобождаем пленённого питомца из экспедиции, если продержался 60 секунд
  if (flightState.elapsed >= 60.0 && state.expeditions) {
    Object.entries(state.expeditions).forEach(([zId, exp]) => {
      if (exp && exp.captured) {
        delete state.expeditions[zId];
        spawnExplosionFx(flightState.shipX, flightState.shipY - 30, '#4ade80', 1.6);
        playSound(520, 1180, 0.35);
        triggerHaptic('notification', 'success');
      }
    });
  }

  const canvas = document.getElementById('flightCanvas');
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  const magR = getFlightMagnetRadius();
  const cd = getFlightLaserCd();

  if (flightState.tapCooldown > 0) flightState.tapCooldown = Math.max(0, flightState.tapCooldown - dt);
  if (flightState.invulnTimer > 0) flightState.invulnTimer = Math.max(0, flightState.invulnTimer - dt);
  if (flightState.slowTimer > 0) flightState.slowTimer = Math.max(0, flightState.slowTimer - dt);
  if (flightState.energyTimer > 0) flightState.energyTimer = Math.max(0, flightState.energyTimer - dt);
   if (flightState.weaponTimer > 0) {
    flightState.weaponTimer = Math.max(0, flightState.weaponTimer - dt);
    if (flightState.weaponTimer <= 0) flightState.weaponType = getEquippedFlightShip().weapon;
  }

  // Плавное остывание стволов
  if (flightState.heat > 0) {
    const coolRate = flightState.overheated ? 38 : 26;
    flightState.heat = Math.max(0, flightState.heat - coolRate * dt);
    if (flightState.heat === 0) flightState.overheated = false;
  }

  // Спавн Босса-корабля каждые 100 сек
  if (!flightState.boss && flightState.elapsed >= flightState.nextBossTime) {
    const bNum = Math.max(1, Math.floor(flightState.elapsed / 100));
    const sprIdx = ((bNum - 1) % 8) + 1;
    const maxHp = 35 + bNum * 22;
    flightState.boss = { num: bNum, sprIdx, x: w / 2, y: 92, vx: 95, hp: maxHp, maxHp, shootCd: 1.5, hitFlash: 0 };
  }


  let timeModifier = 1.0;
  if (flightState.slowTimer > 0) timeModifier *= FLIGHT_CONFIG.slowClockFactor;
  if (flightState.energyTimer > 0) timeModifier *= FLIGHT_CONFIG.energyBoostFactor;
  const speedMult = Math.min(FLIGHT_CONFIG.maxSpeedMult, FLIGHT_CONFIG.baseSpeedMult + flightState.elapsed * FLIGHT_CONFIG.accelPerSec) * timeModifier;

  const prevX = flightState.shipX;
  const smooth = Math.min(1, dt * FLIGHT_CONFIG.shipFollowSmooth);
  flightState.shipX += (flightState.targetX - flightState.shipX) * smooth;
  flightState.shipX = Math.max(26, Math.min(w - 26, flightState.shipX));
  flightState.shipY += (flightState.targetY - flightState.shipY) * smooth;
  flightState.shipY = Math.max(54, Math.min(h - 34, flightState.shipY));
  const targetTilt = Math.max(-0.35, Math.min(0.35, (flightState.shipX - prevX) * 0.04));
  flightState.shipTilt += (targetTilt - flightState.shipTilt) * Math.min(1, dt * 12);

  flightState.spawnTimer -= dt * timeModifier;
  if (flightState.spawnTimer <= 0) {
    spawnMeteor(w);
    flightState.spawnTimer = Math.max(FLIGHT_CONFIG.spawnIntervalMin, FLIGHT_CONFIG.spawnIntervalStart - flightState.elapsed * 0.008);
  }

  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  flightState.stars.forEach(st => {
    st.y += st.v * speedMult * dt;
    if (st.y > h) { st.y = 0; st.x = Math.random() * w; }
    ctx.fillRect(st.x, st.y, st.s, st.s);
  });

  // Импульсный лазер (жарит -> перегревается -> остывает)
  if (flightState.weaponType === 'pulseLaser') {
    flightState.pulsePhaseTimer -= dt;
    if (flightState.pulsePhaseTimer <= 0) {
      flightState.pulseCooling = !flightState.pulseCooling;
      flightState.pulsePhaseTimer = flightState.pulseCooling ? FLIGHT_CONFIG.pulseLaserCoolTime : FLIGHT_CONFIG.pulseLaserFireTime;
    }
    if (!flightState.pulseCooling) {
      const sx = flightState.shipX;
      const sy = flightState.shipY - 22;
      flightState.pulseTickTimer -= dt;
      const canTick = flightState.pulseTickTimer <= 0;
      if (canTick) flightState.pulseTickTimer = FLIGHT_CONFIG.pulseLaserTickCd;

      for (let j = flightState.obstacles.length - 1; j >= 0; j--) {
        const ob = flightState.obstacles[j];
        if (ob.y < sy && Math.abs(ob.x - sx) < ob.r + 14) {
          if (canTick) {
            spawnExplosionFx(ob.x, ob.y + ob.r * 0.5, '#38bdf8', 0.35);
            damageMeteor(j, FLIGHT_CONFIG.pulseLaserTickDmg, true);
          }
        }
      }
      ctx.save();
      ctx.fillStyle = 'rgba(56, 189, 248, 0.28)';
      ctx.fillRect(sx - 14, 0, 28, sy);
      ctx.fillStyle = '#e0f2fe';
      ctx.fillRect(sx - 4, 0, 8, sy);
      ctx.restore();
    }
  } else {
    flightState.laserTimer -= dt;
    if (flightState.laserTimer <= 0) {
      fireShipWeapons();
      flightState.laserTimer = cd;
    }
  }

  updateLasersAndCollisions(dt, w);

  // Отрисовка снарядов
  for (const lz of flightState.lasers) {
    ctx.fillStyle = lz.color || '#f43f5e';
    if (lz.kind === 'wave') {
      ctx.beginPath();
      ctx.arc(lz.x, lz.y, 16, Math.PI, 0);
      ctx.lineWidth = 4;
      ctx.strokeStyle = lz.color;
      ctx.stroke();
    } else if (lz.kind === 'shotgun') {
      ctx.beginPath();
      ctx.arc(lz.x, lz.y, 3.2, 0, Math.PI * 2);
      ctx.fill();
    } else if (lz.kind === 'piercing') {
      ctx.fillRect(lz.x - 3, lz.y - 24, 6, 32);
    } else {
      ctx.fillRect(lz.x - 2.5, lz.y - 15, 5, 20);
    }
  }

  // Лут и капсулы пушек
  for (let i = flightState.drops.length - 1; i >= 0; i--) {
    const d = flightState.drops[i];
    d.x += d.vx * dt;
    d.y += d.vy * speedMult * dt;
    if (d.x < 18 || d.x > w - 18) d.vx *= -1;

    const dist = Math.hypot(d.x - flightState.shipX, d.y - flightState.shipY);
    if (dist < magR + 12) {
      d.x += (flightState.shipX - d.x) * Math.min(1, dt * 10);
      d.y += (flightState.shipY - d.y) * Math.min(1, dt * 10);
    }

    if (dist < d.r + flightState.shipR) {
      if (d.type === 'moneyBag') {
        flightState.earned += getFlightCoinValue();
        playSound(520, 920, 0.09);
      } else if (d.type === 'crystal') {
        state.spaceCrystals = (state.spaceCrystals || 0) + (flightState.energyTimer > 0 ? 4 : 2);
        updateFlightUpgradesUI();
        playSound(640, 1120, 0.11);
           } else if (d.type === 'shield') {
        if (flightState.shipHp < getFlightMaxHp()) flightState.shipHp += 1;
        else flightState.hasShield = true;
        updateFlightHpHud();
        playSound(450, 980, 0.18);
      } else if (d.type === 'clock') {
        flightState.slowTimer = FLIGHT_CONFIG.slowClockDuration;
        playSound(600, 280, 0.22);
      } else if (d.type === 'energy') {
        flightState.energyTimer = FLIGHT_CONFIG.energyBoostDuration;
        playSound(340, 1150, 0.22);
      } else if (d.type === 'weaponBox') {
        const pool = ['spread', 'homing', 'wave', 'multiaxis', 'wallBounce', 'chainBounce', 'piercing', 'shotgun', 'pulseLaser'];
        flightState.weaponType = pool[Math.floor(Math.random() * pool.length)];
        flightState.weaponTimer = FLIGHT_CONFIG.weaponDuration;
        flightState.pulseCooling = false;
        flightState.pulsePhaseTimer = FLIGHT_CONFIG.pulseLaserFireTime;
        playSound(420, 1220, 0.25);
      }
      triggerHaptic('impact', 'light');
      flightState.drops.splice(i, 1);
      continue;
    }

    if (d.y > h + 30) { flightState.drops.splice(i, 1); continue; }

    const spriteMap = {
      moneyBag:  { img: flightImages.moneyBag, icon: '💰', stroke: '#fef08a', fill: '#ca8a04' },
      crystal:   { img: flightImages.crystal,  icon: '💎', stroke: '#7dd3fc', fill: '#0284c7' },
      clock:     { img: flightImages.clock,    icon: '⏳', stroke: '#38bdf8', fill: '#1e3a8a' },
      energy:    { img: flightImages.energy,   icon: '⚡', stroke: '#facc15', fill: '#854d0e' },
      shield:    { img: null,                  icon: '🛡️', stroke: '#38bdf8', fill: '#0369a1' },
      weaponBox: { img: null,                  icon: '🎁', stroke: '#e879f9', fill: '#701a75' }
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

  // Метеориты
  for (let i = flightState.obstacles.length - 1; i >= 0; i--) {
    const ob = flightState.obstacles[i];
    ob.x += ob.vx * speedMult * dt;
    ob.y += ob.vy * speedMult * dt;
    ob.rot += ob.vrot * dt;
    if (ob.hitFlash > 0) ob.hitFlash = Math.max(0, ob.hitFlash - dt);

    if (ob.x < ob.r || ob.x > w - ob.r) ob.vx *= -1;

    if (Math.hypot(ob.x - flightState.shipX, ob.y - flightState.shipY) < ob.r * 0.8 + flightState.shipR * 0.8) {
      if (handleShipCollision(i)) return;
      continue;
    }
    if (ob.y > h + 50) { flightState.obstacles.splice(i, 1); continue; }

    ctx.save();
    ctx.translate(ob.x, ob.y);
    ctx.rotate(ob.rot);
    const meteorImg = flightImages.meteors[ob.meteorType];
    if (meteorImg) {
      if (ob.hitFlash > 0) ctx.filter = 'brightness(1.85)';
      ctx.drawImage(meteorImg, -ob.r, -ob.r, ob.r * 2, ob.r * 2);
      ctx.filter = 'none';
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, ob.r, 0, Math.PI * 2);
      ctx.fillStyle = ob.hitFlash > 0 ? '#fb923c' : '#475569';
      ctx.fill();
    }
    ctx.restore();
  }

  // Волны, искры и микро-осколки
  for (let i = flightState.waves.length - 1; i >= 0; i--) {
    const wv = flightState.waves[i];
    wv.r += 140 * dt;
    wv.alpha -= 2.2 * dt;
    if (wv.alpha <= 0) { flightState.waves.splice(i, 1); continue; }
    ctx.beginPath();
    ctx.arc(wv.x, wv.y, wv.r, 0, Math.PI * 2);
    ctx.strokeStyle = wv.color;
    ctx.globalAlpha = Math.max(0, wv.alpha);
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  for (let i = flightState.shards.length - 1; i >= 0; i--) {
    const sh = flightState.shards[i];
    sh.x += sh.vx * dt;
    sh.y += sh.vy * dt;
    sh.rot += sh.vrot * dt;
    sh.life -= dt;
    if (sh.life <= 0) { flightState.shards.splice(i, 1); continue; }
    ctx.save();
    ctx.translate(sh.x, sh.y);
    ctx.rotate(sh.rot);
    ctx.globalAlpha = Math.max(0, sh.life / sh.maxLife);
    ctx.fillStyle = sh.color;
    ctx.beginPath();
    ctx.moveTo(-sh.r, -sh.r * 0.6);
    ctx.lineTo(sh.r, 0);
    ctx.lineTo(-sh.r * 0.3, sh.r);
    ctx.closePath();
    ctx.fill();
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
    ctx.fillRect(pt.x - pt.size / 2, pt.y - pt.size / 2, pt.size, pt.size);
    ctx.globalAlpha = 1;
  }

  // Движение и отрисовка Босса-корабля
  if (flightState.boss) {
    const b = flightState.boss;
    b.x += b.vx * dt;
    if (b.x < 52 || b.x > w - 52) b.vx *= -1;
    if (b.hitFlash > 0) b.hitFlash = Math.max(0, b.hitFlash - dt);

    b.shootCd -= dt;
    if (b.shootCd <= 0) {
      b.shootCd = Math.max(0.85, 1.75 - b.num * 0.08);
      const ang = Math.atan2(flightState.shipY - b.y, flightState.shipX - b.x);
      flightState.bossShots.push({ x: b.x, y: b.y + 30, vx: Math.cos(ang) * 230, vy: Math.sin(ang) * 230 });
    }

    const bSpr = flightImages.bosses[b.sprIdx];
    ctx.save();
    if (b.hitFlash > 0) ctx.filter = 'brightness(1.8)';
    if (bSpr) ctx.drawImage(bSpr, b.x - 44, b.y - 44, 88, 88);
    else { ctx.font = '54px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('👾', b.x, b.y); }
    ctx.filter = 'none';
    ctx.restore();

    // Полоска HP Босса
    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.fillRect(b.x - 42, b.y - 54, 84, 7);
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(b.x - 42, b.y - 54, 84 * Math.max(0, b.hp / b.maxHp), 7);
  }

  // Выстрелы Босса (зелёная слизь)
  for (let i = flightState.bossShots.length - 1; i >= 0; i--) {
    const bs = flightState.bossShots[i];
    bs.x += bs.vx * dt;
    bs.y += bs.vy * dt;
    if (bs.y > h + 30 || bs.x < -30 || bs.x > w + 30) { flightState.bossShots.splice(i, 1); continue; }

    if (Math.hypot(bs.x - flightState.shipX, bs.y - flightState.shipY) < 22) {
      flightState.bossShots.splice(i, 1);
      if (flightState.invulnTimer <= 0) {
        if (flightState.hasShield) {
          flightState.hasShield = false;
          flightState.invulnTimer = FLIGHT_CONFIG.invulnDuration;
        } else {
          flightState.shipHp = Math.max(0, flightState.shipHp - 1);
          flightState.invulnTimer = FLIGHT_CONFIG.invulnDuration;
          if (flightState.shipHp <= 0) { finishFlightGame(true); return; }
        }
        updateFlightHpHud();
      }
      continue;
    }

    if (flightImages.slime) ctx.drawImage(flightImages.slime, bs.x - 12, bs.y - 12, 24, 24);
    else { ctx.fillStyle = '#4ade80'; ctx.beginPath(); ctx.arc(bs.x, bs.y, 7, 0, Math.PI * 2); ctx.fill(); }
  }

  // Корабль из Ангара, защитный экран и шкала перегрева
  const sx = flightState.shipX;
  const sy = flightState.shipY;
  const blinkHide = flightState.invulnTimer > 0 && Math.floor(flightState.invulnTimer * 16) % 2 === 0;
  const eqShip = getEquippedFlightShip();
  const eqSrc = (state.evoFlightShips && state.evoFlightShips[eqShip.id]) ? eqShip.evoImg : eqShip.baseImg;
  const curShipImg = flightImages.ships[eqSrc] || flightImages.ship;

  if (!blinkHide) {
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(flightState.shipTilt);
    if (curShipImg) {
      ctx.drawImage(curShipImg, -28, -34, 56, 68);
    } else {
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.moveTo(0, -22);
      ctx.lineTo(17, 16);
      ctx.lineTo(-17, 16);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  // Полоска перегрева орудий прямо под кораблём
  if (flightState.heat > 0) {
    const bw = 48, bh = 5;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.fillRect(sx - bw / 2, sy + 35, bw, bh);
    ctx.fillStyle = flightState.overheated ? '#ef4444' : (flightState.heat > 75 ? '#f59e0b' : '#38bdf8');
    ctx.fillRect(sx - bw / 2, sy + 35, bw * (flightState.heat / 100), bh);
    if (flightState.overheated) {
      ctx.font = 'bold 10px sans-serif';
      ctx.fillStyle = '#f87171';
      ctx.textAlign = 'center';
      ctx.fillText('❄️ ПЕРЕГРЕВ', sx, sy + 50);
    }
  }


  if (flightState.hasShield) {
    ctx.beginPath();
    ctx.arc(sx, sy, 32, 0, Math.PI * 2);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.fillStyle = 'rgba(56, 189, 248, 0.12)';
    ctx.fill();
  }

  const wpInfo = WEAPON_META[flightState.weaponType] || WEAPON_META.normal;
  let statusStr = `${flightState.elapsed.toFixed(1)}с • ${wpInfo.icon}${wpInfo.name}`;
  if (flightState.weaponTimer > 0) statusStr += ` (${flightState.weaponTimer.toFixed(1)}с)`;
  if (flightState.weaponType === 'pulseLaser' && flightState.pulseCooling) statusStr += ' ❄️Остывает';
  if (flightState.slowTimer > 0) statusStr += ` • ⏳${flightState.slowTimer.toFixed(1)}с`;
  if (flightState.energyTimer > 0) statusStr += ` • ⚡×2`;

  document.getElementById('flightTime').innerText = statusStr;
  document.getElementById('flightReward').innerText = flightState.earned.toLocaleString();
  flightState.rafId = requestAnimationFrame(loopFlightGame);
}

// Управление как на трекпаде MacBook (движение во все стороны по X и Y без перекрытия корабля)
const flightCanvasEl = document.getElementById('flightCanvas');
let lastTouchX = null;
let lastTouchY = null;

flightCanvasEl.addEventListener('pointerdown', (e) => {
  flightState.isPointerDown = true;
  lastTouchX = e.clientX;
  lastTouchY = e.clientY;
  if (flightState.running && !flightState.paused && flightState.tapCooldown <= 0) {
    fireShipWeapons();
    flightState.tapCooldown = FLIGHT_CONFIG.tapShotCooldown;
  }
});

flightCanvasEl.addEventListener('pointermove', (e) => {
  if (!flightState.isPointerDown) return;
  if (lastTouchX !== null && lastTouchY !== null) {
    const dx = (e.clientX - lastTouchX) * 1.25;
    const dy = (e.clientY - lastTouchY) * 1.25;
    flightState.targetX = Math.max(26, Math.min(flightCanvasEl.width - 26, flightState.targetX + dx));
    flightState.targetY = Math.max(54, Math.min(flightCanvasEl.height - 34, flightState.targetY + dy));
  }
  lastTouchX = e.clientX;
  lastTouchY = e.clientY;
});

window.addEventListener('pointerup', () => {
  flightState.isPointerDown = false;
  lastTouchX = null;
  lastTouchY = null;
});

document.getElementById('btnToggleFlightFullscreen')?.addEventListener('click', () => {
  setFlightCombatFullscreen(!flightState.isFullscreen);
});

document.getElementById('btnPauseFlight').addEventListener('click', () => toggleFlightPause());
document.getElementById('btnPauseFlightMini')?.addEventListener('click', () => toggleFlightPause());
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

document.getElementById('btnFlightHullHp')?.addEventListener('click', () => {
  const curMaxHp = getFlightMaxHp();
  const hullCost = getFlightHullUpgradeCost();
  if (curMaxHp < 5 && getTotalFlightBudget() >= hullCost) {
    spendFlightCoins(hullCost);
    state.flMaxHp = curMaxHp + 1;
    if (flightState.running) {
      flightState.shipHp = Math.min(state.flMaxHp, flightState.shipHp + 1);
      updateFlightHpHud();
    }
    playSound(480, 980, 0.22);
    triggerHaptic('notification', 'success');
    updateUI();
    updateFlightUpgradesUI();
  }
});

document.getElementById('btnHubLaunchFlight').addEventListener('click', () => {
  document.getElementById('gamesHubModal').classList.remove('open');
  isPaused = true;
  flightState.running = false;
  cancelAnimationFrame(flightState.rafId);
  setFlightCombatFullscreen(false);
  document.getElementById('flightResult').classList.remove('open');
  document.getElementById('flightPauseScreen').classList.remove('open');
   document.getElementById('flightIntroScreen').classList.add('open');
  const bestHudEl = document.getElementById('flightBestHud');
  if (bestHudEl) bestHudEl.innerText = `${Number(state.bestFlightTime || 0).toFixed(1)}с`;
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
  setFlightCombatFullscreen(false);
  isPaused = false;
  document.getElementById('flightModal').classList.remove('open');
});

// ============================================================================
// 🛸 АНГАР 6 КОРАБЛЕЙ И НАГРАДЫ ЗА ПОБЕДУ НАД 8 БОССАМИ
// ============================================================================
function handleFlightBossDefeated(bossIdx) {
  const bNum = ((bossIdx - 1) % 8) + 1;
  if (!Array.isArray(state.unlockedFlightShips)) state.unlockedFlightShips = ['s0'];
  if (!state.evoFlightShips) state.evoFlightShips = {};

  if (bNum === 3) {
    state.spaceCrystals = (state.spaceCrystals || 0) + 75;
    showFloatingText('👑 БОСС 3 ПОВЕРЖЕН! +75 💎!', window.innerWidth / 2 - 110, window.innerHeight * 0.28, true);
  } else if (bNum === 6) {
    state.spaceCrystals = (state.spaceCrystals || 0) + 150;
    showFloatingText('👑 БОСС 6 ПОВЕРЖЕН! +150 💎!', window.innerWidth / 2 - 115, window.innerHeight * 0.28, true);
  } else {
    const ship = FLIGHT_SHIPS.find(s => s.bossUnlock === bNum);
    if (ship) {
      if (!state.unlockedFlightShips.includes(ship.id)) {
        state.unlockedFlightShips.push(ship.id);
        state.selectedFlightShip = ship.id;
        flightState.weaponType = ship.weapon;
        showFloatingText('🚀 ОТКРЫТ КОРАБЛЬ: ' + ship.name + '!', window.innerWidth / 2 - 125, window.innerHeight * 0.28, true);
      } else if (!state.evoFlightShips[ship.id]) {
        state.evoFlightShips[ship.id] = true;
        showFloatingText('⚡ БЕСПЛАТНЫЙ АПГРЕЙД EVO: ' + ship.name + '!', window.innerWidth / 2 - 135, window.innerHeight * 0.28, true);
      } else {
        state.spaceCrystals = (state.spaceCrystals || 0) + 60;
        showFloatingText('💎 БОНУС ЗА БОССА: +60 💎!', window.innerWidth / 2 - 110, window.innerHeight * 0.28, true);
      }
    }
  }
  updateUI();
}

function renderFlightHangar() {
  if (!Array.isArray(state.unlockedFlightShips)) state.unlockedFlightShips = ['s0'];
  if (!state.evoFlightShips) state.evoFlightShips = {};
  const list = document.getElementById('flightHangarList');
  if (!list) return;
  list.innerHTML = '';

  const curId = state.selectedFlightShip || 's0';
  FLIGHT_SHIPS.forEach(s => {
    const unlocked = state.unlockedFlightShips.includes(s.id);
    const isEvo = Boolean(state.evoFlightShips[s.id]);
    const isSelected = curId === s.id;
    const imgSrc = isEvo ? s.evoImg : s.baseImg;

    const div = document.createElement('div');
    div.className = 'shop-item ' + (unlocked ? (isSelected ? 'owned' : '') : 'locked');
    const btn = document.createElement('button');
    btn.className = 'shop-buy-btn';

    if (!unlocked) {
      btn.disabled = true;
      btn.innerText = '🔒 Босс #' + s.bossUnlock;
    } else if (isSelected) {
      btn.style.background = '#16a34a';
      btn.innerText = 'Выбран ✓';
    } else {
      btn.style.background = '#0284c7';
      btn.innerText = 'Выбрать';
      btn.onclick = () => {
        state.selectedFlightShip = s.id;
        flightState.weaponType = s.weapon;
        updateUI();
        renderFlightHangar();
      };
    }

    div.innerHTML =
      '<div style="display:flex;align-items:center;gap:10px;">' +
        '<img src="' + imgSrc + '" style="width:52px;height:52px;object-fit:contain;">' +
        '<div>' +
          '<div style="font-weight:800;font-size:13px;">' + s.name + (isEvo ? ' <span style="color:#fbbf24;">[EVO ★]</span>' : '') + '</div>' +
          '<div style="font-size:11px;color:#38bdf8;">' + s.weaponDesc + '</div>' +
        '</div>' +
      '</div>';
    div.appendChild(btn);
    list.appendChild(div);
  });
}

document.getElementById('btnOpenFlightHangar')?.addEventListener('click', () => {
  if (flightState.running && !flightState.paused) toggleFlightPause();
  renderFlightHangar();
  document.getElementById('flightHangarModal').classList.add('open');
});
document.getElementById('btnCloseFlightHangar')?.addEventListener('click', () => {
  document.getElementById('flightHangarModal').classList.remove('open');
});


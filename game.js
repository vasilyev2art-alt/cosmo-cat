const tg = window.Telegram?.WebApp;
if (tg) {
  tg.ready();
  tg.expand();
}

// 10 стадий эволюции Кота (смена облика сразу после победы над боссами 5, 10, 15, 20, 25, 30, 35, 40, 45)
const CAT_EVOLUTION = [
  { minLevel: 1,  title: 'Кот-Кадет',            icon: '🐱', img: 'img/cat1.webp',  bg: '' },
  { minLevel: 6,  title: 'Космо-Стрелок',        icon: '😼', img: 'img/cat2.webp',  bg: '' },
  { minLevel: 11, title: 'Плазма-Рейнджер',      icon: '🔫', img: 'img/cat3.webp',  bg: '' },
  { minLevel: 16, title: 'Кибер-Штурмовик',      icon: '🤖', img: 'img/cat4.webp',  bg: '' },
  { minLevel: 21, title: 'Звездный Капитан',     icon: '🚀', img: 'img/cat5.webp',  bg: '' },
  { minLevel: 26, title: 'Космо-Паладин',        icon: '🛡️', img: 'img/cat6.webp',  bg: '' },
  { minLevel: 31, title: 'Галактический Маг',    icon: '🔮', img: 'img/cat7.webp',  bg: '' },
  { minLevel: 36, title: 'Звездный Адмирал',     icon: '🦁', img: 'img/cat8.webp',  bg: '' },
  { minLevel: 41, title: 'Космо-Титан',          icon: '🐯', img: 'img/cat9.webp',  bg: '' },
  { minLevel: 46, title: 'Повелитель Галактики', icon: '👑', img: 'img/cat10.webp', bg: '' }
];

// 10 стадий эволюции Пса (перерождения 1, 5, 9...)
const DOG_EVOLUTION = [
  { minLevel: 1,  title: 'Пёс-Новобранец',       icon: '🐶', img: 'img/dog1.webp',  bg: '' },
  { minLevel: 6,  title: 'Космо-Следопыт',       icon: '🐕', img: 'img/dog2.webp',  bg: '' },
  { minLevel: 11, title: 'Бластер-Гончая',       icon: '🦴', img: 'img/dog3.webp',  bg: '' },
  { minLevel: 16, title: 'Кибер-Цербер',         icon: '🦾', img: 'img/dog4.webp',  bg: '' },
  { minLevel: 21, title: 'Звездный Командор',    icon: '🚀', img: 'img/dog5.webp',  bg: '' },
  { minLevel: 26, title: 'Страж Орбиты',         icon: '🛡️', img: 'img/dog6.webp',  bg: '' },
  { minLevel: 31, title: 'Астральный Волк',      icon: '🐺', img: 'img/dog7.webp',  bg: '' },
  { minLevel: 36, title: 'Маршал Флота',         icon: '🎖️', img: 'img/dog8.webp',  bg: '' },
  { minLevel: 41, title: 'Галактический Титан',  icon: '⚡', img: 'img/dog9.webp',  bg: '' },
  { minLevel: 46, title: 'Император Вселенной',  icon: '👑', img: 'img/dog10.webp', bg: '' }
];

// 10 стадий эволюции Птицы (перерождения 2, 6, 10...)
const BIRD_EVOLUTION = [
  { minLevel: 1,  title: 'Космо-Птенец',         icon: '🐣', img: 'img/bird1.webp',  bg: '' },
  { minLevel: 6,  title: 'Небесный Разведчик',   icon: '🐦', img: 'img/bird2.webp',  bg: '' },
  { minLevel: 11, title: 'Плазма-Сокол',         icon: '🦅', img: 'img/bird3.webp',  bg: '' },
  { minLevel: 16, title: 'Кибер-Ястреб',         icon: '🤖', img: 'img/bird4.webp',  bg: '' },
  { minLevel: 21, title: 'Звездный Беркут',      icon: '🚀', img: 'img/bird5.webp',  bg: '' },
  { minLevel: 26, title: 'Страж Небулы',         icon: '🛡️', img: 'img/bird6.webp',  bg: '' },
  { minLevel: 31, title: 'Астральный Ворон',     icon: '🔮', img: 'img/bird7.webp',  bg: '' },
  { minLevel: 36, title: 'Солнечный Грифон',     icon: '🦁', img: 'img/bird8.webp',  bg: '' },
  { minLevel: 41, title: 'Космо-Феникс',         icon: '🔥', img: 'img/bird9.webp',  bg: '' },
  { minLevel: 46, title: 'Владыка Небес',        icon: '👑', img: 'img/bird10.webp', bg: '' }
];

// 10 стадий эволюции Червяка (перерождения 3, 7, 11...)
const WORM_EVOLUTION = [
  { minLevel: 1,  title: 'Космо-Червячок',       icon: '🐛', img: 'img/worm1.webp',  bg: '' },
  { minLevel: 6,  title: 'Орбитальный Рой',      icon: '🪲', img: 'img/worm2.webp',  bg: '' },
  { minLevel: 11, title: 'Плазма-Гусеница',      icon: '🔫', img: 'img/worm3.webp',  bg: '' },
  { minLevel: 16, title: 'Кибер-Питон',          icon: '🤖', img: 'img/worm4.webp',  bg: '' },
  { minLevel: 21, title: 'Звездный Бурильщик',   icon: '🚀', img: 'img/worm5.webp',  bg: '' },
  { minLevel: 26, title: 'Пожиратель Астероидов',icon: '☄️', img: 'img/worm6.webp',  bg: '' },
  { minLevel: 31, title: 'Астральный Левиафан',  icon: '🐉', img: 'img/worm7.webp',  bg: '' },
  { minLevel: 36, title: 'Хранитель Червоточин', icon: '🌀', img: 'img/worm8.webp',  bg: '' },
  { minLevel: 41, title: 'Дюнный Титан',         icon: '⚡', img: 'img/worm9.webp',  bg: '' },
  { minLevel: 46, title: 'Абсолют Космоса',      icon: '👑', img: 'img/worm10.webp', bg: '' }
];



let state = {
  coins: 0,
  level: 1,
  rebirths: 0,
  stomach: 25,
  maxStomach: 25,
  basePower: 1.5,
  powerLevel: 1,
  critLevel: 1,
  ownedGears: [],
  equippedGear: '',
  ownedPets: [],
  equippedPets: [],
  unlockedSlots: 1,
    critChance: 6.0,
    powerCost: 12,
    critCost: 20,
         musicEnabled: true,
  soundEnabled: true,
  vibroEnabled: true,
  quests: null,
  taxPerSec: 0,
     spaceCrystals: 0,
  flFireLvl: 1,
  flMagLvl: 1,
  flValLvl: 1,
   totalTaps: 0,
  claimedAchievements: [],
  claimedAdventDays: [],
  usedPromos: []
};



try {
  const saved = localStorage.getItem('cosmoCatV8Save');
  if (saved) {
    state = { ...state, ...JSON.parse(saved) };
    // Пересчитываем максимум энергии под актуальный баланс при загрузке сохранения
    const expectedMax = calcMaxStomach(state.level, state.rebirths);
    if (state.maxStomach !== expectedMax) {
      state.maxStomach = expectedMax;
      state.stomach = Math.min(state.stomach, state.maxStomach);
    }
     if (state.stomach <= 0) state.stomach = state.maxStomach;
  }
} catch (e) {
  console.warn('Ошибка чтения сохранения:', e);
}



function generateQuest(slotIndex, tier = 0) {
  const tpl = QUEST_TEMPLATES[(slotIndex + tier) % QUEST_TEMPLATES.length];
  const target = tpl.baseTarget + tier * tpl.step;
  const reward = Math.round(40 * Math.pow(1.23, state.level - 1) * tpl.rewardMult * getGoldMultiplier());

  return {
    slot: slotIndex,
    tier,
    type: tpl.type,
    icon: tpl.icon,
    title: tpl.title,
    desc: tpl.desc(target),
    progress: 0,
    target,
    reward
  };
}

function ensureQuests() {
  if (!Array.isArray(state.quests) || state.quests.length < 3) {
    state.quests = [generateQuest(0, 0), generateQuest(1, 0), generateQuest(2, 0)];
  }
}

function advanceQuest(type, amount = 1) {
  ensureQuests();
  let hasReady = false;
  state.quests.forEach(q => {
    if (q.type === type && q.progress < q.target) {
      q.progress = Math.min(q.target, q.progress + amount);
    }
    if (q.progress >= q.target) hasReady = true;
  });
  const dot = document.getElementById('questDot');
  if (dot) dot.classList.toggle('ready', hasReady);
}

function renderQuests() {
  ensureQuests();
  const list = document.getElementById('questsList');
  list.innerHTML = '';

  state.quests.forEach((q, idx) => {
    const isDone = q.progress >= q.target;
    const pct = Math.min(100, Math.round((q.progress / q.target) * 100));
    const div = document.createElement('div');
    div.className = `shop-item ${isDone ? 'owned' : ''}`;

    const btn = document.createElement('button');
    btn.className = 'shop-buy-btn';
    if (isDone) {
      btn.style.background = '#16a34a';
      btn.innerText = `+${q.reward.toLocaleString()} 🪙`;
      btn.addEventListener('click', () => claimQuest(idx));
    } else {
      btn.disabled = true;
      btn.innerText = `${q.progress}/${q.target}`;
    }

    div.innerHTML = `
      <div style="flex:1;padding-right:10px;">
        <div style="font-weight:700;font-size:13px;">${q.icon} ${q.title}</div>
        <div style="font-size:11px;color:#94a3b8;">${q.desc}</div>
        <div class="quest-progress-bar">
          <div class="quest-progress-fill" style="width:${pct}%"></div>
        </div>
      </div>
    `;
    div.appendChild(btn);
    list.appendChild(div);
  });
}

function claimQuest(slotIndex) {
  const q = state.quests[slotIndex];
  if (!q || q.progress < q.target) return;

  state.coins += q.reward;
  playSound(450, 950, 0.25);
  triggerHaptic('notification', 'success');
  showFloatingText(`+${q.reward.toLocaleString()} 🪙!`, window.innerWidth / 2, window.innerHeight * 0.4, true);

  state.quests[slotIndex] = generateQuest(slotIndex, q.tier + 1);
  advanceQuest('none', 0);
  updateUI();
  renderQuests();
}

// Состояние активного сундука и темпа кликов (Комбо)
let isPaused = false;
let chestState = { active: false, tapsLeft: 0, maxTaps: 0, reward: 0 };
let comboStreak = 0;
let lastTapTime = 0;
let turboMultiplier = 1;
let turboTimeout = null;

function triggerHaptic(type, style = 'light') {
  if (state.vibroEnabled === false) return;

  // 1. Нативный отклик Telegram WebApp
  const hf = window.Telegram?.WebApp?.HapticFeedback;
  if (hf) {
    try {
      if (type === 'impact') hf.impactOccurred(style);
      if (type === 'notification') hf.notificationOccurred(style);
    } catch (e) {}
  }

  // 2. Резервная вибрация через браузерный Vibration API (Android)
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try {
      if (type === 'notification') {
        navigator.vibrate(style === 'error' ? [40, 30, 40] : [25, 20, 35]);
      } else if (style === 'heavy') {
        navigator.vibrate(35);
      } else if (style === 'medium') {
        navigator.vibrate(20);
      } else {
        navigator.vibrate(10);
      }
    } catch (e) {}
  }
}

// Генератор звуков
const AudioContextClass = window.AudioContext || window.webkitAudioContext;
const audioCtx = AudioContextClass ? new AudioContextClass() : null;

function playSound(freqStart, freqEnd, duration = 0.07) {
  if (state.soundEnabled === false || !audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freqStart, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(freqEnd, audioCtx.currentTime + duration);
  gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + duration);
}

// Генератор фоновой космической мелодии (Web Audio API)
let musicTimer = null;
let musicStep = 0;
const SPACE_NOTES = [220.00, 261.63, 329.63, 392.00, 493.88, 392.00, 329.63, 293.66];

function playAmbientNote() {
  if (!audioCtx || state.musicEnabled === false || isPaused || document.hidden) return;
  if (audioCtx.state === 'suspended') return;

  const now = audioCtx.currentTime;
  const freq = SPACE_NOTES[musicStep % SPACE_NOTES.length];
  musicStep += 1;

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.025, now + 0.18);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.75);

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start(now);
  osc.stop(now + 0.78);
}

function startBackgroundMusic() {
  if (musicTimer) return;
  musicTimer = setInterval(playAmbientNote, 620);
}

// Автозапуск при первом касании экрана
document.addEventListener('pointerdown', () => {
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  startBackgroundMusic();
}, { once: true });

// Универсальная отрисовка
function renderVisual(item, sizePx = 44) {
  if (!item) return '';
  if (item.img) {
    return `<img src="${item.img}" style="width:${sizePx}px;height:${sizePx}px;object-fit:contain;" onerror="this.outerHTML='${item.icon}'">`;
  }
  return item.icon;
}

function getCurrentHeroStage() {
  const cycle = (state.rebirths || 0) % 4;
  const heroes = [
    { species: 'cat',  list: CAT_EVOLUTION },
    { species: 'dog',  list: DOG_EVOLUTION },
    { species: 'bird', list: BIRD_EVOLUTION },
    { species: 'worm', list: WORM_EVOLUTION }
  ];
  const current = heroes[cycle];
  const stage = [...current.list].reverse().find(c => state.level >= c.minLevel) || current.list[0];
  return { ...stage, species: current.species };
}

// Кэш доступных кадров удара/крита
const availableFrames = {};
let hitAnimTimer = null;

function preloadActionFrames(baseImg) {
  if (!baseImg) return;
  ['_hit', '_crit'].forEach(suffix => {
    const actionSrc = baseImg.replace(/(\.\w+)$/, `${suffix}$1`);
    if (availableFrames[actionSrc] !== undefined) return;
    const probe = new Image();
    probe.onload = () => { availableFrames[actionSrc] = true; };
    probe.onerror = () => { availableFrames[actionSrc] = false; };
    probe.src = actionSrc;
  });
}

let isActionPlaying = false;

function triggerHeroActionFrame(isCrit) {
  const hero = getCurrentHeroStage();
  if (!hero.img) return;

  const critSrc = hero.img.replace(/(\.\w+)$/, '_crit$1');
  const hitSrc  = hero.img.replace(/(\.\w+)$/, '_hit$1');

  let targetSrc = null;
  if (isCrit && availableFrames[critSrc]) {
    targetSrc = critSrc;
  } else if (availableFrames[hitSrc]) {
    targetSrc = hitSrc;
  }

  if (!targetSrc) return;

  const visualEl = document.getElementById('catVisual');
  const baseImg = visualEl?.querySelector('.hero-base-img');
  const actionImg = visualEl?.querySelector('.hero-action-img');
  if (!actionImg) return;

  if (isActionPlaying && !isCrit) return;

  isActionPlaying = true;
  if (actionImg.getAttribute('src') !== targetSrc) {
    actionImg.src = targetSrc;
  }

  if (baseImg) baseImg.style.visibility = 'hidden';
  actionImg.style.visibility = 'visible';
  actionImg.style.opacity = '1';

  visualEl.classList.remove('is-hitting', 'is-critting');
  void visualEl.offsetWidth;
  visualEl.classList.add(isCrit ? 'is-critting' : 'is-hitting');

  clearTimeout(hitAnimTimer);
  hitAnimTimer = setTimeout(() => {
    isActionPlaying = false;
    const currentVisualEl = document.getElementById('catVisual');
    if (currentVisualEl) {
      currentVisualEl.classList.remove('is-hitting', 'is-critting');
      const curBase = currentVisualEl.querySelector('.hero-base-img');
      const curAction = currentVisualEl.querySelector('.hero-action-img');
      if (curBase) curBase.style.visibility = 'visible';
      if (curAction) {
        curAction.style.visibility = 'hidden';
        curAction.style.opacity = '0';
      }
    }
  }, isCrit ? 380 : 260);
}

function getActivePets() {
  return state.equippedPets.map(id => PETS.find(p => p.id === id)).filter(Boolean);
}

function getLevelTimeLimit(level) {
  if (BOSS_LEVELS[level]) return BALANCE.bossTimeLimit;
  return BALANCE.stepTimeLimits[level % 5] || 34.0;
}


let levelTimerLeft = getLevelTimeLimit(state.level);


function getComboMultiplier() {
  return Math.min(1.6, 1 + Math.floor(comboStreak / 6) * 0.15);
}

function getRebirthMultiplier() {
  return Math.pow(1.25, state.rebirths || 0);
}

function getRebirthGoldMultiplier() {
  return 1 + (state.rebirths || 0) * 0.15;
}

function getTotalPower() {
  let gearBonus = 0;
  GEARS.forEach(g => {
    if (state.ownedGears.includes(g.id)) gearBonus += g.bonus;
  });
  return (state.basePower + gearBonus) * turboMultiplier * getComboMultiplier() * getRebirthMultiplier();
}

function getTotalCrit() {
  let bonus = 0;
  getActivePets().forEach(p => { if (p.critBonus) bonus += p.critBonus; });
  return Math.min(85, state.critChance + bonus);
}

function getGoldMultiplier() {
  let mult = 1;
  getActivePets().forEach(p => { if (p.goldMult) mult += p.goldMult; });
  return mult * getRebirthGoldMultiplier();
}

function getPetDps() {
  let totalDps = 0;
  getActivePets().forEach(p => { if (p.dps) totalDps += p.dps; });
  return totalDps * getRebirthMultiplier();
}

function getRegenPerSec() {
  const isBoss = Boolean(BOSS_LEVELS[state.level]);
  const rebirthRegenBonus = Math.min(BALANCE.rebirthRegenMax, (state.rebirths || 0) * BALANCE.rebirthRegenStep);
  const basePercent = isBoss ? BALANCE.bossRegenPercent : (BALANCE.stepRegenPercents[state.level % 5] || 0.09);
  return Math.max(2, Math.round(state.maxStomach * (basePercent + rebirthRegenBonus)));
}


function showFloatingText(text, x, y, isCrit = false) {
  const el = document.createElement('div');
  el.className = 'floating-text';
  el.innerText = text;
  el.style.left = (x - 20) + 'px';
  el.style.top = (y - 30) + 'px';
  if (isCrit) {
    el.style.color = '#f43f5e';
    el.style.fontSize = '25px';
  }
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 700);
}

let activeLevelGift = null;

function openLevelChest(completedLevel) {
  const boss = BOSS_LEVELS[completedLevel];
  const bossMult = boss ? boss.rewardMult : 1;
  const reward = Math.round(BALANCE.chestBaseReward * Math.pow(BALANCE.chestGrowthPerLevel, completedLevel - 1) * getGoldMultiplier() * bossMult);

  if (activeLevelGift && activeLevelGift.el.parentNode) {
    activeLevelGift.reward += reward;
    if (boss) activeLevelGift.el.innerText = '🏆';
    activeLevelGift.el.title = `Забрать награду: +${activeLevelGift.reward.toLocaleString()} 🪙`;
    clearTimeout(activeLevelGift.timer);
    activeLevelGift.timer = setTimeout(() => activeLevelGift.collect(), 6000);
    return;
  }

  const giftBtn = document.createElement('div');
  giftBtn.className = 'level-gift-boost';
  giftBtn.innerText = boss ? '🏆' : '🎁';
  giftBtn.title = `Забрать награду: +${reward.toLocaleString()} 🪙`;

  const giftObj = { el: giftBtn, reward, timer: null, collected: false };

  giftObj.collect = (clientX, clientY) => {
    if (giftObj.collected) return;
    giftObj.collected = true;
    clearTimeout(giftObj.timer);
    if (activeLevelGift === giftObj) activeLevelGift = null;
    giftBtn.style.pointerEvents = 'none';
    giftBtn.remove();

    state.coins += giftObj.reward;
    playSound(450, 950, 0.25);
    triggerHaptic('notification', 'success');
    const fxX = clientX || window.innerWidth / 2;
    const fxY = clientY || window.innerHeight * 0.44;
    showFloatingText(`+${giftObj.reward.toLocaleString()} 🪙!`, fxX, fxY, true);
    updateUI();
  };

  giftBtn.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    giftObj.collect(e.clientX, e.clientY);
  }, { once: true });

  document.body.appendChild(giftBtn);
  giftObj.timer = setTimeout(() => giftObj.collect(), 6000);
  activeLevelGift = giftObj;
}


function calcMaxStomach(level, rebirths = 0) {
  const boss = BOSS_LEVELS[level];
  const hpMult = boss ? boss.hpMult : (BALANCE.stepHpMults[level % 5] || 1.0);
  const rebirthHpMult = Math.pow(BALANCE.rebirthHpMult, rebirths || 0);
  return Math.round(BALANCE.baseHp * Math.pow(BALANCE.hpGrowthPerLevel, level - 1) * hpMult * rebirthHpMult);
}



function checkLevelUp() {
  if (state.stomach <= 0) {
    const completedLevel = state.level;
    state.level += 1;
    advanceQuest('levels', 1);
    const isBossNext = Boolean(BOSS_LEVELS[state.level]);
    levelTimerLeft = getLevelTimeLimit(state.level);
    state.maxStomach = calcMaxStomach(state.level, state.rebirths);
    state.stomach = state.maxStomach;


    playSound(isBossNext ? 160 : 400, isBossNext ? 95 : 850, isBossNext ? 0.55 : 0.25);
    triggerHaptic('notification', 'success');
    openLevelChest(completedLevel);
  }
}

function renderShop() {
  document.getElementById('shopCoins').innerText = Math.floor(state.coins).toLocaleString();

  // Снаряжение
  const gearList = document.getElementById('gearList');
  gearList.innerHTML = '';
  GEARS.forEach(g => {
    const isOwned = state.ownedGears.includes(g.id);
    const isLocked = state.level < g.reqLevel;
    const div = document.createElement('div');
    div.className = `shop-item ${isLocked ? 'locked' : ''} ${isOwned ? 'owned' : ''}`;

    const btn = document.createElement('button');
    btn.className = 'shop-buy-btn';
    if (isOwned) {
      btn.style.background = '#16a34a';
      btn.disabled = true;
      btn.innerText = 'Куплено ✓';
    } else if (isLocked) {
      btn.disabled = true;
      btn.innerText = `🔒 Ур. ${g.reqLevel}`;
    } else {
      btn.disabled = state.coins < g.cost;
      btn.innerText = `${g.cost.toLocaleString()} 🪙`;
      btn.addEventListener('click', () => buyGear(g.id));
    }

    div.innerHTML = `
      <div style="display:flex;align-items:center;gap:12px;">
        <div style="font-size:40px;line-height:1;">${renderVisual(g, 56)}</div>
        <div>
          <div style="font-weight:700;font-size:13px;">${g.name}</div>
          <div style="font-size:11px;color:#94a3b8;">+${g.bonus.toLocaleString()} к силе • Ур. ${g.reqLevel}</div>
        </div>
      </div>
    `;

    div.appendChild(btn);
    gearList.appendChild(div);
  });

  // Слоты петов + Список петов
  const petList = document.getElementById('petList');
  petList.innerHTML = '';

  const slotsBar = document.createElement('div');
  slotsBar.className = 'slots-bar';
  for (let i = 0; i < 4; i++) {
    const pill = document.createElement('div');
    if (i < state.unlockedSlots) {
      const petObj = PETS.find(p => p.id === state.equippedPets[i]);
      pill.className = 'slot-pill';
      pill.innerHTML = petObj ? `${renderVisual(petObj, 20)} <b>${petObj.name.split(' ')[0]}</b>` : `Слот ${i + 1}<br><span style="color:#94a3b8">Пусто</span>`;
    } else {
      const cost = SLOT_COSTS[i];
      pill.className = 'slot-pill locked-slot';
      pill.innerHTML = `🔒 Слот ${i + 1}<br><b style="color:#fbbf24">${cost.toLocaleString()} 🪙</b>`;
      pill.addEventListener('click', () => unlockPetSlot(i));
    }
    slotsBar.appendChild(pill);
  }
  petList.appendChild(slotsBar);

  PETS.forEach(p => {
    const isOwned = state.ownedPets.includes(p.id);
    const isEquipped = state.equippedPets.includes(p.id);
    const isLocked = state.level < p.reqLevel;
    const div = document.createElement('div');
    div.className = `shop-item ${isLocked ? 'locked' : ''} ${isEquipped ? 'owned' : ''}`;

    const btn = document.createElement('button');
    btn.className = 'shop-buy-btn';
    if (isEquipped) {
      btn.style.background = '#16a34a';
      btn.innerText = 'Снять';
      btn.addEventListener('click', () => togglePet(p.id));
    } else if (isOwned) {
      btn.style.background = '#0284c7';
      btn.innerText = 'Надеть';
      btn.addEventListener('click', () => togglePet(p.id));
    } else if (isLocked) {
      btn.disabled = true;
      btn.innerText = `🔒 Ур. ${p.reqLevel}`;
    } else {
      btn.disabled = state.coins < p.cost;
      btn.innerText = `${p.cost.toLocaleString()} 🪙`;
      btn.addEventListener('click', () => buyPet(p.id));
    }

    div.innerHTML = `
      <div style="display:flex;align-items:center;gap:12px;">
        <div style="font-size:40px;line-height:1;">${renderVisual(p, 56)}</div>
        <div>
          <div style="font-weight:700;font-size:13px;">${p.name}</div>
          <div style="font-size:11px;color:#94a3b8;">${p.desc} • Ур. ${p.reqLevel}</div>
        </div>
      </div>
    `;

    div.appendChild(btn);
    petList.appendChild(div);
  });

  // Блок Перерождения (доступен с 51 уровня — после победы над Мега-Боссом)
  const rebirthBox = document.getElementById('rebirthBox');
  const nextStars = (state.rebirths || 0) + 1;
  const nextPowerMult = Math.pow(1.25, nextStars).toFixed(2);
  const nextGoldBonus = nextStars * 15;
  const nextHeroNames = ['Космо-Кота 🐱', 'Космо-Пса 🐶', 'Космо-Птицу 🦅', 'Космо-Червяка 🐛'];
  const nextHeroName = nextHeroNames[nextStars % 4];
  const canRebirth = state.level >= 51;
  rebirthBox.innerHTML = `
    <div class="rebirth-card">
      <div style="font-weight:800;font-size:15px;color:#fbbf24;">🌟 Перерождение (Звезда #${nextStars})</div>
      <div style="font-size:12px;color:#e2e8f0;margin-top:4px;">
        Победи <b>Мега-Босса 50 уровня</b> и достигни <b>51 уровня</b>, чтобы открыть нового героя — <b>${nextHeroName}</b>! Ты получишь <b>${'⭐'.repeat(nextStars)}</b>, бонус <b>x${nextPowerMult}</b> к силе, <b>+${nextGoldBonus}%</b> к монетам и <b>${(nextStars * 250).toLocaleString()} 🪙</b> на старт.
      </div>
      <button class="rebirth-btn" id="btnDoRebirth" ${canRebirth ? '' : 'disabled'}>
        ${canRebirth ? `🌟 ПЕРЕРОДИТЬСЯ ЗА ЗВЕЗДУ #${nextStars}!` : `🔒 Нужен 51 уровень (сейчас ${state.level})`}
      </button>
    </div>
  `;

  if (canRebirth) {
    document.getElementById('btnDoRebirth').addEventListener('click', doRebirth);
  }
}

window.doRebirth = function() {
  if (state.level < 51) return;

  const btn = document.getElementById('btnDoRebirth');
  if (btn && !btn.dataset.confirm) {
    btn.dataset.confirm = '1';
    btn.innerText = '⚠️ НАЖМИ ЕЩЁ РАЗ ДЛЯ ПОДТВЕРЖДЕНИЯ!';
    setTimeout(() => {
      if (btn) {
        delete btn.dataset.confirm;
        renderShop();
      }
    }, 3000);
    return;
  }

   const newRebirths = (state.rebirths || 0) + 1;
  const startCoins = newRebirths * 250;
  const startHp = calcMaxStomach(1, newRebirths);
  const savedMusic = state.musicEnabled !== false;
  const savedSound = state.soundEnabled !== false;
  const savedVibro = state.vibroEnabled !== false;
   const savedTaps = state.totalTaps || 0;
  const savedAch = state.claimedAchievements || [];
  const savedAdvent = state.claimedAdventDays || [];
  const savedPromos = state.usedPromos || [];

  state = {
    coins: startCoins,
    level: 1,
    rebirths: newRebirths,
    stomach: startHp,
    maxStomach: startHp,
    basePower: 1.5,
    powerLevel: 1,
    critLevel: 1,
    ownedGears: [],
    equippedGear: '',
    ownedPets: [],
    equippedPets: [],
    unlockedSlots: 1,
    critChance: 6.0,
    powerCost: 12,
    critCost: 20,
    musicEnabled: savedMusic,
    soundEnabled: savedSound,
    vibroEnabled: savedVibro,
    quests: null,
    taxPerSec: 0,
       totalTaps: savedTaps,
    claimedAchievements: savedAch,
    claimedAdventDays: savedAdvent,
    usedPromos: savedPromos
  };
  
  levelTimerLeft = getLevelTimeLimit(1);
  advanceQuest('none', 0);

  playSound(450, 950, 0.35);

  document.getElementById('shopModal').classList.remove('open');
  document.getElementById('catVisual').dataset.heroKey = '';
  document.getElementById('catGear').innerHTML = '';
  document.getElementById('gearShowcase').innerHTML = '';
  document.getElementById('gearShowcase').dataset.gears = 'reset';
  for (let i = 0; i < 4; i++) {
    const slotEl = document.getElementById(`petSlot${i}`);
    slotEl.innerHTML = '';
    slotEl.dataset.petId = 'reset';
  }
  updateUI();
};

window.unlockPetSlot = function(slotIndex) {
  const cost = SLOT_COSTS[slotIndex];
  if (slotIndex === state.unlockedSlots && state.coins >= cost) {
    state.coins -= cost;
    state.unlockedSlots += 1;
    playSound(450, 850, 0.2);
    updateUI();
    renderShop();
  }
};

window.buyGear = function(id) {
  const item = GEARS.find(g => g.id === id);
  if (item && state.level >= item.reqLevel && state.coins >= item.cost && !state.ownedGears.includes(id)) {
    state.coins -= item.cost;
    state.ownedGears.push(id);
    state.equippedGear = id;
    playSound(350, 750, 0.2);
    updateUI();
    renderShop();
  }
};

window.buyPet = function(id) {
  const item = PETS.find(p => p.id === id);
  if (item && state.level >= item.reqLevel && state.coins >= item.cost && !state.ownedPets.includes(id)) {
    state.coins -= item.cost;
    state.ownedPets.push(id);
    if (state.equippedPets.length < state.unlockedSlots) {
      state.equippedPets.push(id);
    } else {
      state.equippedPets[state.unlockedSlots - 1] = id;
    }
    playSound(450, 850, 0.2);
    updateUI();
    renderShop();
  }
};

window.togglePet = function(id) {
  if (state.equippedPets.includes(id)) {
    state.equippedPets = state.equippedPets.filter(pid => pid !== id);
  } else {
    if (state.equippedPets.length < state.unlockedSlots) {
      state.equippedPets.push(id);
    } else {
      state.equippedPets.shift();
      state.equippedPets.push(id);
    }
  }
  updateUI();
  renderShop();
};

function updateUI() {
  document.getElementById('coins').innerText = Math.floor(state.coins).toLocaleString();
  const taxBadge = document.getElementById('taxBadge');
  if (taxBadge) {
    if (state.taxPerSec > 0) {
      taxBadge.style.display = 'inline';
      taxBadge.innerText = `(-${state.taxPerSec} 🪙/с налог)`;
    } else {
      taxBadge.style.display = 'none';
    }
  }
  document.getElementById('levelNum').innerText = state.level;
  document.getElementById('starsBadge').innerText = state.rebirths > 0 ? '⭐'.repeat(state.rebirths) : '';
  document.getElementById('powerNum').innerText = getTotalPower().toFixed(1);
  document.getElementById('critNum').innerText = getTotalCrit().toFixed(1);

  document.getElementById('powerLvlBadge').innerText = `Ур. ${state.powerLevel}`;
  document.getElementById('critLvlBadge').innerText = `Ур. ${state.critLevel}`;

  const activeBoss = BOSS_LEVELS[state.level];
  const barEl = document.querySelector('.reactor-bar');
  const fillEl = document.getElementById('stomachFill');

  if (activeBoss) {
    document.body.classList.add('boss-mode');
    barEl.classList.add('boss-bar');
    fillEl.classList.add('boss-fill');
    document.getElementById('stomachText').innerHTML = `<span style="color:#f87171;font-weight:800;">${activeBoss.name} • ⏱️ ${levelTimerLeft.toFixed(1)}с</span> (${Math.ceil(state.stomach).toLocaleString()} / ${state.maxStomach.toLocaleString()})`;
  } else {
    document.body.classList.remove('boss-mode');
    barEl.classList.remove('boss-bar');
    fillEl.classList.remove('boss-fill');
    const isPreBoss = (state.level % 5) === 4;
    const timerColor = isPreBoss ? '#fb923c' : '#38bdf8';
    const stageTag = isPreBoss ? '⚠️ ПРЕДБОСС • ' : '';
    document.getElementById('stomachText').innerHTML = `<span style="color:${timerColor};font-weight:700;">${stageTag}⏱️ ${levelTimerLeft.toFixed(1)}с</span> • ${Math.ceil(state.stomach).toLocaleString()} / ${state.maxStomach.toLocaleString()}`;
  }

  const dps = Math.round(getPetDps());
  document.getElementById('regenText').innerText = `Реген: +${getRegenPerSec().toLocaleString()}/с ${dps > 0 ? `| Петы: -${dps.toLocaleString()}/с` : ''}`;

  const percent = Math.max(0, (state.stomach / state.maxStomach) * 100);
  fillEl.style.width = percent + '%';

  document.getElementById('powerCost').innerText = state.powerCost.toLocaleString() + ' 🪙';
  document.getElementById('critCost').innerText = state.critChance >= 55 ? 'MAX' : state.critCost.toLocaleString() + ' 🪙';

  document.getElementById('btnUpgradePower').disabled = state.coins < state.powerCost;
  document.getElementById('btnUpgradeCrit').disabled = state.coins < state.critCost || state.critChance >= 55;

  const currentHero = getCurrentHeroStage();
  const heroKey = `${currentHero.species}_${currentHero.minLevel}`;
  const catEl = document.getElementById('catVisual');
  if (catEl.dataset.heroKey !== heroKey) {
    isActionPlaying = false;
    catEl.classList.remove('is-hitting', 'is-critting');
    catEl.dataset.heroKey = heroKey;

    if (currentHero.img) {
      catEl.innerHTML = `
        <img class="hero-base-img" src="${currentHero.img}" decoding="sync" fetchpriority="high" style="visibility:visible;opacity:1;" onerror="this.parentElement.innerHTML='${currentHero.icon}'">
        <img class="hero-action-img" src="${currentHero.img}" decoding="sync" style="visibility:hidden;opacity:0;" alt="">
      `;
    } else {

      catEl.innerHTML = currentHero.icon;
    }
    preloadActionFrames(currentHero.img);

    document.getElementById('heroTitle').innerText = `${currentHero.icon} ${currentHero.title}`;
    if (currentHero.bg) {
      document.body.style.backgroundImage = `url('${currentHero.bg}')`;
    }
  }

  document.getElementById('catGear').innerHTML = '';

  const showcaseEl = document.getElementById('gearShowcase');
  const gearsKey = state.ownedGears.join(',') || 'none';
  if (showcaseEl.dataset.gears !== gearsKey) {
    showcaseEl.dataset.gears = gearsKey;
    showcaseEl.innerHTML = state.ownedGears.map(gid => {
      const g = GEARS.find(item => item.id === gid);
      return g ? `<div class="gear-badge" title="${g.name}">${renderVisual(g, 38)}</div>` : '';
    }).join('');
  }

  for (let i = 0; i < 4; i++) {
    const slotEl = document.getElementById(`petSlot${i}`);
    const petObj = PETS.find(p => p.id === state.equippedPets[i]);
    const petKey = petObj ? petObj.id : 'empty';
    if (slotEl.dataset.petId !== petKey) {
      slotEl.dataset.petId = petKey;
      slotEl.innerHTML = petObj ? renderVisual(petObj, 64) : '';
    }
  }



  try {
    localStorage.setItem('cosmoCatV8Save', JSON.stringify(state));
  } catch (e) {}
}

// Клик по центральной зоне
document.getElementById('tapZone').addEventListener('pointerdown', (e) => {
  if (chestState.active || isPaused) return;

  const now = Date.now();
  if (now - lastTapTime < 650) {
    comboStreak += 1;
  } else {
    comboStreak = 1;
  }
  lastTapTime = now;

     advanceQuest('taps', 1);
   state.totalTaps = (state.totalTaps || 0) + 1;
   updateAchievementsDot();
  let damage = getTotalPower();
  const isCrit = Math.random() * 100 < getTotalCrit();
  if (isCrit) {
    advanceQuest('crits', 1);
    damage *= BALANCE.critDamageMult;

    playSound(300, 650, 0.12);
    triggerHaptic('impact', 'heavy');
  } else {
    playSound(200, 350, 0.06);
    triggerHaptic('impact', 'light');
  }

  state.stomach -= damage;
  const baseCoins = Math.max(1, Math.round(Math.pow(damage, BALANCE.tapCoinPower) * BALANCE.tapCoinMult));
  state.coins += Math.round(baseCoins * getGoldMultiplier());


  const dmgText = damage.toFixed(1);
  showFloatingText(isCrit ? `КРИТ -${dmgText}!` : `-${dmgText}`, e.clientX, e.clientY, isCrit);
  triggerHeroActionFrame(isCrit);

  checkLevelUp();
  updateUI();
});
// Скрытая система промо/тест-кодов
function applyCheatCode() {
  const input = document.getElementById('cheatInput');
  const raw = input.value.trim();
  if (!raw) return;

   const upper = raw.toUpperCase();

  if (upper === 'ADMIN') {
    const savedMusic = state.musicEnabled !== false;
    const savedSound = state.soundEnabled !== false;
    const savedVibro = state.vibroEnabled !== false;
    const startHp = calcMaxStomach(1, 0);

    localStorage.removeItem('cosmoCatV8Save');
    state = {
      coins: 0,
      level: 1,
      rebirths: 0,
      stomach: startHp,
      maxStomach: startHp,
      basePower: BALANCE.startPower || 1.5,
      powerLevel: 1,
      critLevel: 1,
      ownedGears: [],
      equippedGear: '',
      ownedPets: [],
      equippedPets: [],
      unlockedSlots: 1,
      critChance: BALANCE.startCritChance || 6.0,
      powerCost: BALANCE.clawStartCost || 12,
      critCost: BALANCE.critStartCost || 20,
      musicEnabled: savedMusic,
      soundEnabled: savedSound,
      vibroEnabled: savedVibro,
      quests: null, taxPerSec: 0
    };
    levelTimerLeft = getLevelTimeLimit(1);
    advanceQuest('none', 0);

    document.getElementById('catVisual').dataset.heroKey = '';
    document.getElementById('catGear').innerHTML = '';
    document.getElementById('gearShowcase').innerHTML = '';
    document.getElementById('gearShowcase').dataset.gears = 'reset';
    for (let i = 0; i < 4; i++) {
      const slotEl = document.getElementById(`petSlot${i}`);
      slotEl.innerHTML = '';
      slotEl.dataset.petId = 'reset';
    }
    playSound(180, 70, 0.45);
    triggerHaptic('notification', 'error');
    alert('🚨 ОБНАРУЖЕНА ПОПЫТКА ВЗЛОМА ШТАБА!\nВесь прогресс и звёзды полностью аннулированы!');
     } else if (upper === 'MEOW' || upper === 'КОТ') {
    state.coins += 1;
    playSound(520, 780, 0.18);
    triggerHaptic('impact', 'medium');
    alert('🐱 Мяу! Кот оценил твою наглость и выдал +1 🪙 на корм!');
   } else if (upper === 'MONEY-' || upper === 'MONEY' || upper === 'ДЕНЬГИ-' || upper === 'ДЕНЬГИ') {
    state.taxPerSec = (state.taxPerSec || 0) + 10;

    playSound(240, 120, 0.35);
    triggerHaptic('notification', 'error');
    alert(`💸 Активирован космический налог! Теперь штаб забирает по -${state.taxPerSec} 🪙 в секунду до следующего Перерождения или Сброса!`);
   } else if (upper === 'DISCO' || upper === 'ДИСКО') {
    isPaused = false;
    document.getElementById('settingsModal').classList.remove('open');
    document.body.classList.add('disco-mode');
    playSound(400, 900, 0.3);
    triggerHaptic('notification', 'success');
    showFloatingText('🕺 КОСМО-ДИСКО НА 10 СЕК!', window.innerWidth / 2 - 110, window.innerHeight * 0.35, true);
    setTimeout(() => {
      document.body.classList.remove('disco-mode');
    }, 10000);
  } else if (upper === 'TINY' || upper === 'МИНИ') {
    isPaused = false;
    document.getElementById('settingsModal').classList.remove('open');
    const isTiny = document.body.classList.toggle('tiny-mode');
    playSound(isTiny ? 650 : 300, isTiny ? 1100 : 200, 0.22);
    triggerHaptic('impact', 'medium');
    showFloatingText(isTiny ? '🔬 МИНИ-КОТ ВКЛЮЧЁН!' : '🐱 ОБЫЧНЫЙ РАЗМЕР!', window.innerWidth / 2 - 95, window.innerHeight * 0.38, true);
   } else if (upper === 'FLIP' || upper === 'ПЕРЕВОРОТ') {
    isPaused = false;
    document.getElementById('settingsModal').classList.remove('open');
    const isFlipped = document.body.classList.toggle('flip-mode');
    playSound(350, 750, 0.22);
    triggerHaptic('impact', 'medium');
    showFloatingText(isFlipped ? '🙃 АНТИГРАВИТАЦИЯ!' : '🐱 ГРАВИТАЦИЯ В НОРМЕ!', window.innerWidth / 2 - 95, window.innerHeight * 0.38, true);
   } else if (upper === 'GIANT' || upper === 'ГИГАНТ') {
    isPaused = false;
    document.getElementById('settingsModal').classList.remove('open');
    document.body.classList.remove('tiny-mode');
    document.body.classList.add('giant-mode');
    playSound(280, 110, 0.3);
    triggerHaptic('impact', 'heavy');
    showFloatingText('🦖 СВЕРХГИГАНТ НА 10 СЕК!', window.innerWidth / 2 - 105, window.innerHeight * 0.38, true);
    setTimeout(() => {
      document.body.classList.remove('giant-mode');
    }, 10000);
  } else if (upper === 'MATRIX' || upper === 'МАТРИЦА') {
    isPaused = false;
    document.getElementById('settingsModal').classList.remove('open');
    const isMatrix = document.body.classList.toggle('matrix-mode');
    playSound(600, 300, 0.25);
    triggerHaptic('impact', 'medium');
    showFloatingText(isMatrix ? '📟 ДОБРО ПОЖАЛОВАТЬ В МАТРИЦУ' : '🌌 ОБЫЧНЫЙ КОСМОС', window.innerWidth / 2 - 115, window.innerHeight * 0.38, true);
   } else if (upper === 'EARTHQUAKE' || upper === 'ТРЯСКА') {
    isPaused = false;
    document.getElementById('settingsModal').classList.remove('open');
    document.body.classList.add('quake-mode');
    playSound(140, 65, 0.5);
    triggerHaptic('notification', 'error');
    showFloatingText('🌋 МЕТЕОРИТНЫЙ ШТОРМ!', window.innerWidth / 2 - 95, window.innerHeight * 0.38, true);
    setTimeout(() => document.body.classList.remove('quake-mode'), 5000);
  } else if (upper === 'SNOW' || upper === 'СНЕГ' || upper === '2027') {
    isPaused = false;
    document.getElementById('settingsModal').classList.remove('open');
    if (!Array.isArray(state.usedPromos)) state.usedPromos = [];
    const firstTime = !state.usedPromos.includes('SNOW_2027');
    if (firstTime) {
      state.usedPromos.push('SNOW_2027');
      state.spaceCrystals = (state.spaceCrystals || 0) + 10;
    }
    playSound(520, 980, 0.3);
    triggerHaptic('notification', 'success');
    showFloatingText(firstTime ? '❄️ С НОВЫМ ГОДОМ! +10 💎' : '❄️ СНЕГОПАД ЗАПУЩЕН!', window.innerWidth / 2 - 115, window.innerHeight * 0.36, true);
    const snowTimer = setInterval(() => {
      const fl = document.createElement('div');
      fl.className = 'snowflake';
      fl.innerText = Math.random() < 0.5 ? '❄️' : '❅';
      fl.style.left = Math.random() * 100 + 'vw';
      fl.style.fontSize = (14 + Math.random() * 16) + 'px';
      const dur = 3 + Math.random() * 2.5;
      fl.style.animationDuration = dur + 's';
      document.body.appendChild(fl);
      setTimeout(() => fl.remove(), dur * 1000);
    }, 180);
    setTimeout(() => clearInterval(snowTimer), 15000);
  } else if (upper === 'OLIVIE' || upper === 'ОЛИВЬЕ') {
    isPaused = false;
    document.getElementById('settingsModal').classList.remove('open');
    document.body.classList.add('olivie-mode');
    playSound(240, 140, 0.3);
    triggerHaptic('impact', 'heavy');
    showFloatingText('🥗 КОТ ОБЪЕЛСЯ ОЛИВЬЕ!', window.innerWidth / 2 - 105, window.innerHeight * 0.36, true);
    setTimeout(() => document.body.classList.remove('olivie-mode'), 12000);
  } else if (upper === 'GRINCH' || upper === 'ГРИНЧ') {
    const stolen = Math.max(1, Math.floor(state.coins * 0.1));
    state.coins = Math.max(0, state.coins - stolen);
    playSound(200, 90, 0.35);
    triggerHaptic('notification', 'error');
    alert(`🤢 Гринч прокрался на станцию и утащил ${stolen.toLocaleString()} 🪙 на подарки!`);
  } else if (upper === 'DEDMOROZ' || upper === 'ДЕДМОРОЗ') {
    if (!Array.isArray(state.usedPromos)) state.usedPromos = [];
    if (state.usedPromos.includes('DEDMOROZ')) {
      playSound(220, 140, 0.2);
      alert('🎅 Дед Мороз уже заходил к тебе в этом году! Подарок можно забрать только один раз.');
       } else {
      state.usedPromos.push('DEDMOROZ');
      state.coins += 5000;
      state.spaceCrystals = (state.spaceCrystals || 0) + 25;
      playSound(480, 1020, 0.3);
      triggerHaptic('notification', 'success');
      alert('🎅 Хо-хо-хо! Дед Мороз оставил под ёлкой +5 000 🪙 и +25 💎!');
    }
  } else if (upper === 'ARTA+SHIP') {
    state.flFireLvl = 11;
    state.flMagLvl = 10;
    state.flValLvl = 15;
    state.spaceCrystals = (state.spaceCrystals || 0) + 500;
    updateFlightUpgradesUI();
    playSound(450, 950, 0.25);
    alert('🚀 Корабль для «Метеоритного Потока» прокачан на максимум (+500 💎)!');
  } else if (upper === 'ARTA+CR' || /^ARTA\+\d+CR$/.test(upper)) {
    const addCr = upper === 'ARTA+CR' ? 100 : parseInt(upper.replace('ARTA+', '').replace('CR', ''), 10);
    if (!isNaN(addCr) && addCr > 0) {
      state.spaceCrystals = (state.spaceCrystals || 0) + addCr;
      updateFlightUpgradesUI();
      playSound(520, 980, 0.2);
      alert(`💎 Начислено +${addCr.toLocaleString()} космических кристаллов!`);
    }
  } else if (upper === 'ARTA+ADVENT') {
    state.adventForceAll = true;
    updateAdventDot();
    playSound(450, 950, 0.25);
    alert('🎄 Тест-режим Адвента: все 31 день декабря открыты для проверки!');
  } else if (upper === 'ARTA+TAPS') {
    state.totalTaps = (state.totalTaps || 0) + 100000;
    updateAchievementsDot();
    playSound(450, 950, 0.25);
    alert('🏆 Начислено +100 000 тапов в прогресс достижений!');
  } else if (upper === 'ARTA+GOD') {



    state.level = 51;
    state.maxStomach = calcMaxStomach(state.level, state.rebirths);
    state.stomach = state.maxStomach;
    state.coins = 999999999;
    state.basePower = 500;
    state.powerLevel = 250;
    state.critChance = 55.0;
    state.critLevel = 99;
    state.ownedGears = GEARS.map(g => g.id);
    state.equippedGear = GEARS[GEARS.length - 1].id;
    state.ownedPets = PETS.map(p => p.id);
    state.unlockedSlots = 4;
    state.equippedPets = PETS.slice(-4).map(p => p.id);
    playSound(500, 1000, 0.3);
     alert('GOD MODE АКТИВИРОВАН!');
  } else if (upper === 'ARTA+GEAR') {
    state.ownedGears = GEARS.map(g => g.id);
    state.equippedGear = GEARS[GEARS.length - 1].id;
    playSound(450, 850, 0.25);
    alert('Получено всё снаряжение (8/8)!');
    } else if (upper === 'ARTA+PETS') {
    state.ownedPets = PETS.map(p => p.id);
    state.unlockedSlots = 4;
    state.equippedPets = PETS.slice(-4).map(p => p.id);
    playSound(450, 850, 0.25);
    alert('Открыты все 4 слота и получены все петы (8/8)!');
  } else if (upper === 'ARTA+Q') {
    ensureQuests();
    state.quests.forEach(q => {
      q.progress = q.target;
    });
    advanceQuest('none', 0);
    renderQuests();
    playSound(450, 850, 0.25);
    alert('Все текущие квесты выполнены! Забери награду в меню 🎯.');
  } else if (upper === 'ARTA+R' || /^ARTA\+\d+R$/.test(upper)) {
    const addStars = upper === 'ARTA+R' ? 1 : parseInt(upper.replace('ARTA+', '').replace('R', ''), 10);
    if (!isNaN(addStars) && addStars > 0) {
           const newRebirths = (state.rebirths || 0) + addStars;
      const startCoins = newRebirths * 250;
      const startHp = calcMaxStomach(1, newRebirths);
      const savedMusic = state.musicEnabled !== false;
      const savedSound = state.soundEnabled !== false;
      const savedVibro = state.vibroEnabled !== false;
      const savedTaps = state.totalTaps || 0;
      const savedAch = state.claimedAchievements || [];
      const savedAdvent = state.claimedAdventDays || [];

      state = {
        coins: startCoins,
        level: 1,
        rebirths: newRebirths,
        stomach: startHp,
        maxStomach: startHp,
        basePower: BALANCE.startPower || 1.5,
        powerLevel: 1,
        critLevel: 1,
        ownedGears: [],
        equippedGear: '',
        ownedPets: [],
        equippedPets: [],
        unlockedSlots: 1,
        critChance: BALANCE.startCritChance || 6.0,
        powerCost: BALANCE.clawStartCost || 12,
        critCost: BALANCE.critStartCost || 20,
        musicEnabled: savedMusic,
        soundEnabled: savedSound,
        vibroEnabled: savedVibro,
        quests: null,
        taxPerSec: 0,
        totalTaps: savedTaps,
        claimedAchievements: savedAch,
        claimedAdventDays: savedAdvent
      };
      levelTimerLeft = getLevelTimeLimit(1);
      advanceQuest('none', 0);

      document.getElementById('catVisual').dataset.heroKey = '';
      document.getElementById('catGear').innerHTML = '';
      document.getElementById('gearShowcase').innerHTML = '';
      document.getElementById('gearShowcase').dataset.gears = 'reset';
      for (let i = 0; i < 4; i++) {
        const slotEl = document.getElementById(`petSlot${i}`);
        slotEl.innerHTML = '';
        slotEl.dataset.petId = 'reset';
      }
      playSound(450, 950, 0.35);
      alert(`Перерождение выполнено! Звёзд: ${newRebirths} ⭐`);
    }
  } else if (/^ARTA\+G[1-8]$/.test(upper)) {

    const gearId = upper.replace('ARTA+', '').toLowerCase();
    const gear = GEARS.find(g => g.id === gearId);
    if (gear) {
      if (!state.ownedGears.includes(gear.id)) state.ownedGears.push(gear.id);
      state.equippedGear = gear.id;
      playSound(450, 850, 0.2);
      alert(`Выдан предмет: ${gear.name}!`);
    }
  } else if (/^ARTA\+P[1-8]$/.test(upper)) {
    const petId = upper.replace('ARTA+', '').toLowerCase();
    const pet = PETS.find(p => p.id === petId);
    if (pet) {
      if (!state.ownedPets.includes(pet.id)) state.ownedPets.push(pet.id);
      if (!state.equippedPets.includes(pet.id)) {
        if (state.equippedPets.length < state.unlockedSlots) {
          state.equippedPets.push(pet.id);
        } else {
          state.equippedPets[state.unlockedSlots - 1] = pet.id;
        }
      }
      playSound(450, 850, 0.2);
      alert(`Выдан пет: ${pet.name}!`);
    }
  } else if (upper.startsWith('ARTA+') && upper.endsWith('$')) {
    const numStr = upper.replace('ARTA+', '').replace('$', '');
    const amount = parseInt(numStr, 10);
    if (!isNaN(amount) && amount > 0) {
      state.coins += amount;
      playSound(450, 850, 0.2);
      alert(`Начислено +${amount.toLocaleString()} 🪙!`);
    }
  } else if (upper.startsWith('ARTA+') && upper.endsWith('LV')) {
    const numStr = upper.replace('ARTA+', '').replace('LV', '');
    const addLv = parseInt(numStr, 10);
    if (!isNaN(addLv) && addLv > 0) {
      state.level += addLv;
      state.maxStomach = calcMaxStomach(state.level, state.rebirths);
      state.stomach = state.maxStomach;
      playSound(450, 850, 0.2);
    }
  } else {
    alert('Неверный промокод');
  }

  input.value = '';
  updateUI();
  renderShop();
}

document.getElementById('btnApplyCheat').addEventListener('click', applyCheatCode);
document.getElementById('cheatInput').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') applyCheatCode();
});

// Постоянный реген шкалы + авто-атака петов + проверка темпа кликов
setInterval(() => {
  if (isPaused) return;

  if (state.stomach > 0 && !chestState.active) {
    levelTimerLeft -= 0.1;
    if (levelTimerLeft <= 0) {
      const isBoss = Boolean(BOSS_LEVELS[state.level]);
      levelTimerLeft = getLevelTimeLimit(state.level);
      state.stomach = state.maxStomach;
      playSound(180, 90, 0.35);
      triggerHaptic('notification', 'error');
      const failText = isBoss
        ? '⏱️ ВРЕМЯ ВЫШЛО! БОСС ВОССТАНОВИЛСЯ!'
        : '⏱️ ВРЕМЯ ВЫШЛО! ЯДРО ВОССТАНОВИЛОСЬ!';
      showFloatingText(failText, window.innerWidth / 2 - 110, window.innerHeight * 0.38, true);
    }
  }

  if (comboStreak > 0 && Date.now() - lastTapTime > 700) {
    comboStreak = 0;
  }

  if (turboMultiplier === 1) {
    const mult = getComboMultiplier();
    document.getElementById('statusText').innerText = mult > 1
      ? `🔥 ТЕМП x${mult.toFixed(2)} (серия ${comboStreak} тапов)!`
      : 'Тапай по центру экрана, чтобы разогнать множитель!';
  }

   if (state.taxPerSec > 0 && state.coins > 0) {
    state.coins = Math.max(0, state.coins - (state.taxPerSec / 10));
  }

  const fillEl = document.getElementById('stomachFill');
  const petDmg = getPetDps() / 10;


  if (petDmg > 0 && state.stomach > 0 && !chestState.active) {
    state.stomach -= petDmg;
    state.coins += (Math.pow(petDmg, 0.75) * 0.35) * getGoldMultiplier();
    checkLevelUp();
  }

  if (state.stomach < state.maxStomach && !chestState.active) {
    fillEl.classList.add('recovering');
    const regenAmount = getRegenPerSec() / 10;
    state.stomach = Math.min(state.maxStomach, state.stomach + regenAmount);
  } else {
    fillEl.classList.remove('recovering');
  }
  updateUI();
}, 100);

// Случайные бусты
function scheduleNextBoost() {
  let petLuckReduce = 0;
  getActivePets().forEach(p => { if (p.luckBonus) petLuckReduce += p.luckBonus; });
  const statLuckReduce = ((state.critLevel || 1) - 1) * 150;
  const delay = Math.max(BALANCE.boostMinDelayMs, BALANCE.boostBaseDelayMs - petLuckReduce - statLuckReduce);


  setTimeout(() => {
    if (!chestState.active && !isPaused) spawnRandomBoost();
    scheduleNextBoost();
  }, delay);
}

function spawnRandomBoost() {
  const boostBtn = document.createElement('div');
  boostBtn.className = 'random-boost';
  const isCoinBag = Math.random() < 0.4;
  boostBtn.innerText = isCoinBag ? '💰' : '⚡';

  boostBtn.style.left = Math.max(20, Math.random() * (window.innerWidth - 90)) + 'px';
  boostBtn.style.top = Math.max(100, Math.random() * (window.innerHeight - 160)) + 'px';

  let used = false;
  boostBtn.addEventListener('pointerdown', (e) => {
    if (used) return;
    used = true;
    e.preventDefault();
    e.stopPropagation();
    boostBtn.style.pointerEvents = 'none';
    boostBtn.remove();

     advanceQuest('boosts', 1);
    playSound(500, 900, 0.2);
    triggerHaptic('notification', 'success');

    if (isCoinBag) {
      const prize = Math.round(BALANCE.bagBaseReward * Math.pow(BALANCE.bagGrowthPerLevel, state.level - 1) * getGoldMultiplier());
      state.coins += prize;
      showFloatingText(`+${prize.toLocaleString()} 🪙!`, e.clientX, e.clientY, true);
    } else {
      turboMultiplier = BALANCE.turboMultiplier;
      document.body.classList.add('turbo-mode');
      document.getElementById('statusText').innerText = `🚀 ТУРБО-РЕЖИМ x${BALANCE.turboMultiplier} НА ${BALANCE.turboDurationMs / 1000} СЕКУНД!`;
      clearTimeout(turboTimeout);
      turboTimeout = setTimeout(() => {
        turboMultiplier = 1;
        document.body.classList.remove('turbo-mode');
        document.getElementById('statusText').innerText = '🔥 Шкала сопротивляется! Тапай!';
        updateUI();
      }, BALANCE.turboDurationMs);
    }

    updateUI();
  }, { once: true });

  document.body.appendChild(boostBtn);
  setTimeout(() => { if (boostBtn.parentNode) boostBtn.remove(); }, 3000);
}
scheduleNextBoost();
// Кнопки управления и Настройки
function updateSettingsUI() {
  const musicBtn = document.getElementById('btnToggleMusic');
  const soundBtn = document.getElementById('btnToggleSound');
  const vibroBtn = document.getElementById('btnToggleVibro');
  const isMusicOn = state.musicEnabled !== false;
  const isSoundOn = state.soundEnabled !== false;
  const isVibroOn = state.vibroEnabled !== false;

  musicBtn.innerText = isMusicOn ? 'ВКЛ' : 'ВЫКЛ';
  musicBtn.classList.toggle('off', !isMusicOn);

  soundBtn.innerText = isSoundOn ? 'ВКЛ' : 'ВЫКЛ';
  soundBtn.classList.toggle('off', !isSoundOn);

  vibroBtn.innerText = isVibroOn ? 'ВКЛ' : 'ВЫКЛ';
  vibroBtn.classList.toggle('off', !isVibroOn);
}

document.getElementById('btnToggleMusic').addEventListener('click', () => {
  state.musicEnabled = state.musicEnabled === false ? true : false;
  if (state.musicEnabled) {
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    startBackgroundMusic();
  }
  updateSettingsUI();
  updateUI();
});

document.getElementById('btnOpenSettings').addEventListener('click', () => {
  isPaused = true;
  updateSettingsUI();
  document.getElementById('settingsModal').classList.add('open');
});

document.getElementById('btnCloseSettings').addEventListener('click', () => {
  isPaused = false;
  document.getElementById('settingsModal').classList.remove('open');
});

document.getElementById('btnToggleSound').addEventListener('click', () => {
  state.soundEnabled = state.soundEnabled === false ? true : false;
  if (state.soundEnabled) playSound(400, 650, 0.08);
  updateSettingsUI();
  updateUI();
});

document.getElementById('btnToggleVibro').addEventListener('click', () => {
  state.vibroEnabled = state.vibroEnabled === false ? true : false;
  if (state.vibroEnabled) triggerHaptic('impact', 'medium');
  updateSettingsUI();
  updateUI();
});

document.getElementById('btnOpenShop').addEventListener('click', () => {
  renderShop();
  document.getElementById('shopModal').classList.add('open');
});
document.getElementById('btnCloseShop').addEventListener('click', () => {
  document.getElementById('shopModal').classList.remove('open');
});

document.getElementById('btnOpenQuests').addEventListener('click', () => {
  renderQuests();
  document.getElementById('questsModal').classList.add('open');
});
document.getElementById('btnCloseQuests').addEventListener('click', () => {
  document.getElementById('questsModal').classList.remove('open');
});
advanceQuest('none', 0);
// 🚀 МИНИ-ИГРА: КОСМИЧЕСКИЙ КОРАБЛЬ (ВИД СВЕРХУ)
// ============================================================================
// 🚀 МИНИ-ИГРА: ЧАСТЬ 1 (Состояние, прокачка и запуск полёта)
// ============================================================================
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
  laserCount: 1,
  obstacles: [],
  coins: [],
  powerups: [],
  lasers: [],
  stars: [],
   spawnTimer: 0,
  coinTimer: 0,
  powerupTimer: 5.5,
  laserTimer: 2.0,
  beamTimer: 0,
  beamPickupTimer: 45.0
};

function getFlightLaserCd() {
  return Math.max(1.0, +(3.5 - ((state.flFireLvl || 1) - 1) * 0.25).toFixed(2));
}

function getFlightMagnetRadius() {
  return 24 + ((state.flMagLvl || 1) - 1) * 14;
}

function getFlightCoinValue() {
  const valMult = 1 + ((state.flValLvl || 1) - 1) * 0.25;
  return Math.max(5, Math.round(18 * Math.pow(1.25, state.level - 1) * getGoldMultiplier() * valMult));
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
  flightState.obstacles = [];
  flightState.coins = [];
  flightState.powerups = [];
  flightState.lasers = [];
  flightState.spawnTimer = 0;
  flightState.coinTimer = 0;
  flightState.powerupTimer = 4.5;
   flightState.laserTimer = Math.min(1.5, getFlightLaserCd());
  flightState.beamTimer = 0;
  flightState.beamPickupTimer = 45.0 + Math.random() * 25.0;
  flightState.stars = Array.from({ length: 34 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    s: 1 + Math.random() * 2,
    v: 60 + Math.random() * 140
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
// ============================================================================
// 🚀 МИНИ-ИГРА: ЧАСТЬ 2 (Игровой цикл, отрисовка и кнопки управления)
// ============================================================================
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

  flightState.shipX += (flightState.targetX - flightState.shipX) * Math.min(1, dt * 16);
  flightState.shipX = Math.max(24, Math.min(w - 24, flightState.shipX));

  const speedMult = 1 + flightState.elapsed * 0.045;

  flightState.spawnTimer -= dt;
  if (flightState.spawnTimer <= 0) {
    const r = 14 + Math.random() * 18;
    flightState.obstacles.push({
      x: r + Math.random() * (w - r * 2),
      y: -r - 10,
      r,
      vy: (190 + Math.random() * 120) * speedMult,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 4
    });
    flightState.spawnTimer = Math.max(0.24, 0.72 - flightState.elapsed * 0.015);
  }

   flightState.coinTimer -= dt;
  if (flightState.coinTimer <= 0) {
    const isCrystal = Math.random() < 0.32;
    flightState.coins.push({
      x: 24 + Math.random() * (w - 48),
      y: -16,
      r: 13,
      vy: 175 * speedMult,
      isCrystal
    });
    flightState.coinTimer = 0.58;
  }

   flightState.powerupTimer -= dt;
  if (flightState.powerupTimer <= 0) {
    flightState.powerups.push({ x: 28 + Math.random() * (w - 56), y: -18, r: 15, vy: 165 * speedMult, isBeam: false });
    flightState.powerupTimer = 6.5;
  }

   // Редкий бонус прямого Гипер-Луча (раз в 45–70 сек)
  flightState.beamPickupTimer -= dt;
  if (flightState.beamPickupTimer <= 0) {
    flightState.powerups.push({ x: 32 + Math.random() * (w - 64), y: -20, r: 17, vy: 155 * speedMult, isBeam: true });
    flightState.beamPickupTimer = 45.0 + Math.random() * 25.0;
  }

  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  flightState.stars.forEach(st => {
    st.y += st.v * speedMult * dt;
    if (st.y > h) { st.y = 0; st.x = Math.random() * w; }
    ctx.fillRect(st.x, st.y, st.s, st.s);
  });

   // Активный прямой Гипер-Луч на 7.5 секунд
  if (flightState.beamTimer > 0) {
    flightState.beamTimer = Math.max(0, flightState.beamTimer - dt);
    const sx = flightState.shipX;
    const sy = flightState.shipY - 22;
    const beamHalfWidth = 14;

    // Уничтожаем все астероиды на линии луча
    for (let j = flightState.obstacles.length - 1; j >= 0; j--) {
      const ob = flightState.obstacles[j];
      if (ob.y < sy && Math.abs(ob.x - sx) < ob.r + beamHalfWidth) {
        flightState.obstacles.splice(j, 1);
        state.spaceCrystals = (state.spaceCrystals || 0) + 1;
        updateFlightUpgradesUI();
        playSound(320, 110, 0.08);
        triggerHaptic('impact', 'light');
      }
    }

    // Отрисовка пульсирующего прямого луча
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
      flightState.lasers.push({ x: sx, y: sy, vx: 0, vy: 560 });
    } else if (flightState.laserCount === 2) {
      flightState.lasers.push({ x: sx - 11, y: sy + 6, vx: 0, vy: 560 });
      flightState.lasers.push({ x: sx + 11, y: sy + 6, vx: 0, vy: 560 });
    } else {
      flightState.lasers.push({ x: sx, y: sy, vx: 0, vy: 560 });
      flightState.lasers.push({ x: sx - 12, y: sy + 6, vx: -65, vy: 555 });
      flightState.lasers.push({ x: sx + 12, y: sy + 6, vx: 65, vy: 555 });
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
      if (Math.hypot(lz.x - ob.x, lz.y - ob.y) < ob.r + 8) {
        flightState.obstacles.splice(j, 1);
        state.spaceCrystals = (state.spaceCrystals || 0) + 1;
        updateFlightUpgradesUI();
        playSound(240, 90, 0.14);
        triggerHaptic('impact', 'medium');
        hit = true;
        break;
      }
    }
    if (hit) { flightState.lasers.splice(i, 1); continue; }
    ctx.fillStyle = '#f43f5e';
    ctx.fillRect(lz.x - 2.5, lz.y - 16, 5, 22);
  }

  for (let i = flightState.powerups.length - 1; i >= 0; i--) {
    const pw = flightState.powerups[i];
    pw.y += pw.vy * dt;
    const dist = Math.hypot(pw.x - flightState.shipX, pw.y - flightState.shipY);
    if (dist < magR + 12) {
      pw.x += (flightState.shipX - pw.x) * Math.min(1, dt * 9);
      pw.y += (flightState.shipY - pw.y) * Math.min(1, dt * 9);
    }
       if (dist < pw.r + flightState.shipR) {
      if (pw.isBeam) {
        flightState.beamTimer = 7.5;
        playSound(380, 1200, 0.3);
      } else if (flightState.laserCount < 3) {
        flightState.laserCount += 1;
        playSound(450, 1050, 0.16);
      } else {
        flightState.earned += getFlightCoinValue() * 2;
        playSound(450, 1050, 0.16);
      }
      triggerHaptic('notification', 'success');
      flightState.powerups.splice(i, 1);
      continue;
    }
    if (pw.y > h + 30) { flightState.powerups.splice(i, 1); continue; }
    ctx.beginPath();
    ctx.arc(pw.x, pw.y, pw.r, 0, Math.PI * 2);
    ctx.fillStyle = pw.isBeam ? 'rgba(56, 189, 248, 0.35)' : 'rgba(244, 63, 94, 0.28)';
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = pw.isBeam ? '#38bdf8' : '#fb7185';
    ctx.stroke();
    ctx.font = 'bold 14px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(pw.isBeam ? '🔆' : '⚡', pw.x, pw.y + 1);

  }

  for (let i = flightState.coins.length - 1; i >= 0; i--) {
    const c = flightState.coins[i];
    c.y += c.vy * dt;
    const dist = Math.hypot(c.x - flightState.shipX, c.y - flightState.shipY);
    if (dist < magR) {
      c.x += (flightState.shipX - c.x) * Math.min(1, dt * 10);
      c.y += (flightState.shipY - c.y) * Math.min(1, dt * 10);
    }
     if (dist < c.r + flightState.shipR) {
      if (c.isCrystal) {
        state.spaceCrystals = (state.spaceCrystals || 0) + 2;
        updateFlightUpgradesUI();
        playSound(640, 1120, 0.1);
      } else {
        flightState.earned += getFlightCoinValue();
        playSound(520, 920, 0.08);
      }
      triggerHaptic('impact', 'light');
      flightState.coins.splice(i, 1);
      continue;
    }
    if (c.y > h + 30) { flightState.coins.splice(i, 1); continue; }
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    ctx.fillStyle = c.isCrystal ? '#0284c7' : '#fbbf24';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = c.isCrystal ? '#7dd3fc' : '#fef08a';
    ctx.stroke();
    ctx.font = 'bold 13px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(c.isCrystal ? '💎' : '🪙', c.x, c.y + 1);
  }

  for (let i = flightState.obstacles.length - 1; i >= 0; i--) {
    const ob = flightState.obstacles[i];
    ob.y += ob.vy * dt;
    ob.rot += ob.vrot * dt;
    if (Math.hypot(ob.x - flightState.shipX, ob.y - flightState.shipY) < ob.r * 0.85 + flightState.shipR * 0.85) {
      finishFlightGame(true);
      return;
    }
    if (ob.y > h + 40) { flightState.obstacles.splice(i, 1); continue; }
    ctx.save();
    ctx.translate(ob.x, ob.y);
    ctx.rotate(ob.rot);
    ctx.beginPath();
    ctx.arc(0, 0, ob.r, 0, Math.PI * 2);
    ctx.fillStyle = '#475569';
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#f97316';
    ctx.stroke();
    ctx.restore();
  }

  const sx = flightState.shipX;
  const sy = flightState.shipY;
  if (magR > 26) {
    ctx.beginPath();
    ctx.arc(sx, sy, magR, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.14)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(sx - 6, sy + 16);
  ctx.lineTo(sx, sy + 26 + Math.random() * 8);
  ctx.lineTo(sx + 6, sy + 16);
  ctx.fillStyle = '#38bdf8';
  ctx.fill();

  if (flightState.laserCount >= 2) {
    ctx.fillStyle = '#fb7185';
    ctx.fillRect(sx - 13, sy - 6, 3, 14);
    ctx.fillRect(sx + 10, sy - 6, 3, 14);
  }
  ctx.beginPath();
  ctx.moveTo(sx, sy - 22);
  ctx.lineTo(sx + 17, sy + 16);
  ctx.lineTo(sx, sy + 10);
  ctx.lineTo(sx - 17, sy + 16);
  ctx.closePath();
  ctx.fillStyle = '#e2e8f0';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#38bdf8';
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(sx, sy - 2, 5, 9, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#0284c7';
  ctx.fill();

  const chargeRatio = Math.max(0, Math.min(1, 1 - flightState.laserTimer / cd));
  ctx.beginPath();
  ctx.arc(sx, sy - 19, 3.2, 0, Math.PI * 2);
  ctx.fillStyle = chargeRatio > 0.85 ? '#f43f5e' : '#64748b';
  ctx.fill();

   const beamTag = flightState.beamTimer > 0 ? ` • 🔆${flightState.beamTimer.toFixed(1)}с` : '';
  document.getElementById('flightTime').innerText = `${flightState.elapsed.toFixed(1)}с • 🔫${flightState.laserCount}/3${beamTag}`;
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

// ============================================================================
// 🎰 МИНИ-ИГРА: КОСМО-РАКЕТА (КРАШ-МНОЖИТЕЛЬ ДО x10)
// ============================================================================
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
  if (r < 0.250) return +(0.15 + Math.random() * 0.84).toFixed(2); // 25.0%: взрыв до x1.00
  if (r < 0.480) return +(1.00 + Math.random() * 0.99).toFixed(2); // 23.0%: x1.00 - x1.99
  if (r < 0.640) return +(2.00 + Math.random() * 0.99).toFixed(2); // 16.0%: x2.00 - x2.99
  if (r < 0.755) return +(3.00 + Math.random() * 0.99).toFixed(2); // 11.5%: x3.00 - x3.99
  if (r < 0.805) return +(4.00 + Math.random() * 0.99).toFixed(2); //  5.0%: x4.00 - x4.99
  if (r < 0.850) return +(5.00 + Math.random() * 0.99).toFixed(2); //  4.5%: x5.00 - x5.99
  if (r < 0.890) return +(6.00 + Math.random() * 0.99).toFixed(2); //  4.0%: x6.00 - x6.99
  if (r < 0.925) return +(7.00 + Math.random() * 0.99).toFixed(2); //  3.5%: x7.00 - x7.99
  if (r < 0.955) return +(8.00 + Math.random() * 0.99).toFixed(2); //  3.0%: x8.00 - x8.99
  if (r < 0.980) return +(9.00 + Math.random() * 0.99).toFixed(2); //  2.5%: x9.00 - x9.99
  return 10.00;                                                    //  2.0%: Джекпот x10.00!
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

  ctx.font = '46px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(exploded ? '💥' : '🚀', rx, ry);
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

  const finalMult = isJackpot ? 10.0 : crashState.currentMult;
  const winAmount = Math.round(crashState.bet * finalMult);
  state.coins += winAmount;
  updateUI();
  updateCrashBalanceUI();

  const multEl = document.getElementById('crashMultText');
  multEl.className = 'crash-mult-display profit';
  multEl.innerText = `x${finalMult.toFixed(2)}`;

  document.getElementById('crashStatusText').innerText = isJackpot
    ? `👑 ДЖЕКПОТ x10! Выигрыш: +${winAmount.toLocaleString()} 🪙!`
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

  const mult = elapsed <= 5.0
    ? (elapsed / 5.0)
    : (1.0 + (elapsed - 5.0) / 3.0);

  crashState.currentMult = +mult.toFixed(2);

  if (crashState.currentMult >= crashState.crashPoint && crashState.crashPoint < 10.0) {
    explodeCrashRound();
    return;
  }

  if (crashState.currentMult >= 10.0) {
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
  if (crashState.running) {
    stopCrashRound(false);
  } else {
    startCrashRound();
  }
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

document.getElementById('btnOpenGamesHub').addEventListener('click', () => {
  isPaused = true;
  document.getElementById('gamesHubModal').classList.add('open');
});

document.getElementById('btnCloseGamesHub').addEventListener('click', () => {
  isPaused = false;
  document.getElementById('gamesHubModal').classList.remove('open');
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
// ============================================================================
// 🛸 МИНИ-ИГРА: КОСМО-ПРЫЖОК (БЛОК 1: Состояние, генерация и старт)
// ============================================================================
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
  if (r < 0.22) type = 'moving';
  else if (r < 0.36) type = 'fragile';

  let item = null;
  if (type !== 'fragile') {
    const ir = Math.random();
    if (ir < 0.06) item = 'jetpack';
    else if (ir < 0.16) item = 'spring';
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
  jumpState.vy = -560;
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
    if (Math.random() < 0.45) {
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
// ============================================================================
// 🛸 МИНИ-ИГРА: КОСМО-ПРЫЖОК (БЛОК 2: Игровой цикл и кнопки)
// ============================================================================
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
    jumpState.vy = -820;
  } else {
    jumpState.vy += 1180 * dt;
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
      if (Math.random() < 0.45) {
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
          jumpState.jetpackTimer = 2.6;
          playSound(380, 1100, 0.25);
          triggerHaptic('notification', 'success');
        } else if (pl.item === 'spring') {
          jumpState.vy = -880;
          playSound(350, 880, 0.16);
          triggerHaptic('impact', 'medium');
        } else {
          jumpState.vy = -575;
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
      ctx.font = '18px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🚀', pl.x + pl.w / 2, pl.y - 6);
    }
  });

  jumpState.coins.forEach(c => {
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    ctx.fillStyle = '#fbbf24';
    ctx.fill();
    ctx.font = 'bold 12px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('🪙', c.x, c.y + 1);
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

// Бесконечная покупка Когтей (+0.2 за уровень)
document.getElementById('btnUpgradePower').addEventListener('click', () => {
  if (state.coins >= state.powerCost) {
    state.coins -= state.powerCost;
    state.basePower = Math.round((state.basePower + BALANCE.clawPowerStep) * 10) / 10;
    state.powerLevel += 1;
    state.powerCost = Math.round(state.powerCost * BALANCE.clawCostGrowth);
    advanceQuest('upgrades', 1);
    updateUI();
  }
});

// Покупка Удачи (+0.5% к криту за уровень)
document.getElementById('btnUpgradeCrit').addEventListener('click', () => {
  if (state.coins >= state.critCost && state.critChance < BALANCE.critMaxBase) {
    state.coins -= state.critCost;
    state.critChance = Math.round((state.critChance + BALANCE.critChanceStep) * 10) / 10;
    state.critLevel += 1;
    state.critCost = Math.round(state.critCost * BALANCE.critCostGrowth);
    advanceQuest('upgrades', 1);
    updateUI();
  }
});


let resetConfirmTimer = null;
document.getElementById('resetBtn').addEventListener('click', function () {
  if (!this.dataset.confirm) {
    this.dataset.confirm = '1';
    this.innerText = '⚠️ Точно?';
    this.style.background = '#ef4444';
    this.style.color = '#ffffff';
    clearTimeout(resetConfirmTimer);
    resetConfirmTimer = setTimeout(() => {
      delete this.dataset.confirm;
      this.innerText = '🔄 Сброс';
      this.style.background = '';
      this.style.color = '';
    }, 3000);
    return;
  }

  clearTimeout(resetConfirmTimer);
  delete this.dataset.confirm;
  this.innerText = '🔄 Сброс';
  this.style.background = '';
  this.style.color = '';

  const savedMusic = state.musicEnabled !== false;
  const savedSound = state.soundEnabled !== false;
  const savedVibro = state.vibroEnabled !== false;

  localStorage.removeItem('cosmoCatV8Save');
  state = {
    coins: 0,
    level: 1,
    rebirths: 0,
    stomach: 25,
    maxStomach: 25,
    basePower: 1.5,
    powerLevel: 1,
    critLevel: 1,
    ownedGears: [],
    equippedGear: '',
    ownedPets: [],
    equippedPets: [],
    unlockedSlots: 1,
    critChance: 6.0,
    powerCost: 12,
    critCost: 20,
      musicEnabled: savedMusic,
    soundEnabled: savedSound,
    vibroEnabled: savedVibro,
    quests: null, taxPerSec: 0
  };
  levelTimerLeft = getLevelTimeLimit(1);
  advanceQuest('none', 0);

  isPaused = false;
  document.getElementById('settingsModal').classList.remove('open');

  document.getElementById('catVisual').dataset.heroKey = '';
  document.getElementById('catGear').innerHTML = '';
  document.getElementById('gearShowcase').innerHTML = '';
  document.getElementById('gearShowcase').dataset.gears = 'reset';
  for (let i = 0; i < 4; i++) {
    const slotEl = document.getElementById(`petSlot${i}`);
    slotEl.innerHTML = '';
    slotEl.dataset.petId = 'reset';
  }
  updateUI();
});

// Умная предзагрузка только актуального героя и следующей эволюции (не забивает сеть)
function preloadRelevantAssets() {
  const cycle = (state.rebirths || 0) % 4;
  const lists = [CAT_EVOLUTION, DOG_EVOLUTION, BIRD_EVOLUTION, WORM_EVOLUTION];
  const currentList = lists[cycle];
  const idx = currentList.findIndex((c, i) =>
    state.level >= c.minLevel && (!currentList[i + 1] || state.level < currentList[i + 1].minLevel)
  );
  const toLoad = [currentList[Math.max(0, idx)], currentList[idx + 1]].filter(Boolean);
  toLoad.forEach(item => {
    if (item.img) {
      const pre = new Image();
      pre.src = item.img;
    }
  });
}

function hideBootLoader() {
  const loader = document.getElementById('bootLoader');
  const bar = document.getElementById('bootBar');
  if (!loader || loader.dataset.done) return;
  loader.dataset.done = '1';
  if (bar) bar.style.width = '100%';
  setTimeout(() => {
    loader.style.opacity = '0';
    loader.style.pointerEvents = 'none';
    setTimeout(() => loader.remove(), 260);
  }, 120);
}

// ============================================================================
// 🏆 СИСТЕМА ДОСТИЖЕНИЙ (ПО РЕДКОСТЯМ ЗА ОБЩЕЕ КОЛИЧЕСТВО КЛИКОВ)
// ============================================================================
const TAP_ACHIEVEMENTS = [
  { id: 'tap_1k',   target: 1000,    rarity: 'common',    rarityName: 'Обычное',     icon: '🐾', title: 'Первая тысяча',       coins: 250,    crystals: 5 },
  { id: 'tap_10k',  target: 10000,   rarity: 'uncommon',  rarityName: 'Необычное',   icon: '⚡', title: 'Ловкие лапки',        coins: 2500,   crystals: 15 },
  { id: 'tap_50k',  target: 50000,   rarity: 'rare',      rarityName: 'Редкое',      icon: '🔥', title: 'Мастер реактора',     coins: 15000,  crystals: 35 },
  { id: 'tap_100k', target: 100000,  rarity: 'epic',      rarityName: 'Эпическое',   icon: '🚀', title: 'Сверхзвуковой кот',   coins: 50000,  crystals: 75 },
  { id: 'tap_500k', target: 500000,  rarity: 'legendary', rarityName: 'Легендарное', icon: '👑', title: 'Повелитель тапов',    coins: 250000, crystals: 150 },
  { id: 'tap_1m',   target: 1000000, rarity: 'mythic',    rarityName: 'Мифическое',  icon: '🌌', title: 'Бог Космо-Кликера',   coins: 1000000,crystals: 350 }
];

function updateAchievementsDot() {
  const taps = state.totalTaps || 0;
  const claimed = state.claimedAchievements || [];
  const hasReady = TAP_ACHIEVEMENTS.some(a => taps >= a.target && !claimed.includes(a.id));
  const dot = document.getElementById('achDot');
  if (dot) dot.classList.toggle('ready', hasReady);
}

function renderAchievements() {
  const taps = state.totalTaps || 0;
  const claimed = state.claimedAchievements || [];
  document.getElementById('totalTapsHud').innerText = taps.toLocaleString();

  const list = document.getElementById('achievementsList');
  list.innerHTML = '';

  TAP_ACHIEVEMENTS.forEach(ach => {
    const isClaimed = claimed.includes(ach.id);
    const isReady = taps >= ach.target && !isClaimed;
    const pct = Math.min(100, Math.round((taps / ach.target) * 100));
    const rewardCoins = Math.round(ach.coins * getGoldMultiplier());

    const div = document.createElement('div');
    div.className = `shop-item ach-${ach.rarity} ${isClaimed ? 'owned' : ''}`;

    const btn = document.createElement('button');
    btn.className = 'shop-buy-btn';
    if (isClaimed) {
      btn.style.background = '#16a34a';
      btn.disabled = true;
      btn.innerText = 'Получено ✓';
    } else if (isReady) {
      btn.style.background = '#f59e0b';
      btn.innerText = 'Забрать!';
      btn.addEventListener('click', () => {
        if (!Array.isArray(state.claimedAchievements)) state.claimedAchievements = [];
        state.claimedAchievements.push(ach.id);
        state.coins += rewardCoins;
        state.spaceCrystals = (state.spaceCrystals || 0) + ach.crystals;
        playSound(450, 980, 0.25);
        triggerHaptic('notification', 'success');
        showFloatingText(`+${rewardCoins.toLocaleString()} 🪙 +${ach.crystals} 💎`, window.innerWidth / 2, window.innerHeight * 0.4, true);
        updateUI();
        updateAchievementsDot();
        renderAchievements();
      });
    } else {
      btn.disabled = true;
      btn.innerText = `${pct}%`;
    }

    div.innerHTML = `
      <div style="flex:1;padding-right:10px;">
        <div style="font-weight:800;font-size:13px;">
          ${ach.icon} ${ach.title}
          <span class="rarity-tag rarity-${ach.rarity}">${ach.rarityName}</span>
        </div>
        <div style="font-size:11px;color:#94a3b8;margin-top:2px;">
          Цель: ${ach.target.toLocaleString()} тапов • Приз: <b style="color:#fbbf24">${rewardCoins.toLocaleString()} 🪙</b> и <b style="color:#38bdf8">${ach.crystals} 💎</b>
        </div>
        <div class="quest-progress-bar">
          <div class="quest-progress-fill" style="width:${pct}%"></div>
        </div>
      </div>
    `;
    div.appendChild(btn);
    list.appendChild(div);
  });
}

document.getElementById('btnOpenAchievements').addEventListener('click', () => {
  renderAchievements();
  document.getElementById('achievementsModal').classList.add('open');
});
document.getElementById('btnCloseAchievements').addEventListener('click', () => {
  document.getElementById('achievementsModal').classList.remove('open');
});

// ============================================================================
// 🎄 НОВОГОДНИЙ АДВЕНТ-КАЛЕНДАРЬ (1–31 ДЕКАБРЯ + ТАЙМЕР ДО 31 ЧИСЛА)
// ============================================================================
function getCurrentDecemberDay() {
  if (state.adventForceAll) return 31;
  const now = new Date();
  // В декабре (месяц 11) открыты дни с 1 по текущее число; в другие месяцы для теста открыт 1-й день
  return now.getMonth() === 11 ? now.getDate() : 1;
}

function getAdventDayReward(day) {
  const levelScale = Math.pow(1.18, state.level - 1) * getGoldMultiplier();
  if (day === 31) {
    return { coins: Math.round(5000 * levelScale), crystals: 100, icon: '👑' };
  }
  if (day % 5 === 0) {
    return { coins: Math.round(600 * day * 0.25 * levelScale), crystals: 15 + day, icon: '💎' };
  }
  return { coins: Math.round(150 * day * 0.35 * levelScale), crystals: 3 + Math.floor(day / 5), icon: '🎁' };
}

function updateAdventDot() {
  const curDay = getCurrentDecemberDay();
  const claimed = state.claimedAdventDays || [];
  let hasReady = false;
  for (let d = 1; d <= curDay; d++) {
    if (!claimed.includes(d)) { hasReady = true; break; }
  }
  const dot = document.getElementById('adventDot');
  if (dot) dot.classList.toggle('ready', hasReady);
}

function updateAdventCountdown() {
  const el = document.getElementById('adventCountdown');
  if (!el) return;
  const now = new Date();
  const endOfAdvent = new Date(now.getFullYear(), 11, 31, 23, 59, 59);
  const diff = endOfAdvent - now;

  if (diff <= 0) {
    el.innerText = 'Адвент завершён! С Новым Годом! 🎆';
    return;
  }
  const days = Math.floor(diff / 86400000);
  const hrs = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, '0');
  const mins = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
  const secs = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
  el.innerText = `${days}д ${hrs}:${mins}:${secs}`;
}

function renderAdventCalendar() {
  const grid = document.getElementById('adventGrid');
  grid.innerHTML = '';
  const curDay = getCurrentDecemberDay();
  const claimed = state.claimedAdventDays || [];

  for (let day = 1; day <= 31; day++) {
    const isClaimed = claimed.includes(day);
    const isAvailable = day <= curDay && !isClaimed;
    const reward = getAdventDayReward(day);

    const cell = document.createElement('div');
    cell.className = `advent-cell ${day === 31 ? 'day-31' : ''} ${isClaimed ? 'claimed' : (isAvailable ? 'available' : 'locked')}`;

    cell.innerHTML = `
      <div style="font-size:11px;font-weight:800;color:#94a3b8;">${day} дек</div>
      <div style="font-size:22px;line-height:1.1;">${isClaimed ? '✅' : (isAvailable ? reward.icon : '🔒')}</div>
      <div style="font-size:10px;font-weight:700;color:#fbbf24;">${reward.coins.toLocaleString()} 🪙</div>
      <div style="font-size:10px;font-weight:700;color:#38bdf8;">+${reward.crystals} 💎</div>
    `;

    if (isAvailable) {
      cell.addEventListener('click', () => {
        if (!Array.isArray(state.claimedAdventDays)) state.claimedAdventDays = [];
        state.claimedAdventDays.push(day);
        state.coins += reward.coins;
        state.spaceCrystals = (state.spaceCrystals || 0) + reward.crystals;
        playSound(450, 960, 0.25);
        triggerHaptic('notification', 'success');
        showFloatingText(`🎄 День ${day}: +${reward.coins.toLocaleString()} 🪙 +${reward.crystals} 💎`, window.innerWidth / 2, window.innerHeight * 0.4, true);
        updateUI();
        updateAdventDot();
        renderAdventCalendar();
      });
    }

    grid.appendChild(cell);
  }
  updateAdventCountdown();
}

setInterval(updateAdventCountdown, 1000);
updateAchievementsDot();
updateAdventDot();

document.getElementById('btnOpenAdvent').addEventListener('click', () => {
  renderAdventCalendar();
  document.getElementById('adventModal').classList.add('open');
});
document.getElementById('btnCloseAdvent').addEventListener('click', () => {
  document.getElementById('adventModal').classList.remove('open');
});

updateUI();
preloadRelevantAssets();

const firstHeroImg = document.querySelector('#catVisual .hero-base-img');
if (firstHeroImg && !firstHeroImg.complete) {
  firstHeroImg.addEventListener('load', hideBootLoader, { once: true });
  firstHeroImg.addEventListener('error', hideBootLoader, { once: true });
  setTimeout(hideBootLoader, 1500);
} else {
  hideBootLoader();
}




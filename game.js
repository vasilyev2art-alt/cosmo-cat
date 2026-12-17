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
  usedPromos: [],
  lastOnlineTs: Date.now(),
  lastFreeSpinTs: 0,
  expeditions: {}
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

function getHoroscopeMult(kind) {
  if (!state.horo || state.horo.day !== getTodayStr()) return 1;
  return state.horo.kind === kind ? state.horo.mult : 1;
}

function getTotalPower() {
  let gearBonus = 0;
  GEARS.forEach(g => {
    if (state.ownedGears.includes(g.id)) gearBonus += g.bonus;
  });
  const novaMult = (state.ownedRelics || []).includes('relic_nova') ? 1.25 : 1;
  const devAuraMult = state.devAuraActive ? 1.10 : 1;
  return (state.basePower + gearBonus) * turboMultiplier * getComboMultiplier() * getRebirthMultiplier() * novaMult * devAuraMult * getHoroscopeMult('power');
}


function getTotalCrit() {
  let bonus = 0;
  getActivePets().forEach(p => { if (p.critBonus) bonus += p.critBonus; });
  return Math.min(85, state.critChance + bonus);
}

function getPetStarMult(petId) {
  const stars = (state.petStars && state.petStars[petId]) || 1;
  return 1 + (stars - 1) * 0.35;
}

function getSkinGoldBonus() {
  const owned = state.ownedSkins || [];
  return 1 + owned.length * 0.05;
}

function getGoldMultiplier() {
  let mult = 1;
  getActivePets().forEach(p => {
    if (p.goldMult) mult += p.goldMult * getPetStarMult(p.id);
  });
   return mult * getRebirthGoldMultiplier() * getSkinGoldBonus() * getHoroscopeMult('gold');
}

function getPetDps() {
  let totalDps = 0;
  getActivePets().forEach(p => {
    if (p.dps) totalDps += p.dps * getPetStarMult(p.id);
  });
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
  giftBtn.innerHTML = boss
    ? '🏆'
    : `<img src="img/gift.webp" alt="🎁" onerror="this.outerHTML='🎁'">`;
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


        if (typeof tryDropBossRelic === 'function') tryDropBossRelic(completedLevel);
    if (BOSS_LEVELS[completedLevel]) {
      state.sciencePts = (state.sciencePts || 0) + 1;
    }
    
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

  const expValues = Object.values(state.expeditions || {});
  PETS.forEach(p => {
    const isOwned = state.ownedPets.includes(p.id);
    const isEquipped = state.equippedPets.includes(p.id);
    const isLocked = state.level < p.reqLevel;
    const expEntry = expValues.find(e => e && e.petId === p.id);
    const div = document.createElement('div');
    div.className = `shop-item ${isLocked ? 'locked' : ''} ${isEquipped ? 'owned' : ''}`;

    const btn = document.createElement('button');
    btn.className = 'shop-buy-btn';
    if (expEntry) {
      btn.disabled = true;
      btn.style.background = expEntry.captured ? '#dc2626' : '#475569';
      btn.innerText = expEntry.captured ? '👽 В плену' : '🪐 В походе';
    } else if (isEquipped) {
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
  const rb = state.rebirths || 0;
  document.getElementById('starsBadge').innerText = rb > 0 ? (rb <= 3 ? '⭐'.repeat(rb) : `⭐×${rb}`) : '';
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

   if (pendingOfflineCoins === 0) {
    state.lastOnlineTs = Date.now();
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
  if (typeof advanceContract === 'function') advanceContract('taps', 1);
  state.totalTaps = (state.totalTaps || 0) + 1;
  updateAchievementsDot();
  if (typeof chargeOverdriveTap === 'function') chargeOverdriveTap();

  let damage = getTotalPower();
  const isCrit = (Date.now() < overdriveActiveUntil) || (Math.random() * 100 < getTotalCrit());
  if (isCrit && BOSS_LEVELS[state.level] && (state.ownedRelics || []).includes('relic_vamp')) {
    levelTimerLeft = Math.min(getLevelTimeLimit(state.level), levelTimerLeft + 0.35);
  }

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
  } else if (upper === 'ARTA+EXP') {
    if (state.expeditions) {
      Object.values(state.expeditions).forEach(exp => {
        if (exp) exp.endTs = Date.now() - 1000;
      });
    }
    updateExpeditionsDot();
    playSound(450, 950, 0.25);
    alert('🪐 Все активные экспедиции мгновенно завершены! Забери награду в меню 🪐.');
    } else if (upper === 'ARTA+SPIN') {
    state.wheelSpinsToday = 0;
    state.wheelResetTs = Date.now();
    updateWheelUI();
    playSound(450, 950, 0.25);
    alert('🎡 Счётчик рулетки сброшен: следующий запуск снова 0 💎!');
   } else if (upper === 'ARTA+AFK') {
    isPaused = false;
    document.getElementById('settingsModal').classList.remove('open');
    state.lastOnlineTs = Date.now() - 6 * 3600 * 1000;
    checkOfflineEarnings();
    playSound(450, 950, 0.25);
  } else if (upper === 'ARTA+PASS') {
    if (!state.pass) state.pass = { xp: 0, vip: false, claimedFree: new Array(), claimedVip: new Array() };
    state.pass.xp = 3000;
    state.pass.vip = true;
    playSound(500, 1150, 0.3);
    alert('🎖️ Космо-Пасс: активирован VIP и открыты все 30 уровней!');
  } else if (upper === 'ARTA+STARS') {
    if (!state.petStars) state.petStars = {};
    PETS.forEach(p => { state.petStars[p.id] = 5; });
    playSound(480, 1020, 0.25);
    alert('🔬 Все питомцы прокачаны до ★5 MAX!');
  } else if (upper === 'ARTA+BANK') {
    if (state.bankDeposits) {
      Object.values(state.bankDeposits).forEach(dep => {
        if (dep) dep.endTs = Date.now() - 1000;
      });
    }
    playSound(450, 960, 0.25);
    alert('🏦 Срок всех вкладов в Орбитальном Банке завершён! Забирай выплату.');
  } else if (upper === 'ARTA+WORM') {
    isPaused = false;
    document.getElementById('settingsModal').classList.remove('open');
    if (typeof spawnSpaceAnomaly === 'function') spawnSpaceAnomaly(true);
    playSound(520, 1180, 0.35);
   } else if (upper === 'ARTA+AURA') {
    state.ownedSkins = HERO_SKINS.map(s => s.id);
    state.equippedSkin = 'aura-void';
    if (typeof applyEquippedAura === 'function') applyEquippedAura();
    playSound(480, 1020, 0.25);
    alert('🎨 Открыты все 4 космические ауры (+20% к монетам)!');
   } else if (upper === 'ARTA+CODE') {
    const todayKey = new Date().toDateString();
    state.cipher = { day: todayKey, tries: 0, solved: false, log: new Array() };
    const code = typeof getDailySecretCode === 'function' ? getDailySecretCode() : '0000';
    playSound(450, 950, 0.2);
    alert('🔐 Секретный шифр на сегодня: ' + code);
  } else if (upper === 'ARTA+ULT') {
    state.ultCharge = 200;
    if (typeof updateOverdriveUI === 'function') updateOverdriveUI();
    playSound(480, 1080, 0.25);
    alert('🔥 Овердрайв заряжен на 200 / 200 тапов!');
   } else if (upper === 'ARTA+RELIC') {
    state.ownedRelics = BOSS_RELICS.map(r => r.id);
    playSound(480, 1080, 0.25);
    alert('💠 Все 5 Реликвий Боссов активированы!');
    } else if (upper === 'ARTA+STREAK') {
    if (!state.streak) state.streak = { count: 1, lastClaimDay: '' };
    state.streak.lastClaimDay = '';
    playSound(480, 1080, 0.25);
    alert('📅 Награда текущего дня Стрика снова доступна!');
  } else if (upper === 'ARTA+ALL') {
    // 1. Валюты, статы, снаряжение и петы ★5
    state.level = 51;
    state.maxStomach = calcMaxStomach(state.level, state.rebirths);
    state.stomach = state.maxStomach;
    state.coins = 999999999;
    state.spaceCrystals = (state.spaceCrystals || 0) + 50000;
    state.sciencePts = (state.sciencePts || 0) + 50;
    state.basePower = 500;
    state.powerLevel = 250;
    state.critChance = 55.0;
    state.critLevel = 99;
    state.ownedGears = GEARS.map(g => g.id);
    state.equippedGear = GEARS[GEARS.length - 1].id;
    state.ownedPets = PETS.map(p => p.id);
    state.unlockedSlots = 4;
    state.equippedPets = PETS.slice(-4).map(p => p.id);
    if (!state.petStars) state.petStars = {};
    PETS.forEach(p => { state.petStars[p.id] = 5; });

    // 2. Корабль в полёте (включая 5 HP, все 6 кораблей и Evo)
    state.flFireLvl = 11;
    state.flMagLvl = 10;
    state.flValLvl = 15;
    state.flMaxHp = 5;
    state.unlockedFlightShips = ['s0', 's1', 's2', 's3', 's4', 's5', 's6'];
    state.evoFlightShips = { s1: true, s2: true, s3: true, s4: true, s5: true, s6: true };
    if (typeof updateFlightUpgradesUI === 'function') updateFlightUpgradesUI();


    // 3. Космо-Пасс, Реликвии, Ауры и Секретный Бункер
    if (!state.pass) state.pass = { xp: 0, vip: false, claimedFree: new Array(), claimedVip: new Array() };
    state.pass.xp = 3000;
    state.pass.vip = true;
    state.ownedRelics = BOSS_RELICS.map(r => r.id);
    state.ownedSkins = HERO_SKINS.map(s => s.id);
    state.equippedSkin = 'aura-void';
    state.devAuraActive = true;
    state.secretWormTs = 0;
    if (typeof applyEquippedAura === 'function') applyEquippedAura();
    if (typeof applyDevAura === 'function') applyDevAura();

    // 4. Ульта, Адвент, Стрик, Рулетка, Экспедиции, Банк, Капсулы и Ночной Базар
    state.ultCharge = 200;
    if (typeof updateOverdriveUI === 'function') updateOverdriveUI();
    state.adventForceAll = true;
    state.nightForceOpen = true;
    state.wheelSpinsToday = 0;
    state.wheelResetTs = Date.now();
    if (!state.streak) state.streak = { count: 1, lastClaimDay: '' };
    state.streak.lastClaimDay = '';

    const pastTs = Date.now() - 1000;
    if (state.expeditions) Object.values(state.expeditions).forEach(e => { if (e) { e.endTs = pastTs; e.captured = false; } });
    if (state.bankDeposits) Object.values(state.bankDeposits).forEach(d => { if (d) d.endTs = pastTs; });
    if (state.capsules) Object.values(state.capsules).forEach(c => { if (c) c.endTs = pastTs; });

    updateWheelUI();
    updateExpeditionsDot();
    updateAchievementsDot();
    updateAdventDot();
    updateMoreHubIndicators();
    playSound(520, 1200, 0.4);
    triggerHaptic('notification', 'success');
    alert('👑 ARTA+ALL АКТИВИРОВАН!\nОткрыты все функции, валюты, VIP-Пасс, петы ★5, реликвии, ауры и Ночной Базар!');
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
      const savedPromos = state.usedPromos || [];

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
        claimedAdventDays: savedAdvent,
        usedPromos: savedPromos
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

   if (state.stomach < state.maxStomach && !chestState.active && Date.now() > wormholeNoRegenUntil) {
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

let wormholeNoRegenUntil = 0;

function spawnSpaceAnomaly(isWormhole) {
  const orb = document.createElement('div');
  orb.className = `anomaly-orb ${isWormhole ? 'anomaly-wormhole' : 'anomaly-meteor'}`;
  let hp = isWormhole ? 1 : 8;
   orb.innerHTML = isWormhole
    ? `<img src="img/wormhole.webp" style="width:56px;height:56px;object-fit:contain;pointer-events:none;" onerror="this.outerHTML='🌀'"><span class="anomaly-hp-tag">1 К 10 000!</span>`
    : `☄️<span class="anomaly-hp-tag">${hp}</span>`;

  orb.style.left = Math.max(20, Math.random() * (window.innerWidth - 95)) + 'px';
  orb.style.top = Math.max(110, Math.random() * (window.innerHeight - 190)) + 'px';

  orb.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    hp -= 1;
    playSound(380, 760, 0.08);
    triggerHaptic('impact', 'medium');

    if (hp > 0) {
      const tag = orb.querySelector('.anomaly-hp-tag');
      if (tag) tag.innerText = hp;
      orb.style.transform = 'scale(0.88)';
      setTimeout(() => { orb.style.transform = ''; }, 70);
      return;
    }

    orb.remove();
       if (isWormhole) {
      wormholeNoRegenUntil = Date.now() + 15000;
      state.spaceCrystals = (state.spaceCrystals || 0) + 100;
      playSound(520, 1180, 0.4);
      triggerHaptic('notification', 'success');
      showFloatingText('🌀 ЧЕРВОТОЧИНА 1:10000! +100 💎 и 0 регена на 15с!', window.innerWidth / 2 - 135, window.innerHeight * 0.34, true);
    } else {
      const crGain = 3 + Math.floor(Math.random() * 4);
      state.spaceCrystals = (state.spaceCrystals || 0) + crGain;
      playSound(480, 980, 0.25);
      triggerHaptic('notification', 'success');
      showFloatingText(`☄️ МЕТЕОРИТ РАЗБИТ! +${crGain} 💎`, e.clientX, e.clientY, true);
    }
    addPassXp(15);
    updateUI();
  });

  document.body.appendChild(orb);
  setTimeout(() => { if (orb.parentNode) orb.remove(); }, 9000);
}

function spawnRandomBoost() {
  const anomRoll = Math.random();
  if (anomRoll < (1 / 10000)) {
    spawnSpaceAnomaly(true);  // Шанс ровно 1 к 10 000 — Червоточина!
    return;
  }

  if (anomRoll < 0.12) {
    spawnSpaceAnomaly(false); // 12% шанс — Золотой метеорит с кристаллами
    return;
  }

  const boostBtn = document.createElement('div');
  boostBtn.className = 'random-boost';
  const isCoinBag = Math.random() < 0.4;
  boostBtn.innerHTML = isCoinBag
    ? `<img src="img/bag.webp" alt="💰" onerror="this.outerHTML='💰'">`
    : `<img src="img/lightning.webp" alt="⚡" onerror="this.outerHTML='⚡'">`;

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

// ============================================================================
// 🎮 ХАБ МИНИ-ИГР (Логика каждой игры вынесена в minigames/*)
// ============================================================================
document.getElementById('btnOpenGamesHub').addEventListener('click', () => {
  isPaused = true;
  document.getElementById('gamesHubModal').classList.add('open');
});

document.getElementById('btnCloseGamesHub').addEventListener('click', () => {
  isPaused = false;
  document.getElementById('gamesHubModal').classList.remove('open');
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
  const hasReady = state.adventForceAll
    ? Array.from({ length: 31 }, (_, i) => i + 1).some(d => !claimed.includes(d))
    : !claimed.includes(curDay);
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
    const isAvailable = !isClaimed && (state.adventForceAll ? true : day === curDay);
    const isMissed = !isClaimed && !isAvailable && day < curDay;
    const reward = getAdventDayReward(day);

    const cell = document.createElement('div');
    cell.className = `advent-cell ${day === 31 ? 'day-31' : ''} ${isClaimed ? 'claimed' : (isAvailable ? 'available' : 'locked')}`;

    const statusIcon = isClaimed ? '✅' : (isAvailable ? reward.icon : (isMissed ? '❌' : '🔒'));

    cell.innerHTML = `
      <div style="font-size:11px;font-weight:800;color:#94a3b8;">${day} дек</div>
      <div style="font-size:22px;line-height:1.1;">${statusIcon}</div>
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

// ============================================================================
// 🛸 #2. ОФФЛАЙН-ДОХОД (AFK-ПАТРУЛЬ АКТИВНЫХ ПЕТОВ)
// ============================================================================
let pendingOfflineCoins = 0;

function checkOfflineEarnings() {
  const now = Date.now();
  const last = Number(state.lastOnlineTs || now);
  const diffSec = Math.floor((now - last) / 1000);

  if (diffSec < 300) return;
  const cappedSec = Math.min(diffSec, 6 * 3600);
  const dps = getPetDps();
  const baseRate = dps > 0 ? dps * 0.45 : state.level * 1.8;
  pendingOfflineCoins = Math.max(15, Math.round(baseRate * cappedSec * getGoldMultiplier()));

  const hrs = Math.floor(cappedSec / 3600);
  const mins = Math.floor((cappedSec % 3600) / 60);
  document.getElementById('offlineDesc').innerText =
    `Отряд охранял станцию ${hrs > 0 ? hrs + ' ч ' : ''}${mins} мин и добыл:`;
  document.getElementById('offlineRewardText').innerText = `+${pendingOfflineCoins.toLocaleString()} 🪙`;
  document.getElementById('offlineModal').classList.add('open');
}

document.getElementById('btnClaimOffline').addEventListener('click', () => {
  if (pendingOfflineCoins > 0) {
    state.coins += pendingOfflineCoins;
    playSound(450, 960, 0.25);
    triggerHaptic('notification', 'success');
    showFloatingText(`+${pendingOfflineCoins.toLocaleString()} 🪙!`, window.innerWidth / 2, window.innerHeight * 0.4, true);
    pendingOfflineCoins = 0;
  }
  state.lastOnlineTs = Date.now();
  document.getElementById('offlineModal').classList.remove('open');
  updateUI();
});

// ============================================================================
// 🎡 #3. ЕЖЕДНЕВНАЯ КОСМО-РУЛЕТКА
// ============================================================================
const WHEEL_SECTORS = [
  { label: '500 🪙',   color: '#1e3a8a', type: 'coins',    mult: 12 },
  { label: '5 💎',     color: '#0e7490', type: 'crystals', amount: 5 },
  { label: 'ТУРБО x3', color: '#701a75', type: 'turbo',    sec: 25 },
  { label: '1500 🪙',  color: '#15803d', type: 'coins',    mult: 35 },
  { label: '15 💎',    color: '#0369a1', type: 'crystals', amount: 15 },
  { label: 'ДЖЕКПОТ',  color: '#b45309', type: 'jackpot',  mult: 80 }
];
let wheelAngle = 0;
let isWheelSpinning = false;

function drawWheel() {
  const canvas = document.getElementById('wheelCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const cx = 130, cy = 130, r = 124;
  const step = (Math.PI * 2) / WHEEL_SECTORS.length;

  ctx.clearRect(0, 0, 260, 260);
  WHEEL_SECTORS.forEach((sec, i) => {
    const start = wheelAngle + i * step - Math.PI / 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, start, start + step);
    ctx.closePath();
    ctx.fillStyle = sec.color;
    ctx.fill();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(start + step / 2);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 12px sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(sec.label, r - 14, 4);
    ctx.restore();
  });
}

function getNextWheelSpinCost() {
  const now = Date.now();
  if (now - (state.wheelResetTs || 0) >= 24 * 3600 * 1000) {
    state.wheelResetTs = now;
    state.wheelSpinsToday = 0;
  }
  return (state.wheelSpinsToday || 0) * 2;
}

function updateWheelUI() {
  const cost = getNextWheelSpinCost();
  const cr = state.spaceCrystals || 0;
  const spinBtn = document.getElementById('btnSpinWheel');
  const crBal = document.getElementById('wheelCrBal');
  const b1 = document.getElementById('btnBuy1Cr');
  const b5 = document.getElementById('btnBuy5Cr');

  if (crBal) crBal.innerText = cr.toLocaleString();
  if (spinBtn) {
    spinBtn.disabled = isWheelSpinning || cr < cost;
    spinBtn.innerText = cost === 0
      ? '🎁 КРУТИТЬ БЕСПЛАТНО (0 💎)'
      : `🎡 КРУТИТЬ ЗА ${cost} 💎`;
  }
  if (b1) b1.disabled = isWheelSpinning || state.coins < 1500;
  if (b5) b5.disabled = isWheelSpinning || state.coins < 7500;
}

function spinWheel() {
  if (isWheelSpinning) return;
  const cost = getNextWheelSpinCost();
  if ((state.spaceCrystals || 0) < cost) return;

  state.spaceCrystals -= cost;
  state.wheelSpinsToday = (state.wheelSpinsToday || 0) + 1;

  isWheelSpinning = true;
  updateWheelUI();
  document.getElementById('wheelResultMsg').innerText = 'Вращаем барабан... 🍀';

  const winIdx = Math.floor(Math.random() * WHEEL_SECTORS.length);
  const step = (Math.PI * 2) / WHEEL_SECTORS.length;
  const targetStop = (Math.PI * 2) - (winIdx + 0.5) * step;
  const totalSpin = Math.PI * 2 * 6 + ((targetStop - (wheelAngle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2));
  const startAngle = wheelAngle;
  const startTs = performance.now();
  const duration = 3200;

  function animWheel(ts) {
    const t = Math.min(1, (ts - startTs) / duration);
    const ease = 1 - Math.pow(1 - t, 3);
    wheelAngle = startAngle + totalSpin * ease;
    drawWheel();
    if (t < 1) {
      requestAnimationFrame(animWheel);
    } else {
      isWheelSpinning = false;
      const prize = WHEEL_SECTORS[winIdx];
      const baseScale = Math.round(35 * Math.pow(1.22, state.level - 1) * getGoldMultiplier());
      let msg = '';

      if (prize.type === 'coins') {
        const gain = baseScale * prize.mult;
        state.coins += gain;
        msg = `🎉 Выигрыш: +${gain.toLocaleString()} 🪙!`;
      } else if (prize.type === 'crystals') {
        state.spaceCrystals = (state.spaceCrystals || 0) + prize.amount;
        msg = `💎 Выигрыш: +${prize.amount} кристаллов!`;
      } else if (prize.type === 'jackpot') {
        const gain = baseScale * prize.mult;
        state.coins += gain;
        state.spaceCrystals = (state.spaceCrystals || 0) + 25;
        msg = `👑 ДЖЕКПОТ! +${gain.toLocaleString()} 🪙 и +25 💎!`;
      } else if (prize.type === 'turbo') {
        turboMultiplier = 3;
        document.body.classList.add('turbo-mode');
        clearTimeout(turboTimeout);
        turboTimeout = setTimeout(() => {
          turboMultiplier = 1;
          document.body.classList.remove('turbo-mode');
          updateUI();
        }, prize.sec * 1000);
        msg = `🚀 ТУРБО x3 НА ${prize.sec} СЕКУНД!`;
      }

      document.getElementById('wheelResultMsg').innerText = msg;
      playSound(450, 1020, 0.3);
      triggerHaptic('notification', 'success');
      updateUI();
      updateWheelUI();
    }
  }
  requestAnimationFrame(animWheel);
}

document.getElementById('btnOpenWheel').addEventListener('click', () => {
  drawWheel();
  updateWheelUI();
  document.getElementById('wheelModal').classList.add('open');
});
document.getElementById('btnCloseWheel').addEventListener('click', () => {
  document.getElementById('wheelModal').classList.remove('open');
});
document.getElementById('btnSpinWheel').addEventListener('click', spinWheel);
document.getElementById('btnBuy1Cr').addEventListener('click', () => {
  if (state.coins >= 1500) {
    state.coins -= 1500;
    state.spaceCrystals = (state.spaceCrystals || 0) + 1;
    playSound(520, 960, 0.15);
    updateUI();
    updateWheelUI();
  }
});
document.getElementById('btnBuy5Cr').addEventListener('click', () => {
  if (state.coins >= 7500) {
    state.coins -= 7500;
    state.spaceCrystals = (state.spaceCrystals || 0) + 5;
    playSound(520, 960, 0.2);
    updateUI();
    updateWheelUI();
  }
});

// ============================================================================
// 🪐 #5. КОСМИЧЕСКИЕ ЭКСПЕДИЦИИ (С РИСКОМ 3% ПОТЕРИ И 5% ПЛЕНА ПРИШЕЛЬЦЕВ)
// ============================================================================
const EXPEDITION_ZONES = [
  { id: 'moon',   name: 'Луна-7 (Разведка)', durationSec: 1800,  dpsMult: 0.55, crystals: 6,  icon: '🌘' },
  { id: 'mars',   name: 'Красный Каньон',    durationSec: 5400,  dpsMult: 0.75, crystals: 16, icon: '🔴' },
  { id: 'nebula', name: 'Туманность Ориона', durationSec: 14400, dpsMult: 1.00, crystals: 40, icon: '🌌' }
];

function calcExpeditionCoins(pet, zone) {
  const effectiveDps = Math.max(4, (pet?.dps || 4) * getRebirthMultiplier());
  return Math.round(effectiveDps * zone.durationSec * zone.dpsMult * getGoldMultiplier());
}

function resolveExpeditionFinish(zoneId) {
  const active = state.expeditions?.[zoneId];
  if (!active) return;
  const pet = PETS.find(p => p.id === active.petId);
  const petName = pet ? pet.name : 'Питомец';

  if (active.captured) return;

  const roll = Math.random();
  if (roll < 0.03) {
    // 3% шанс: питомец пропал без вести
    state.ownedPets = state.ownedPets.filter(id => id !== active.petId);
    state.equippedPets = state.equippedPets.filter(id => id !== active.petId);
    delete state.expeditions[zoneId];
    playSound(180, 75, 0.4);
    triggerHaptic('notification', 'error');
    alert(`💀 Трагедия в секторе! ${petName} пропал без вести и не вернулся из экспедиции. Его придётся купить заново.`);
  } else if (roll < 0.08) {
    // 5% шанс: захвачен космическими пришельцами
    active.captured = true;
    playSound(240, 110, 0.4);
    triggerHaptic('notification', 'warning');
    alert(`👽 ТРЕВОГА! ${petName} захвачен пришельцами!\nСпаси его: продержись 60 секунд в «Метеоритном Потоке» или выкупи за 100 💎.`);
  } else {
    // 92% шанс: успешное возвращение
    state.coins += active.coins;
    state.spaceCrystals = (state.spaceCrystals || 0) + active.crystals;
    delete state.expeditions[zoneId];
    playSound(450, 980, 0.25);
    triggerHaptic('notification', 'success');
    showFloatingText(`+${active.coins.toLocaleString()} 🪙 +${active.crystals} 💎`, window.innerWidth / 2, window.innerHeight * 0.4, true);
  }
  updateUI();
  updateExpeditionsDot();
  renderExpeditions();
}

function updateExpeditionsDot() {
  if (!state.expeditions) state.expeditions = {};
  const now = Date.now();
  const hasDone = Object.values(state.expeditions).some(exp => exp && (exp.captured || now >= exp.endTs));
  const dot = document.getElementById('expDot');
  if (dot) dot.classList.toggle('ready', hasDone);
}

function renderExpeditions() {
  if (!state.expeditions) state.expeditions = {};
  const list = document.getElementById('expeditionsList');
  list.innerHTML = '';
  const now = Date.now();

  const busyPetIds = Object.values(state.expeditions).map(e => e && e.petId).filter(Boolean);
  const freePets = state.ownedPets
    .filter(id => !state.equippedPets.includes(id) && !busyPetIds.includes(id))
    .map(id => PETS.find(p => p.id === id))
    .sort((a, b) => (b.dps || 0) - (a.dps || 0));

  EXPEDITION_ZONES.forEach(zone => {
    const active = state.expeditions[zone.id];
    const div = document.createElement('div');
    div.className = 'shop-item';

    if (active) {
      const pet = PETS.find(p => p.id === active.petId);
      const leftSec = Math.max(0, Math.ceil((active.endTs - now) / 1000));

      if (active.captured) {
        div.innerHTML = `
          <div>
            <div style="font-weight:800;font-size:13px;color:#f87171;">👽 ${pet ? pet.name : 'Пет'} В ПЛЕНУ!</div>
            <div style="font-size:11px;color:#cbd5e1;">Продержись 60с в полёте 🚀 или выкупи</div>
          </div>
          <div style="display:flex;gap:4px;">
            <button class="shop-buy-btn" id="btnRescueFlight_${zone.id}" style="background:#7c3aed;padding:7px 9px;">🚀 Бой</button>
            <button class="shop-buy-btn" id="btnRansom_${zone.id}" style="background:#dc2626;padding:7px 9px;" ${(state.spaceCrystals || 0) < 100 ? 'disabled' : ''}>100 💎</button>
          </div>
        `;
        list.appendChild(div);
        document.getElementById(`btnRescueFlight_${zone.id}`)?.addEventListener('click', () => {
          document.getElementById('expeditionsModal').classList.remove('open');
          document.getElementById('btnHubLaunchFlight')?.click();
        });
        document.getElementById(`btnRansom_${zone.id}`)?.addEventListener('click', () => {
          if ((state.spaceCrystals || 0) >= 100) {
            state.spaceCrystals -= 100;
            delete state.expeditions[zone.id];
            playSound(450, 980, 0.25);
            updateUI();
            renderExpeditions();
          }
        });
        return;
      }

      if (leftSec === 0) {
        const btn = document.createElement('button');
        btn.className = 'shop-buy-btn';
        btn.style.background = '#16a34a';
        btn.innerText = 'Отчёт!';
        btn.addEventListener('click', () => resolveExpeditionFinish(zone.id));
        div.innerHTML = `
          <div>
            <div style="font-weight:800;font-size:13px;">${zone.icon} ${zone.name}</div>
            <div style="font-size:11px;color:#4ade80;">${pet ? pet.name : 'Пет'} вернулся! Нажми для проверки</div>
          </div>
        `;
        div.appendChild(btn);
      } else {
        const m = Math.floor(leftSec / 60);
        const s = String(leftSec % 60).padStart(2, '0');
        const cancelBtn = document.createElement('button');
        cancelBtn.className = 'shop-buy-btn';
        cancelBtn.style.background = '#475569';
        cancelBtn.innerText = `⏳ ${m}:${s} ✕`;
        cancelBtn.title = 'Отменить поход без награды';
        cancelBtn.addEventListener('click', () => {
          delete state.expeditions[zone.id];
          updateUI();
          renderExpeditions();
        });
        div.innerHTML = `
          <div>
            <div style="font-weight:800;font-size:13px;">${zone.icon} ${zone.name}</div>
            <div style="font-size:11px;color:#38bdf8;">В походе: ${pet ? pet.name : 'Пет'} • Приз: ${active.coins.toLocaleString()} 🪙 +${active.crystals} 💎</div>
          </div>
        `;
        div.appendChild(cancelBtn);
      }
    } else {
      const candidate = freePets[0];
      const estCoins = candidate ? calcExpeditionCoins(candidate, zone) : 0;
      const btn = document.createElement('button');
      btn.className = 'shop-buy-btn';
      if (candidate) {
        btn.style.background = '#0284c7';
        btn.innerText = 'Отправить';
        btn.addEventListener('click', () => {
          state.expeditions[zone.id] = {
            petId: candidate.id,
            endTs: Date.now() + zone.durationSec * 1000,
            coins: estCoins,
            crystals: zone.crystals,
            captured: false
          };
          playSound(380, 740, 0.18);
          updateUI();
          renderExpeditions();
        });
      } else {
        btn.disabled = true;
        btn.innerText = 'Нет петов';
      }
      div.innerHTML = `
        <div>
          <div style="font-weight:800;font-size:13px;">${zone.icon} ${zone.name} (${zone.durationSec / 60} мин)</div>
          <div style="font-size:11px;color:#94a3b8;">${candidate ? `Пойдёт ${candidate.name}: ~${estCoins.toLocaleString()} 🪙 +${zone.crystals} 💎` : 'Сними пета с орбиты для отправки'}</div>
        </div>
      `;
      div.appendChild(btn);
    }
    list.appendChild(div);
  });
}

document.getElementById('btnOpenExpeditions').addEventListener('click', () => {
  renderExpeditions();
  document.getElementById('expeditionsModal').classList.add('open');
});
document.getElementById('btnCloseExpeditions').addEventListener('click', () => {
  document.getElementById('expeditionsModal').classList.remove('open');
});

setInterval(() => {
  updateWheelUI();
  updateExpeditionsDot();
  if (document.getElementById('expeditionsModal')?.classList.contains('open')) renderExpeditions();
}, 1000);

checkOfflineEarnings();
updateWheelUI();
updateExpeditionsDot();

// ============================================================================
// 📂 ЕДИНОЕ МЕНЮ «ЕЩЁ» И ОБЩИЙ ИНДИКАТОР НАГРАД
// ============================================================================
function updateMoreHubIndicators() {
  const now = Date.now();
  const hasWheel = getNextWheelSpinCost() === 0;
  const hasExp = Object.values(state.expeditions || {}).some(e => e && (e.captured || now >= e.endTs));
  const hasQuest = Array.isArray(state.quests) && state.quests.some(q => q.progress >= q.target);
  const taps = state.totalTaps || 0;
  const claimedAch = state.claimedAchievements || [];
  const hasAch = TAP_ACHIEVEMENTS.some(a => taps >= a.target && !claimedAch.includes(a.id));
  const curDay = getCurrentDecemberDay();
  const claimedAdv = state.claimedAdventDays || [];
  const hasAdv = state.adventForceAll
    ? Array.from({ length: 31 }, (_, i) => i + 1).some(d => !claimedAdv.includes(d))
    : !claimedAdv.includes(curDay);

  const anyReady = hasWheel || hasExp || hasQuest || hasAch || hasAdv;
  const mainDot = document.getElementById('moreHubDot');
  if (mainDot) mainDot.classList.toggle('ready', anyReady);

  const badges = [
    ['wheelSubBadge', hasWheel],
    ['expSubBadge', hasExp],
    ['questSubBadge', hasQuest],
    ['achSubBadge', hasAch],
    ['adventSubBadge', hasAdv]
  ];
  badges.forEach(([id, active]) => {
    const el = document.getElementById(id);
    if (el) el.innerText = active ? '• 🎁!' : '';
  });
}

document.getElementById('btnOpenMoreHub').addEventListener('click', () => {
  updateMoreHubIndicators();
  document.getElementById('moreHubModal').classList.add('open');
});
document.getElementById('btnCloseMoreHub').addEventListener('click', () => {
  document.getElementById('moreHubModal').classList.remove('open');
});

'btnOpenWheel,btnOpenExpeditions,btnOpenQuests,btnOpenAchievements,btnOpenAdvent'.split(',').forEach(id => {
  const btn = document.getElementById(id);
  if (btn) {
    btn.addEventListener('click', () => {
      document.getElementById('moreHubModal').classList.remove('open');
    });
  }
});

setInterval(updateMoreHubIndicators, 1000);
updateMoreHubIndicators();

// ============================================================================
// 🔬 #1. ЗВЁЗДНАЯ ЛАБОРАТОРИЯ (СИНТЕЗ ПЕТОВ ★1 -> ★5)
// ============================================================================
function renderPetLab() {
  if (!state.petStars) state.petStars = {};
  document.getElementById('labCrHud').innerText = (state.spaceCrystals || 0).toLocaleString();
  const list = document.getElementById('labPetsList');
  list.innerHTML = '';

  const owned = PETS.filter(p => state.ownedPets.includes(p.id));
  if (!owned.length) {
    list.innerHTML = '<div style="color:#94a3b8;padding:16px;">Сначала купи хотя бы одного питомца в 🛒 Магазине!</div>';
    return;
  }

  owned.forEach(p => {
    const stars = state.petStars[p.id] || 1;
    const isMax = stars >= 5;
    const crCost = stars * 15;
    const coinCost = Math.round(p.cost * 0.45 * stars);
    const canAfford = (state.spaceCrystals || 0) >= crCost && state.coins >= coinCost;

    const div = document.createElement('div');
    div.className = `shop-item ${isMax ? 'owned' : ''}`;
    const btn = document.createElement('button');
    btn.className = 'shop-buy-btn';

    if (isMax) {
      btn.disabled = true;
      btn.style.background = '#16a34a';
      btn.innerText = '★5 MAX';
    } else {
      btn.disabled = !canAfford;
      btn.innerText = `${crCost}💎 + ${coinCost.toLocaleString()}🪙`;
      btn.addEventListener('click', () => {
        if ((state.spaceCrystals || 0) >= crCost && state.coins >= coinCost) {
          state.spaceCrystals -= crCost;
          state.coins -= coinCost;
          state.petStars[p.id] = stars + 1;
          addPassXp(25);
          playSound(480, 1020, 0.25);
          triggerHaptic('notification', 'success');
          updateUI();
          renderPetLab();
        }
      });
    }

    div.innerHTML = `
      <div style="display:flex;align-items:center;gap:10px;">
        <div>${renderVisual(p, 46)}</div>
        <div>
          <div style="font-weight:800;font-size:13px;">${p.name} <span style="color:#fbbf24;">${'★'.repeat(stars)}</span></div>
          <div style="font-size:11px;color:#94a3b8;">Бонус ранга: <b>x${getPetStarMult(p.id).toFixed(2)}</b> к характеристикам</div>
        </div>
      </div>
    `;
    div.appendChild(btn);
    list.appendChild(div);
  });
}

document.getElementById('btnOpenLab')?.addEventListener('click', () => {
  document.getElementById('moreHubModal')?.classList.remove('open');
  renderPetLab();
  document.getElementById('labModal').classList.add('open');
});
document.getElementById('btnCloseLab')?.addEventListener('click', () => {
  document.getElementById('labModal').classList.remove('open');
});

// ============================================================================
// 🏦 #5. ОРБИТАЛЬНЫЙ БАНК (УМЕРЕННЫЕ ПРОЦЕНТЫ: +4% / +10% / +22%)
// ============================================================================
const BANK_PLANS = [
  { id: 'c6',  title: 'Вклад «Старт» (6 ч)',      currency: 'coins',    durationSec: 6 * 3600,  rate: 0.04, share: 0.5 },
  { id: 'c12', title: 'Вклад «Орбита» (12 ч)',    currency: 'coins',    durationSec: 12 * 3600, rate: 0.10, share: 0.5 },
  { id: 'c24', title: 'Вклад «Галактика» (24 ч)', currency: 'coins',    durationSec: 24 * 3600, rate: 0.22, share: 0.5 },
  { id: 'd12', title: 'Кристалл-Сейф (12 ч)',     currency: 'crystals', durationSec: 12 * 3600, rate: 0.08, share: 0.5 }
];

function renderBank() {
  if (!state.bankDeposits) state.bankDeposits = {};
  const list = document.getElementById('bankDepositsList');
  list.innerHTML = '';
  const now = Date.now();

  BANK_PLANS.forEach(plan => {
    const dep = state.bankDeposits[plan.id];
    const isCr = plan.currency === 'crystals';
    const icon = isCr ? '💎' : '🪙';
    const div = document.createElement('div');
    div.className = 'shop-item';
    const btn = document.createElement('button');
    btn.className = 'shop-buy-btn';

    if (dep) {
      const leftSec = Math.max(0, Math.ceil((dep.endTs - now) / 1000));
      if (leftSec === 0) {
        btn.style.background = '#16a34a';
        btn.innerText = 'Забрать!';
        btn.addEventListener('click', () => {
          if (isCr) state.spaceCrystals = (state.spaceCrystals || 0) + dep.payout;
          else state.coins += dep.payout;
          delete state.bankDeposits[plan.id];
          addPassXp(20);
          playSound(450, 960, 0.25);
          triggerHaptic('notification', 'success');
          updateUI();
          renderBank();
        });
      } else {
        const h = Math.floor(leftSec / 3600);
        const m = Math.floor((leftSec % 3600) / 60);
        btn.disabled = true;
        btn.innerText = `⏳ ${h}ч ${m}м`;
      }
      div.innerHTML = `
        <div>
          <div style="font-weight:800;font-size:13px;">${plan.title} (+${Math.round(plan.rate * 100)}%)</div>
          <div style="font-size:11px;color:#4ade80;">К выплате: <b>${dep.payout.toLocaleString()} ${icon}</b></div>
        </div>
      `;
    } else {
      const bal = isCr ? (state.spaceCrystals || 0) : Math.floor(state.coins);
      const stake = Math.floor(bal * plan.share);
      const minStake = isCr ? 20 : 500;
      const payout = Math.ceil(stake * (1 + plan.rate));

      btn.disabled = stake < minStake;
      btn.style.background = '#0d9488';
      btn.innerText = stake >= minStake ? `Вложить ${stake.toLocaleString()} ${icon}` : `Мин. ${minStake} ${icon}`;
      btn.addEventListener('click', () => {
        if (stake < minStake) return;
        if (isCr) state.spaceCrystals -= stake;
        else state.coins -= stake;
        state.bankDeposits[plan.id] = { payout, endTs: Date.now() + plan.durationSec * 1000 };
        playSound(380, 740, 0.18);
        updateUI();
        renderBank();
      });
      div.innerHTML = `
        <div>
          <div style="font-weight:800;font-size:13px;">${plan.title} <span style="color:#38bdf8;">+${Math.round(plan.rate * 100)}%</span></div>
          <div style="font-size:11px;color:#94a3b8;">Вклад 50% баланса → получите ~${payout.toLocaleString()} ${icon}</div>
        </div>
      `;
    }
    div.appendChild(btn);
    list.appendChild(div);
  });
}

document.getElementById('btnOpenBank')?.addEventListener('click', () => {
  document.getElementById('moreHubModal')?.classList.remove('open');
  renderBank();
  document.getElementById('bankModal').classList.add('open');
});
document.getElementById('btnCloseBank')?.addEventListener('click', () => {
  document.getElementById('bankModal').classList.remove('open');
});

// ============================================================================
// 🎖️ #6. КОСМО-БАТЛ ПАСС (30 УРОВНЕЙ, СКИП ЗА 50 💎, VIP ЗА 1000 💎)
// ============================================================================
function addPassXp(amount) {
  if (!state.pass) state.pass = { xp: 0, vip: false, claimedFree: new Array(), claimedVip: new Array() };
  state.pass.xp = Math.min(3000, (state.pass.xp || 0) + amount);
}

function getPassLevel() {
  const xp = (state.pass && state.pass.xp) || 0;
  return Math.min(30, Math.floor(xp / 100) + 1);
}

function getPassReward(lvl, isVip) {
  const scale = Math.pow(1.2, state.level - 1) * getGoldMultiplier();
  if (isVip) {
    if (lvl === 30) return { label: '👑 500 💎 + Мега-Куш', coins: Math.round(15000 * scale), crystals: 500 };
    return lvl % 3 === 0
      ? { label: '💎 +' + (25 + lvl * 2) + ' кристаллов', coins: 0, crystals: 25 + lvl * 2 }
      : { label: '🪙 +' + Math.round(800 * lvl * 0.4 * scale).toLocaleString() + ' монет', coins: Math.round(800 * lvl * 0.4 * scale), crystals: 0 };
  }
  return lvl % 5 === 0
    ? { label: '💎 +' + (10 + lvl) + ' кристаллов', coins: 0, crystals: 10 + lvl }
    : { label: '🪙 +' + Math.round(300 * lvl * 0.35 * scale).toLocaleString() + ' монет', coins: Math.round(300 * lvl * 0.35 * scale), crystals: 0 };
}

function renderBattlePass() {
  if (!state.pass) state.pass = { xp: 0, vip: false, claimedFree: new Array(), claimedVip: new Array() };
  const curLvl = getPassLevel();
  const xpInLvl = (state.pass.xp || 0) % 100;

  document.getElementById('passLvlHud').innerText = curLvl;
  document.getElementById('passXpHud').innerText = curLvl >= 30 ? 'MAX' : (xpInLvl + ' / 100');
  document.getElementById('passXpFill').style.width = (curLvl >= 30 ? 100 : xpInLvl) + '%';
  document.getElementById('passCrHud').innerText = (state.spaceCrystals || 0).toLocaleString();

  const skipBtn = document.getElementById('btnPassSkipLvl');
  skipBtn.disabled = curLvl >= 30 || (state.spaceCrystals || 0) < 50;

  const vipBtn = document.getElementById('btnPassBuyVip');
  if (state.pass.vip) {
    vipBtn.disabled = true;
    vipBtn.innerText = '👑 VIP АКТИВЕН ✓';
  } else {
    vipBtn.disabled = (state.spaceCrystals || 0) < 1000;
    vipBtn.innerText = '👑 VIP Пасс (1000 💎)';
  }

  const list = document.getElementById('passList');
  list.innerHTML = '';

  for (let lvl = 1; lvl <= 30; lvl++) {
    const unlocked = curLvl >= lvl;
    const freeDone = state.pass.claimedFree.includes(lvl);
    const vipDone = state.pass.claimedVip.includes(lvl);
    const freeRew = getPassReward(lvl, false);
    const vipRew = getPassReward(lvl, true);

    const row = document.createElement('div');
    row.className = 'shop-item ' + (unlocked ? 'owned' : 'locked');
    row.style.flexDirection = 'column';
    row.style.alignItems = 'stretch';
    row.style.gap = '6px';

    row.innerHTML =
      '<div style="display:flex;justify-content:space-between;font-weight:800;font-size:12px;">' +
        '<span>Уровень ' + lvl + (lvl === 30 ? ' 👑' : '') + '</span>' +
        '<span style="color:#94a3b8;">' + (unlocked ? 'Открыт' : '🔒 Закрыт') + '</span>' +
      '</div>' +
      '<div style="display:flex;gap:6px;">' +
        '<button class="shop-buy-btn" id="passFree_' + lvl + '" style="flex:1;font-size:11px;background:' + (freeDone ? '#16a34a' : '#2563eb') + ';" ' + ((!unlocked || freeDone) ? 'disabled' : '') + '>' +
          (freeDone ? '✓ Забрано' : 'Бесплатно: ' + freeRew.label) +
        '</button>' +
        '<button class="shop-buy-btn" id="passVip_' + lvl + '" style="flex:1;font-size:11px;background:' + (vipDone ? '#16a34a' : '#b45309') + ';" ' + ((!unlocked || !state.pass.vip || vipDone) ? 'disabled' : '') + '>' +
          (vipDone ? '✓ VIP Забрано' : '👑 VIP: ' + vipRew.label) +
        '</button>' +
      '</div>';
    list.appendChild(row);

    document.getElementById('passFree_' + lvl)?.addEventListener('click', () => {
      state.pass.claimedFree.push(lvl);
      state.coins += freeRew.coins;
      state.spaceCrystals = (state.spaceCrystals || 0) + freeRew.crystals;
      playSound(460, 980, 0.2);
      updateUI();
      renderBattlePass();
    });
    document.getElementById('passVip_' + lvl)?.addEventListener('click', () => {
      state.pass.claimedVip.push(lvl);
      state.coins += vipRew.coins;
      state.spaceCrystals = (state.spaceCrystals || 0) + vipRew.crystals;
      playSound(520, 1120, 0.25);
      updateUI();
      renderBattlePass();
    });
  }
}

document.getElementById('btnPassSkipLvl')?.addEventListener('click', () => {
  if (getPassLevel() < 30 && (state.spaceCrystals || 0) >= 50) {
    state.spaceCrystals -= 50;
    addPassXp(100);
    playSound(450, 950, 0.2);
    updateUI();
    renderBattlePass();
  }
});
document.getElementById('btnPassBuyVip')?.addEventListener('click', () => {
  if ((!state.pass || !state.pass.vip) && (state.spaceCrystals || 0) >= 1000) {
    state.spaceCrystals -= 1000;
    state.pass.vip = true;
    playSound(500, 1150, 0.35);
    triggerHaptic('notification', 'success');
    updateUI();
    renderBattlePass();
  }
});
document.getElementById('btnOpenPass')?.addEventListener('click', () => {
  document.getElementById('moreHubModal')?.classList.remove('open');
  renderBattlePass();
  document.getElementById('passModal').classList.add('open');
});
document.getElementById('btnClosePass')?.addEventListener('click', () => {
  document.getElementById('passModal').classList.remove('open');
});

// ============================================================================
// 🎨 #8. МАСТЕРСКАЯ АУР И КАСТОМИЗАЦИЯ
// ============================================================================
const HERO_SKINS = [
  { id: 'aura-neon',   name: 'Неоновый Импульс',   cost: 120, icon: '💠' },
  { id: 'aura-plasma', name: 'Плазменный Шторм',  cost: 220, icon: '🔮' },
  { id: 'aura-solar',  name: 'Солнечная Корона',   cost: 350, icon: '☀️' },
  { id: 'aura-void',   name: 'Изумрудная Бездна',  cost: 500, icon: '🧪' }
];

function applyEquippedAura() {
  document.body.classList.remove('aura-neon', 'aura-plasma', 'aura-solar', 'aura-void');
  if (state.equippedSkin) document.body.classList.add(state.equippedSkin);
}

function renderSkinsWorkshop() {
  if (!state.ownedSkins) state.ownedSkins = new Array();
  document.getElementById('skinsCrHud').innerText = (state.spaceCrystals || 0).toLocaleString();
  const list = document.getElementById('skinsList');
  list.innerHTML = '';

  HERO_SKINS.forEach(sk => {
    const owned = state.ownedSkins.includes(sk.id);
    const active = state.equippedSkin === sk.id;
    const div = document.createElement('div');
    div.className = 'shop-item ' + (active ? 'owned' : '');
    const btn = document.createElement('button');
    btn.className = 'shop-buy-btn';

    if (active) {
      btn.style.background = '#16a34a';
      btn.innerText = 'Надето ✓';
      btn.addEventListener('click', () => { state.equippedSkin = ''; applyEquippedAura(); renderSkinsWorkshop(); });
    } else if (owned) {
      btn.style.background = '#0284c7';
      btn.innerText = 'Надеть';
      btn.addEventListener('click', () => { state.equippedSkin = sk.id; applyEquippedAura(); renderSkinsWorkshop(); });
    } else {
      btn.disabled = (state.spaceCrystals || 0) < sk.cost;
      btn.innerText = sk.cost + ' 💎';
      btn.addEventListener('click', () => {
        if ((state.spaceCrystals || 0) >= sk.cost) {
          state.spaceCrystals -= sk.cost;
          state.ownedSkins.push(sk.id);
          state.equippedSkin = sk.id;
          applyEquippedAura();
          playSound(480, 1020, 0.25);
          updateUI();
          renderSkinsWorkshop();
        }
      });
    }

    div.innerHTML =
      '<div style="display:flex;align-items:center;gap:10px;">' +
        '<div style="font-size:32px;">' + sk.icon + '</div>' +
        '<div>' +
          '<div style="font-weight:800;font-size:13px;">' + sk.name + '</div>' +
          '<div style="font-size:11px;color:#4ade80;">Пассивно: +5% ко всем монетам 🪙</div>' +
        '</div>' +
      '</div>';
    div.appendChild(btn);
    list.appendChild(div);
  });
}

document.getElementById('btnOpenSkins')?.addEventListener('click', () => {
  document.getElementById('moreHubModal')?.classList.remove('open');
  renderSkinsWorkshop();
  document.getElementById('skinsModal').classList.add('open');
});
document.getElementById('btnCloseSkins')?.addEventListener('click', () => {
  document.getElementById('skinsModal').classList.remove('open');
});
applyEquippedAura();

// ============================================================================
// 🔐 #10. ЕЖЕДНЕВНЫЙ 4-ЗНАЧНЫЙ СЕКРЕТНЫЙ ШИФР (ЦИФРЫ СПРЯТАНЫ В ИГРЕ И МИНИ-ИГРАХ)
// ============================================================================
function getDailySecretCode() {
  const d = new Date();
  const seed = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
  const codeNum = ((seed * 9301 + 49297) % 9000) + 1000;
  return String(codeNum);
}

function injectHiddenCipherClues() {
  const code = getDailySecretCode();
  const targets = [
    { el: document.getElementById('heroTitle'), num: 1, ch: code.charAt(0) },
    { el: document.querySelector('#shopModal .modal-title'), num: 2, ch: code.charAt(1) },
    { el: document.querySelector('#flightModal .modal-title'), num: 3, ch: code.charAt(2) },
    { el: document.querySelector('#jumpModal .modal-title'), num: 4, ch: code.charAt(3) }
  ];
  targets.forEach(item => {
    if (item.el && !item.el.querySelector('.cipher-clue-badge')) {
      const span = document.createElement('span');
      span.className = 'cipher-clue-badge';
      span.textContent = '[№' + item.num + ':' + item.ch + ']';
      item.el.appendChild(span);
    }
  });
}

function renderCipherModal() {
  injectHiddenCipherClues();
  const todayKey = new Date().toDateString();
  if (!state.cipher || state.cipher.day !== todayKey) {
    state.cipher = { day: todayKey, tries: 0, solved: false, log: new Array() };
  }
  document.getElementById('cipherTriesHud').innerText = state.cipher.tries;
  document.getElementById('btnCheckCipher').disabled = state.cipher.solved;
  document.getElementById('cipherHistory').innerHTML = state.cipher.log.map(line => '<div>' + line + '</div>').join('');
}

document.getElementById('btnCheckCipher')?.addEventListener('click', () => {
  const input = document.getElementById('cipherInput');
  const guess = (input.value || '').trim();
  if (!/^\d{4}$/.test(guess)) return;

  renderCipherModal();
  if (state.cipher.solved) return;

  const secret = getDailySecretCode();
  state.cipher.tries += 1;

  if (guess === secret) {
    state.cipher.solved = true;
    const bonusCr = Math.max(15, 70 - (state.cipher.tries - 1) * 10);
    state.spaceCrystals = (state.spaceCrystals || 0) + bonusCr;
    state.cipher.log.unshift('✅ <b>' + guess + '</b> — ВЕРНО! Награда: <b style="color:#4ade80;">+' + bonusCr + ' 💎</b> (попыток: ' + state.cipher.tries + ')');
    addPassXp(40);
    playSound(500, 1180, 0.35);
    triggerHaptic('notification', 'success');
  } else {
    let exact = 0;
    for (let i = 0; i < 4; i++) if (guess.charAt(i) === secret.charAt(i)) exact++;
    state.cipher.log.unshift('❌ <b>' + guess + '</b> — угадано на своих местах: <b>' + exact + ' из 4</b>');
    playSound(240, 140, 0.18);
  }
  input.value = '';
  updateUI();
  renderCipherModal();
});

document.getElementById('btnOpenCipher')?.addEventListener('click', () => {
  document.getElementById('moreHubModal')?.classList.remove('open');
  renderCipherModal();
  document.getElementById('cipherModal').classList.add('open');
});
document.getElementById('btnCloseCipher')?.addEventListener('click', () => {
  document.getElementById('cipherModal').classList.remove('open');
});
injectHiddenCipherClues();

// ============================================================================
// 🔥 #4. РЕАКТОРНЫЙ ОВЕРДРАЙВ (УЛЬТА РАЗ В 200 КЛИКОВ)
// ============================================================================
let overdriveActiveUntil = 0;

function updateOverdriveUI() {
  const btn = document.getElementById('btnOverdriveUlt');
  if (!btn) return;
  const now = Date.now();
  if (now < overdriveActiveUntil) {
    const left = ((overdriveActiveUntil - now) / 1000).toFixed(1);
    btn.disabled = true;
    btn.style.background = 'linear-gradient(90deg, #dc2626, #f59e0b)';
    btn.innerText = '🔥' + left + 'с';
    return;
  }
  const charge = Math.min(200, Number(state.ultCharge || 0));
  if (charge >= 200) {
    btn.disabled = false;
    btn.style.background = 'linear-gradient(90deg, #f59e0b, #ec4899)';
    btn.innerText = '⚡УЛЬТА!';
  } else {
    btn.disabled = true;
    btn.style.background = '#334155';
    btn.innerText = '🔥' + charge + '/200';
  }
}

function chargeOverdriveTap() {
  if (Date.now() < overdriveActiveUntil) return;
  state.ultCharge = Math.min(200, (state.ultCharge || 0) + 1);
  updateOverdriveUI();
}

document.getElementById('btnOverdriveUlt')?.addEventListener('click', () => {
  if ((state.ultCharge || 0) < 200 || Date.now() < overdriveActiveUntil) return;
  state.ultCharge = 0;
  overdriveActiveUntil = Date.now() + 3000;
  wormholeNoRegenUntil = Math.max(wormholeNoRegenUntil, overdriveActiveUntil);
  playSound(450, 1180, 0.35);
  triggerHaptic('notification', 'success');
  showFloatingText('🔥 ОВЕРДРАЙВ 3 СЕК: 100% КРИТЫ!', window.innerWidth / 2 - 120, window.innerHeight * 0.34, true);
  updateOverdriveUI();
});
setInterval(updateOverdriveUI, 200);

// ============================================================================
// 💠 #8. КОСМИЧЕСКИЕ РЕЛИКВИИ БОССОВ (10, 20, 30, 40, 50 УР.)
// ============================================================================
const BOSS_RELICS = [
  { id: 'relic_vamp',   bossLvl: 10, icon: '🩸', name: 'Хроно-Вампир',       desc: 'Каждый крит по Боссу добавляет +0.35с к таймеру боя' },
  { id: 'relic_magnet', bossLvl: 20, icon: '🧲', name: 'Авто-Конденсатор',   desc: 'Автоматически собирает появляющиеся мешки и молнии через 1.2с' },
  { id: 'relic_chest',  bossLvl: 30, icon: '👑', name: 'Королевский Ключ',   desc: '+30% монет из подарков за прохождение уровней' },
  { id: 'relic_xp',     bossLvl: 40, icon: '🎖️', name: 'Орден Штаба',        desc: '+50% очков опыта в Космо-Пасс за все действия' },
  { id: 'relic_nova',   bossLvl: 50, icon: '🌟', name: 'Сердце Сверхновой',  desc: '+25% к базовой силе удара навсегда' }
];

function tryDropBossRelic(defeatedLevel) {
  const relic = BOSS_RELICS.find(r => r.bossLvl === defeatedLevel);
  if (!relic) return;
  if (!Array.isArray(state.ownedRelics)) state.ownedRelics = new Array();
  if (!state.ownedRelics.includes(relic.id)) {
    state.ownedRelics.push(relic.id);
    showFloatingText('💠 ПОЛУЧЕНА РЕЛИКВИЯ: ' + relic.name + '!', window.innerWidth / 2 - 125, window.innerHeight * 0.28, true);
  }
}

function renderRelicsModal() {
  const owned = state.ownedRelics || new Array();
  const list = document.getElementById('relicsList');
  list.innerHTML = '';
  BOSS_RELICS.forEach(r => {
    const has = owned.includes(r.id);
    const div = document.createElement('div');
    div.className = 'shop-item ' + (has ? 'owned' : 'locked');
    div.innerHTML =
      '<div style="display:flex;align-items:center;gap:10px;">' +
        '<div style="font-size:32px;">' + r.icon + '</div>' +
        '<div>' +
          '<div style="font-weight:800;font-size:13px;">' + r.name + ' (Босс ' + r.bossLvl + ' ур.)</div>' +
          '<div style="font-size:11px;color:#cbd5e1;">' + r.desc + '</div>' +
        '</div>' +
      '</div>' +
      '<b style="color:' + (has ? '#4ade80' : '#94a3b8') + ';">' + (has ? 'Активно ✓' : '🔒') + '</b>';
    list.appendChild(div);
  });
}

document.getElementById('btnOpenRelics')?.addEventListener('click', () => {
  document.getElementById('moreHubModal')?.classList.remove('open');
  renderRelicsModal();
  document.getElementById('relicsModal').classList.add('open');
});
document.getElementById('btnCloseRelics')?.addEventListener('click', () => {
  document.getElementById('relicsModal').classList.remove('open');
});

// ============================================================================
// 🕶️ #2. ЧЁРНЫЙ РЫНОК КОНТРАБАНДИСТОВ (ОБНОВЛЕНИЕ РАЗ В 4 ЧАСА)
// ============================================================================
function ensureBlackMarket() {
  const slot = Math.floor(Date.now() / (4 * 3600 * 1000));
  if (!state.bm || state.bm.slot !== slot) {
    state.bm = { slot: slot, bought: new Array() };
  }
}

function renderBlackMarket() {
  ensureBlackMarket();
  document.getElementById('bmCrHud').innerText = (state.spaceCrystals || 0).toLocaleString();
  const nextReset = (state.bm.slot + 1) * 4 * 3600 * 1000;
  const leftSec = Math.max(0, Math.floor((nextReset - Date.now()) / 1000));
  const h = String(Math.floor(leftSec / 3600)).padStart(2, '0');
  const m = String(Math.floor((leftSec % 3600) / 60)).padStart(2, '0');
  const s = String(leftSec % 60).padStart(2, '0');
  document.getElementById('bmTimerHud').innerText = h + ':' + m + ':' + s;

  const coinPack = Math.round(600 * Math.pow(1.22, state.level - 1) * getGoldMultiplier());
  const offers = [
    { id: 'bm1', icon: '⚡', title: 'Контрабандный Турбо x3 (45с)', costCr: 12, run: () => {
      turboMultiplier = 3;
      document.body.classList.add('turbo-mode');
      clearTimeout(turboTimeout);
      turboTimeout = setTimeout(() => { turboMultiplier = 1; document.body.classList.remove('turbo-mode'); updateUI(); }, 45000);
    }},
    { id: 'bm2', icon: '💰', title: 'Сейф с монетами: +' + coinPack.toLocaleString() + ' 🪙', costCr: 18, run: () => {
      state.coins += coinPack;
    }},
    { id: 'bm3', icon: '🎖️', title: 'Секретный жетон Космо-Пасса (+100 XP)', costCr: 30, run: () => {
      addPassXp(100);
    }}
  ];

  const list = document.getElementById('blackMarketList');
  list.innerHTML = '';
  offers.forEach(of => {
    const done = state.bm.bought.includes(of.id);
    const div = document.createElement('div');
    div.className = 'shop-item ' + (done ? 'owned' : '');
    const btn = document.createElement('button');
    btn.className = 'shop-buy-btn';
    if (done) {
      btn.disabled = true;
      btn.style.background = '#16a34a';
      btn.innerText = 'Куплено ✓';
    } else {
      btn.disabled = (state.spaceCrystals || 0) < of.costCr;
      btn.innerText = of.costCr + ' 💎';
      btn.addEventListener('click', () => {
        if ((state.spaceCrystals || 0) >= of.costCr) {
          state.spaceCrystals -= of.costCr;
          state.bm.bought.push(of.id);
          of.run();
          playSound(480, 1020, 0.25);
          updateUI();
          renderBlackMarket();
        }
      });
    }
    div.innerHTML =
      '<div style="display:flex;align-items:center;gap:10px;">' +
        '<div style="font-size:30px;">' + of.icon + '</div>' +
        '<div style="font-weight:800;font-size:13px;">' + of.title + '</div>' +
      '</div>';
    div.appendChild(btn);
    list.appendChild(div);
  });
}

document.getElementById('btnOpenBlackMarket')?.addEventListener('click', () => {
  document.getElementById('moreHubModal')?.classList.remove('open');
  renderBlackMarket();
  document.getElementById('blackMarketModal').classList.add('open');
});
document.getElementById('btnCloseBlackMarket')?.addEventListener('click', () => {
  document.getElementById('blackMarketModal').classList.remove('open');
});

// ============================================================================
// 📅 #6. ЕЖЕДНЕВНЫЙ СТРИК ВХОДОВ (7 ДНЕЙ ПОДРЯД)
// ============================================================================
const STREAK_REWARDS = [
  { day: 1, coinsMult: 15,  crystals: 5,  label: 'Стартовый паёк' },
  { day: 2, coinsMult: 25,  crystals: 10, label: 'Топливо реактора' },
  { day: 3, coinsMult: 40,  crystals: 15, label: 'Редкие кристаллы' },
  { day: 4, coinsMult: 60,  crystals: 20, label: 'Премия штаба' },
  { day: 5, coinsMult: 85,  crystals: 30, label: 'Золотой запас' },
  { day: 6, coinsMult: 110, crystals: 40, label: 'Капитанский бонус' },
  { day: 7, coinsMult: 180, crystals: 75, label: '👑 СУПЕР-СУНДУК 7 ДНЯ' }
];

function getTodayStr() {
  const d = new Date();
  return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
}

function renderStreakModal() {
  if (!state.streak) state.streak = { count: 1, lastClaimDay: '' };
  const today = getTodayStr();
  const claimedToday = state.streak.lastClaimDay === today;
  const curDay = Math.min(7, Math.max(1, state.streak.count || 1));
  const displayDay = claimedToday ? (curDay === 1 ? 7 : curDay - 1) : curDay;

  document.getElementById('streakDayHud').innerText = displayDay;
  const list = document.getElementById('streakList');
  list.innerHTML = '';

  STREAK_REWARDS.forEach(item => {
    const isCurrent = !claimedToday && item.day === curDay;
    const isPast = claimedToday ? item.day <= displayDay : item.day < curDay;
    const coins = Math.round(45 * Math.pow(1.22, state.level - 1) * item.coinsMult * getGoldMultiplier());

    const div = document.createElement('div');
    div.className = 'shop-item ' + (isPast ? 'owned' : (isCurrent ? '' : 'locked'));
    const btn = document.createElement('button');
    btn.className = 'shop-buy-btn';

    if (isPast) {
      btn.disabled = true;
      btn.style.background = '#16a34a';
      btn.innerText = 'Забрано ✓';
    } else if (isCurrent && !claimedToday) {
      btn.style.background = '#f59e0b';
      btn.innerText = 'Забрать!';
      btn.addEventListener('click', () => {
        state.streak.lastClaimDay = today;
        state.streak.count = curDay >= 7 ? 1 : curDay + 1;
        state.coins += coins;
        state.spaceCrystals = (state.spaceCrystals || 0) + item.crystals;
        addPassXp(30);
        playSound(480, 1050, 0.3);
        triggerHaptic('notification', 'success');
        updateUI();
        renderStreakModal();
      });
    } else {
      btn.disabled = true;
      btn.innerText = 'День ' + item.day;
    }

    div.innerHTML =
      '<div>' +
        '<div style="font-weight:800;font-size:13px;">День ' + item.day + ': ' + item.label + '</div>' +
        '<div style="font-size:11px;color:#fbbf24;">+' + coins.toLocaleString() + ' 🪙 и +' + item.crystals + ' 💎</div>' +
      '</div>';
    div.appendChild(btn);
    list.appendChild(div);
  });
}

document.getElementById('btnOpenStreak')?.addEventListener('click', () => {
  document.getElementById('moreHubModal')?.classList.remove('open');
  renderStreakModal();
  document.getElementById('streakModal').classList.add('open');
});
document.getElementById('btnCloseStreak')?.addEventListener('click', () => {
  document.getElementById('streakModal').classList.remove('open');
});

// ============================================================================
// ⏳ #3. КАПСУЛЫ ВРЕМЕНИ (24Ч = x1.5, 72Ч = x2.0)
// ============================================================================
const CAPSULE_PLANS = [
  { id: 'cap_c24', title: 'Капсула Монет (24 ч)',    cur: 'coins',    sec: 24 * 3600, mult: 1.5 },
  { id: 'cap_c72', title: 'Капсула Монет (72 ч)',    cur: 'coins',    sec: 72 * 3600, mult: 2.0 },
  { id: 'cap_d24', title: 'Капсула Кристаллов (24ч)',cur: 'crystals', sec: 24 * 3600, mult: 1.5 },
  { id: 'cap_d72', title: 'Капсула Кристаллов (72ч)',cur: 'crystals', sec: 72 * 3600, mult: 2.0 }
];

function renderCapsules() {
  if (!state.capsules) state.capsules = {};
  const list = document.getElementById('capsuleList');
  list.innerHTML = '';
  const now = Date.now();

  CAPSULE_PLANS.forEach(pl => {
    const cap = state.capsules[pl.id];
    const isCr = pl.cur === 'crystals';
    const ic = isCr ? '💎' : '🪙';
    const div = document.createElement('div');
    div.className = 'shop-item';

    if (cap) {
      const left = Math.max(0, Math.ceil((cap.endTs - now) / 1000));
      const winSum = Math.round(cap.stake * pl.mult);
      if (left === 0) {
        div.innerHTML = '<div><b>' + pl.title + '</b><div style="font-size:11px;color:#4ade80;">Готово! Выплата: ' + winSum.toLocaleString() + ' ' + ic + '</div></div>';
        const b = document.createElement('button');
        b.className = 'shop-buy-btn';
        b.style.background = '#16a34a';
        b.innerText = 'Открыть!';
        b.onclick = () => {
          if (isCr) state.spaceCrystals = (state.spaceCrystals || 0) + winSum;
          else state.coins += winSum;
          delete state.capsules[pl.id];
          playSound(480, 1020, 0.25);
          updateUI();
          renderCapsules();
        };
        div.appendChild(b);
      } else {
        const hrs = Math.floor(left / 3600);
        const mins = Math.floor((left % 3600) / 60);
        div.innerHTML = '<div><b>' + pl.title + '</b><div style="font-size:11px;color:#38bdf8;">Осталось ' + hrs + 'ч ' + mins + 'м • Приз: ' + winSum.toLocaleString() + ' ' + ic + '</div></div>';
        const earlyBtn = document.createElement('button');
        earlyBtn.className = 'shop-buy-btn';
        earlyBtn.style.background = '#475569';
        earlyBtn.innerText = 'Вскрыть (' + cap.stake.toLocaleString() + ic + ')';
        earlyBtn.onclick = () => {
          if (isCr) state.spaceCrystals = (state.spaceCrystals || 0) + cap.stake;
          else state.coins += cap.stake;
          delete state.capsules[pl.id];
          updateUI();
          renderCapsules();
        };
        div.appendChild(earlyBtn);
      }
    } else {
      const bal = isCr ? (state.spaceCrystals || 0) : Math.floor(state.coins);
      const stake = Math.floor(bal * 0.5);
      const minSt = isCr ? 30 : 1000;
      div.innerHTML = '<div><b>' + pl.title + ' (x' + pl.mult + ')</b><div style="font-size:11px;color:#94a3b8;">Вклад 50%: ' + stake.toLocaleString() + ' ' + ic + ' → ' + Math.round(stake * pl.mult).toLocaleString() + ' ' + ic + '</div></div>';
      const b = document.createElement('button');
      b.className = 'shop-buy-btn';
      b.disabled = stake < minSt;
      b.innerText = stake >= minSt ? 'Запечатать' : ('Мин. ' + minSt + ic);
      b.onclick = () => {
        if (isCr) state.spaceCrystals -= stake;
        else state.coins -= stake;
        state.capsules[pl.id] = { stake: stake, endTs: Date.now() + pl.sec * 1000 };
        playSound(400, 800, 0.2);
        updateUI();
        renderCapsules();
      };
      div.appendChild(b);
    }
    list.appendChild(div);
  });
}

document.getElementById('btnOpenCapsule')?.addEventListener('click', () => {
  document.getElementById('moreHubModal')?.classList.remove('open');
  renderCapsules();
  document.getElementById('capsuleModal').classList.add('open');
});
document.getElementById('btnCloseCapsule')?.addEventListener('click', () => {
  document.getElementById('capsuleModal').classList.remove('open');
});

// ============================================================================
// 🧬 #4. ДРЕВО ТЕХНОЛОГИЙ ШТАБА (НАУКА)
// ============================================================================
const TECH_NODES = [
  { id: 't_claw', title: 'Нано-Заточка Когтей', desc: '-5% к цене улучшения когтей за уровень (макс. 5)', max: 5 },
  { id: 't_exp',  title: 'Гипер-Двигатели Петов', desc: '-6% к длительности экспедиций за уровень (макс. 5)', max: 5 },
  { id: 't_gift', title: 'Квантовый Сканер',     desc: '+10% к награде подарков уровня за уровень (макс. 5)', max: 5 }
];

function renderTechTree() {
  if (!state.tech) state.tech = {};
  const pts = Number(state.sciencePts || 0);
  document.getElementById('sciencePtsHud').innerText = pts;
  const list = document.getElementById('techList');
  list.innerHTML = '';

  TECH_NODES.forEach(node => {
    const lvl = state.tech[node.id] || 0;
    const cost = lvl + 1;
    const div = document.createElement('div');
    div.className = 'shop-item ' + (lvl >= node.max ? 'owned' : '');
    div.innerHTML = '<div><b>' + node.title + ' (' + lvl + '/' + node.max + ')</b><div style="font-size:11px;color:#94a3b8;">' + node.desc + '</div></div>';
    const b = document.createElement('button');
    b.className = 'shop-buy-btn';
    if (lvl >= node.max) {
      b.disabled = true;
      b.style.background = '#16a34a';
      b.innerText = 'MAX ✓';
    } else {
      b.disabled = pts < cost;
      b.innerText = cost + ' 🧪';
      b.onclick = () => {
        if ((state.sciencePts || 0) >= cost) {
          state.sciencePts -= cost;
          state.tech[node.id] = lvl + 1;
          playSound(460, 960, 0.2);
          updateUI();
          renderTechTree();
        }
      };
    }
    div.appendChild(b);
    list.appendChild(div);
  });
}

document.getElementById('btnOpenTech')?.addEventListener('click', () => {
  document.getElementById('moreHubModal')?.classList.remove('open');
  renderTechTree();
  document.getElementById('techModal').classList.add('open');
});
document.getElementById('btnCloseTech')?.addEventListener('click', () => {
  document.getElementById('techModal').classList.remove('open');
});

// ============================================================================
// 🎟️ #5. ОРБИТАЛЬНАЯ ЛОТЕРЕЯ (ЕЖЕЧАСНЫЙ РОЗЫГРЫШ)
// ============================================================================
function renderLottery() {
  const hourSlot = Math.floor(Date.now() / 3600000);
  const nextMs = (hourSlot + 1) * 3600000 - Date.now();
  const mm = String(Math.floor(nextMs / 60000)).padStart(2, '0');
  const ss = String(Math.floor((nextMs % 60000) / 1000)).padStart(2, '0');
  document.getElementById('lottoTimerHud').innerText = mm + ':' + ss;

  const box = document.getElementById('lotteryBox');
  const ticketCost = Math.max(150, Math.round(250 * Math.pow(1.2, state.level - 1)));
  const myTicket = state.lottoTicket;

  if (myTicket && myTicket.slot < hourSlot) {
    // Розыгрыш прошёл! Вычисляем выигрышный номер часа
    const winNum = String(((myTicket.slot * 7919 + 104729) % 900) + 100);
    let matches = 0;
    for (let i = 0; i < 3; i++) if (myTicket.num.charAt(i) === winNum.charAt(i)) matches++;
    const prizeCoins = matches === 3 ? myTicket.cost * 25 : (matches === 2 ? myTicket.cost * 5 : (matches === 1 ? Math.round(myTicket.cost * 1.5) : 0));
    const prizeCr = matches === 3 ? 50 : (matches === 2 ? 10 : 0);

    box.innerHTML =
      '<div class="rebirth-card" style="text-align:center;">' +
        '<div style="font-size:14px;">Выигрышный номер тиража: <b style="color:#fbbf24;font-size:20px;">' + winNum + '</b></div>' +
        '<div style="font-size:13px;margin:6px 0;">Твой билет: <b>' + myTicket.num + '</b> (совпадений: <b>' + matches + ' из 3</b>)</div>' +
        '<div style="font-weight:800;color:#4ade80;margin-bottom:8px;">Приз: +' + prizeCoins.toLocaleString() + ' 🪙' + (prizeCr > 0 ? ' и +' + prizeCr + ' 💎' : '') + '</div>' +
        '<button class="rebirth-btn" id="btnClaimLotto">Забрать результат</button>' +
      '</div>';
    document.getElementById('btnClaimLotto').onclick = () => {
      state.coins += prizeCoins;
      state.spaceCrystals = (state.spaceCrystals || 0) + prizeCr;
      state.lottoTicket = null;
      playSound(460, 960, 0.25);
      updateUI();
      renderLottery();
    };
    return;
  }

  if (myTicket && myTicket.slot === hourSlot) {
    box.innerHTML =
      '<div class="rebirth-card" style="text-align:center;">' +
        '<div style="font-size:34px;">🎟️</div>' +
        '<div style="font-weight:800;font-size:15px;">Твой билет на этот час: <span style="color:#38bdf8;">#' + myTicket.num + '</span></div>' +
        '<div style="font-size:12px;color:#94a3b8;margin-top:4px;">Возвращайся после конца таймера, чтобы проверить выигрыш!</div>' +
      '</div>';
    return;
  }

  box.innerHTML =
    '<div class="rebirth-card" style="text-align:center;">' +
      '<div style="font-size:13px;margin-bottom:8px;">Цена билета: <b style="color:#fbbf24;">' + ticketCost.toLocaleString() + ' 🪙</b></div>' +
      '<button class="rebirth-btn" id="btnBuyLotto" ' + (state.coins < ticketCost ? 'disabled' : '') + '>🎟️ КУПИТЬ СЛУЧАЙНЫЙ БИЛЕТ</button>' +
    '</div>';
  document.getElementById('btnBuyLotto').onclick = () => {
    if (state.coins >= ticketCost) {
      state.coins -= ticketCost;
      const rndNum = String(Math.floor(100 + Math.random() * 900));
      state.lottoTicket = { slot: hourSlot, num: rndNum, cost: ticketCost };
      playSound(450, 880, 0.2);
      updateUI();
      renderLottery();
    }
  };
}

document.getElementById('btnOpenLottery')?.addEventListener('click', () => {
  document.getElementById('moreHubModal')?.classList.remove('open');
  renderLottery();
  document.getElementById('lotteryModal').classList.add('open');
});
document.getElementById('btnCloseLottery')?.addEventListener('click', () => {
  document.getElementById('lotteryModal').classList.remove('open');
});

// ============================================================================
// 📜 #6. КОНТРАКТЫ КОРПОРАЦИЙ (СРОЧНЫЕ ЗАКАЗЫ НА 2 ЧАСА ЗА 💎)
// ============================================================================
function advanceContract(type, amount) {
  if (!state.contract || Date.now() > state.contract.endTs) return;
  if (state.contract.type === type) {
    state.contract.progress = Math.min(state.contract.target, (state.contract.progress || 0) + amount);
  }
}

function renderContracts() {
  const list = document.getElementById('contractsList');
  list.innerHTML = '';
  const now = Date.now();

  if (state.contract && now > state.contract.endTs && state.contract.progress < state.contract.target) {
    state.contract = null;
  }

  if (state.contract) {
    const c = state.contract;
    const done = c.progress >= c.target;
    const leftMin = Math.max(0, Math.ceil((c.endTs - now) / 60000));
    const div = document.createElement('div');
    div.className = 'shop-item ' + (done ? 'owned' : '');
    div.innerHTML = '<div><b>' + c.title + '</b><div style="font-size:11px;color:#38bdf8;">Прогресс: ' + c.progress + ' / ' + c.target + ' • Осталось ' + leftMin + ' мин • Приз: +' + c.crystals + ' 💎</div></div>';
    const b = document.createElement('button');
    b.className = 'shop-buy-btn';
    if (done) {
      b.style.background = '#16a34a';
      b.innerText = 'Забрать +' + c.crystals + ' 💎';
      b.onclick = () => {
        state.spaceCrystals = (state.spaceCrystals || 0) + c.crystals;
        state.contract = null;
        addPassXp(35);
        playSound(480, 1020, 0.25);
        updateUI();
        renderContracts();
      };
    } else {
      b.style.background = '#475569';
      b.innerText = 'Отменить';
      b.onclick = () => { state.contract = null; renderContracts(); };
    }
    div.appendChild(b);
    list.appendChild(div);
    return;
  }

  const offers = [
    { title: 'Корпорация «Вектор»: 400 тапов по реактору', type: 'taps', target: 400, crystals: 25 },
    { title: 'Синдикат «Орион»: 1 200 тапов по реактору',  type: 'taps', target: 1200, crystals: 65 }
  ];
  offers.forEach(of => {
    const div = document.createElement('div');
    div.className = 'shop-item';
    div.innerHTML = '<div><b>' + of.title + '</b><div style="font-size:11px;color:#fbbf24;">Срок: 2 часа • Награда: +' + of.crystals + ' 💎</div></div>';
    const b = document.createElement('button');
    b.className = 'shop-buy-btn';
    b.innerText = 'Взять';
    b.onclick = () => {
      state.contract = { title: of.title, type: of.type, target: of.target, progress: 0, crystals: of.crystals, endTs: Date.now() + 2 * 3600 * 1000 };
      renderContracts();
    };
    div.appendChild(b);
    list.appendChild(div);
  });
}

document.getElementById('btnOpenContracts')?.addEventListener('click', () => {
  document.getElementById('moreHubModal')?.classList.remove('open');
  renderContracts();
  document.getElementById('contractsModal').classList.add('open');
});
document.getElementById('btnCloseContracts')?.addEventListener('click', () => {
  document.getElementById('contractsModal').classList.remove('open');
});

// ============================================================================
// 🔮 #9. КОСМО-ГОРОСКОП (МОДИФИКАТОР ДНЯ)
// ============================================================================
const HORO_SIGNS = [
  { sign: '♈ Знак Марса',   kind: 'power', mult: 1.25, desc: '+25% к силе удара героя на весь день!' },
  { sign: '♉ Знак Тельца',  kind: 'gold',  mult: 1.30, desc: '+30% ко всем монетам 🪙 на весь день!' },
  { sign: '♌ Знак Солнца',  kind: 'power', mult: 1.35, desc: '+35% к силе удара героя на весь день!' },
  { sign: '♓ Знак Небулы',  kind: 'gold',  mult: 1.40, desc: '+40% ко всем монетам 🪙 на весь день!' }
];

function renderHoroscope() {
  const today = getTodayStr();
  const box = document.getElementById('horoscopeBox');
  if (state.horo && state.horo.day === today) {
    box.innerHTML =
      '<div class="rebirth-card" style="text-align:center;">' +
        '<div style="font-size:40px;">🔮</div>' +
        '<div style="font-weight:900;font-size:17px;color:#c084fc;">' + state.horo.sign + '</div>' +
        '<div style="font-size:13px;color:#4ade80;margin-top:6px;">' + state.horo.desc + '</div>' +
      '</div>';
    return;
  }
  box.innerHTML =
    '<div class="rebirth-card" style="text-align:center;">' +
      '<div style="font-size:40px;">✨🔮✨</div>' +
      '<div style="font-size:13px;margin:8px 0;">Узнай свой космический знак на сегодня и получи бафф до полуночи!</div>' +
      '<button class="rebirth-btn" id="btnRollHoro">🔮 УЗНАТЬ ГОРОСКОП ДНЯ</button>' +
    '</div>';
  document.getElementById('btnRollHoro').onclick = () => {
    const pick = HORO_SIGNS[Math.floor(Math.random() * HORO_SIGNS.length)];
    state.horo = { day: today, sign: pick.sign, kind: pick.kind, mult: pick.mult, desc: pick.desc };
    playSound(480, 1050, 0.3);
    updateUI();
    renderHoroscope();
  };
}

document.getElementById('btnOpenHoroscope')?.addEventListener('click', () => {
  document.getElementById('moreHubModal')?.classList.remove('open');
  renderHoroscope();
  document.getElementById('horoscopeModal').classList.add('open');
});
document.getElementById('btnCloseHoroscope')?.addEventListener('click', () => {
  document.getElementById('horoscopeModal').classList.remove('open');
});

// ============================================================================
// 🔨 ОРБИТАЛЬНЫЙ АУКЦИОН (ТЁМНЫЕ ЛОТЫ ПРОТИВ БОТОВ-КАПИТАНОВ)
// ============================================================================
const AUCTION_LOTS = [
  { icon: '📦', name: 'Тёмный Контейнер #404', hint: 'Внутри: от 20 до 65 💎 или крупный куш монет', minBid: 10, maxBot: 35, kind: 'mystery' },
  { icon: '🎖️', name: 'Запечатанный Вексель Штаба', hint: 'Внутри: +200 XP в Космо-Пасс и +15 💎', minBid: 15, maxBot: 45, kind: 'pass' },
  { icon: '🧪', name: 'Капсула Древней Науки', hint: 'Внутри: +2 очка науки 🧪 и бонус монет', minBid: 20, maxBot: 55, kind: 'science' }
];
const AUCTION_BOTS = ['Капитан Вектор', 'Леди Небула', 'Адмирал Рекс', 'Корсар-77', 'Барон Орион'];

let aucState = {
  active: false,
  lot: null,
  currentBid: 0,
  leader: 'Никто',
  isPlayerLeader: false,
  endTs: 0,
  nextBotBidTs: 0,
  timerId: null
};

function startNewAuctionLot() {
  const tpl = AUCTION_LOTS[Math.floor(Math.random() * AUCTION_LOTS.length)];
  aucState = {
    active: true,
    lot: tpl,
    currentBid: tpl.minBid,
    leader: AUCTION_BOTS[Math.floor(Math.random() * AUCTION_BOTS.length)],
    isPlayerLeader: false,
    endTs: Date.now() + 45000,
    nextBotBidTs: Date.now() + 4000 + Math.random() * 5000,
    timerId: aucState.timerId
  };
}

function finishAuctionLot() {
  aucState.active = false;
  const box = document.getElementById('auctionBox');
  if (!box) return;

  if (aucState.isPlayerLeader) {
    let prizeText = '';
    const coinScale = Math.round(1200 * Math.pow(1.22, state.level - 1) * getGoldMultiplier());
    if (aucState.lot.kind === 'mystery') {
      if (Math.random() < 0.65) {
        const crWin = 20 + Math.floor(Math.random() * 46);
        state.spaceCrystals = (state.spaceCrystals || 0) + crWin;
        prizeText = '+' + crWin + ' 💎 из контейнера!';
      } else {
        state.coins += coinScale * 3;
        prizeText = '+' + (coinScale * 3).toLocaleString() + ' 🪙!';
      }
    } else if (aucState.lot.kind === 'pass') {
      addPassXp(200);
      state.spaceCrystals = (state.spaceCrystals || 0) + 15;
      prizeText = '+200 XP Космо-Пасса и +15 💎!';
    } else {
      state.sciencePts = (state.sciencePts || 0) + 2;
      state.coins += coinScale * 2;
      prizeText = '+2 🧪 Науки и +' + (coinScale * 2).toLocaleString() + ' 🪙!';
    }
    playSound(500, 1180, 0.35);
    triggerHaptic('notification', 'success');
    updateUI();
    box.innerHTML =
      '<div class="rebirth-card" style="text-align:center;">' +
        '<div style="font-size:44px;">🏆📦</div>' +
        '<div style="font-weight:900;font-size:16px;color:#4ade80;">ЛОТ ВЫИГРАН ЗА ' + aucState.currentBid + ' 💎!</div>' +
        '<div style="font-size:13px;color:#fbbf24;margin:8px 0;">Награда: <b>' + prizeText + '</b></div>' +
        '<button class="rebirth-btn" id="btnNextAucLot">➡️ Следующий лот</button>' +
      '</div>';
  } else {
    box.innerHTML =
      '<div class="rebirth-card" style="text-align:center;">' +
        '<div style="font-size:40px;">🔨💨</div>' +
        '<div style="font-weight:800;font-size:15px;color:#f87171;">Лот ушёл капитану: ' + aucState.leader + '</div>' +
        '<div style="font-size:12px;color:#94a3b8;margin:6px 0;">Итоговая цена: ' + aucState.currentBid + ' 💎</div>' +
        '<button class="rebirth-btn" id="btnNextAucLot">➡️ Новый лот</button>' +
      '</div>';
  }
  document.getElementById('btnNextAucLot')?.addEventListener('click', () => {
    startNewAuctionLot();
    renderAuctionModal();
  });
}

function renderAuctionModal() {
  const hud = document.getElementById('aucCrHud');
  if (hud) hud.innerText = Math.floor(state.spaceCrystals || 0).toLocaleString();
  const box = document.getElementById('auctionBox');
  if (!box) return;

  if (!aucState.lot) startNewAuctionLot();
  if (!aucState.active) return;

  const now = Date.now();
  // Ход бота-капитана
  if (now >= aucState.nextBotBidTs && aucState.currentBid < aucState.lot.maxBot) {
    if (Math.random() < 0.72) {
      if (aucState.isPlayerLeader) {
        // Возвращаем игроку его перебитую ставку!
        state.spaceCrystals = (state.spaceCrystals || 0) + aucState.currentBid;
        updateUI();
        if (hud) hud.innerText = Math.floor(state.spaceCrystals || 0).toLocaleString();
      }
      aucState.currentBid += 5;
      aucState.leader = AUCTION_BOTS[Math.floor(Math.random() * AUCTION_BOTS.length)];
      aucState.isPlayerLeader = false;
      if (aucState.endTs - now < 5000) aucState.endTs = now + 5000;
      playSound(260, 190, 0.12);
    }
    aucState.nextBotBidTs = now + 4500 + Math.random() * 5500;
  }

  const leftSec = Math.max(0, Math.ceil((aucState.endTs - now) / 1000));
  if (leftSec === 0) {
    finishAuctionLot();
    return;
  }

  const nextBid = aucState.currentBid + 5;
  const canBid = !aucState.isPlayerLeader && (state.spaceCrystals || 0) >= nextBid;

  box.innerHTML =
    '<div class="rebirth-card">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;">' +
        '<span style="font-size:34px;">' + aucState.lot.icon + '</span>' +
        '<span style="font-weight:900;font-size:16px;color:#f87171;">⏱️ ' + leftSec + ' сек</span>' +
      '</div>' +
      '<div style="font-weight:800;font-size:15px;color:#fbbf24;margin-top:4px;">' + aucState.lot.name + '</div>' +
      '<div style="font-size:11px;color:#cbd5e1;margin:4px 0 8px;">' + aucState.lot.hint + '</div>' +
      '<div style="background:rgba(15,23,42,0.8);padding:8px;border-radius:10px;font-size:12px;">' +
        'Текущая ставка: <b style="color:#38bdf8;font-size:15px;">' + aucState.currentBid + ' 💎</b><br>' +
        'Лидер торгов: <b style="color:' + (aucState.isPlayerLeader ? '#4ade80' : '#f87171') + ';">' + (aucState.isPlayerLeader ? 'ТЫ (Ставка принята ✓)' : aucState.leader) + '</b>' +
      '</div>' +
      '<button class="rebirth-btn" id="btnPlaceAucBid" ' + (canBid ? '' : 'disabled') + '>' +
        (aucState.isPlayerLeader ? '⏳ Ждём окончания торгов...' : ('🔨 ПЕРЕБИТЬ СТАВКУ ЗА ' + nextBid + ' 💎')) +
      '</button>' +
    '</div>';

  document.getElementById('btnPlaceAucBid')?.addEventListener('click', () => {
    if (aucState.isPlayerLeader || (state.spaceCrystals || 0) < nextBid) return;
    state.spaceCrystals -= nextBid;
    aucState.currentBid = nextBid;
    aucState.isPlayerLeader = true;
    if (aucState.endTs - Date.now() < 5000) aucState.endTs = Date.now() + 5000;
    playSound(450, 880, 0.18);
    triggerHaptic('impact', 'medium');
    updateUI();
    renderAuctionModal();
  });
}

document.getElementById('btnOpenAuction')?.addEventListener('click', () => {
  document.getElementById('moreHubModal')?.classList.remove('open');
  if (!aucState.active) startNewAuctionLot();
  renderAuctionModal();
  document.getElementById('auctionModal').classList.add('open');
  clearInterval(aucState.timerId);
  aucState.timerId = setInterval(() => {
    if (document.getElementById('auctionModal')?.classList.contains('open')) renderAuctionModal();
  }, 500);
});

document.getElementById('btnCloseAuction')?.addEventListener('click', () => {
  clearInterval(aucState.timerId);
  document.getElementById('auctionModal').classList.remove('open');
});

// ============================================================================
// 🕵️ #46. СЕКРЕТНЫЙ БУНКЕР РАЗРАБОТЧИКА (100 ТАПОВ ПО ВЕРСИИ)
// ============================================================================
let versionTapCount = 0;
let versionTapResetTimer = null;

function applyDevAura() {
  document.body.classList.toggle('aura-dev', Boolean(state.devAuraActive));
}
applyDevAura();

function renderSecretRoom() {
  const box = document.getElementById('secretRoomBox');
  if (!box) return;
  const claimed = Boolean(state.secretRoomClaimed);
  const canWorm = Date.now() - (state.secretWormTs || 0) >= 24 * 3600 * 1000;

  box.innerHTML =
    '<div class="shop-item ' + (claimed ? 'owned' : '') + '">' +
      '<div><b>🎁 Тайник Первооткрывателя</b><div style="font-size:11px;color:#fbbf24;">+150 💎 и +500 XP в Космо-Пасс</div></div>' +
      '<button class="shop-buy-btn" id="btnClaimSecretCache" ' + (claimed ? 'disabled style="background:#16a34a;"' : '') + '>' + (claimed ? 'Забрано ✓' : 'Забрать!') + '</button>' +
    '</div>' +
    '<div class="shop-item ' + (state.devAuraActive ? 'owned' : '') + '">' +
      '<div><b>📟 Аура Создателя (+10% к силе)</b><div style="font-size:11px;color:#4ade80;">Эксклюзивное изумрудное свечение героя</div></div>' +
      '<button class="shop-buy-btn" id="btnToggleDevAura" style="background:#0284c7;">' + (state.devAuraActive ? 'Снять' : 'Надеть') + '</button>' +
    '</div>' +
    '<div class="shop-item">' +
      '<div><b>🌀 Генератор Червоточины</b><div style="font-size:11px;color:#c084fc;">Принудительно вызывает Червоточину (раз в 24ч)</div></div>' +
      '<button class="shop-buy-btn" id="btnSecretWormhole" style="background:#7c3aed;" ' + (canWorm ? '' : 'disabled') + '>' + (canWorm ? 'Вызвать!' : 'КД 24ч') + '</button>' +
    '</div>';

  document.getElementById('btnClaimSecretCache')?.addEventListener('click', () => {
    if (state.secretRoomClaimed) return;
    state.secretRoomClaimed = true;
    state.spaceCrystals = (state.spaceCrystals || 0) + 150;
    addPassXp(500);
    playSound(500, 1180, 0.35);
    triggerHaptic('notification', 'success');
    updateUI();
    renderSecretRoom();
  });

  document.getElementById('btnToggleDevAura')?.addEventListener('click', () => {
    state.devAuraActive = !state.devAuraActive;
    applyDevAura();
    updateUI();
    renderSecretRoom();
  });

  document.getElementById('btnSecretWormhole')?.addEventListener('click', () => {
    if (Date.now() - (state.secretWormTs || 0) < 24 * 3600 * 1000) return;
    state.secretWormTs = Date.now();
    isPaused = false;
    document.getElementById('secretRoomModal').classList.remove('open');
    if (typeof spawnSpaceAnomaly === 'function') spawnSpaceAnomaly(true);
    updateUI();
  });
}

document.getElementById('secretVersionTap')?.addEventListener('click', () => {
  versionTapCount += 1;
  clearTimeout(versionTapResetTimer);
  versionTapResetTimer = setTimeout(() => {
    versionTapCount = 0;
    const lbl = document.getElementById('versionLabelText');
    if (lbl) lbl.innerText = 'v0.0.86 (SUPER BIG UPDATE)';
  }, 2500);

  const lbl = document.getElementById('versionLabelText');
  if (versionTapCount >= 15 && versionTapCount < 100 && lbl) {
    lbl.innerHTML = '<span style="color:#4ade80;">🔓 Взлом защиты: ' + versionTapCount + ' / 100...</span>';
  }
  if (versionTapCount >= 100) {
    versionTapCount = 0;
    if (lbl) lbl.innerText = 'v0.0.86 (SUPER BIG UPDATE)';
    document.getElementById('settingsModal')?.classList.remove('open');
    renderSecretRoom();
    document.getElementById('secretRoomModal').classList.add('open');
    playSound(520, 1200, 0.4);
    triggerHaptic('notification', 'success');
  }
});

document.getElementById('btnCloseSecretRoom')?.addEventListener('click', () => {
  isPaused = false;
  document.getElementById('secretRoomModal').classList.remove('open');
});

// ============================================================================
// 🌙 #49. НОЧНОЙ БАЗАР (РАБОТАЕТ СТРОГО С 00:00 ДО 03:00 НОЧИ)
// ============================================================================
function isNightMarketOpen() {
  if (state.nightForceOpen) return true;
  const h = new Date().getHours();
  return h >= 0 && h < 3;
}

function renderNightMarket() {
  const hud = document.getElementById('nmCrHud');
  if (hud) hud.innerText = Math.floor(state.spaceCrystals || 0).toLocaleString();
  const box = document.getElementById('nightMarketBox');
  if (!box) return;

  if (!isNightMarketOpen()) {
    const now = new Date();
    const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0);
    const diffSec = Math.max(0, Math.floor((midnight - now) / 1000));
    const hh = String(Math.floor(diffSec / 3600)).padStart(2, '0');
    const mm = String(Math.floor((diffSec % 3600) / 60)).padStart(2, '0');
    const ss = String(diffSec % 60).padStart(2, '0');

    box.innerHTML =
      '<div class="rebirth-card" style="text-align:center;border-color:#7c3aed;">' +
        '<div style="font-size:44px;">🌙🔒</div>' +
        '<div style="font-weight:900;font-size:16px;color:#c084fc;">НОЧНОЙ БАЗАР ЗАКРЫТ</div>' +
        '<div style="font-size:12px;color:#cbd5e1;margin:8px 0;">Торговцы выходят из тени строго с <b>00:00 до 03:00</b> ночи!</div>' +
        '<div style="font-size:15px;font-weight:800;color:#fbbf24;">Откроется через: ' + hh + ':' + mm + ':' + ss + '</div>' +
      '</div>';
    return;
  }

  const today = getTodayStr();
  if (!state.nightBought || state.nightBought.day !== today) {
    state.nightBought = { day: today, items: new Array() };
  }

  const lots = [
    { id: 'nm_elixir', icon: '🧪', title: 'Лунный Эликсир (Турбо x3 + 0 регена 60с)', costText: '15 💎', canBuy: (state.spaceCrystals || 0) >= 15, buy: () => {
      state.spaceCrystals -= 15;
      turboMultiplier = 3;
      wormholeNoRegenUntil = Date.now() + 60000;
      document.body.classList.add('turbo-mode');
      clearTimeout(turboTimeout);
      turboTimeout = setTimeout(() => { turboMultiplier = 1; document.body.classList.remove('turbo-mode'); updateUI(); }, 60000);
    }},
    { id: 'nm_cr', icon: '💎', title: 'Ночной Обмен: +10 кристаллов за монеты', costText: '5 000 🪙', canBuy: state.coins >= 5000, buy: () => {
      state.coins -= 5000;
      state.spaceCrystals = (state.spaceCrystals || 0) + 10;
    }},
    { id: 'nm_pass', icon: '🎖️', title: 'Ночной Скип Космо-Пасса (+100 XP, скидка 50%)', costText: '25 💎', canBuy: (state.spaceCrystals || 0) >= 25 && getPassLevel() < 30, buy: () => {
      state.spaceCrystals -= 25;
      addPassXp(100);
    }}
  ];

  box.innerHTML = '<div style="font-size:12px;color:#4ade80;margin-bottom:8px;">🌙 Базар открыт до 03:00! Успей забрать редкие товары:</div>';
  lots.forEach(lot => {
    const done = state.nightBought.items.includes(lot.id);
    const div = document.createElement('div');
    div.className = 'shop-item ' + (done ? 'owned' : '');
    const btn = document.createElement('button');
    btn.className = 'shop-buy-btn';
    if (done) {
      btn.disabled = true;
      btn.style.background = '#16a34a';
      btn.innerText = 'Куплено ✓';
    } else {
      btn.disabled = !lot.canBuy;
      btn.style.background = '#7c3aed';
      btn.innerText = lot.costText;
      btn.onclick = () => {
        if (!lot.canBuy) return;
        lot.buy();
        state.nightBought.items.push(lot.id);
        playSound(480, 1050, 0.25);
        updateUI();
        renderNightMarket();
      };
    }
    div.innerHTML = '<div style="display:flex;align-items:center;gap:10px;"><div style="font-size:30px;">' + lot.icon + '</div><div style="font-weight:800;font-size:13px;">' + lot.title + '</div></div>';
    div.appendChild(btn);
    box.appendChild(div);
  });
}

document.getElementById('btnOpenNightMarket')?.addEventListener('click', () => {
  document.getElementById('moreHubModal')?.classList.remove('open');
  renderNightMarket();
  document.getElementById('nightMarketModal').classList.add('open');
});
document.getElementById('btnCloseNightMarket')?.addEventListener('click', () => {
  document.getElementById('nightMarketModal').classList.remove('open');
});

// ============================================================================
// 🔄 АВАРИЙНЫЙ ПОЛНЫЙ СБРОС ПО УДЕРЖАНИЮ КНОПКИ УРОВНЯ (15 СЕКУНД)
// ============================================================================


(function initHoldLevelHardReset() {
  const badge = document.getElementById('levelBadgeBtn');
  const bar = document.getElementById('hardResetBar');
  const banner = document.getElementById('holdResetBanner');
  const secText = document.getElementById('holdResetSecText');
  const confirmModal = document.getElementById('confirmHardResetModal');
  if (!badge) return;

  const HOLD_MS = 15000;
  const WARN_START_MS = 5000;
  let holdStart = 0;
  let holdRaf = null;
  let lastSecShown = null;

  function performFullAccountWipe() {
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
      quests: null,
      taxPerSec: 0,
      spaceCrystals: 0,
      flFireLvl: 1,
      flMagLvl: 1,
      flValLvl: 1,
      totalTaps: 0,
      claimedAchievements: [],
      claimedAdventDays: [],
      usedPromos: [],
      lastOnlineTs: Date.now(),
      lastFreeSpinTs: 0,
      wheelResetTs: Date.now(),
      wheelSpinsToday: 0,
      expeditions: {},
      bestFlightTime: 0,
      flMaxHp: 3,
      ultCharge: 0,
      petStars: {},
      bankDeposits: {},
      pass: { xp: 0, vip: false, claimedFree: new Array(), claimedVip: new Array() },
      ownedSkins: new Array(),
      equippedSkin: '',
      ownedRelics: new Array(),
      bm: null,
      streak: { count: 1, lastClaimDay: '' }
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
    updateUI();
    updateWheelUI();
    updateExpeditionsDot();
    updateAchievementsDot();
    updateAdventDot();
    updateMoreHubIndicators();
    alert('🔄 Аккаунт полностью сброшен в самое начало!');
  }

  function cancelHold() {
    holdStart = 0;
    lastSecShown = null;
    cancelAnimationFrame(holdRaf);
    if (bar) bar.style.width = '0%';
    if (banner) banner.style.display = 'none';
  }

  function tickHold(ts) {
    if (!holdStart) return;
    const elapsed = ts - holdStart;
    const pct = Math.min(100, (elapsed / HOLD_MS) * 100);
    if (bar) bar.style.width = pct + '%';

    if (elapsed >= WARN_START_MS && elapsed < HOLD_MS) {
      const secLeft = Math.ceil((HOLD_MS - elapsed) / 1000);
      if (banner) banner.style.display = 'block';
      if (secText) secText.innerText = secLeft;
      if (lastSecShown !== secLeft) {
        lastSecShown = secLeft;
        triggerHaptic('impact', 'light');
      }
    }

    if (elapsed >= HOLD_MS) {
      cancelHold();
      triggerHaptic('notification', 'warning');
      if (confirmModal) confirmModal.classList.add('open');
    } else {
      holdRaf = requestAnimationFrame(tickHold);
    }
  }

  badge.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    holdStart = performance.now();
    holdRaf = requestAnimationFrame(tickHold);
  });
  badge.addEventListener('pointerup', cancelHold);
  badge.addEventListener('pointerleave', cancelHold);
  badge.addEventListener('pointercancel', cancelHold);

  document.getElementById('btnConfirmWipeYes')?.addEventListener('click', () => {
    if (confirmModal) confirmModal.classList.remove('open');
    performFullAccountWipe();
  });
  document.getElementById('btnConfirmWipeNo')?.addEventListener('click', () => {
    if (confirmModal) confirmModal.classList.remove('open');
  });
})();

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




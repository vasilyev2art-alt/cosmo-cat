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

// Сбалансированное снаряжение (пробивает барьеры боссов 1–50 уровней)
const GEARS = [
  { id: 'g1', name: 'Космо-Дуршлаг',     icon: '🪖', img: 'img/gear1.webp', reqLevel: 3,  bonus: 2,      cost: 260 },
  { id: 'g2', name: 'Лазер-Очки',        icon: '🕶️', img: 'img/gear2.webp', reqLevel: 7,  bonus: 8,      cost: 1400 },
  { id: 'g3', name: 'Плазма-Перчатки',   icon: '🧤', img: 'img/gear3.webp', reqLevel: 12, bonus: 30,     cost: 8500 },
  { id: 'g4', name: 'Реактивный Ранец',  icon: '🎒', img: 'img/gear4.webp', reqLevel: 17, bonus: 110,    cost: 48000 },
  { id: 'g5', name: 'Броня Звездолета',  icon: '🛡️', img: 'img/gear5.webp', reqLevel: 20, bonus: 360,    cost: 220000 },
  { id: 'g6', name: 'Корона Мур-Кинга',  icon: '👑', img: 'img/gear6.webp', reqLevel: 26, bonus: 1600,   cost: 1400000 },
  { id: 'g7', name: 'Квантовый Нимб',    icon: '💫', img: 'img/gear7.webp', reqLevel: 33, bonus: 8500,   cost: 11000000 },
  { id: 'g8', name: 'Перчатка Галактики',icon: '🌌', img: 'img/gear8.webp', reqLevel: 40, bonus: 210000, cost: 85000000 }
];

// Сбалансированные петы (сдерживают реген боссов и усиливают крит/золото)
const PETS = [
  { id: 'p1', name: 'Мини-Дрон Писк',    icon: '🛸', img: 'img/pet1.webp', reqLevel: 4,  cost: 600,       dps: 6,      desc: 'Авто-урон: 6/с' },
  { id: 'p2', name: 'Магнит-Енот',       icon: '🦝', img: 'img/pet2.webp', reqLevel: 8,  cost: 3200,      dps: 22,     goldMult: 0.25, desc: 'Урон 22/с • +25% монет' },
  { id: 'p3', name: 'Клевер-Слизень',    icon: '🍀', img: 'img/pet3.webp', reqLevel: 13, cost: 18000,     dps: 85,     luckBonus: 2500, desc: 'Урон 85/с • Бусты чаще на 2.5с' },
  { id: 'p4', name: 'Кибер-Хомяк',       icon: '🐹', img: 'img/pet4.webp', reqLevel: 18, cost: 90000,     dps: 340,    critBonus: 7, desc: 'Урон 340/с • +7% крит' },
  { id: 'p5', name: 'Золотой Манэки',    icon: '🐈', img: 'img/pet5.webp', reqLevel: 23, cost: 520000,    dps: 1400,   goldMult: 0.50, desc: 'Урон 1.4К/с • +50% монет' },
  { id: 'p6', name: 'Огненный Дракончик',icon: '🐲', img: 'img/pet6.webp', reqLevel: 29, cost: 3400000,   dps: 6500,   critBonus: 10, desc: 'Урон 6.5К/с • +10% крит' },
  { id: 'p7', name: 'Звездный Феникс',   icon: '🦅', img: 'img/pet7.webp', reqLevel: 35, cost: 22000000,  dps: 32000,  luckBonus: 3000, desc: 'Урон 32К/с • Бусты чаще на 3с' },
  { id: 'p8', name: 'Космо-Левиафан',    icon: '🐋', img: 'img/pet8.webp', reqLevel: 41, cost: 150000000, dps: 650000, goldMult: 0.85, desc: 'Урон 650К/с • +85% монет' }
];

// Цены открытия дополнительных слотов под петов
const SLOT_COSTS = new Array(0, 3500, 45000, 650000);

// Боссы каждые 5 уровней (повышенный реген + таймер 25 сек + красная тревога)
const BOSS_LEVELS = {
  5:  { name: '🚨 СТРАЖ: Железный Дрон',     hpMult: 2.6, rewardMult: 4 },
  10: { name: '🚨 БОСС: Плазменный Пёс',     hpMult: 2.8, rewardMult: 5 },
  15: { name: '🚨 БОСС: Кибер-Ястреб',       hpMult: 3.0, rewardMult: 5 },
  20: { name: '👹 БОСС: Пожиратель Звёзд',   hpMult: 3.2, rewardMult: 6 },
  25: { name: '🚨 БОСС: Страж Небулы',       hpMult: 3.2, rewardMult: 6 },
  30: { name: '👾 БОСС: Квантовый Голиаф',   hpMult: 3.4, rewardMult: 7 },
  35: { name: '🚨 БОСС: Солнечный Грифон',   hpMult: 3.4, rewardMult: 7 },
  40: { name: '🐉 БОСС: Космо-Дракон Бездны',hpMult: 3.6, rewardMult: 8 },
  45: { name: '🚨 БОСС: Хранитель Бездны',   hpMult: 3.8, rewardMult: 8 },
  50: { name: '👑 МЕГА-БОСС: Владыка Хаоса', hpMult: 4.2, rewardMult: 10 }
};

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
  quests: null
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

const QUEST_TEMPLATES = [
  { type: 'taps',     icon: '👆', title: 'Серия ударов',      desc: n => `Сделай ${n} тапов по ядру`,     baseTarget: 60,  step: 45, rewardMult: 0.9 },
  { type: 'crits',    icon: '💥', title: 'Снайпер космоса',   desc: n => `Нанеси ${n} крит. ударов`,     baseTarget: 10,  step: 8,  rewardMult: 1.1 },
  { type: 'upgrades', icon: '⚡', title: 'Инженер флота',     desc: n => `Улучши Когти или Удачу ${n} р.`, baseTarget: 5,   step: 3,  rewardMult: 1.0 },
  { type: 'levels',   icon: '🚀', title: 'Покоритель орбит',  desc: n => `Пройди ${n} уровней`,          baseTarget: 3,   step: 2,  rewardMult: 1.3 },
  { type: 'boosts',   icon: '🎁', title: 'Охотник за удачей', desc: n => `Поймай ${n} случайных буста`,  baseTarget: 2,   step: 1,  rewardMult: 1.2 }
];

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
  if (BOSS_LEVELS[level]) return 23.0;
  const timers = { 1: 40.0, 2: 35.0, 3: 31.0, 4: 27.0 };
  return timers[level % 5] || 34.0;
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
  const rebirthRegenBonus = Math.min(0.05, (state.rebirths || 0) * 0.01);
  const stepRegens = { 1: 0.08, 2: 0.092, 3: 0.105, 4: 0.12 };
  const basePercent = isBoss ? 0.135 : (stepRegens[state.level % 5] || 0.09);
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

function openLevelChest(completedLevel) {
  const boss = BOSS_LEVELS[completedLevel];
  const bossMult = boss ? boss.rewardMult : 1;
   const reward = Math.round(38 * Math.pow(1.27, completedLevel - 1) * getGoldMultiplier() * bossMult);


  const giftBtn = document.createElement('div');
  giftBtn.className = 'level-gift-boost';
  giftBtn.innerText = boss ? '🏆' : '🎁';
  giftBtn.title = `Забрать награду: +${reward.toLocaleString()} 🪙`;
  giftBtn.style.top = (25 + Math.random() * 14) + '%';
  giftBtn.style.right = (14 + Math.random() * 36) + 'px';

  let collected = false;
  let autoCollectTimer = null;

  const collectGift = (clientX, clientY) => {
    if (collected) return;
    collected = true;
    clearTimeout(autoCollectTimer);
    giftBtn.style.pointerEvents = 'none';
    giftBtn.remove();

    state.coins += reward;
    playSound(450, 950, 0.25);
    triggerHaptic('notification', 'success');
    const fxX = clientX || window.innerWidth / 2;
    const fxY = clientY || window.innerHeight * 0.44;
    showFloatingText(`+${reward.toLocaleString()} 🪙!`, fxX, fxY, true);
    updateUI();
  };

  giftBtn.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    collectGift(e.clientX, e.clientY);
  }, { once: true });

  document.body.appendChild(giftBtn);

  autoCollectTimer = setTimeout(() => {
    collectGift();
  }, 6000);
}

function calcMaxStomach(level, rebirths = 0) {
  const boss = BOSS_LEVELS[level];
  const stepMults = { 1: 1.0, 2: 1.14, 3: 1.28, 4: 1.48 };
  const hpMult = boss ? boss.hpMult : (stepMults[level % 5] || 1.0);
  const rebirthHpMult = Math.pow(1.25, rebirths || 0);
  return Math.round(28 * Math.pow(1.35, level - 1) * hpMult * rebirthHpMult);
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
    vibroEnabled: savedVibro
  };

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
        <img class="hero-base-img" src="${currentHero.img}" style="visibility:visible;opacity:1;" onerror="this.parentElement.innerHTML='${currentHero.icon}'">
        <img class="hero-action-img" src="${currentHero.img}" style="visibility:hidden;opacity:0;" alt="">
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
  let damage = getTotalPower();
  const isCrit = Math.random() * 100 < getTotalCrit();
  if (isCrit) {
    advanceQuest('crits', 1);
    damage *= 3;
    playSound(300, 650, 0.12);
    triggerHaptic('impact', 'heavy');
  } else {
    playSound(200, 350, 0.06);
    triggerHaptic('impact', 'light');
  }

     state.stomach -= damage;
  const baseCoins = Math.max(1, Math.round(Math.pow(damage, 0.78) * 1.25));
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

  if (upper === 'ARTA+GOD') {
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
  const delay = Math.max(7000, 22000 - petLuckReduce - statLuckReduce);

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
      const prize = Math.round(55 * Math.pow(1.28, state.level - 1) * getGoldMultiplier());
      state.coins += prize;
      showFloatingText(`+${prize.toLocaleString()} 🪙!`, e.clientX, e.clientY, true);
    } else {
      turboMultiplier = 3;
      document.body.classList.add('turbo-mode');
      document.getElementById('statusText').innerText = '🚀 ТУРБО-РЕЖИМ x3 НА 5 СЕКУНД!';
      clearTimeout(turboTimeout);
      turboTimeout = setTimeout(() => {
        turboMultiplier = 1;
        document.body.classList.remove('turbo-mode');
        document.getElementById('statusText').innerText = '🔥 Шкала сопротивляется! Тапай!';
        updateUI();
      }, 5000);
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

// Бесконечная покупка Когтей (+0.2 за уровень)
document.getElementById('btnUpgradePower').addEventListener('click', () => {
  if (state.coins >= state.powerCost) {
    state.coins -= state.powerCost;
    state.basePower = Math.round((state.basePower + 0.2) * 10) / 10;
       state.powerLevel += 1;
    state.powerCost = Math.round(state.powerCost * 1.32);
    advanceQuest('upgrades', 1);
    updateUI();
  }
});

// Покупка Удачи (+0.5% к криту за уровень)
document.getElementById('btnUpgradeCrit').addEventListener('click', () => {
  if (state.coins >= state.critCost && state.critChance < 55) {
    state.coins -= state.critCost;
    state.critChance = Math.round((state.critChance + 0.5) * 10) / 10;
    state.critLevel += 1;
    state.critCost = Math.round(state.critCost * 1.38);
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
    quests: null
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

// Предзагрузка картинок для плавной смены эволюций без моргания
[...CAT_EVOLUTION, ...DOG_EVOLUTION, ...BIRD_EVOLUTION, ...WORM_EVOLUTION].forEach(item => {
  if (item.img) {
    const pre = new Image();
    pre.src = item.img;
  }
});

updateUI();


const tg = window.Telegram?.WebApp;
if (tg) {
  tg.ready();
  tg.expand();
}

// 10 стадий эволюции Кота (четные перерождения: 0, 2, 4...)
// Первые 8 уровней — разогрев (1 стадия), далее смена каждые 4 уровня (9, 13, 17, 21, 25, 29, 33, 37, 41)
const CAT_EVOLUTION = [
  { minLevel: 1,  title: 'Кот-Кадет',            icon: '🐱', img: 'img/cat1.webp',  bg: '' },
  { minLevel: 9,  title: 'Космо-Стрелок',        icon: '😼', img: 'img/cat2.webp',  bg: '' },
  { minLevel: 13, title: 'Плазма-Рейнджер',      icon: '🔫', img: 'img/cat3.webp',  bg: '' },
  { minLevel: 17, title: 'Кибер-Штурмовик',      icon: '🤖', img: 'img/cat4.webp',  bg: '' },
  { minLevel: 21, title: 'Звездный Капитан',     icon: '🚀', img: 'img/cat5.webp',  bg: '' },
  { minLevel: 25, title: 'Космо-Паладин',        icon: '🛡️', img: 'img/cat6.webp',  bg: '' },
  { minLevel: 29, title: 'Галактический Маг',    icon: '🔮', img: 'img/cat7.webp',  bg: '' },
  { minLevel: 33, title: 'Звездный Адмирал',     icon: '🦁', img: 'img/cat8.webp',  bg: '' },
  { minLevel: 37, title: 'Космо-Титан',          icon: '🐯', img: 'img/cat9.webp',  bg: '' },
  { minLevel: 41, title: 'Повелитель Галактики', icon: '👑', img: 'img/cat10.webp', bg: '' }
];

// 10 стадий эволюции Пса (нечетные перерождения: 1, 3, 5...)
const DOG_EVOLUTION = [
  { minLevel: 1,  title: 'Пёс-Новобранец',       icon: '🐶', img: 'img/dog1.webp',  bg: '' },
  { minLevel: 9,  title: 'Космо-Следопыт',       icon: '🐕', img: 'img/dog2.webp',  bg: '' },
  { minLevel: 13, title: 'Бластер-Гончая',       icon: '🦴', img: 'img/dog3.webp',  bg: '' },
  { minLevel: 17, title: 'Кибер-Цербер',         icon: '🦾', img: 'img/dog4.webp',  bg: '' },
  { minLevel: 21, title: 'Звездный Командор',    icon: '🚀', img: 'img/dog5.webp',  bg: '' },
  { minLevel: 25, title: 'Страж Орбиты',         icon: '🛡️', img: 'img/dog6.webp',  bg: '' },
  { minLevel: 29, title: 'Астральный Волк',      icon: '🐺', img: 'img/dog7.webp',  bg: '' },
  { minLevel: 33, title: 'Маршал Флота',         icon: '🎖️', img: 'img/dog8.webp',  bg: '' },
  { minLevel: 37, title: 'Галактический Титан',  icon: '⚡', img: 'img/dog9.webp',  bg: '' },
  { minLevel: 41, title: 'Император Вселенной',  icon: '👑', img: 'img/dog10.webp', bg: '' }
];

// Основа под снаряжение: закинь картинки в raw_img/gear/ (gear1.jpg ... gear8.jpg) -> станут img/gear1.webp ...
const GEARS = [
  { id: 'g1', name: 'Космо-Дуршлаг',     icon: '🪖', img: 'img/gear1.webp', reqLevel: 1,  bonus: 3,    cost: 120 },
  { id: 'g2', name: 'Лазер-Очки',        icon: '🕶️', img: 'img/gear2.webp', reqLevel: 3,  bonus: 8,    cost: 650 },
  { id: 'g3', name: 'Плазма-Перчатки',   icon: '🧤', img: 'img/gear3.webp', reqLevel: 6,  bonus: 20,   cost: 2800 },
  { id: 'g4', name: 'Реактивный Ранец',  icon: '🎒', img: 'img/gear4.webp', reqLevel: 10, bonus: 45,   cost: 11000 },
  { id: 'g5', name: 'Броня Звездолета',  icon: '🛡️', img: 'img/gear5.webp', reqLevel: 15, bonus: 110,  cost: 42000 },
  { id: 'g6', name: 'Корона Мур-Кинга',  icon: '👑', img: 'img/gear6.webp', reqLevel: 21, bonus: 260,  cost: 150000 },
  { id: 'g7', name: 'Квантовый Нимб',    icon: '💫', img: 'img/gear7.webp', reqLevel: 28, bonus: 600,  cost: 520000 },
  { id: 'g8', name: 'Перчатка Галактики',icon: '🌌', img: 'img/gear8.webp', reqLevel: 35, bonus: 1500, cost: 1800000 }
];

// Основа под петов: закинь картинки в raw_img/pet/ (pet1.jpg ... pet8.jpg) -> станут img/pet1.webp ...
const PETS = [
  { id: 'p1', name: 'Мини-Дрон Писк',    icon: '🛸', img: 'img/pet1.webp', reqLevel: 2,  cost: 300,     dps: 6,    desc: 'Авто-урон: 6/с' },
  { id: 'p2', name: 'Магнит-Енот',       icon: '🦝', img: 'img/pet2.webp', reqLevel: 4,  cost: 1200,    dps: 12,   goldMult: 0.25, desc: 'Урон 12/с • +25% монет за клик' },
  { id: 'p3', name: 'Клевер-Слизень',    icon: '🍀', img: 'img/pet3.webp', reqLevel: 7,  cost: 4500,    dps: 25,   luckBonus: 3500, desc: 'Урон 25/с • Бусты чаще на 3.5с' },
  { id: 'p4', name: 'Кибер-Хомяк',       icon: '🐹', img: 'img/pet4.webp', reqLevel: 11, cost: 16000,   dps: 75,   critBonus: 8, desc: 'Урон 75/с • +8% шанс крита' },
  { id: 'p5', name: 'Золотой Манэки',    icon: '🐈', img: 'img/pet5.webp', reqLevel: 16, cost: 55000,   dps: 150,  goldMult: 0.60, desc: 'Урон 150/с • +60% монет за клик' },
  { id: 'p6', name: 'Огненный Дракончик',icon: '🐲', img: 'img/pet6.webp', reqLevel: 22, cost: 190000,  dps: 420,  critBonus: 12, desc: 'Урон 420/с • +12% шанс крита' },
  { id: 'p7', name: 'Звездный Феникс',   icon: '🦅', img: 'img/pet7.webp', reqLevel: 29, cost: 650000,  dps: 1100, luckBonus: 3500, desc: 'Урон 1100/с • Бусты чаще на 3.5с' },
  { id: 'p8', name: 'Космо-Левиафан',    icon: '🐋', img: 'img/pet8.webp', reqLevel: 36, cost: 2200000, dps: 2800, goldMult: 1.0, desc: 'Урон 2800/с • x2 монет за клик' }
];

// Цены открытия дополнительных слотов под петов (1-й слот бесплатный)
const SLOT_COSTS = [0, 1500, 15000, 120000];

let state = {
  coins: 0,
  level: 1,
  rebirths: 0,
  stomach: 18,
  maxStomach: 18,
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
  critCost: 20
};

try {
  const saved = localStorage.getItem('cosmoCatV8Save');
  if (saved) {
    state = { ...state, ...JSON.parse(saved) };
  }
} catch (e) {
  console.warn('Ошибка чтения сохранения:', e);
}

// Состояние активного сундука и темпа кликов (Комбо)
let chestState = { active: false, tapsLeft: 0, maxTaps: 0, reward: 0 };
let comboStreak = 0;
let lastTapTime = 0;
let turboMultiplier = 1;
let turboTimeout = null;

// Генератор звуков
const AudioContextClass = window.AudioContext || window.webkitAudioContext;
const audioCtx = AudioContextClass ? new AudioContextClass() : null;

function playSound(freqStart, freqEnd, duration = 0.07) {
  if (!audioCtx) return;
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

// Универсальная отрисовка: если файл ещё не загружен в img/, плавно подставит эмодзи
function renderVisual(item, sizePx = 44) {
  if (!item) return '';
  if (item.img) {
    return `<img src="${item.img}" style="width:${sizePx}px;height:${sizePx}px;object-fit:contain;" onerror="this.outerHTML='${item.icon}'">`;
  }
  return item.icon;
}

function getCurrentHeroStage() {
  const isDog = (state.rebirths || 0) % 2 === 1;
  const list = isDog ? DOG_EVOLUTION : CAT_EVOLUTION;
  const stage = [...list].reverse().find(c => state.level >= c.minLevel) || list[0];
  return { ...stage, species: isDog ? 'dog' : 'cat' };
}

function getActivePets() {
  return state.equippedPets.map(id => PETS.find(p => p.id === id)).filter(Boolean);
}

function getComboMultiplier() {
  return Math.min(2.5, 1 + Math.floor(comboStreak / 5) * 0.25);
}

function getRebirthMultiplier() {
  return Math.pow(1.5, state.rebirths || 0);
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
  return mult * getRebirthMultiplier();
}

function getPetDps() {
  let totalDps = 0;
  getActivePets().forEach(p => { if (p.dps) totalDps += p.dps; });
  return totalDps * getRebirthMultiplier();
}

function getRegenPerSec() {
  const percent = Math.min(0.24, 0.08 + (state.level - 1) * 0.006);
  return Math.max(2, Math.round(state.maxStomach * percent));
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
  const reward = Math.round(35 * Math.pow(1.32, completedLevel - 1) * getGoldMultiplier());
  const tapsNeeded = 3; // Фиксированно 3 тапа на любом уровне (или Math.min(3, completedLevel))

  chestState = {
    active: true,
    tapsLeft: tapsNeeded,
    maxTaps: tapsNeeded,
    reward: reward
  };
  document.getElementById('chestHint').innerText = `Тапни ${tapsNeeded} раза, чтобы открыть награду!`;
  document.getElementById('chestProgress').innerText = `0 / ${tapsNeeded}`;
  document.getElementById('chestModal').classList.add('open');
}


function checkLevelUp() {
  if (state.stomach <= 0) {
    const completedLevel = state.level;
    state.level += 1;
    state.maxStomach = Math.round(18 * Math.pow(1.32, state.level - 1));
    state.stomach = state.maxStomach;

    playSound(400, 850, 0.25);
    if (tg?.HapticFeedback) tg.HapticFeedback.notificationOccurred('success');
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
      <div style="display:flex;align-items:center;gap:10px;">
        <div style="font-size:30px;">${renderVisual(g, 34)}</div>
        <div>
          <div style="font-weight:700;font-size:13px;">${g.name}</div>
          <div style="font-size:11px;color:#94a3b8;">+${g.bonus} к силе • Ур. ${g.reqLevel}</div>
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
      <div style="display:flex;align-items:center;gap:10px;">
        <div style="font-size:30px;">${renderVisual(p, 34)}</div>
        <div>
          <div style="font-weight:700;font-size:13px;">${p.name}</div>
          <div style="font-size:11px;color:#94a3b8;">${p.desc} • Ур. ${p.reqLevel}</div>
        </div>
      </div>
    `;
    div.appendChild(btn);
    petList.appendChild(div);
  });

  // Блок Перерождения (доступен с 40 уровня)
  const rebirthBox = document.getElementById('rebirthBox');
  const nextStars = (state.rebirths || 0) + 1;
  const nextMult = Math.pow(1.5, nextStars).toFixed(2);
  const nextHeroName = nextStars % 2 === 1 ? 'Космо-Пса 🐶' : 'Космо-Кота 🐱';
  const canRebirth = state.level >= 40;
  rebirthBox.innerHTML = `
    <div class="rebirth-card">
      <div style="font-weight:800;font-size:15px;color:#fbbf24;">🌟 Перерождение (Звезда #${nextStars})</div>
      <div style="font-size:12px;color:#e2e8f0;margin-top:4px;">
        Достигни <b>40 уровня</b>, чтобы открыть нового героя — <b>${nextHeroName}</b>! Ты получишь <b>${'⭐'.repeat(nextStars)}</b>, постоянный множитель <b>x${nextMult}</b> к силе и монетам + стартовый капитал <b>${(nextStars * 500).toLocaleString()} 🪙</b>!
      </div>
      <button class="rebirth-btn" id="btnDoRebirth" ${canRebirth ? '' : 'disabled'}>
        ${canRebirth ? `🌟 ПЕРЕРОДИТЬСЯ ЗА ЗВЕЗДУ #${nextStars}!` : `🔒 Нужен 40 уровень (сейчас ${state.level})`}
      </button>
    </div>
  `;
  if (canRebirth) {
    document.getElementById('btnDoRebirth').addEventListener('click', doRebirth);
  }
}

window.doRebirth = function() {
  if (state.level < 40) return;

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

  const startCoins = newRebirths * 500;

  state = {
    coins: startCoins,
    level: 1,
    rebirths: newRebirths,
    stomach: 18,
    maxStomach: 18,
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
    critCost: 20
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

  document.getElementById('stomachText').innerText = `${Math.ceil(state.stomach)} / ${state.maxStomach}`;
  const dps = Math.round(getPetDps());
  document.getElementById('regenText').innerText = `Реген: +${getRegenPerSec()}/с ${dps > 0 ? `| Петы: -${dps}/с` : ''}`;

  const percent = Math.max(0, (state.stomach / state.maxStomach) * 100);
  document.getElementById('stomachFill').style.width = percent + '%';

  document.getElementById('powerCost').innerText = state.powerCost.toLocaleString() + ' 🪙';
  document.getElementById('critCost').innerText = state.critChance >= 55 ? 'MAX' : state.critCost.toLocaleString() + ' 🪙';

  document.getElementById('btnUpgradePower').disabled = state.coins < state.powerCost;
  document.getElementById('btnUpgradeCrit').disabled = state.coins < state.critCost || state.critChance >= 55;

  // Обновляем облик героя (Кот или Пёс) и титул только при смене стадии
  const currentHero = getCurrentHeroStage();
  const heroKey = `${currentHero.species}_${currentHero.minLevel}`;
  const catEl = document.getElementById('catVisual');
  if (catEl.dataset.heroKey !== heroKey) {
    catEl.dataset.heroKey = heroKey;
    catEl.innerHTML = renderVisual(currentHero, 305);
    document.getElementById('heroTitle').innerText = `${currentHero.icon} ${currentHero.title}`;
    if (currentHero.bg) {
      document.body.style.backgroundImage = `url('${currentHero.bg}')`;
    }
  }

  // Очищаем слот на голове, чтобы не перекрывать шлем и лицо персонажа
  document.getElementById('catGear').innerHTML = '';

  // Витрина всех купленных аксессуаров под персонажем
  const showcaseEl = document.getElementById('gearShowcase');
  const gearsKey = state.ownedGears.join(',') || 'none';
  if (showcaseEl.dataset.gears !== gearsKey) {
    showcaseEl.dataset.gears = gearsKey;
    showcaseEl.innerHTML = state.ownedGears.map(gid => {
      const g = GEARS.find(item => item.id === gid);
      return g ? `<div class="gear-badge" title="${g.name}">${renderVisual(g, 22)}</div>` : '';
    }).join('');
  }


  // Отрисовка до 4 экипированных петов вокруг героя
  for (let i = 0; i < 4; i++) {
    const slotEl = document.getElementById(`petSlot${i}`);
    const petObj = PETS.find(p => p.id === state.equippedPets[i]);
    const petKey = petObj ? petObj.id : 'empty';
    if (slotEl.dataset.petId !== petKey) {
      slotEl.dataset.petId = petKey;
      slotEl.innerHTML = petObj ? renderVisual(petObj, 38) : '';
    }
  }

  try {
    localStorage.setItem('cosmoCatV8Save', JSON.stringify(state));
  } catch (e) {}
}

// Клик по центральной зоне
document.getElementById('tapZone').addEventListener('pointerdown', (e) => {
  if (chestState.active) return;

  const now = Date.now();
  if (now - lastTapTime < 650) {
    comboStreak += 1;
  } else {
    comboStreak = 1;
  }
  lastTapTime = now;

  let damage = getTotalPower();
  const isCrit = Math.random() * 100 < getTotalCrit();
  if (isCrit) {
    damage *= 3;
    playSound(300, 650, 0.12);
    if (tg?.HapticFeedback) tg.HapticFeedback.impactOccurred('heavy');
  } else {
    playSound(200, 350, 0.06);
    if (tg?.HapticFeedback) tg.HapticFeedback.impactOccurred('light');
  }

  state.stomach -= damage;
  const baseCoins = Math.max(1, Math.round(Math.sqrt(damage) * 1.4));
  state.coins += Math.round(baseCoins * getGoldMultiplier());

  const dmgText = damage.toFixed(1);
  showFloatingText(isCrit ? `КРИТ -${dmgText}!` : `-${dmgText}`, e.clientX, e.clientY, isCrit);

  checkLevelUp();
  updateUI();
});

// Скрытая система промо/тест-кодов внизу магазина
function applyCheatCode() {
  const input = document.getElementById('cheatInput');
  const raw = input.value.trim();
  if (!raw) return;

  const upper = raw.toUpperCase();

  if (upper === 'ARTA+GOD') {
    state.level = 45;
    state.maxStomach = Math.round(18 * Math.pow(1.32, state.level - 1));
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
  } else if (upper.startsWith('ARTA+') && upper.endsWith('$')) {
    const numStr = upper.replace('ARTA+', '').replace('$', '');
    const amount = parseInt(numStr, 10);
    if (!isNaN(amount) && amount > 0) {
      state.coins += amount;
      playSound(450, 850, 0.2);
    }
  } else if (upper.startsWith('ARTA+') && upper.endsWith('LV')) {
    const numStr = upper.replace('ARTA+', '').replace('LV', '');
    const addLv = parseInt(numStr, 10);
    if (!isNaN(addLv) && addLv > 0) {
      state.level += addLv;
      state.maxStomach = Math.round(18 * Math.pow(1.32, state.level - 1));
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
    state.coins += (Math.sqrt(petDmg) * 0.25) * getGoldMultiplier();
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
  let luckReduce = 0;
  getActivePets().forEach(p => { if (p.luckBonus) luckReduce += p.luckBonus; });
  const delay = Math.max(4500, 12000 - luckReduce);

  setTimeout(() => {
    if (!chestState.active) spawnRandomBoost();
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

  boostBtn.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    playSound(500, 900, 0.2);
    if (tg?.HapticFeedback) tg.HapticFeedback.notificationOccurred('success');

    if (isCoinBag) {
      const prize = Math.round(40 * Math.pow(1.25, state.level - 1) * getGoldMultiplier());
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
    boostBtn.remove();
    updateUI();
  });

  document.body.appendChild(boostBtn);
  setTimeout(() => { if (boostBtn.parentNode) boostBtn.remove(); }, 3000);
}
scheduleNextBoost();

// Кнопки управления
document.getElementById('btnOpenShop').addEventListener('click', () => {
  renderShop();
  document.getElementById('shopModal').classList.add('open');
});
document.getElementById('btnCloseShop').addEventListener('click', () => {
  document.getElementById('shopModal').classList.remove('open');
});

// Тапы по призовому сундуку
document.getElementById('chestBtn').addEventListener('pointerdown', (e) => {
  if (!chestState.active) return;
  chestState.tapsLeft -= 1;
  const done = chestState.maxTaps - chestState.tapsLeft;
  document.getElementById('chestProgress').innerText = `${done} / ${chestState.maxTaps}`;

  playSound(280 + done * 35, 520 + done * 35, 0.08);
  if (tg?.HapticFeedback) tg.HapticFeedback.impactOccurred('medium');

  if (chestState.tapsLeft <= 0) {
    chestState.active = false;
    state.coins += chestState.reward;
    document.getElementById('chestModal').classList.remove('open');
    showFloatingText(`+${chestState.reward.toLocaleString()} 🪙!`, e.clientX, e.clientY, true);
    if (tg?.HapticFeedback) tg.HapticFeedback.notificationOccurred('success');
    updateUI();
  }
});

// Бесконечная покупка Когтей (+0.2 за уровень)
document.getElementById('btnUpgradePower').addEventListener('click', () => {
  if (state.coins >= state.powerCost) {
    state.coins -= state.powerCost;
    state.basePower = Math.round((state.basePower + 0.2) * 10) / 10;
    state.powerLevel += 1;
    state.powerCost = Math.round(state.powerCost * 1.32);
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

  localStorage.removeItem('cosmoCatV8Save');
  state = {
    coins: 0,
    level: 1,
    rebirths: 0,
    stomach: 18,
    maxStomach: 18,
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
    critCost: 20
  };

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
});


// Предзагрузка картинок для плавной смены эволюций без моргания
[...CAT_EVOLUTION, ...DOG_EVOLUTION, ...GEARS, ...PETS].forEach(item => {
  if (item.img) {
    const pre = new Image();
    pre.src = item.img;
  }
});

updateUI();

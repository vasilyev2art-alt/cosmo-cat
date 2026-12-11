const tg = window.Telegram?.WebApp;
if (tg) {
  tg.ready();
  tg.expand();
}

// Свой рисунок кота (например: 'img/cat.png', если загрузите файл в папку img)
const CAT_CONFIG = { icon: '🐱', img: '' };

// Расширенное снаряжение с плавной градацией цен и уровней
const GEARS = [
  { id: 'g1', name: 'Космо-Дуршлаг', icon: '🪖', img: '', reqLevel: 1, bonus: 3, cost: 120 },
  { id: 'g2', name: 'Лазер-Очки', icon: '🕶️', img: '', reqLevel: 3, bonus: 8, cost: 650 },
  { id: 'g3', name: 'Плазма-Перчатки', icon: '🧤', img: '', reqLevel: 6, bonus: 20, cost: 2800 },
  { id: 'g4', name: 'Реактивный Ранец', icon: '🎒', img: '', reqLevel: 10, bonus: 45, cost: 11000 },
  { id: 'g5', name: 'Броня Звездолета', icon: '🛡️', img: '', reqLevel: 15, bonus: 110, cost: 42000 },
  { id: 'g6', name: 'Корона Мур-Кинга', icon: '👑', img: '', reqLevel: 21, bonus: 260, cost: 150000 },
  { id: 'g7', name: 'Квантовый Нимб', icon: '💫', img: '', reqLevel: 28, bonus: 600, cost: 520000 },
  { id: 'g8', name: 'Перчатка Галактики', icon: '🌌', img: '', reqLevel: 35, bonus: 1500, cost: 1800000 }
];

// Петы со специализацией: dps (авто-урон), goldMult (+% монет), critBonus (+% крит), luckBonus (чаще бусты)
const PETS = [
  { id: 'p1', name: 'Мини-Дрон Писк', icon: '🛸', img: '', reqLevel: 2, cost: 300, dps: 6, desc: 'Авто-урон: 6/с' },
  { id: 'p2', name: 'Магнит-Енот', icon: '🦝', img: '', reqLevel: 4, cost: 1200, dps: 12, goldMult: 0.25, desc: 'Урон 12/с • +25% монет за клик' },
  { id: 'p3', name: 'Клевер-Слизень', icon: '🍀', img: '', reqLevel: 7, cost: 4500, dps: 25, luckBonus: 3500, desc: 'Урон 25/с • Бусты чаще на 3.5с' },
  { id: 'p4', name: 'Кибер-Хомяк', icon: '🐹', img: '', reqLevel: 11, cost: 16000, dps: 75, critBonus: 8, desc: 'Урон 75/с • +8% шанс крита' },
  { id: 'p5', name: 'Золотой Манэки', icon: '🐈', img: '', reqLevel: 16, cost: 55000, dps: 150, goldMult: 0.60, desc: 'Урон 150/с • +60% монет за клик' },
  { id: 'p6', name: 'Огненный Дракончик', icon: '🐲', img: '', reqLevel: 22, cost: 190000, dps: 420, critBonus: 12, desc: 'Урон 420/с • +12% шанс крита' },
  { id: 'p7', name: 'Звездный Феникс', icon: '🦅', img: '', reqLevel: 29, cost: 650000, dps: 1100, luckBonus: 3500, desc: 'Урон 1100/с • Бусты чаще на 3.5с' },
  { id: 'p8', name: 'Космо-Левиафан', icon: '🐋', img: '', reqLevel: 36, cost: 2200000, dps: 2800, goldMult: 1.0, desc: 'Урон 2800/с • x2 монет за клик' }
];

// Цены открытия дополнительных слотов под петов (1-й слот бесплатный)
const SLOT_COSTS = new Array(0, 1500, 15000, 120000);

let state = {
  coins: 0,
  level: 1,
  stomach: 40,
  maxStomach: 40,
  basePower: 2,
  ownedGears: [],
  equippedGear: '',
  ownedPets: [],
  equippedPets: [],
  unlockedSlots: 1,
  critChance: 5,
  powerCost: 30,
  critCost: 60
};

const saved = localStorage.getItem('cosmoCatV4Save');
if (saved) {
  state = { ...state, ...JSON.parse(saved) };
}


let turboMultiplier = 1;
let turboTimeout = null;

// Генератор звуков
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playSound(freqStart, freqEnd, duration = 0.07) {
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

// Универсальная отрисовка (если есть своя картинка img — покажет её, иначе эмодзи)
function renderVisual(item, sizePx = 44) {
  if (!item) return '';
  if (item.img) {
    return `<img src="${item.img}" style="width:${sizePx}px;height:${sizePx}px;object-fit:contain;">`;
  }
  return item.icon;
}
function getActivePets() {
  return state.equippedPets.map(id => PETS.find(p => p.id === id)).filter(Boolean);
}

function getTotalPower() {
  let gearBonus = 0;
  GEARS.forEach(g => {
    if (state.ownedGears.includes(g.id)) gearBonus += g.bonus;
  });
  return (state.basePower + gearBonus) * turboMultiplier;
}

function getTotalCrit() {
  let bonus = 0;
  getActivePets().forEach(p => { if (p.critBonus) bonus += p.critBonus; });
  return Math.min(85, state.critChance + bonus);
}

function getGoldMultiplier() {
  let mult = 1;
  getActivePets().forEach(p => { if (p.goldMult) mult += p.goldMult; });
  return mult;
}

function getPetDps() {
  let totalDps = 0;
  getActivePets().forEach(p => { if (p.dps) totalDps += p.dps; });
  return totalDps;
}

function getRegenPerSec() {
  const percent = Math.min(0.28, 0.11 + (state.level - 1) * 0.006);
  return Math.max(5, Math.round(state.maxStomach * percent));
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

function checkLevelUp() {
  if (state.stomach <= 0) {
    // Плавная награда за уровень, чтобы на дорогие вещи нужно было копить
    const levelBonus = Math.round(25 * Math.pow(1.26, state.level - 1));
    state.coins += levelBonus;
    state.level += 1;
    state.maxStomach = Math.round(40 * Math.pow(1.36, state.level - 1));
    state.stomach = state.maxStomach;

    playSound(400, 850, 0.25);
    if (tg?.HapticFeedback) tg.HapticFeedback.notificationOccurred('success');
    document.getElementById('statusText').innerText = `🎉 Уровень ${state.level}! Бонус +${levelBonus} 🪙`;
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

    let btnHtml = '';
    if (isOwned) {
      btnHtml = `<button class="shop-buy-btn" style="background:#16a34a" disabled>Куплено ✓</button>`;
    } else if (isLocked) {
      btnHtml = `<button class="shop-buy-btn" disabled>🔒 Ур. ${g.reqLevel}</button>`;
    } else {
      btnHtml = `<button class="shop-buy-btn" ${state.coins < g.cost ? 'disabled' : ''} onclick="buyGear('${g.id}')">${g.cost.toLocaleString()} 🪙</button>`;
    }

    div.innerHTML = `
      <div style="display:flex;align-items:center;gap:10px;">
        <div style="font-size:30px;">${renderVisual(g, 34)}</div>
        <div>
          <div style="font-weight:700;font-size:13px;">${g.name}</div>
          <div style="font-size:11px;color:#94a3b8;">+${g.bonus} к силе • Ур. ${g.reqLevel}</div>
        </div>
      </div>
      ${btnHtml}
    `;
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
      pill.innerHTML = petObj ? `${petObj.icon} <b>${petObj.name.split(' ')[0]}</b>` : `Слот ${i + 1}<br><span style="color:#94a3b8">Пусто</span>`;
    } else {
      const cost = SLOT_COSTS[i];
      pill.className = 'slot-pill locked-slot';
      pill.innerHTML = `🔒 Слот ${i + 1}<br><b style="color:#fbbf24">${cost.toLocaleString()} 🪙</b>`;
      pill.onclick = () => unlockPetSlot(i);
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

    let btnHtml = '';
    if (isEquipped) {
      btnHtml = `<button class="shop-buy-btn" style="background:#16a34a" onclick="togglePet('${p.id}')">Снять</button>`;
    } else if (isOwned) {
      btnHtml = `<button class="shop-buy-btn" style="background:#0284c7" onclick="togglePet('${p.id}')">Надеть</button>`;
    } else if (isLocked) {
      btnHtml = `<button class="shop-buy-btn" disabled>🔒 Ур. ${p.reqLevel}</button>`;
    } else {
      btnHtml = `<button class="shop-buy-btn" ${state.coins < p.cost ? 'disabled' : ''} onclick="buyPet('${p.id}')">${p.cost.toLocaleString()} 🪙</button>`;
    }

    div.innerHTML = `
      <div style="display:flex;align-items:center;gap:10px;">
        <div style="font-size:30px;">${renderVisual(p, 34)}</div>
        <div>
          <div style="font-weight:700;font-size:13px;">${p.name}</div>
          <div style="font-size:11px;color:#94a3b8;">${p.desc} • Ур. ${p.reqLevel}</div>
        </div>
      </div>
      ${btnHtml}
    `;
    petList.appendChild(div);
  });
}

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
  document.getElementById('powerNum').innerText = getTotalPower();
  document.getElementById('critNum').innerText = getTotalCrit();

  document.getElementById('stomachText').innerText = `${Math.ceil(state.stomach)} / ${state.maxStomach}`;
  const dps = getPetDps();
  document.getElementById('regenText').innerText = `Реген: +${getRegenPerSec()}/с ${dps > 0 ? `| Петы: -${dps}/с` : ''}`;

  const percent = Math.max(0, (state.stomach / state.maxStomach) * 100);
  document.getElementById('stomachFill').style.width = percent + '%';

  document.getElementById('powerCost').innerText = state.powerCost.toLocaleString() + ' 🪙';
  document.getElementById('critCost').innerText = state.critChance >= 50 ? 'MAX' : state.critCost.toLocaleString() + ' 🪙';

  document.getElementById('btnUpgradePower').disabled = state.coins < state.powerCost;
  document.getElementById('btnUpgradeCrit').disabled = state.coins < state.critCost || state.critChance >= 50;

  document.getElementById('catVisual').innerHTML = renderVisual(CAT_CONFIG, 120);
  const gearObj = GEARS.find(g => g.id === state.equippedGear);
  document.getElementById('catGear').innerHTML = renderVisual(gearObj, 46);

  // Отрисовка до 4 экипированных петов вокруг кота
  for (let i = 0; i < 4; i++) {
    const slotEl = document.getElementById(`petSlot${i}`);
    const petObj = PETS.find(p => p.id === state.equippedPets[i]);
    slotEl.innerHTML = petObj ? renderVisual(petObj, 38) : '';
  }

  localStorage.setItem('cosmoCatV4Save', JSON.stringify(state));
}

// Клик по коту
document.getElementById('catBtn').addEventListener('pointerdown', (e) => {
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
  // Сбалансированный доход монет с учетом бонусов петов
  const baseCoins = Math.max(1, Math.round(Math.sqrt(damage) * 1.4));
  state.coins += Math.round(baseCoins * getGoldMultiplier());

  showFloatingText(isCrit ? `КРИТ -${damage}!` : `-${damage}`, e.clientX, e.clientY, isCrit);
  checkLevelUp();
  updateUI();
});

// Постоянный реген шкалы + авто-атака петов
setInterval(() => {
  const fillEl = document.getElementById('stomachFill');
  const petDmg = getPetDps() / 10;

  if (petDmg > 0 && state.stomach > 0) {
    state.stomach -= petDmg;
    state.coins += (Math.sqrt(petDmg) * 0.25) * getGoldMultiplier();
    checkLevelUp();
  }

  if (state.stomach < state.maxStomach) {
    fillEl.classList.add('recovering');
    const regenAmount = getRegenPerSec() / 10;
    state.stomach = Math.min(state.maxStomach, state.stomach + regenAmount);
  } else {
    fillEl.classList.remove('recovering');
  }
  updateUI();
}, 100);

// Случайные бусты (учитывают петов на удачу)
function scheduleNextBoost() {
  let luckReduce = 0;
  getActivePets().forEach(p => { if (p.luckBonus) luckReduce += p.luckBonus; });
  const delay = Math.max(4500, 12000 - luckReduce);

  setTimeout(() => {
    spawnRandomBoost();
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

document.getElementById('btnUpgradePower').addEventListener('click', () => {
  if (state.coins >= state.powerCost) {
    state.coins -= state.powerCost;
    state.basePower += 2;
    state.powerCost = Math.round(state.powerCost * 1.75);
    updateUI();
  }
});

document.getElementById('btnUpgradeCrit').addEventListener('click', () => {
  if (state.coins >= state.critCost && state.critChance < 50) {
    state.coins -= state.critCost;
    state.critChance += 5;
    state.critCost = Math.round(state.critCost * 1.85);
    updateUI();
  }
});

document.getElementById('resetBtn').addEventListener('click', () => {
  if (confirm('Сбросить прогресс и начать с 1 уровня?')) {
    localStorage.removeItem('cosmoCatV4Save');
    location.reload();
  }
});

updateUI();




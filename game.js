const tg = window.Telegram?.WebApp;
if (tg) {
  tg.ready();
  tg.expand();
}

// Свой рисунок кота (например: 'img/cat.png', если загрузите файл в папку img)
const CAT_CONFIG = { icon: '🐱', img: '' };

// Снаряжение Кота (в поле img можно указать путь к вашей картинке, например 'img/helm.png')
const GEARS = [
  { id: 'g1', name: 'Космо-Дуршлаг', icon: '🪖', img: '', reqLevel: 1, bonus: 4, cost: 80 },
  { id: 'g2', name: 'Лазер-Очки', icon: '🕶️', img: '', reqLevel: 3, bonus: 12, cost: 350 },
  { id: 'g3', name: 'Реактивный Ранец', icon: '🎒', img: '', reqLevel: 6, bonus: 30, cost: 1200 },
  { id: 'g4', name: 'Корона Мур-Кинга', icon: '👑', img: '', reqLevel: 10, bonus: 85, cost: 4500 },
  { id: 'g5', name: 'Квантовый Нимб', icon: '💫', img: '', reqLevel: 15, bonus: 240, cost: 15000 }
];

// Боевые Петы (помогают кликать автоматически каждую секунду)
const PETS = [
  { id: 'p1', name: 'Мини-Дрон Писк', icon: '🛸', img: '', reqLevel: 2, dps: 8, cost: 200 },
  { id: 'p2', name: 'Кибер-Хомяк', icon: '🐹', img: '', reqLevel: 5, dps: 35, cost: 950 },
  { id: 'p3', name: 'Огненный Дракончик', icon: '🐲', img: '', reqLevel: 9, dps: 150, cost: 3800 },
  { id: 'p4', name: 'Звездный Феникс', icon: '🦅', img: '', reqLevel: 14, dps: 550, cost: 12000 }
];

let state = {
  coins: 0,
  level: 1,
  stomach: 35,
  maxStomach: 35,
  basePower: 2,
  ownedGears: [],
  equippedGear: '',
  ownedPets: [],
  equippedPet: '',
  critChance: 5,
  powerCost: 20,
  critCost: 40
};

const saved = localStorage.getItem('cosmoCatV3Save');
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

function getTotalPower() {
  let gearBonus = 0;
  GEARS.forEach(g => {
    if (state.ownedGears.includes(g.id)) gearBonus += g.bonus;
  });
  return (state.basePower + gearBonus) * turboMultiplier;
}

function getPetDps() {
  let totalDps = 0;
  PETS.forEach(p => {
    if (state.ownedPets.includes(p.id)) totalDps += p.dps;
  });
  return totalDps;
}

function getRegenPerSec() {
  const percent = Math.min(0.26, 0.10 + (state.level - 1) * 0.008);
  return Math.max(4, Math.round(state.maxStomach * percent));
}
function showFloatingText(text, x, y, isCrit = false) {
  const el = document.createElement('div');
  el.className = 'floating-text';
  el.innerText = text;
  el.style.left = (x - 20) + 'px';
  el.style.top = (y - 30) + 'px';
  if (isCrit) {
    el.style.color = '#f43f5e';
    el.style.fontSize = '26px';
  }
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 700);
}

function checkLevelUp() {
  if (state.stomach <= 0) {
    const levelBonus = Math.round(state.level * 25 * Math.pow(1.15, state.level - 1));
    state.coins += levelBonus;
    state.level += 1;
    state.maxStomach = Math.round(35 * Math.pow(1.42, state.level - 1));
    state.stomach = state.maxStomach;

    playSound(400, 850, 0.25);
    if (tg?.HapticFeedback) tg.HapticFeedback.notificationOccurred('success');
    document.getElementById('statusText').innerText = `🎉 Уровень ${state.level}! Бонус +${levelBonus} 🪙`;
  }
}

function renderShop() {
  document.getElementById('shopCoins').innerText = Math.floor(state.coins);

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
      btnHtml = `<button class="shop-buy-btn" ${state.coins < g.cost ? 'disabled' : ''} onclick="buyGear('${g.id}')">${g.cost} 🪙</button>`;
    }

    div.innerHTML = `
      <div style="display:flex;align-items:center;gap:10px;">
        <div style="font-size:32px;">${renderVisual(g, 36)}</div>
        <div>
          <div style="font-weight:700;font-size:14px;">${g.name}</div>
          <div style="font-size:12px;color:#94a3b8;">+${g.bonus} к силе • Нужен ${g.reqLevel} ур.</div>
        </div>
      </div>
      ${btnHtml}
    `;
    gearList.appendChild(div);
  });

  const petList = document.getElementById('petList');
  petList.innerHTML = '';
  PETS.forEach(p => {
    const isOwned = state.ownedPets.includes(p.id);
    const isLocked = state.level < p.reqLevel;
    const div = document.createElement('div');
    div.className = `shop-item ${isLocked ? 'locked' : ''} ${isOwned ? 'owned' : ''}`;

    let btnHtml = '';
    if (isOwned) {
      btnHtml = `<button class="shop-buy-btn" style="background:#16a34a" disabled>В команде ✓</button>`;
    } else if (isLocked) {
      btnHtml = `<button class="shop-buy-btn" disabled>🔒 Ур. ${p.reqLevel}</button>`;
    } else {
      btnHtml = `<button class="shop-buy-btn" ${state.coins < p.cost ? 'disabled' : ''} onclick="buyPet('${p.id}')">${p.cost} 🪙</button>`;
    }

    div.innerHTML = `
      <div style="display:flex;align-items:center;gap:10px;">
        <div style="font-size:32px;">${renderVisual(p, 36)}</div>
        <div>
          <div style="font-weight:700;font-size:14px;">${p.name}</div>
          <div style="font-size:12px;color:#94a3b8;">Авто-урон: ${p.dps}/сек • Нужен ${p.reqLevel} ур.</div>
        </div>
      </div>
      ${btnHtml}
    `;
    petList.appendChild(div);
  });
}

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
    state.equippedPet = id;
    playSound(450, 850, 0.2);
    updateUI();
    renderShop();
  }
};

function updateUI() {
  document.getElementById('coins').innerText = Math.floor(state.coins);
  document.getElementById('levelNum').innerText = state.level;
  document.getElementById('powerNum').innerText = getTotalPower();
  document.getElementById('critNum').innerText = state.critChance;

  document.getElementById('stomachText').innerText = `${Math.ceil(state.stomach)} / ${state.maxStomach}`;
  const dps = getPetDps();
  document.getElementById('regenText').innerText = `Реген: +${getRegenPerSec()}/с ${dps > 0 ? `| Петы: -${dps}/с` : ''}`;

  const percent = Math.max(0, (state.stomach / state.maxStomach) * 100);
  document.getElementById('stomachFill').style.width = percent + '%';

  document.getElementById('powerCost').innerText = state.powerCost + ' 🪙';
  document.getElementById('critCost').innerText = state.critChance >= 60 ? 'MAX' : state.critCost + ' 🪙';

  document.getElementById('btnUpgradePower').disabled = state.coins < state.powerCost;
  document.getElementById('btnUpgradeCrit').disabled = state.coins < state.critCost || state.critChance >= 60;

  document.getElementById('catVisual').innerHTML = renderVisual(CAT_CONFIG, 125);
  const gearObj = GEARS.find(g => g.id === state.equippedGear);
  document.getElementById('catGear').innerHTML = renderVisual(gearObj, 48);
  const petObj = PETS.find(p => p.id === state.equippedPet);
  document.getElementById('petCompanion').innerHTML = renderVisual(petObj, 48);

  localStorage.setItem('cosmoCatV3Save', JSON.stringify(state));
}

// Клик по коту
document.getElementById('catBtn').addEventListener('pointerdown', (e) => {
  let damage = getTotalPower();
  const isCrit = Math.random() * 100 < state.critChance;
  if (isCrit) {
    damage *= 4;
    playSound(300, 650, 0.12);
    if (tg?.HapticFeedback) tg.HapticFeedback.impactOccurred('heavy');
  } else {
    playSound(200, 350, 0.06);
    if (tg?.HapticFeedback) tg.HapticFeedback.impactOccurred('light');
  }

  state.stomach -= damage;
  state.coins += Math.max(1, Math.ceil(damage / 2));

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
    state.coins += petDmg / 4;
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

// Случайные бусты на экране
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
      const prize = Math.round(state.level * 35 * Math.pow(1.15, state.level - 1));
      state.coins += prize;
      showFloatingText(`+${prize} 🪙!`, e.clientX, e.clientY, true);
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
setInterval(spawnRandomBoost, 11000);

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
    state.powerCost = Math.round(state.powerCost * 1.65);
    updateUI();
  }
});

document.getElementById('btnUpgradeCrit').addEventListener('click', () => {
  if (state.coins >= state.critCost && state.critChance < 60) {
    state.coins -= state.critCost;
    state.critChance += 5;
    state.critCost = Math.round(state.critCost * 1.75);
    updateUI();
  }
});

document.getElementById('resetBtn').addEventListener('click', () => {
  if (confirm('Сбросить прогресс и начать с 1 уровня?')) {
    localStorage.removeItem('cosmoCatV3Save');
    location.reload();
  }
});

updateUI();


// ВПИШИ СЮДА ДВА БОНУСНЫХ КОДА СЕРТИФИКАТОВ WB:
// ВПИШИ СЮДА ДВА БОНУСНЫХ КОДА СЕРТИФИКАТОВ WB:
const BONUS_CODES = [
  '3GSB-ECBM-EM9D-GVYM',
  'GNJ4-MX7Q-XHEP-BUKZ'
];

// Милые сообщения для 7 остальных коробок
const EMPTY_MESSAGES = [
  { icon: '🍊', text: 'Сладкий мандарин!' },
  { icon: '✨', text: 'Удача в 2027!' },
  { icon: '❄️', text: 'Снежинка счастья' },
  { icon: '🥂', text: 'За твои мечты!' },
  { icon: '🎄', text: 'Волшебство рядом' },
  { icon: '💖', text: 'Обнимашки!' },
  { icon: '⭐', text: 'Ты супер!' }
];

const form = document.getElementById('auth-form');
const errorMsg = document.getElementById('error-msg');
const loginScreen = document.getElementById('login-screen');
const giftScreen = document.getElementById('gift-screen');
const gameScreen = document.getElementById('game-screen');

const giftBox = document.getElementById('gift-box');
const certificateBox = document.getElementById('certificate-box');

const giftsGrid = document.getElementById('gifts-grid');
const gameStatus = document.getElementById('game-status');
const foundList = document.getElementById('found-list');
const finalWinMsg = document.getElementById('final-win-msg');

// 1. Проверка личности
if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name')?.value.trim().toLowerCase() || '';
    const surname = document.getElementById('surname')?.value.trim().toLowerCase() || '';
    const age = document.getElementById('age')?.value.trim() || '';

    if (name === 'алина' && surname === 'идрисова' && age === '18') {
      errorMsg?.classList.add('hidden');
      loginScreen?.classList.add('hidden');
      giftScreen?.classList.remove('hidden');
    } else if (errorMsg) {
      errorMsg.classList.remove('hidden');
      errorMsg.style.animation = 'none';
      errorMsg.offsetHeight;
      errorMsg.style.animation = null;
    }
  });
}

// 2. Открытие первого подарка
if (giftBox && certificateBox) {
  giftBox.addEventListener('click', function () {
    giftBox.classList.add('hidden');
    certificateBox.classList.remove('hidden');
  });
}

// 3. Клики по кнопкам (копирование первого кода и запуск бонусной игры)
document.addEventListener('click', function (e) {
  const copyBtn = e.target.closest('.copy-btn');
  if (copyBtn) {
    const code = document.getElementById('promo-code')?.textContent.trim() || '';
    if (code) copyText(code, copyBtn);
    return;
  }

  const startBtn = e.target.closest('#start-game-btn');
  if (startBtn) {
    giftScreen?.classList.add('hidden');
    gameScreen?.classList.remove('hidden');
    initBonusGame();
  }
});

function initBonusGame() {
  if (!giftsGrid) return;

  const items = [
    { type: 'win', code: BONUS_CODES[0] },
    { type: 'win', code: BONUS_CODES[1] },
    ...EMPTY_MESSAGES.map(msg => ({ type: 'empty', ...msg }))
  ];

  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }

  let foundCount = 0;
  giftsGrid.innerHTML = '';
  if (foundList) foundList.innerHTML = '';
  finalWinMsg?.classList.add('hidden');

  if (gameStatus) {
    gameStatus.innerHTML = 'Открывай коробки: осталось найти <strong>2 из 2</strong>';
  }

  items.forEach((item, index) => {
    const box = document.createElement('div');
    box.className = 'mini-gift';
    box.innerHTML = `
      <span class="icon">🎁</span>
      <span class="label">Коробка №${index + 1}</span>
    `;

    box.addEventListener('click', function () {
      if (box.classList.contains('opened')) return;
      box.classList.add('opened');

      if (item.type === 'win') {
        box.classList.add('win');
        box.innerHTML = `
          <span class="icon">💜</span>
          <span class="label">Сертификат WB!</span>
        `;
        foundCount++;
        addFoundCertificate(item.code, foundCount);

        const left = 2 - foundCount;
        if (gameStatus) {
          if (left > 0) {
            gameStatus.innerHTML = `Круто! Один есть! Осталось найти: <strong>${left} из 2</strong>`;
          } else {
            gameStatus.innerHTML = 'Все <strong>2 из 2</strong> сертификатов найдены! 🎉';
            finalWinMsg?.classList.remove('hidden');
          }
        }
      } else {
        box.classList.add('empty');
        box.innerHTML = `
          <span class="icon">${item.icon}</span>
          <span class="label">${item.text}</span>
        `;
      }
    });

    giftsGrid.appendChild(box);
  });
}

function addFoundCertificate(code, number) {
  if (!foundList) return;

  const card = document.createElement('div');
  card.className = 'found-cert';
  card.innerHTML = `
    <div class="found-cert-info">
      <div class="found-cert-title">Бонусный сертификат №${number}</div>
      <div class="found-cert-code">${code}</div>
    </div>
    <button type="button" class="mini-copy-btn">Скопировать</button>
  `;

  const btn = card.querySelector('.mini-copy-btn');
  btn.addEventListener('click', () => copyText(code, btn));
  foundList.appendChild(card);
}

function copyText(text, btnElement) {
  navigator.clipboard.writeText(text).then(() => {
    const oldText = btnElement.textContent;
    btnElement.textContent = 'Скопировано! ✅';
    setTimeout(() => {
      btnElement.textContent = oldText;
    }, 2000);
  });
}
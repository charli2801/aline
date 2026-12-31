const form = document.getElementById('auth-form');
const errorMsg = document.getElementById('error-msg');
const loginScreen = document.getElementById('login-screen');
const giftScreen = document.getElementById('gift-screen');
const giftBox = document.getElementById('gift-box');
const certificateBox = document.getElementById('certificate-box');
const copyBtn = document.getElementById('copy-btn');
const promoCode = document.getElementById('promo-code');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim().toLowerCase();
  const surname = document.getElementById('surname').value.trim().toLowerCase();
  const age = document.getElementById('age').value.trim();

  if (name === 'алина' && surname === 'идрисова' && age === '18') {
    errorMsg.classList.add('hidden');
    loginScreen.classList.add('hidden');
    giftScreen.classList.remove('hidden');
  } else {
    errorMsg.classList.remove('hidden');
    // Перезапуск анимации тряски при повторной ошибке
    errorMsg.style.animation = 'none';
    errorMsg.offsetHeight;
    errorMsg.style.animation = null;
  }
});

// Открытие коробки с подарком
giftBox.addEventListener('click', function () {
  giftBox.classList.add('hidden');
  certificateBox.classList.remove('hidden');
});

// Копирование кода сертификата
copyBtn.addEventListener('click', function () {
  navigator.clipboard.writeText(promoCode.textContent.trim()).then(() => {
    copyBtn.textContent = 'Скопировано! ✅';
    setTimeout(() => {
      copyBtn.textContent = 'Скопировать код';
    }, 2000);
  });
});
const symbols = [
  '<img src="img/anh1.jpg" alt="1" loading="lazy" style="width:100%;height:100%;object-fit:cover;border-radius:12px;">',
  '<img src="img/anh2.jpg" alt="2" loading="lazy" style="width:100%;height:100%;object-fit:cover;border-radius:12px;">',
  '<img src="img/anh3.jpg" alt="3" loading="lazy" style="width:100%;height:100%;object-fit:cover;border-radius:12px;">',
  '<img src="img/anh4.jpg" alt="4" loading="lazy" style="width:100%;height:100%;object-fit:cover;border-radius:12px;">',
  '<img src="img/anh5.jpg" alt="5" loading="lazy" style="width:100%;height:100%;object-fit:cover;border-radius:12px;">',
  '<img src="img/anh6.jpg" alt="6" loading="lazy" style="width:100%;height:100%;object-fit:cover;border-radius:12px;">',
  '<img src="img/anh7.jpg" alt="7" loading="lazy" style="width:100%;height:100%;object-fit:cover;border-radius:12px;">',
  '<img src="img/anh8.jpg" alt="8" loading="lazy" style="width:100%;height:100%;object-fit:cover;border-radius:12px;">',
  '<img src="img/anh.jpg" alt="9" loading="lazy"  style="width:100%;height:100%;object-fit:cover;border-radius:12px;">'
];

let cards = [];
let flippedCards = [];

function createCard(symbol, index) {
  return `
    <div class="card" data-index="${index}" onclick="flipCard(${index})">
      <div class="card-inner">
        <div class="card-front">💗</div>
        <div class="card-back">${symbol}</div>
      </div>
    </div>
  `;
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function initGame() {
  // Tạo 9 thẻ, mỗi thẻ 1 ảnh khác nhau
  cards = shuffle([...symbols]);
  flippedCards = [];

  const container = document.getElementById('gameContainer');
  container.innerHTML = cards.map((s, i) => createCard(s, i)).join('');

  // Ẩn nút quà
  const giftBtn = document.getElementById('giftBtn');
  giftBtn.style.display = 'none';
  giftBtn.classList.remove('show');
  giftBtn.disabled = true;
}

function flipCard(index) {
  const all = document.querySelectorAll('.card');
  const el = all[index];
  if (!el || el.classList.contains('flipped')) return;

  el.classList.add('flipped');
  flippedCards.push(index);

  // Khi đã lật đủ 9 thẻ thì hiện nút quà
  if (flippedCards.length === 9) {
    const giftBtn = document.getElementById('giftBtn');
    giftBtn.style.display = 'inline-block';
    requestAnimationFrame(() => giftBtn.classList.add('show'));
    giftBtn.disabled = false;
  }
}

// Không cần checkMatch nữa

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('giftBtn').addEventListener('click', () => {
    // Lưu thời điểm chuyển động background
    const start = performance.now();
    localStorage.setItem('bg_anim_start', start);
    window.location.href = 'giaodien3.html';
  });
  initGame();
});

window.addEventListener("click", function() {
  const music = document.getElementById("bgMusic");
  music.play();
}, { once: true });

window.flipCard = flipCard;

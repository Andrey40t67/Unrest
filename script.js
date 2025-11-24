const products = [
  { name: 'Pink Velvet Hog', type: ['soft', 'gem'], material: 'Серебро 925 / турмалин', price: '74 000 ₽', badge: 'New', tone: 'pink' },
  { name: 'Obsidian Boar', type: ['bold'], material: 'Чёрный родий, оникс', price: '82 000 ₽', badge: 'Limited', tone: 'dark' },
  { name: 'Crystal Snout', type: ['gem', 'soft'], material: 'Гранёный кварц', price: '59 000 ₽', badge: 'Glow', tone: 'blue' },
  { name: 'Royal Truffle', type: ['bold', 'gem'], material: 'Золото 585, сапфир', price: '128 000 ₽', badge: 'Custom', tone: 'gold' },
  { name: 'Noir Piglet', type: ['bold'], material: 'Оксидированное серебро', price: '51 000 ₽', badge: 'Matte', tone: 'dark' },
  { name: 'Cloudy Sniff', type: ['soft'], material: 'Сатин-финиш, жемчуг', price: '64 000 ₽', badge: 'Pearl', tone: 'blue' },
];

const palette = {
  pink: 'linear-gradient(135deg, rgba(255, 109, 176, 0.4), rgba(255, 175, 81, 0.35))',
  dark: 'linear-gradient(135deg, rgba(0, 0, 0, 0.4), rgba(255, 255, 255, 0.08))',
  blue: 'linear-gradient(135deg, rgba(138, 198, 255, 0.35), rgba(255, 255, 255, 0.12))',
  gold: 'linear-gradient(135deg, rgba(255, 230, 180, 0.35), rgba(255, 175, 81, 0.4))'
};

const productGrid = document.getElementById('productGrid');
const filterButtons = document.querySelectorAll('.chip');

function renderProducts(filter = 'all') {
  productGrid.innerHTML = '';
  products
    .filter(p => filter === 'all' || p.type.includes(filter))
    .forEach(p => {
      const card = document.createElement('article');
      card.className = 'card reveal';
      card.innerHTML = `
        <span class="badge">${p.badge}</span>
        <div class="media" style="background:${palette[p.tone]}"></div>
        <h3>${p.name}</h3>
        <p>${p.material}</p>
        <div class="card-footer">
          <span class="meta-number">${p.price}</span>
          <button class="ghost">В корзину</button>
        </div>
      `;
      productGrid.appendChild(card);
    });
  requestAnimationFrame(initReveal);
}

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProducts(btn.dataset.filter);
  });
});

// Carousel
const track = document.querySelector('.carousel-track');
const items = document.querySelectorAll('.carousel-item');
const prev = document.querySelector('.carousel-control.prev');
const next = document.querySelector('.carousel-control.next');
let currentIndex = 0;

function updateCarousel() {
  track.style.transform = `translateX(-${currentIndex * 100}%)`;
}

prev.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + items.length) % items.length;
  updateCarousel();
});

next.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % items.length;
  updateCarousel();
});

setInterval(() => {
  currentIndex = (currentIndex + 1) % items.length;
  updateCarousel();
}, 5000);

// Theme toggle
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

function setTheme(isDark) {
  if (isDark) {
    body.classList.add('dark-theme');
    themeToggle.textContent = 'Светлее';
  } else {
    body.classList.remove('dark-theme');
    themeToggle.textContent = 'Темнее';
  }
}

themeToggle.addEventListener('click', () => {
  const isDark = !body.classList.contains('dark-theme');
  setTheme(isDark);
});

// Scroll reveal
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

function initReveal() {
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// Parallax tilt for hero card
const ringCard = document.querySelector('.glass-card');
ringCard.addEventListener('mousemove', (e) => {
  const rect = ringCard.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width - 0.5;
  const y = (e.clientY - rect.top) / rect.height - 0.5;
  ringCard.style.transform = `rotateX(${y * -6}deg) rotateY(${x * 8}deg)`;
});
ringCard.addEventListener('mouseleave', () => {
  ringCard.style.transform = 'rotateX(0) rotateY(0)';
});

// Simulated video click
const atelierVideo = document.getElementById('atelier-video');
if (atelierVideo) {
  atelierVideo.addEventListener('click', () => {
    atelierVideo.classList.add('shimmer');
    atelierVideo.innerHTML = '<div class="play-circle">▶</div><div class="lede" style="padding:1rem">Загрузка бэкстейджа...</div>';
    setTimeout(() => {
      atelierVideo.innerHTML = '<div class="play-circle">▶</div><div class="lede" style="padding:1rem">Видео-демо готово</div>';
      atelierVideo.classList.remove('shimmer');
    }, 1800);
  });
}

// Smooth anchor scroll
const anchorLinks = document.querySelectorAll('a[href^="#"]');
anchorLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// On load
window.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  setTheme(false);
  initReveal();
});

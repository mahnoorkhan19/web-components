// ---------- Theme toggle ----------
const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;
const saved = localStorage.getItem('uikit-theme');
if (saved) {
  root.setAttribute('data-theme', saved);
  themeToggle.textContent = saved === 'dark' ? '☀️ Light mode' : '🌙 Dark mode';
}
themeToggle.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  localStorage.setItem('uikit-theme', next);
  themeToggle.textContent = next === 'dark' ? '☀️ Light mode' : '🌙 Dark mode';
});

// ---------- Tabs ----------
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');
tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    tabButtons.forEach(b => b.classList.remove('active'));
    tabPanels.forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.querySelector(`.tab-panel[data-panel="${btn.dataset.tab}"]`).classList.add('active');
  });
});

// ---------- Accordion ----------
document.querySelectorAll('.accordion-trigger').forEach(trigger => {
  trigger.addEventListener('click', () => {
    const item = trigger.closest('.accordion-item');
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

// ---------- Modal ----------
const modalOverlay = document.getElementById('modalOverlay');
const openModal = document.getElementById('openModal');
const closeModal = document.getElementById('closeModal');
const cancelModal = document.getElementById('cancelModal');
const confirmModal = document.getElementById('confirmModal');

function showModal() { modalOverlay.classList.add('open'); }
function hideModal() { modalOverlay.classList.remove('open'); }

openModal.addEventListener('click', showModal);
closeModal.addEventListener('click', hideModal);
cancelModal.addEventListener('click', hideModal);
modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) hideModal(); });
confirmModal.addEventListener('click', () => { hideModal(); showToast('success', 'Action confirmed!'); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hideModal(); });

// ---------- Carousel ----------
const track = document.getElementById('carouselTrack');
const slides = track.children;
const dotsContainer = document.getElementById('carouselDots');
let currentSlide = 0;

[...slides].forEach((_, i) => {
  const dot = document.createElement('button');
  dot.className = 'dot' + (i === 0 ? ' active' : '');
  dot.addEventListener('click', () => goToSlide(i));
  dotsContainer.appendChild(dot);
});

function goToSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  track.style.transform = `translateX(-${currentSlide * 100}%)`;
  [...dotsContainer.children].forEach((d, i) => d.classList.toggle('active', i === currentSlide));
}

document.getElementById('prevSlide').addEventListener('click', () => goToSlide(currentSlide - 1));
document.getElementById('nextSlide').addEventListener('click', () => goToSlide(currentSlide + 1));

let autoplay = setInterval(() => goToSlide(currentSlide + 1), 4000);
track.closest('.carousel').addEventListener('mouseenter', () => clearInterval(autoplay));
track.closest('.carousel').addEventListener('mouseleave', () => {
  autoplay = setInterval(() => goToSlide(currentSlide + 1), 4000);
});

// ---------- Form validation ----------
const form = document.getElementById('signupForm');
const formSuccess = document.getElementById('formSuccess');

const validators = {
  name: (v) => v.trim().length >= 2 || 'Name must be at least 2 characters',
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Enter a valid email address',
  password: (v) => v.length >= 8 || 'Password must be at least 8 characters',
};

function validateField(input) {
  const result = validators[input.name](input.value);
  const errorEl = form.querySelector(`.error-msg[data-for="${input.name}"]`);
  if (result === true) {
    input.classList.remove('invalid');
    input.classList.add('valid');
    errorEl.textContent = '';
    return true;
  } else {
    input.classList.remove('valid');
    input.classList.add('invalid');
    errorEl.textContent = result;
    return false;
  }
}

Object.keys(validators).forEach(name => {
  const input = form.elements[name];
  input.addEventListener('input', () => validateField(input));
  input.addEventListener('blur', () => validateField(input));
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const allValid = Object.keys(validators)
    .map(name => validateField(form.elements[name]))
    .every(Boolean);
  if (allValid) {
    formSuccess.classList.add('show');
    showToast('success', 'Account created!');
    form.reset();
    form.querySelectorAll('input').forEach(i => i.classList.remove('valid'));
    setTimeout(() => formSuccess.classList.remove('show'), 3000);
  } else {
    showToast('error', 'Please fix the errors in the form');
  }
});

// ---------- Toast notifications ----------
const toastContainer = document.getElementById('toastContainer');
const icons = { success: '✅', error: '⚠️', info: 'ℹ️' };

function showToast(type, message) {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${icons[type]}</span><span>${message}</span>`;
  toastContainer.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

document.querySelectorAll('[data-toast]').forEach(btn => {
  btn.addEventListener('click', () => {
    const type = btn.dataset.toast;
    const messages = {
      success: 'Operation completed successfully!',
      error: 'Something went wrong. Please try again.',
      info: 'Here is something you should know.',
    };
    showToast(type, messages[type]);
  });
});

// ---------- Star rating ----------
const stars = document.querySelectorAll('.star');
const ratingValue = document.getElementById('ratingValue');
let selectedRating = 0;

function paintStars(value) {
  stars.forEach(s => s.classList.toggle('active', Number(s.dataset.value) <= value));
}

stars.forEach(star => {
  star.addEventListener('mouseenter', () => paintStars(Number(star.dataset.value)));
  star.addEventListener('mouseleave', () => paintStars(selectedRating));
  star.addEventListener('click', () => {
    selectedRating = Number(star.dataset.value);
    paintStars(selectedRating);
    ratingValue.textContent = `${selectedRating} / 5`;
  });
});

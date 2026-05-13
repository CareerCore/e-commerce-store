// Header shadow on scroll
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 8);
});

// Mobile menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger?.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks?.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => navLinks.classList.remove('open'))
);

// Cart counter
let cart = 0;
const cartCount = document.querySelector('.cart-count');
document.querySelectorAll('.add-cart').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    cart++;
    cartCount.textContent = cart;
    btn.textContent = '✓ Added';
    btn.style.background = '#566641';
    btn.style.color = '#fff';
    setTimeout(() => {
      btn.textContent = '+ Add to bag';
      btn.style.background = '';
      btn.style.color = '';
    }, 1400);
  });
});

// Newsletter
document.getElementById('newsletter')?.addEventListener('submit', e => {
  e.preventDefault();
  const btn = e.target.querySelector('button');
  const original = btn.textContent;
  btn.textContent = '✓ Code sent — check your inbox';
  btn.disabled = true;
  setTimeout(() => { btn.textContent = original; btn.disabled = false; e.target.reset(); }, 2800);
});

// Reveal on scroll
const revealTargets = document.querySelectorAll(
  '.hero-text, .hero-visual, .about-img, .about-text, .section-head, .cat-card, .product, .why-card, .testi, .getoff-grid > *, .footer-grid > *'
);
revealTargets.forEach(el => el.classList.add('reveal'));

const io = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('in'), i * 60);
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealTargets.forEach(el => io.observe(el));
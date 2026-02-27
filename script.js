/* ═══════════════════════════════════════════════
   RANJITH K – PORTFOLIO v3 JAVASCRIPT
═══════════════════════════════════════════════ */

// Navbar scroll + active link
const navbar = document.getElementById('navbar');
const btt = document.getElementById('back-to-top');
const navLinks = document.querySelectorAll('.nav-link');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-links');

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  navbar.classList.toggle('scrolled', y > 50);
  btt.classList.toggle('visible', y > 480);

  let cur = '';
  document.querySelectorAll('section[id]').forEach(s => { if (y >= s.offsetTop - 170) cur = s.id; });
  navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${cur}`));
}, { passive: true });

// Hamburger
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navMenu.classList.toggle('open');
  document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
});
navMenu.querySelectorAll('.nav-link, .nav-resume').forEach(l => l.addEventListener('click', () => {
  hamburger.classList.remove('open');
  navMenu.classList.remove('open');
  document.body.style.overflow = '';
}));

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
  });
});

// Scroll reveal
const ro = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); ro.unobserve(e.target); } });
}, { threshold: 0.1 });
window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.reveal').forEach(el => ro.observe(el));
});

// Contact form
const form = document.getElementById('contact-form');
const success = document.getElementById('form-success');
const subBtn = document.getElementById('submit-btn');

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const n = form.name.value.trim(), em = form.email.value.trim(), m = form.message.value.trim();
    const ok = n && m && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em);
    if (!ok) {
      ['form-name', 'form-email', 'form-message'].forEach(id => {
        const el = document.getElementById(id); el.style.animation = 'shake 0.4s';
        el.addEventListener('animationend', () => el.style.animation = '', { once: true });
      });
      return;
    }
    subBtn.disabled = true;
    subBtn.querySelector('.btn-text').textContent = 'Sending…';
    setTimeout(() => {
      subBtn.disabled = false;
      subBtn.querySelector('.btn-text').textContent = 'Send Message';
      success.hidden = false; form.reset();
      setTimeout(() => success.hidden = true, 5000);
    }, 1400);
  });
}

// Particles
(function () {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, pts = [];
  const N = 50;
  function resize() { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight; }
  resize(); window.addEventListener('resize', resize);

  class P {
    constructor() { this.reset(true); }
    reset(init) {
      this.x = Math.random() * W; this.y = init ? Math.random() * H : -5;
      this.vx = (Math.random() - 0.5) * 0.45; this.vy = (Math.random() - 0.5) * 0.45;
      this.r = Math.random() * 1.6 + 0.5;
      this.a = Math.random() * 0.5 + 0.15;
      this.isEm = Math.random() > 0.45; // emerald vs amber
    }
    step() {
      this.x += this.vx; this.y += this.vy;
      if (this.x < 0 || this.x > W) this.vx *= -1;
      if (this.y < 0 || this.y > H) this.vy *= -1;
    }
    draw() {
      const c = this.isEm ? `rgba(16,185,129,${this.a})` : `rgba(245,158,11,${this.a * 0.7})`;
      ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = c; ctx.fill();
    }
  }
  for (let i = 0; i < N; i++) pts.push(new P());

  function connect() {
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
      const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d < 105) {
        ctx.strokeStyle = `rgba(16,185,129,${(1 - d / 105) * 0.12})`;
        ctx.lineWidth = 0.7;
        ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke();
      }
    }
  }
  function loop() { ctx.clearRect(0, 0, W, H); pts.forEach(p => { p.step(); p.draw(); }); connect(); requestAnimationFrame(loop); }
  loop();
})();

// Inject shake keyframes
const s = document.createElement('style');
s.textContent = '@keyframes shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-5px)}40%{transform:translateX(5px)}60%{transform:translateX(-3px)}80%{transform:translateX(3px)}}';
document.head.appendChild(s);

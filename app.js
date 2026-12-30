document.documentElement.classList.add('js');

// Bilingual toggle (Both / English only / Hindi only)
function setLanguage(mode) {
  document.body.classList.remove('only-en', 'only-hi');
  if (mode !== 'both') document.body.classList.add(mode);
  document.querySelectorAll('.lang-switcher button').forEach((b) => b.classList.remove('active'));
  const id = { both: 'btn-both', 'only-en': 'btn-en', 'only-hi': 'btn-hi' }[mode];
  document.getElementById(id).classList.add('active');
  try { localStorage.setItem('snj-lang', mode); } catch (e) {}
}
try { const saved = localStorage.getItem('snj-lang'); if (saved) setLanguage(saved); } catch (e) {}

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  revealEls.forEach((el, i) => { el.style.transitionDelay = (i % 3) * 90 + 'ms'; io.observe(el); });
} else {
  revealEls.forEach((el) => el.classList.add('in'));
}

// Hide reel cards whose video file is not uploaded yet
const videoCards = document.querySelectorAll('.video-card');
videoCards.forEach((card) => {
  const src = card.querySelector('source');
  src.addEventListener('error', () => {
    card.style.display = 'none';
    if ([...videoCards].every((c) => c.style.display === 'none')) document.getElementById('reels').style.display = 'none';
  });
});

// Gold glitter background
const canvas = document.getElementById('glitter-canvas');
const ctx = canvas.getContext('2d');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let glitters = [];
function resizeCanvas() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Glitter {
  constructor() { this.reset(true); }
  reset(initial) {
    this.x = Math.random() * canvas.width;
    this.y = initial ? Math.random() * canvas.height : canvas.height + 10;
    this.size = Math.random() * 2.4 + 0.6;
    this.speedY = Math.random() * 0.4 + 0.12;
    this.speedX = (Math.random() - 0.5) * 0.25;
    this.alpha = Math.random();
    this.tw = Math.random() * 0.025 + 0.008;
  }
  update() {
    this.y -= this.speedY; this.x += this.speedX; this.alpha += this.tw;
    if (this.alpha >= 1 || this.alpha <= 0.1) this.tw = -this.tw;
    if (this.y < -10) this.reset(false);
  }
  draw() {
    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, this.alpha));
    ctx.fillStyle = '#fae39c'; ctx.shadowBlur = 8; ctx.shadowColor = '#d4af37';
    ctx.beginPath();
    ctx.moveTo(this.x, this.y - this.size * 1.6); ctx.lineTo(this.x + this.size * 0.6, this.y);
    ctx.lineTo(this.x, this.y + this.size * 1.6); ctx.lineTo(this.x - this.size * 0.6, this.y);
    ctx.closePath(); ctx.fill(); ctx.restore();
  }
}
const count = window.innerWidth < 700 ? 45 : 90;
for (let i = 0; i < count; i++) glitters.push(new Glitter());
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  glitters.forEach((g) => { if (!reduce) g.update(); g.draw(); });
  if (!reduce) requestAnimationFrame(animate);
}
animate();

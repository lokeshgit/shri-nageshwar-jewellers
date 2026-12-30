// Bilingual Toggle (English + Hindi / English Only / Hindi Only)
function setLanguage(mode) {
  document.body.className = mode === 'both' ? '' : mode;

  document.querySelectorAll('.lang-switcher button').forEach((btn) => {
    btn.classList.remove('active');
  });

  if (mode === 'both') document.getElementById('btn-both').classList.add('active');
  if (mode === 'only-en') document.getElementById('btn-en').classList.add('active');
  if (mode === 'only-hi') document.getElementById('btn-hi').classList.add('active');
}

// Gold Glitter Background Particle Animation
const canvas = document.getElementById('glitter-canvas');
const ctx = canvas.getContext('2d');
let glitters = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class GlitterParticle {
  constructor() {
    this.reset(true);
  }

  reset(initial = false) {
    this.x = Math.random() * canvas.width;
    this.y = initial ? Math.random() * canvas.height : canvas.height + 10;
    this.size = Math.random() * 2.6 + 0.6;
    this.speedY = Math.random() * 0.45 + 0.15;
    this.speedX = (Math.random() - 0.5) * 0.25;
    this.alpha = Math.random();
    this.twinkleSpeed = Math.random() * 0.025 + 0.008;
  }

  update() {
    this.y -= this.speedY;
    this.x += this.speedX;
    this.alpha += this.twinkleSpeed;

    if (this.alpha >= 1 || this.alpha <= 0.1) {
      this.twinkleSpeed = -this.twinkleSpeed;
    }

    if (this.y < -10) {
      this.reset(false);
    }
  }

  draw() {
    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, this.alpha));
    ctx.fillStyle = '#fae39c';
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#d4af37';

    // Draw 4-point sparkle diamond
    ctx.beginPath();
    ctx.moveTo(this.x, this.y - this.size * 1.6);
    ctx.lineTo(this.x + this.size * 0.6, this.y);
    ctx.lineTo(this.x, this.y + this.size * 1.6);
    ctx.lineTo(this.x - this.size * 0.6, this.y);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

for (let i = 0; i < 110; i++) {
  glitters.push(new GlitterParticle());
}

function animateGlitter() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const particle of glitters) {
    particle.update();
    particle.draw();
  }
  requestAnimationFrame(animateGlitter);
}

animateGlitter();

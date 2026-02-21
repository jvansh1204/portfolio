// ==================== CUSTOM CURSOR ====================
const cursorDot = document.getElementById('cursor-dot');
const cursorRing = document.getElementById('cursor-ring');
let mouseX = 0, mouseY = 0;
let ringX = 0, ringY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.left = mouseX + 'px';
  cursorDot.style.top = mouseY + 'px';
});

function animateRing() {
  ringX += (mouseX - ringX) * 0.14;
  ringY += (mouseY - ringY) * 0.14;
  cursorRing.style.left = ringX + 'px';
  cursorRing.style.top = ringY + 'px';
  requestAnimationFrame(animateRing);
}
animateRing();

// Add hover effect to interactive elements
const interactiveElements = document.querySelectorAll('a, button, .project-card, .edu-card, .contact-link');
interactiveElements.forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('hover'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('hover'));
});

// ==================== PARTICLES ====================
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');
let width, height, particles = [];

function resizeCanvas() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = Math.random() * width;
    this.y = Math.random() * height;
    this.size = Math.random() * 1.2 + 0.3;
    this.vx = (Math.random() - 0.5) * 0.3;
    this.vy = (Math.random() - 0.5) * 0.3;
    this.opacity = Math.random() * 0.35 + 0.05;
    this.color = Math.random() > 0.5 ? '0,200,255' : '0,255,157';
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0 || this.x > width || this.y < 0 || this.y > height) {
      this.reset();
    }
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${this.color},${this.opacity})`;
    ctx.fill();
  }
}

// Create particles
for (let i = 0; i < 100; i++) {
  particles.push(new Particle());
}

function animateParticles() {
  ctx.clearRect(0, 0, width, height);

  particles.forEach(p => {
    p.update();
    p.draw();
  });

  // Draw connections between nearby particles
  particles.forEach((a, i) => {
    particles.slice(i + 1).forEach(b => {
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      if (distance < 90) {
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(0,200,255,${0.035 * (1 - distance / 90)})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    });
  });

  requestAnimationFrame(animateParticles);
}
animateParticles();

// ==================== NAVIGATION SCROLL ====================
const mainNav = document.getElementById('main-nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    mainNav.classList.add('scrolled');
  } else {
    mainNav.classList.remove('scrolled');
  }
});

// ==================== LIVE CHART ====================
let chartData = [];
const CHART_POINTS = 55;

// Initialize chart data
for (let i = 0; i < CHART_POINTS; i++) {
  if (i === 0) {
    chartData.push(100);
  } else {
    chartData.push(chartData[i - 1] + (Math.random() - 0.43) * 2);
  }
}

function updateChart() {
  const lastValue = chartData[chartData.length - 1];
  const newValue = lastValue + (Math.random() - 0.43) * 2.5;
  chartData.push(newValue);
  if (chartData.length > CHART_POINTS) {
    chartData.shift();
  }

  const chartWidth = 440;
  const chartHeight = 150;
  const minVal = Math.min(...chartData) - 3;
  const maxVal = Math.max(...chartData) + 3;

  const scaleY = (val) => chartHeight - ((val - minVal) / (maxVal - minVal)) * chartHeight;
  const scaleX = (i) => (i / (chartData.length - 1)) * chartWidth;

  const lastX = scaleX(chartData.length - 1);
  const lastY = scaleY(chartData[chartData.length - 1]);

  const pathData = chartData.map((val, i) => {
    return (i === 0 ? 'M' : 'L') + scaleX(i) + ',' + scaleY(val);
  }).join(' ');

  const chartLine = document.getElementById('chart-line');
  const chartArea = document.getElementById('chart-area');
  const chartDot = document.getElementById('chart-dot');

  if (chartLine && chartArea && chartDot) {
    chartLine.setAttribute('d', pathData);
    chartArea.setAttribute('d', pathData + ` L${lastX},${chartHeight} L0,${chartHeight} Z`);
    chartDot.setAttribute('cx', lastX);
    chartDot.setAttribute('cy', lastY);

    // Update change percentage
    const change = ((chartData[chartData.length - 1] - chartData[0]) / chartData[0] * 100).toFixed(2);
    const changeElement = document.getElementById('chart-change');
    if (changeElement) {
      changeElement.textContent = (change > 0 ? '+' : '') + change + '%';
      changeElement.style.color = change > 0 ? '#00ff9d' : '#ff3366';
    }

    // Update indicators
    const rsiValue = document.getElementById('rsi-value');
    const macdValue = document.getElementById('macd-value');
    if (rsiValue) rsiValue.textContent = (45 + Math.random() * 25).toFixed(1);
    if (macdValue) macdValue.textContent = (Math.random() > 0.5 ? '+' : '') + (Math.random() * 18 - 5).toFixed(1);
  }
}

setInterval(updateChart, 900);

// ==================== TICKER ====================
const tickers = [
  {symbol: 'NIFTY50', price: '22,847', change: '+0.82%', up: true},
  {symbol: 'SENSEX', price: '75,412', change: '+0.71%', up: true},
  {symbol: 'RELIANCE', price: '2,941', change: '-0.34%', up: false},
  {symbol: 'TCS', price: '3,812', change: '+1.12%', up: true},
  {symbol: 'HDFCBANK', price: '1,624', change: '+0.55%', up: true},
  {symbol: 'INFY', price: '1,521', change: '-0.22%', up: false},
  {symbol: 'BTC/USD', price: '67,204', change: '+2.14%', up: true},
  {symbol: 'NIFTYBANK', price: '48,921', change: '+0.43%', up: true},
  {symbol: 'VIX', price: '13.42', change: '-4.21%', up: false},
  {symbol: 'WIPRO', price: '482', change: '-0.11%', up: false},
  {symbol: 'BAJFIN', price: '7,241', change: '+1.32%', up: true}
];

const tickerElement = document.getElementById('ticker-element');
if (tickerElement) {
  const tickerHTML = [...tickers, ...tickers].map(t => `
    <div class="ticker-item">
      <span class="ticker-dot"></span>
      <span class="ticker-symbol">${t.symbol}</span>
      <span class="ticker-price">${t.price}</span>
      <span class="${t.up ? 'ticker-up' : 'ticker-down'}">${t.change}</span>
    </div>
  `).join('');
  tickerElement.innerHTML = tickerHTML;
}

// ==================== REVEAL ON SCROLL ====================
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('on');
      
      // Animate skill bars when they come into view
      entry.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
        const width = bar.getAttribute('data-width');
        if (width) {
          setTimeout(() => {
            bar.style.width = width + '%';
            bar.classList.add('filled');
          }, 100);
        }
      });
      
      revealObserver.unobserve(entry.target);
    }
  });
}, {threshold: 0.12});

revealElements.forEach(el => revealObserver.observe(el));

// ==================== CONTACT FORM ====================
function handleSubmit() {
  const submitBtn = document.getElementById('submit-btn');
  if (submitBtn) {
    submitBtn.textContent = 'Message Sent ✓';
    submitBtn.style.background = '#00ff9d';
    setTimeout(() => {
      submitBtn.textContent = 'Send Message →';
      submitBtn.style.background = '#00c8ff';
    }, 3000);
  }
}

// Make handleSubmit globally available
window.handleSubmit = handleSubmit;

// ==================== MAGNETIC BUTTONS ====================
const magneticButtons = document.querySelectorAll('.btn-glow, .btn-ghost');
magneticButtons.forEach(btn => {
  btn.addEventListener('mousemove', function(e) {
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    this.style.transform = `translate(${x * 0.14}px, ${y * 0.14}px)`;
  });

  btn.addEventListener('mouseleave', function() {
    this.style.transform = '';
  });
});

// ==================== SMOOTH SCROLL ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

console.log('Portfolio loaded successfully! 🚀');

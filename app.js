/* ============================================================
   NeuralAI — Premium Interactions & Animations (v2)
   Pure CSS + Web APIs only. No third-party animation libs.
   ============================================================ */

'use strict';

// ─── Page Loader ───────────────────────────────────────────
const loader = document.getElementById('page-loader');

window.addEventListener('load', () => {
  setTimeout(() => {
    loader.classList.add('hidden');
    // Trigger hero entrance animations after loader
    document.querySelectorAll('.hero .reveal-up, .hero .reveal-float').forEach(el => {
      el.classList.add('visible');
    });
    startCounters();
  }, 620);
});

// ─── Inject Dynamic Keyframes ──────────────────────────────
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes particleRise {
    0%   { transform: translateY(0) translateX(0) scale(1); opacity: 0; }
    10%  { opacity: 0.4; }
    90%  { opacity: 0.15; }
    100% { transform: translateY(-100vh) translateX(0) scale(0.2); opacity: 0; }
  }
  @keyframes rippleAnim {
    0%   { width: 0; height: 0; opacity: 0.7; }
    100% { width: 220px; height: 220px; opacity: 0; }
  }
`;
document.head.appendChild(styleSheet);

// ─── Navigation ────────────────────────────────────────────
const nav        = document.getElementById('nav');
const navToggle  = document.getElementById('nav-toggle');
const navMobile  = document.getElementById('nav-mobile');

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  nav.classList.toggle('scrolled', y > 20);

  // Highlight active section in nav
  document.querySelectorAll('section[id]').forEach(sec => {
    const top    = sec.offsetTop - 110;
    const bottom = top + sec.offsetHeight;
    const link   = document.querySelector(`.nav-link[href="#${sec.id}"]`);
    if (link) link.classList.toggle('active', y >= top && y < bottom);
  });
}, { passive: true });

navToggle.addEventListener('click', () => {
  const isOpen = navMobile.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav-mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    navMobile.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// ─── Smooth Scroll ─────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const id = anchor.getAttribute('href');
    if (id === '#') return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    window.scrollTo({
      top: target.getBoundingClientRect().top + window.scrollY - 80,
      behavior: 'smooth'
    });
  });
});

// ─── Reveal on Scroll (IntersectionObserver) ───────────────
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal-up, .reveal-float').forEach(el => {
  if (!el.closest('.hero')) revealObs.observe(el);
});

// ─── Animated Counter (hero stats) ─────────────────────────
function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }

function animateCounter(el, target, duration = 1500) {
  const isDecimal = target !== Math.floor(target);
  let startTime = null;
  const tick = (ts) => {
    if (!startTime) startTime = ts;
    const progress = Math.min((ts - startTime) / duration, 1);
    const eased    = easeOutCubic(progress);
    const value    = eased * target;
    el.textContent = isDecimal
      ? value.toFixed(1)
      : Math.round(value).toLocaleString();
    if (progress < 1) requestAnimationFrame(tick);
    else el.textContent = isDecimal ? target.toFixed(1) : target.toLocaleString();
  };
  requestAnimationFrame(tick);
}

function startCounters() {
  document.querySelectorAll('.stat-number[data-target]').forEach(el => {
    animateCounter(el, parseFloat(el.dataset.target));
  });
}

// ─── Pricing: toggle + currency ────────────────────────────
let isAnnual      = false;
let activeCurrency = 'usd';

const currencyMap = {
  usd: { symbol: '$', monthly: [29, 79], annual: [23, 63] },
  eur: { symbol: '€', monthly: [27, 73], annual: [21, 57] },
  gbp: { symbol: '£', monthly: [23, 63], annual: [18, 51] },
};

function animatePrice(el, from, to, duration = 300) {
  let startTime = null;
  const tick = (ts) => {
    if (!startTime) startTime = ts;
    const p = Math.min((ts - startTime) / duration, 1);
    el.textContent = Math.round(from + (to - from) * easeOutCubic(p));
    if (p < 1) requestAnimationFrame(tick);
    else el.textContent = to;
  };
  requestAnimationFrame(tick);
}

function refreshPrices() {
  const { symbol, monthly, annual } = currencyMap[activeCurrency];
  const values = isAnnual ? annual : monthly;

  document.querySelectorAll('.price-currency').forEach(el => {
    el.textContent = symbol;
  });
  document.querySelectorAll('.price-amount[data-monthly]').forEach((el, i) => {
    if (i < values.length) {
      animatePrice(el, parseInt(el.textContent) || values[i], values[i]);
    }
  });
}

// Billing toggle
const billingToggle = document.getElementById('billing-toggle');
const labelMonthly  = document.getElementById('toggle-monthly');
const labelAnnual   = document.getElementById('toggle-annual');

billingToggle.addEventListener('click', () => {
  isAnnual = !isAnnual;
  billingToggle.classList.toggle('on', isAnnual);
  billingToggle.setAttribute('aria-checked', String(isAnnual));
  labelMonthly.style.opacity = isAnnual ? '0.5' : '1';
  labelAnnual.style.opacity  = isAnnual ? '1'   : '0.5';
  refreshPrices();
});

// Currency buttons
document.querySelectorAll('.currency-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.currency-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeCurrency = btn.dataset.currency;
    refreshPrices();
  });
});

// ─── FAQ Accordion ─────────────────────────────────────────
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item   = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');

    // Close all open items
    document.querySelectorAll('.faq-item.open').forEach(i => {
      i.classList.remove('open');
      i.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
    });

    // Open this one if it was closed
    if (!isOpen) {
      item.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
});

// ─── Hero Particles ────────────────────────────────────────
(function spawnParticles() {
  const container = document.getElementById('hero-particles');
  if (!container) return;
  const colors = ['#6366f1', '#8b5cf6', '#a78bfa', '#06b6d4'];

  for (let i = 0; i < 30; i++) {
    const p      = document.createElement('span');
    const size   = (Math.random() * 2.5 + 0.8).toFixed(1);
    const x      = (Math.random() * 98).toFixed(1);
    const delay  = (Math.random() * 14).toFixed(2);
    const dur    = (9 + Math.random() * 10).toFixed(1);
    const color  = colors[Math.floor(Math.random() * colors.length)];
    const op     = (0.08 + Math.random() * 0.28).toFixed(2);

    p.style.cssText = [
      'position:absolute',
      `left:${x}%`,
      'bottom:-12px',
      `width:${size}px`,
      `height:${size}px`,
      'border-radius:50%',
      `background:${color}`,
      `opacity:${op}`,
      `animation:particleRise ${dur}s ease-in ${delay}s infinite`,
      'pointer-events:none',
      'will-change:transform',
    ].join(';');

    container.appendChild(p);
  }
})();

// ─── Ripple Effect on Primary Buttons ──────────────────────
document.querySelectorAll('.btn-primary').forEach(btn => {
  btn.style.position = 'relative';
  btn.style.overflow = 'hidden';

  btn.addEventListener('click', function(e) {
    const rect   = this.getBoundingClientRect();
    const x      = e.clientX - rect.left;
    const y      = e.clientY - rect.top;
    const ripple = document.createElement('span');

    ripple.style.cssText = [
      'position:absolute',
      `left:${x}px`,
      `top:${y}px`,
      'width:0',
      'height:0',
      'background:rgba(255,255,255,0.22)',
      'border-radius:50%',
      'transform:translate(-50%,-50%)',
      'pointer-events:none',
      'animation:rippleAnim 550ms ease-out forwards',
    ].join(';');

    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 560);
  });
});

// ─── Cursor-responsive card glow ───────────────────────────
function addCursorGlow(selector) {
  document.querySelectorAll(selector).forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width  * 100).toFixed(1);
      const y = ((e.clientY - r.top)  / r.height * 100).toFixed(1);
      card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(99,102,241,0.08) 0%, transparent 55%), var(--surface)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.background = '';
    });
  });
}
addCursorGlow('.feature-card');
addCursorGlow('.bento-card');
addCursorGlow('.pricing-card');
addCursorGlow('.testimonial-card');

// ─── Terminal typewriter effect ────────────────────────────
(function initTerminal() {
  const lines    = document.querySelectorAll('.terminal-line:not(.t-cursor)');
  const terminal = document.querySelector('.bento-terminal');
  if (!terminal || !lines.length) return;

  lines.forEach(line => {
    line.style.cssText += ';opacity:0;transform:translateX(-8px);transition:opacity 200ms ease,transform 200ms ease';
  });

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        lines.forEach((line, i) => {
          setTimeout(() => {
            line.style.opacity   = '1';
            line.style.transform = 'translateX(0)';
          }, i * 300);
        });
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  obs.observe(terminal);
})();

// ─── Model pill auto-cycle ─────────────────────────────────
(function cyclePills() {
  const pills = document.querySelectorAll('.model-pill');
  if (!pills.length) return;
  let active = 1;
  setInterval(() => {
    pills[active].classList.remove('active');
    active = (active + 1) % pills.length;
    pills[active].classList.add('active');
  }, 2000);
})();

// ─── Chart line: trigger on scroll ────────────────────────
(function initChart() {
  const line = document.querySelector('.chart-line');
  if (!line) return;
  line.style.animationPlayState = 'paused';

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        line.style.animationPlayState = 'running';
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  obs.observe(line.closest('.bento-card') || line);
})();

// ─── Subtle parallax on hero orbs ─────────────────────────
const heroOrbs = document.querySelectorAll('.hero-orb');
if (heroOrbs.length && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const y = window.scrollY;
        heroOrbs.forEach((orb, i) => {
          orb.style.transform = `translateY(${y * (0.06 + i * 0.04)}px)`;
        });
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

// ─── Performance: will-change hints ───────────────────────
document.querySelectorAll('.float-card').forEach(el => {
  el.style.willChange = 'transform';
});
document.querySelectorAll('.feature-card, .bento-card, .pricing-card, .testimonial-card').forEach(el => {
  el.style.willChange = 'transform, box-shadow';
});

// ─── Console Easter Egg ────────────────────────────────────
console.log(
  '%c⬡ NeuralAI%c  Built with pure CSS + Web APIs. No GSAP. No Framer. Just craft.',
  'color:#6366f1;font-size:18px;font-weight:900;letter-spacing:-0.02em;',
  'color:#a0a0c0;font-size:12px;'
);

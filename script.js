const htmlEl = document.documentElement;
const langToggle = document.getElementById('lang-toggle');
const dateEl = document.getElementById('clock-date');
const timeEl = document.getElementById('clock-time');

const formatters = {
  en: {
    date: new Intl.DateTimeFormat('en-US', { weekday: 'short', day: 'numeric', month: 'short' }),
    time: new Intl.DateTimeFormat('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
  },
  fa: {
    date: new Intl.DateTimeFormat('fa-IR-u-ca-persian', { weekday: 'short', day: 'numeric', month: 'long' }),
    time: new Intl.DateTimeFormat('fa-IR', { hour: '2-digit', minute: '2-digit', hour12: false }),
  },
};

function updateClock() {
  const now = new Date();
  const lang = htmlEl.lang === 'fa' ? 'fa' : 'en';
  const f = formatters[lang];
  if (dateEl) dateEl.textContent = f.date.format(now);
  if (timeEl) timeEl.textContent = f.time.format(now);
}

function applyLanguage(lang) {
  htmlEl.lang = lang;
  htmlEl.dir = lang === 'fa' ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-en], [data-fa]').forEach(el => {
    const value = el.getAttribute(`data-${lang}`);
    if (value !== null) el.textContent = value;
  });

  updateClock();
  localStorage.setItem('lang', lang);
}

langToggle.addEventListener('click', () => {
  applyLanguage(htmlEl.lang === 'fa' ? 'en' : 'fa');
});

applyLanguage(localStorage.getItem('lang') === 'fa' ? 'fa' : 'en');
setInterval(updateClock, 30000);

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const href = link.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

document.getElementById('resume-btn')?.addEventListener('click', () => {
  const content = `ALIREZA NORI
Web Developer

CONTACT
Email     alinoriorg7@gmail.com
Phone     +98 936 450 6575
Telegram  @org0420

ABOUT
Developer crafting modern web experiences with care,
speed, and clean code. From clean landing pages to
full web apps — I turn ideas into fast, beautiful,
modern interfaces.

SERVICES
- Frontend Development (React, Next.js, TypeScript)
- Web Design (Modern, minimal, responsive)
- Performance & SEO (Core Web Vitals optimization)

STACK
HTML, CSS, JavaScript, TypeScript, React, Next.js,
Node.js, Python, Tailwind, Git, Figma, Vercel

LANGUAGES
Persian   Native
English   Professional
`;
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Alireza_Nori_Resume.txt';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
});

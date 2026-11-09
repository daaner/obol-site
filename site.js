import '@fontsource-variable/manrope/wght.css';
import '@fontsource-variable/playfair-display/wght.css';
import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import LedgerDemo from './LedgerDemo.jsx';

createRoot(document.querySelector('#ledger-demo')).render(createElement(LedgerDemo));

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Theme toggle: starts from the system preference, remembers the user's choice.
const themeButton = document.querySelector('#theme-toggle');
const root = document.documentElement;
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
const currentTheme = () => root.dataset.theme || (systemDark.matches ? 'dark' : 'light');
themeButton?.addEventListener('click', () => {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try { localStorage.setItem('obol-theme', next); } catch (e) { /* storage may be blocked */ }
});

// Language menu: close when clicking elsewhere or pressing Escape.
const langSwitch = document.querySelector('.lang-switch');
if (langSwitch) {
  document.addEventListener('click', event => {
    if (langSwitch.open && !langSwitch.contains(event.target)) langSwitch.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') langSwitch.open = false;
  });
}

// Scroll reveal: elements with .reveal fade/slide in once they enter the viewport.
const revealables = document.querySelectorAll('.reveal, .specimen');
if (reduceMotion || !('IntersectionObserver' in window)) {
  revealables.forEach(el => el.classList.add('is-in'));
} else {
  document.documentElement.classList.add('js-motion');
  const io = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    }
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
  revealables.forEach(el => io.observe(el));
}

// Tilt the demo card toward the pointer (desktop only, no motion when reduced).
const tilt = document.querySelector('.tilt');
if (tilt && !reduceMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const max = 6;
  tilt.addEventListener('pointermove', event => {
    const box = tilt.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    tilt.style.transform = `perspective(1100px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg)`;
  });
  tilt.addEventListener('pointerleave', () => { tilt.style.transform = ''; });
}

const feedbackEmail = import.meta.env.VITE_FEEDBACK_EMAIL?.trim();
if (feedbackEmail) {
  const form = document.querySelector('#feedback-form');
  const message = document.querySelector('#feedback-message');
  form.hidden = false;
  document.querySelector('#feedback-email-option').hidden = false;
  message.addEventListener('input', () => message.setCustomValidity(''));
  form.addEventListener('submit', event => {
    event.preventDefault();
    const body = message.value.trim();
    if (!body) {
      message.setCustomValidity('Введите сообщение.');
      message.reportValidity();
      return;
    }
    window.location.href = 'mailto:' + feedbackEmail + '?subject=' + encodeURIComponent('Обратная связь · Obol') + '&body=' + encodeURIComponent(body);
  });
}

import { renderHome } from './views/home.js';
import { renderTopics } from './views/topics.js';
import { renderPractice } from './views/practice.js';
import { renderExams, cleanupExams } from './views/exams.js';
import { renderWriting } from './views/writing.js';
import { renderReview, cleanupReview } from './views/review.js';
import { renderReport } from './views/report.js';
import { bindCopyDelegation, showToast } from './utils.js';

const THEME_KEY = 'sh7-theme';
const ROUTES = {
  '/': renderHome,
  '/konular': renderTopics,
  '/alistirmalar': renderPractice,
  '/denemeler': renderExams,
  '/yazma': renderWriting,
  '/tekrar': renderReview,
  '/karne': renderReport
};

function parseHash() {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const [pathPart, queryPart] = raw.split('?');
  const path = ROUTES[pathPart] ? pathPart : '/';
  const params = {};
  if (queryPart) {
    new URLSearchParams(queryPart).forEach((v, k) => { params[k] = v; });
  }
  return { path, params };
}

function updateNavActive(path) {
  document.querySelectorAll('[data-route]').forEach((link) => {
    if (link.dataset.route === path) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

function renderRoute() {
  cleanupExams();
  cleanupReview();
  const root = document.getElementById('main-content');
  const { path, params } = parseHash();
  updateNavActive(path);
  const viewFn = ROUTES[path] || renderHome;
  viewFn(root, params);
  window.scrollTo({ top: 0 });
}

/* ====== Tema Anahtarı (Sistem / Açık / Koyu — FOUC-free) ====== */
function getSystemScheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getEffectiveScheme() {
  const meta = document.querySelector('meta[name="color-scheme"]');
  const content = meta?.content || 'light dark';
  if (content === 'dark' || content === 'light') return content;
  return getSystemScheme();
}

function initThemeToggle() {
  const meta = document.querySelector('meta[name="color-scheme"]');
  const btn = document.getElementById('theme-toggle');
  if (!meta || !btn) return;

  btn.addEventListener('click', () => {
    const current = getEffectiveScheme();
    const target = current === 'dark' ? 'light' : 'dark';
    const system = getSystemScheme();

    try {
      if (target === system) {
        localStorage.removeItem(THEME_KEY);
        meta.content = 'light dark';
      } else {
        localStorage.setItem(THEME_KEY, target);
        meta.content = target;
      }
    } catch {
      meta.content = target;
    }
    showToast(target === 'dark' ? 'Koyu tema açıldı' : 'Açık tema açıldı');
  });

  window.addEventListener('storage', (e) => {
    if (e.key === THEME_KEY) {
      meta.content = (e.newValue === 'light' || e.newValue === 'dark') ? e.newValue : 'light dark';
    }
  });
}

/* ====== PWA Yükleme & Çevrimdışı ====== */
function initPwa() {
  if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  const installBtn = document.getElementById('install-btn');
  let deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    if (installBtn) installBtn.hidden = false;
  });
  installBtn?.addEventListener('click', async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice.catch(() => {});
    deferredPrompt = null;
    installBtn.hidden = true;
  });
  window.addEventListener('appinstalled', () => {
    if (installBtn) installBtn.hidden = true;
    showToast('Uygulama ana ekrana eklendi!');
  });

  const offlinePill = document.getElementById('offline-indicator');
  const syncOnline = () => {
    if (offlinePill) offlinePill.hidden = navigator.onLine;
  };
  window.addEventListener('online', syncOnline);
  window.addEventListener('offline', syncOnline);
  syncOnline();
}

/* ====== Başlat ====== */
initThemeToggle();
bindCopyDelegation();
initPwa();
window.addEventListener('hashchange', renderRoute);
renderRoute();

export function esc(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function normalizeTr(text) {
  return String(text ?? '')
    .toLocaleLowerCase('tr-TR')
    .replace(/[âàáä]/g, 'a')
    .replace(/[îíìï]/g, 'i')
    .replace(/[ûúùü]/g, 'u')
    .replace(/\s+/g, ' ')
    .trim();
}

export function formatTime(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

export function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function todayKey() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

let toastTimer = null;
export function showToast(message) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = message;
  el.classList.add('is-open');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.remove('is-open');
  }, 2400);
}

let lastCopyMsg = '';
const copyTimers = new WeakMap();

function legacyCopy(text) {
  const prev = document.activeElement;
  const field = Object.assign(document.createElement('textarea'), { value: text });
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
  document.body.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } finally {
    field.remove();
    prev?.focus?.({ preventScroll: true });
  }
}

export async function copyText(text, buttonEl = null) {
  let ok = false;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      ok = true;
    } else {
      ok = legacyCopy(text);
    }
  } catch {
    ok = legacyCopy(text);
  }

  if (buttonEl) {
    const tip = buttonEl.nextElementSibling;
    clearTimeout(copyTimers.get(buttonEl));
    buttonEl.removeAttribute('data-copied');
    buttonEl.removeAttribute('data-failed');
    let msg = ok ? 'Kopyalandı!' : 'Kopyalanamadı';
    if (msg === lastCopyMsg) msg += '\u00A0';
    lastCopyMsg = msg;
    if (tip) tip.textContent = '';
    void buttonEl.offsetWidth;
    buttonEl.setAttribute(ok ? 'data-copied' : 'data-failed', '');
    if (tip) requestAnimationFrame(() => { tip.textContent = msg; });
    copyTimers.set(buttonEl, setTimeout(() => {
      buttonEl.removeAttribute('data-copied');
      buttonEl.removeAttribute('data-failed');
      if (tip) tip.textContent = '';
    }, 2100));
  } else {
    showToast(ok ? 'Panoya kopyalandı!' : 'Kopyalama başarısız oldu.');
  }
  return ok;
}

export function askConfirm(title, message, okLabel = 'Onayla') {
  const dialog = document.getElementById('confirm-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') {
    return Promise.resolve(window.confirm(`${title}\n\n${message}`));
  }
  dialog.querySelector('#confirm-title').textContent = title;
  dialog.querySelector('#confirm-message').textContent = message;
  dialog.querySelector('#confirm-ok').textContent = okLabel;
  return new Promise((resolve) => {
    const onClose = () => {
      dialog.removeEventListener('close', onClose);
      resolve(dialog.returnValue === 'ok');
    };
    dialog.addEventListener('close', onClose);
    dialog.returnValue = 'cancel';
    dialog.showModal();
  });
}

export function bindCopyDelegation() {
  const handle = (btn, target) => {
    const text = target.matches('input, textarea') ? target.value : target.innerText.trim();
    if (text) copyText(text, btn);
  };
  if ('CommandEvent' in window) {
    document.addEventListener('command', (event) => {
      if (event.command === '--copy') handle(event.source, event.target);
    }, true);
  } else {
    document.addEventListener('click', (event) => {
      if (event.defaultPrevented) return;
      const btn = event.target.closest('button[command="--copy"]');
      if (!btn) return;
      const target = document.getElementById(btn.getAttribute('commandfor'));
      if (target) handle(btn, target);
    });
  }
}

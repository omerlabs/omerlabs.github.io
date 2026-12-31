import { OUTCOMES } from '../data/outcomes.js';
import { getState, markTopicRead } from '../store.js';
import { getIllustration } from '../svg.js';
import { esc, showToast } from '../utils.js';

export function renderTopics(root, params = {}) {
  let activeId = OUTCOMES.some((o) => o.id === params.id) ? params.id : OUTCOMES[0].id;

  const paint = () => {
    const s = getState();
    const o = OUTCOMES.find((item) => item.id === activeId);
    const isRead = Boolean(s.topicsRead[o.id]);

    root.innerHTML = `
      <div class="container view-enter">
        <header class="page-header row-between">
          <div>
            <h1>Konu Kartları &amp; “Tuzaklara Dikkat!”</h1>
            <p>7 öğrenme çıktısının özeti, ayırt edici ipuçları ve MEB çözüm notlarındaki kritik uyarılar. Her kartı okuduğunda işaretleyerek ilerlemeni kaydet.</p>
          </div>
          <button type="button" class="btn btn-secondary no-print" id="print-topics-btn">🖨️ Özeti Yazdır</button>
        </header>

        <div class="chip-row mb-3 no-print" role="tablist" aria-label="Kazanım seç">
          ${OUTCOMES.map((item) => `
            <button type="button" class="filter-chip ${item.id === activeId ? 'is-active' : ''}" data-pick-topic="${item.id}" role="tab" aria-selected="${item.id === activeId}">
              ${s.topicsRead[item.id] ? '✓ ' : ''}${esc(item.code)} · ${esc(item.shortTitle)}
            </button>
          `).join('')}
        </div>

        <article class="card outcome-card" style="--outcome-color:${o.colorVar}">
          <div class="adaptive-split">
            <div class="adaptive-split-inner has-side">
              <div>
                <div class="row mb-1">
                  <span class="code-tag">${esc(o.code)}</span>
                  <span class="badge badge-indigo">Yazılıda Soru ${o.questionNo} · ${o.points} puan</span>
                  ${isRead ? '<span class="badge badge-sage">✓ Okundu (+15 XP)</span>' : ''}
                </div>
                <h2>${esc(o.shortTitle)}</h2>
                <p class="muted small"><strong>Öğrenme Çıktısı:</strong> ${esc(o.fullTitle)}</p>
                <p class="lead">${esc(o.summary)}</p>
              </div>
              <div class="illus-frame">
                ${getIllustration(o.illus)}
              </div>
            </div>
          </div>

          <div class="mt-3">
            <h3>Temel Kavramlar ve İpuçları</h3>
            <div class="auto-grid mt-1">
              ${o.concepts.map((c) => `
                <div class="card card-tinted" style="padding:1rem 1.1rem">
                  <h4 class="mb-1" style="color:var(--indigo)">${esc(c.name)}</h4>
                  <p class="small mb-1"><strong>İpucu:</strong> ${esc(c.clue)}</p>
                  <p class="small serif muted mb-0" style="font-style:italic">“${esc(c.example.replace(/^“|”$/g, ''))}”</p>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="mt-3">
            <h3>Tuzaklara Dikkat!</h3>
            ${o.traps.map((t) => `
              <div class="callout warn">
                <div class="callout-title">⚠️ ${esc(t.title)}</div>
                <p class="small">${esc(t.detail)}</p>
              </div>
            `).join('')}
          </div>

          <div class="adaptive-split mt-3">
            <div class="adaptive-split-inner two-col">
              <div class="card card-tinted">
                <h3>Adım Adım Çözüm Stratejisi</h3>
                <ol class="small stack-sm" style="padding-inline-start:1.25rem;margin:0">
                  ${o.strategy.map((step) => `<li>${esc(step)}</li>`).join('')}
                </ol>
              </div>
              <div class="card card-tinted">
                <h3>Tam Puan Kontrol Listesi</h3>
                <ul class="small stack-sm" style="padding-inline-start:1.25rem;margin:0">
                  ${o.checklist.map((item) => `<li>${esc(item)}</li>`).join('')}
                </ul>
              </div>
            </div>
          </div>

          <div class="row-between mt-3 pt-2 no-print" style="border-block-start:1px solid var(--border);padding-block-start:1rem">
            <button type="button" class="btn ${isRead ? 'btn-sage' : 'btn-primary'}" id="mark-read-btn">
              ${isRead ? '✓ Okundu Olarak İşaretlendi' : 'Bu Konuyu Anladım (+15 XP)'}
            </button>
            <div class="row">
              <a href="#/alistirmalar?outcome=${o.id}" class="btn btn-secondary">Bu Kazanımın Alıştırmaları →</a>
              <a href="#/tekrar?outcome=${o.id}" class="btn btn-ghost">Flashcardlar</a>
            </div>
          </div>
        </article>

        <!-- Yazdırma sırasında tüm 7 kazanım özeti -->
        <section class="print-only page-break">
          <div class="print-header">
            <div>
              <div class="print-title">7. Sınıf Türkçe — 1. Dönem 2. Yazılı Özet Çalışma Kâğıdı</div>
              <p class="small muted mb-0">7 öğrenme çıktısı ve kritik sınav tuzakları</p>
            </div>
            <strong>omerlabs.github.io</strong>
          </div>
          ${OUTCOMES.map((item) => `
            <div class="card mb-2" style="padding:0.9rem 1rem">
              <h3 style="margin:0 0 0.25rem">${esc(item.code)} — ${esc(item.shortTitle)} (Soru ${item.questionNo}, ${item.points}p)</h3>
              <p class="small mb-1">${esc(item.summary)}</p>
              <p class="small mb-1"><strong>Kavramlar:</strong> ${item.concepts.map((c) => esc(c.name)).join(', ')}</p>
              <p class="small mb-0"><strong>Kritik Tuzaklar:</strong> ${item.traps.map((t) => esc(t.title)).join(' · ')}</p>
            </div>
          `).join('')}
        </section>
      </div>
    `;

    root.querySelectorAll('[data-pick-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeId = btn.dataset.pickTopic;
        paint();
      });
    });

    root.querySelector('#mark-read-btn')?.addEventListener('click', () => {
      markTopicRead(o.id);
      showToast(`${o.code} okundu olarak kaydedildi!`);
      paint();
    });

    root.querySelector('#print-topics-btn')?.addEventListener('click', () => {
      window.print();
    });
  };

  paint();
}

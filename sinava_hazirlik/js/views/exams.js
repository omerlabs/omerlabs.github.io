import { EXAMS } from '../data/exams.js';
import { OUTCOME_BY_ID } from '../data/outcomes.js';
import {
  getState,
  getExamState,
  saveExamAnswer,
  toggleExamRubric,
  finishExam,
  calcExamScore
} from '../store.js';
import { runAutoChecks } from '../evaluator.js';
import { getIllustration } from '../svg.js';
import { esc, formatTime, showToast } from '../utils.js';

let activeTimer = null;
export function cleanupExams() {
  if (activeTimer) {
    clearInterval(activeTimer);
    activeTimer = null;
  }
}

export function renderExams(root, params = {}) {
  cleanupExams();
  let activeExamId = params.exam && EXAMS.some((e) => e.id === params.exam) ? params.exam : null;
  let timedMode = true;
  let remainingSec = 40 * 60;
  let elapsedSec = 0;
  let showSolutions = false;

  const paintList = () => {
    cleanupExams();
    const s = getState();
    root.innerHTML = `
      <div class="container view-enter">
        <header class="page-header">
          <h1>Açık Uçlu Yazılı Provaları</h1>
          <p>Her prova <strong>7 açık uçlu soru</strong> ve <strong>100 puan</strong> üzerinden değerlendirilir (ilk 6 soru × 14 puan + Yazma 16 puan). Cevapların otomatik kaydedilir; bitirdiğinde anahtar kavram kontrolü, MEB rubriği ve model cevaplarla kendini puanlayabilirsin.</p>
        </header>

        <div class="auto-grid-wide">
          ${EXAMS.map((ex) => {
            const st = s.exams[ex.id];
            const answeredCount = ex.questions.filter((q) => (st?.answers?.[q.id] || []).some((v) => (v || '').trim().length > 0)).length;
            return `
              <article class="card outcome-card" style="--outcome-color:${ex.id === 'meb-1' ? 'var(--accent)' : 'var(--indigo)'}">
                <div class="outcome-meta">
                  <span class="badge ${ex.id === 'meb-1' ? 'badge-accent' : 'badge-indigo'}">${esc(ex.badge)}</span>
                  <span class="badge ${st?.completedAt ? 'badge-sage' : ''}">${st?.completedAt ? `✓ ${st.score}/100 puan` : `${ex.durationMin} dk · 100p`}</span>
                </div>
                <h2 style="font-size:1.25rem;margin-block:0.3rem">${esc(ex.title)}</h2>
                <p class="small muted mb-2">${esc(ex.description)}</p>
                ${ex.disclaimer ? `<p class="small muted" style="font-style:italic">${esc(ex.disclaimer)}</p>` : ''}
                <div class="outcome-footer">
                  <div class="row-between small muted mb-1">
                    <span>Doldurulan soru: ${answeredCount}/7</span>
                    ${st?.completedAt ? `<span>Süre: ${formatTime(st.elapsedSec || 0)}</span>` : ''}
                  </div>
                  <div class="progress-track mb-2"><div class="progress-fill ${st?.completedAt ? '' : 'indigo'}" style="width:${Math.round((answeredCount / 7) * 100)}%"></div></div>
                  <div class="row">
                    <button type="button" class="btn btn-primary" data-start-exam="${ex.id}" data-timed="1">⏱️ 40 dk Prova Başlat</button>
                    <button type="button" class="btn btn-secondary" data-start-exam="${ex.id}" data-timed="0">Süresiz Çalış</button>
                  </div>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      </div>
    `;

    root.querySelectorAll('[data-start-exam]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeExamId = btn.dataset.startExam;
        timedMode = btn.dataset.timed === '1';
        const ex = EXAMS.find((item) => item.id === activeExamId);
        const st = getExamState(activeExamId);
        remainingSec = ex.durationMin * 60;
        elapsedSec = 0;
        showSolutions = Boolean(st.completedAt);
        paintExam();
      });
    });
  };

  const renderCheckHtml = (q, answers) => {
    const res = runAutoChecks(q, answers);
    if (res.empty) {
      return '<p class="small muted mb-0">Cevap yazdıkça burada otomatik anahtar kavram kontrolü belirecek.</p>';
    }
    return `
      <ul class="live-check-list">
        ${res.items.map((it) => `
          <li class="live-check-item ${it.status}">
            <span class="live-check-icon" aria-hidden="true">${it.status === 'ok' ? '✓' : it.status === 'warn' ? '!' : '•'}</span>
            <div><strong>${esc(it.label)}:</strong> ${esc(it.detail)}</div>
          </li>
        `).join('')}
      </ul>
    `;
  };

  const paintExam = () => {
    cleanupExams();
    const ex = EXAMS.find((item) => item.id === activeExamId);
    if (!ex) { paintList(); return; }
    const st = getExamState(activeExamId);
    const s = getState();
    const currentScore = calcExamScore(ex, st);

    const startTimer = () => {
      cleanupExams();
      if (st.completedAt && !showSolutions) return;
      activeTimer = setInterval(() => {
        elapsedSec += 1;
        const timerEl = root.querySelector('#exam-timer');
        if (timedMode) {
          remainingSec = Math.max(0, remainingSec - 1);
          if (timerEl) {
            timerEl.textContent = formatTime(remainingSec);
            timerEl.classList.toggle('is-low', remainingSec <= 300);
          }
          if (remainingSec === 0) {
            cleanupExams();
            showToast('Süre doldu! Şimdi cevaplarını değerlendirebilirsin.');
            showSolutions = true;
            finishExam(ex.id, elapsedSec, ex);
            paintExam();
          }
        } else if (timerEl) {
          timerEl.textContent = formatTime(elapsedSec);
        }
      }, 1000);
    };

    root.innerHTML = `
      <div class="container view-enter" style="max-inline-size:920px">
        <div class="print-only print-header">
          <div>
            <div class="print-title">${esc(ex.title)}</div>
            <p class="small mb-0">7. Sınıf Türkçe · 1. Dönem 2. Yazılı Cevap Kâğıdı</p>
          </div>
          <div style="text-align:end" class="small">
            <div><strong>Ad Soyad:</strong> ${esc(s.studentName || '........................')}</div>
            <div><strong>Sınıf:</strong> ${esc(s.studentClass || '........')} · <strong>Öz Değerlendirme:</strong> ${currentScore}/100</div>
          </div>
        </div>

        <div class="row-between mb-2 no-print">
          <button type="button" class="btn btn-ghost btn-sm" id="back-exams">← Provalara Dön</button>
          <span class="badge badge-indigo">${esc(ex.badge)}</span>
        </div>

        <header class="page-header no-print">
          <h1>${esc(ex.title)}</h1>
          <p class="mb-0">${esc(ex.description)}</p>
        </header>

        <div class="exam-sticky-bar no-print">
          <div class="row">
            <span class="timer-pill ${timedMode && remainingSec <= 300 ? 'is-low' : ''}" id="exam-timer" aria-label="Sınav sayacı">
              ${timedMode ? formatTime(remainingSec) : formatTime(elapsedSec)}
            </span>
            <span class="badge badge-sage" id="live-score-badge">Puan: ${currentScore} / 100</span>
          </div>
          <div class="q-nav-dots" aria-label="Sorulara atla">
            ${ex.questions.map((q) => {
              const filled = (st.answers[q.id] || []).some((v) => (v || '').trim().length > 0);
              const scored = Object.values(st.rubric[q.id] || {}).some(Boolean);
              return `<button type="button" class="q-dot ${scored ? 'is-scored' : filled ? 'is-filled' : ''}" data-jump="${q.id}">${q.no}</button>`;
            }).join('')}
          </div>
          <div class="row">
            <button type="button" class="btn btn-secondary btn-sm" id="print-exam-btn">🖨️ Yazdır</button>
            <button type="button" class="btn btn-primary btn-sm" id="toggle-eval-btn">
              ${showSolutions ? 'Çözümleri Gizle' : 'Bitir & Değerlendir'}
            </button>
          </div>
        </div>

        <div class="stack-lg">
          ${ex.questions.map((q) => {
            const o = OUTCOME_BY_ID[q.outcomeId];
            const ans = st.answers[q.id] || [];
            const qRub = st.rubric[q.id] || {};
            const qPts = q.rubric.reduce((sum, r) => sum + (qRub[r.id] ? r.pts : 0), 0);

            return `
              <section class="card exam-question" id="sec-${q.id}" style="border-block-start:4px solid ${o.colorVar}">
                <div class="exam-q-head">
                  <div class="row">
                    <span class="exam-q-num">${q.no}</span>
                    <div>
                      <span class="code-tag">${esc(o.code)}</span>
                      <strong style="margin-inline-start:0.4rem">${esc(o.shortTitle)}</strong>
                    </div>
                  </div>
                  <span class="badge badge-indigo" id="qpts-${q.id}">${qPts} / ${q.points} puan</span>
                </div>

                <div class="adaptive-split mb-2">
                  <div class="adaptive-split-inner ${q.illus && q.passageType !== 'poem' ? 'has-side' : ''}">
                    <div class="passage-box ${q.passageType === 'poem' ? 'poem' : ''}">
                      ${q.passageTitle ? `<h3 style="margin-block-end:0.65rem">${esc(q.passageTitle)}</h3>` : ''}
                      ${q.passage.map((para) => `<p style="margin-block-end:${q.passageType === 'poem' ? '1rem' : '0.75rem'}">${para}</p>`).join('')}
                      ${q.poemAuthor ? `<p class="poem-author mb-0">${esc(q.poemAuthor)}</p>` : ''}
                      ${q.glossary ? `<div class="glossary">${esc(q.glossary)}</div>` : ''}
                      ${q.passageSource ? `<div class="passage-source">${esc(q.passageSource)}</div>` : ''}
                    </div>
                    ${q.illus && q.passageType !== 'poem' ? `<div class="illus-frame no-print">${getIllustration(q.illus)}</div>` : ''}
                  </div>
                </div>

                <div class="stack">
                  ${q.parts.map((part, pi) => `
                    <div class="field mb-0">
                      <label for="${q.id}-p${pi}"><strong>${esc(part.label)}</strong> ${esc(part.text)}</label>
                      <textarea
                        id="${q.id}-p${pi}"
                        rows="${part.rows || 4}"
                        placeholder="${esc(part.placeholder || '')}"
                        data-qid="${q.id}"
                        data-pi="${pi}"
                      >${esc(ans[pi] || '')}</textarea>
                    </div>
                  `).join('')}
                </div>

                ${showSolutions ? `
                  <div class="rubric-box">
                    <div class="row-between mb-1">
                      <h3 style="margin:0;font-size:1.05rem">Öz Değerlendirme &amp; Otomatik Kontrol</h3>
                      <span class="badge badge-sage">${q.points} puan üzerinden</span>
                    </div>

                    <div id="autocheck-${q.id}" class="mb-2">${renderCheckHtml(q, ans)}</div>

                    <p class="small muted mb-1"><strong>MEB ölçütlerine göre kendi cevabını işaretle:</strong></p>
                    ${q.rubric.map((r) => `
                      <label class="rubric-item">
                        <input type="checkbox" data-rub-q="${q.id}" data-rub-id="${r.id}" ${qRub[r.id] ? 'checked' : ''}>
                        <span class="rubric-item-body small">${esc(r.text)}</span>
                        <span class="rubric-pts">+${r.pts}p</span>
                      </label>
                    `).join('')}

                    <details class="study-detail mt-2" open>
                      <summary>Örnek / Model Cevabı Gör</summary>
                      <div class="detail-body">
                        <pre class="small" style="white-space:pre-wrap;font-family:var(--font-sans);margin:0;line-height:1.65">${esc(q.modelAnswer)}</pre>
                        ${q.notes ? `<div class="callout warn mt-2 mb-0"><p class="small mb-0"><strong>${esc(q.notes)}</strong></p></div>` : ''}
                      </div>
                    </details>
                  </div>
                ` : ''}
              </section>
            `;
          }).join('')}
        </div>

        <div class="card mt-3 no-print">
          <div class="row-between">
            <div>
              <h3 style="margin:0">Toplam Öz Değerlendirme Puanı: <span id="bottom-score">${currentScore}</span> / 100</h3>
              <p class="small muted mb-0">Tüm cevapların tarayıcında otomatik olarak kaydedilir.</p>
            </div>
            <div class="row">
              <button type="button" class="btn btn-primary" id="finish-bottom-btn">
                ${showSolutions ? 'Puanı Kaydet & Karneye Git' : 'Yazılıyı Bitir & Değerlendir'}
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    root.querySelector('#back-exams')?.addEventListener('click', paintList);
    root.querySelector('#print-exam-btn')?.addEventListener('click', () => window.print());

    root.querySelectorAll('[data-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = root.querySelector(`#sec-${btn.dataset.jump}`);
        target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    root.querySelectorAll('textarea[data-qid]').forEach((ta) => {
      ta.addEventListener('input', () => {
        const qid = ta.dataset.qid;
        const pi = Number(ta.dataset.pi);
        saveExamAnswer(ex.id, qid, pi, ta.value);
        const q = ex.questions.find((item) => item.id === qid);
        const autoBox = root.querySelector(`#autocheck-${qid}`);
        if (autoBox && q) autoBox.innerHTML = renderCheckHtml(q, getExamState(ex.id).answers[qid]);
        const dot = root.querySelector(`[data-jump="${qid}"]`);
        const filled = (getExamState(ex.id).answers[qid] || []).some((v) => (v || '').trim().length > 0);
        if (dot && !dot.classList.contains('is-scored')) dot.classList.toggle('is-filled', filled);
      });
    });

    root.querySelectorAll('input[data-rub-q]').forEach((chk) => {
      chk.addEventListener('change', () => {
        const qid = chk.dataset.rubQ;
        const rid = chk.dataset.rubId;
        const total = toggleExamRubric(ex.id, qid, rid, chk.checked, ex);
        const q = ex.questions.find((item) => item.id === qid);
        const qRub = getExamState(ex.id).rubric[qid] || {};
        const qPts = q.rubric.reduce((sum, r) => sum + (qRub[r.id] ? r.pts : 0), 0);
        root.querySelector(`#qpts-${qid}`).textContent = `${qPts} / ${q.points} puan`;
        root.querySelector('#live-score-badge').textContent = `Puan: ${total} / 100`;
        root.querySelector('#bottom-score').textContent = String(total);
        const dot = root.querySelector(`[data-jump="${qid}"]`);
        if (dot) dot.classList.toggle('is-scored', qPts > 0);
      });
    });

    root.querySelector('#toggle-eval-btn')?.addEventListener('click', () => {
      if (!showSolutions) {
        finishExam(ex.id, elapsedSec, ex);
        showSolutions = true;
        showToast('Harika! Şimdi rubrik ve model cevaplarla kendini değerlendirebilirsin.');
      } else {
        showSolutions = false;
      }
      paintExam();
    });

    root.querySelector('#finish-bottom-btn')?.addEventListener('click', () => {
      if (!showSolutions) {
        finishExam(ex.id, elapsedSec, ex);
        showSolutions = true;
        paintExam();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        showToast('Cevapların kaydedildi; şimdi her soruyu rubrikle puanla!');
      } else {
        const total = finishExam(ex.id, elapsedSec, ex);
        showToast(`${ex.title} kaydedildi: ${total}/100 puan!`);
        window.location.hash = '#/karne';
      }
    });

    if (!showSolutions) startTimer();
  };

  if (activeExamId) paintExam();
  else paintList();
}

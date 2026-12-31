import { OUTCOMES, OUTCOME_BY_ID } from '../data/outcomes.js';
import { PRACTICES } from '../data/practices.js';
import { getState, recordPractice } from '../store.js';
import { esc, shuffle } from '../utils.js';

const TYPE_LABELS = {
  sentence_pick: 'Cümle Seç',
  line_pick: 'Mısra Seç',
  word_pool: 'Anahtar Kelime',
  matching: 'Eşleştirme',
  mcq: 'Çoktan Seçmeli',
  trap_check: 'Tuzak Avı'
};

export function renderPractice(root, params = {}) {
  let filterOutcome = params.outcome && OUTCOME_BY_ID[params.outcome] ? params.outcome : 'all';
  let filterType = 'all';
  let activeId = null;

  const paintList = () => {
    const s = getState();
    const list = PRACTICES.filter((p) => {
      if (filterOutcome !== 'all' && p.outcomeId !== filterOutcome) return false;
      if (filterType !== 'all' && p.type !== filterType) return false;
      return true;
    });
    const doneAll = PRACTICES.filter((p) => s.practices[p.id]?.correct).length;

    root.innerHTML = `
      <div class="container view-enter">
        <header class="page-header row-between">
          <div>
            <h1>İnteraktif Alıştırma Merkezi</h1>
            <p>Cümle/mısra seçme, anahtar kelime avı, eşleştirme ve MEB tuzak kontrolü dahil toplam <strong>${PRACTICES.length} etkinlik</strong>. Şu ana kadar <strong>${doneAll}/${PRACTICES.length}</strong> doğru tamamlandı.</p>
          </div>
          <span class="badge badge-sage" style="font-size:0.9rem">${doneAll} / ${PRACTICES.length} Tamam</span>
        </header>

        <div class="card mb-3">
          <div class="small muted mb-1"><strong>Kazanıma göre filtrele:</strong></div>
          <div class="chip-row mb-2">
            <button type="button" class="filter-chip ${filterOutcome === 'all' ? 'is-active' : ''}" data-fo="all">Tümü (${PRACTICES.length})</button>
            ${OUTCOMES.map((o) => {
              const count = PRACTICES.filter((p) => p.outcomeId === o.id).length;
              const ok = PRACTICES.filter((p) => p.outcomeId === o.id && s.practices[p.id]?.correct).length;
              return `<button type="button" class="filter-chip ${filterOutcome === o.id ? 'is-active' : ''}" data-fo="${o.id}">${esc(o.code)} (${ok}/${count})</button>`;
            }).join('')}
          </div>
          <div class="small muted mb-1"><strong>Etkinlik türü:</strong></div>
          <div class="chip-row">
            <button type="button" class="filter-chip ${filterType === 'all' ? 'is-active' : ''}" data-ft="all">Her tür</button>
            ${Object.entries(TYPE_LABELS).map(([k, v]) => `
              <button type="button" class="filter-chip ${filterType === k ? 'is-active' : ''}" data-ft="${k}">${esc(v)}</button>
            `).join('')}
          </div>
        </div>

        <div class="auto-grid">
          ${list.map((p) => {
            const st = s.practices[p.id];
            const o = OUTCOME_BY_ID[p.outcomeId];
            return `
              <button type="button" class="card card-interactive outcome-card" data-open-p="${p.id}" style="--outcome-color:${o.colorVar};text-align:start;cursor:pointer">
                <div class="outcome-meta">
                  <span class="code-tag">${esc(o.code)}</span>
                  <span class="badge ${st?.correct ? 'badge-sage' : ''}">${st?.correct ? '✓ Çözüldü' : esc(p.difficulty)}</span>
                </div>
                <h3 class="outcome-title">${esc(p.title)}</h3>
                <div class="row mt-1 outcome-footer">
                  <span class="badge badge-indigo">${esc(TYPE_LABELS[p.type])}</span>
                  <span class="small muted">${st?.attempts ? `${st.attempts} deneme` : 'Başla →'}</span>
                </div>
              </button>
            `;
          }).join('')}
        </div>
        ${list.length === 0 ? '<div class="card"><p class="muted mb-0">Bu filtreye uyan alıştırma bulunamadı.</p></div>' : ''}
      </div>
    `;

    root.querySelectorAll('[data-fo]').forEach((b) => {
      b.addEventListener('click', () => { filterOutcome = b.dataset.fo; paintList(); });
    });
    root.querySelectorAll('[data-ft]').forEach((b) => {
      b.addEventListener('click', () => { filterType = b.dataset.ft; paintList(); });
    });
    root.querySelectorAll('[data-open-p]').forEach((b) => {
      b.addEventListener('click', () => { activeId = b.dataset.openP; paintActivity(); });
    });
  };

  const paintActivity = () => {
    const filteredList = PRACTICES.filter((p) => (filterOutcome === 'all' || p.outcomeId === filterOutcome) && (filterType === 'all' || p.type === filterType));
    const idx = filteredList.findIndex((p) => p.id === activeId);
    const p = PRACTICES.find((item) => item.id === activeId);
    if (!p) { paintList(); return; }
    const o = OUTCOME_BY_ID[p.outcomeId];
    const nextItem = idx >= 0 && idx < filteredList.length - 1 ? filteredList[idx + 1] : null;
    const prevItem = idx > 0 ? filteredList[idx - 1] : null;

    let selectedSingle = null;
    let selectedSet = new Set();
    let submitted = false;
    const shuffledWords = p.words ? shuffle(p.words) : [];
    const matchValues = {};

    const renderBody = () => {
      let widgetHtml = '';

      if (p.type === 'sentence_pick') {
        widgetHtml = `
          <div class="passage-box">
            ${p.sentences.map((sent, i) => `
              <button type="button" class="sentence-pick ${selectedSet.has(i) ? 'is-selected' : ''}" data-sent="${i}">${esc(sent)}</button>
            `).join(' ')}
          </div>
          <p class="small muted mt-1">Yukarıdaki metinde istediğin cümleye tıkla, sonra “Kontrol Et”e bas.</p>
        `;
      } else if (p.type === 'line_pick') {
        widgetHtml = `
          <div class="passage-box poem">
            ${p.lines.map((line, i) => `
              <button type="button" class="line-pick ${selectedSet.has(i) ? 'is-selected' : ''}" data-line="${i}">${esc(line)}</button>
            `).join('')}
          </div>
        `;
      } else if (p.type === 'word_pool') {
        widgetHtml = `
          <div class="passage-box mb-2">${esc(p.passage)}</div>
          <p class="small muted mb-1">Seçilen: <strong>${selectedSet.size}/${p.selectCount}</strong></p>
          <div class="word-pool">
            ${shuffledWords.map((w) => `
              <button type="button" class="word-chip ${selectedSet.has(w) ? 'is-selected' : ''}" data-word="${esc(w)}">${esc(w)}</button>
            `).join('')}
          </div>
        `;
      } else if (p.type === 'matching') {
        widgetHtml = `
          <div class="stack-sm">
            ${p.items.map((it, i) => `
              <div class="match-row" data-mrow="${i}">
                <div class="serif">${esc(it.text)}</div>
                <select data-match="${i}" aria-label="${esc(it.text)} için eşleşme seç">
                  <option value="">Seçiniz...</option>
                  ${p.options.map((opt) => `<option value="${esc(opt)}" ${matchValues[i] === opt ? 'selected' : ''}>${esc(opt)}</option>`).join('')}
                </select>
              </div>
            `).join('')}
          </div>
        `;
      } else if (p.type === 'mcq') {
        widgetHtml = `
          ${p.passage ? `<div class="passage-box mb-2">${esc(p.passage)}</div>` : ''}
          <div class="options-grid">
            ${p.options.map((opt, i) => `
              <button type="button" class="option-btn ${selectedSingle === i ? 'is-selected' : ''}" data-opt="${i}">
                <span class="option-letter">${String.fromCharCode(65 + i)}</span>
                <span>${esc(opt)}</span>
              </button>
            `).join('')}
          </div>
        `;
      } else if (p.type === 'trap_check') {
        widgetHtml = `
          <div class="passage-box mb-2">${esc(p.passage)}</div>
          <div class="options-grid" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">
            <button type="button" class="option-btn ${selectedSingle === 'true' ? 'is-selected' : ''}" data-trap="true">
              <span class="option-letter">✓</span>
              <span>${esc(p.isTrue ? p.correctLabel : p.wrongLabel)}</span>
            </button>
            <button type="button" class="option-btn ${selectedSingle === 'false' ? 'is-selected' : ''}" data-trap="false">
              <span class="option-letter">✕</span>
              <span>${esc(!p.isTrue ? p.correctLabel : p.wrongLabel)}</span>
            </button>
          </div>
        `;
      }

      root.innerHTML = `
        <div class="container view-enter" style="max-inline-size:840px">
          <div class="row-between mb-2">
            <button type="button" class="btn btn-ghost btn-sm" id="back-to-list">← Listeye Dön</button>
            <span class="small muted">${idx >= 0 ? `${idx + 1} / ${filteredList.length}` : ''}</span>
          </div>

          <article class="card outcome-card" style="--outcome-color:${o.colorVar}">
            <div class="row mb-1">
              <span class="code-tag">${esc(o.code)}</span>
              <span class="badge badge-indigo">${esc(TYPE_LABELS[p.type])}</span>
              <span class="badge">${esc(p.difficulty)}</span>
            </div>
            <h2>${esc(p.title)}</h2>
            <p class="lead mb-2">${esc(p.prompt)}</p>

            <div id="activity-widget">${widgetHtml}</div>

            <div id="activity-feedback" class="mt-2"></div>

            <div class="row-between mt-3" style="border-block-start:1px solid var(--border);padding-block-start:1rem">
              <div class="row">
                <button type="button" class="btn btn-primary" id="check-btn">Kontrol Et</button>
                <button type="button" class="btn btn-secondary" id="retry-btn" hidden>Tekrar Dene</button>
              </div>
              <div class="row">
                ${prevItem ? `<button type="button" class="btn btn-ghost btn-sm" id="prev-p">← Önceki</button>` : ''}
                ${nextItem ? `<button type="button" class="btn btn-indigo btn-sm" id="next-p">Sonraki Etkinlik →</button>` : ''}
              </div>
            </div>
          </article>
        </div>
      `;

      bindWidget();
    };

    const showFeedback = (ok, extra = '') => {
      const box = root.querySelector('#activity-feedback');
      box.innerHTML = `
        <div class="callout ${ok ? 'success' : 'danger'}" role="status">
          <div class="callout-title">${ok ? '✓ Harika! Doğru yanıt.' : '✕ Tekrar gözden geçirelim.'}</div>
          <p class="small">${esc(p.explanation)}</p>
          ${extra ? `<p class="small mb-0"><strong>${extra}</strong></p>` : ''}
        </div>
      `;
      root.querySelector('#retry-btn').hidden = false;
    };

    const evaluate = () => {
      if (submitted) return;
      let ok = false;
      let extra = '';

      if (p.type === 'sentence_pick' || p.type === 'line_pick') {
        if (selectedSet.size === 0) {
          root.querySelector('#activity-feedback').innerHTML = '<div class="callout warn"><p class="small mb-0">Lütfen önce bir cümle/mısra seç.</p></div>';
          return;
        }
        const picked = [...selectedSet][0];
        ok = p.correctIndices.includes(picked);
        const sel = p.type === 'sentence_pick' ? '[data-sent]' : '[data-line]';
        root.querySelectorAll(sel).forEach((el) => {
          const i = Number(el.dataset.sent ?? el.dataset.line);
          el.classList.remove('is-selected');
          if (p.correctIndices.includes(i)) el.classList.add('is-correct');
          else if (i === picked && !ok) el.classList.add('is-wrong');
        });
      } else if (p.type === 'word_pool') {
        if (selectedSet.size !== p.selectCount) {
          root.querySelector('#activity-feedback').innerHTML = `<div class="callout warn"><p class="small mb-0">Lütfen tam ${p.selectCount} anahtar kelime seç.</p></div>`;
          return;
        }
        const correctSet = new Set(p.correctWords);
        const hits = [...selectedSet].filter((w) => correctSet.has(w)).length;
        ok = hits === p.selectCount;
        extra = ok ? '' : `${hits}/${p.selectCount} doğru. Doğru dörtlü: ${p.correctWords.join(', ')}`;
        root.querySelectorAll('[data-word]').forEach((el) => {
          const w = el.dataset.word;
          el.classList.remove('is-selected');
          if (correctSet.has(w)) el.classList.add('is-correct');
          else if (selectedSet.has(w)) el.classList.add('is-wrong');
        });
      } else if (p.type === 'matching') {
        const allPicked = p.items.every((_, i) => Boolean(matchValues[i]));
        if (!allPicked) {
          root.querySelector('#activity-feedback').innerHTML = '<div class="callout warn"><p class="small mb-0">Lütfen tüm satırları eşleştir.</p></div>';
          return;
        }
        let hits = 0;
        p.items.forEach((it, i) => {
          const row = root.querySelector(`[data-mrow="${i}"]`);
          const right = matchValues[i] === it.answer;
          if (right) hits += 1;
          row.classList.add(right ? 'is-correct' : 'is-wrong');
        });
        ok = hits === p.items.length;
        extra = ok ? '' : `${hits}/${p.items.length} doğru eşleşme.`;
      } else if (p.type === 'mcq') {
        if (selectedSingle === null) {
          root.querySelector('#activity-feedback').innerHTML = '<div class="callout warn"><p class="small mb-0">Lütfen bir seçenek işaretle.</p></div>';
          return;
        }
        ok = selectedSingle === p.correctIndex;
        root.querySelectorAll('[data-opt]').forEach((el) => {
          const i = Number(el.dataset.opt);
          el.classList.remove('is-selected');
          if (i === p.correctIndex) el.classList.add('is-correct');
          else if (i === selectedSingle && !ok) el.classList.add('is-wrong');
        });
      } else if (p.type === 'trap_check') {
        if (selectedSingle === null) {
          root.querySelector('#activity-feedback').innerHTML = '<div class="callout warn"><p class="small mb-0">Lütfen bir yanıt seç.</p></div>';
          return;
        }
        const guess = selectedSingle === 'true';
        ok = guess === p.isTrue;
        root.querySelectorAll('[data-trap]').forEach((el) => {
          const val = el.dataset.trap === 'true';
          el.classList.remove('is-selected');
          if (val === p.isTrue) el.classList.add('is-correct');
          else if (val === guess && !ok) el.classList.add('is-wrong');
        });
      }

      submitted = true;
      root.querySelector('#check-btn').disabled = true;
      recordPractice(p.id, ok);
      showFeedback(ok, extra);
    };

    const bindWidget = () => {
      root.querySelector('#back-to-list')?.addEventListener('click', paintList);
      root.querySelector('#prev-p')?.addEventListener('click', () => { activeId = prevItem.id; paintActivity(); });
      root.querySelector('#next-p')?.addEventListener('click', () => { activeId = nextItem.id; paintActivity(); });
      root.querySelector('#check-btn')?.addEventListener('click', evaluate);
      root.querySelector('#retry-btn')?.addEventListener('click', () => {
        selectedSingle = null;
        selectedSet = new Set();
        submitted = false;
        Object.keys(matchValues).forEach((k) => delete matchValues[k]);
        renderBody();
      });

      root.querySelectorAll('[data-sent]').forEach((el) => {
        el.addEventListener('click', () => {
          if (submitted) return;
          selectedSet = new Set([Number(el.dataset.sent)]);
          root.querySelectorAll('[data-sent]').forEach((b) => b.classList.toggle('is-selected', selectedSet.has(Number(b.dataset.sent))));
        });
      });

      root.querySelectorAll('[data-line]').forEach((el) => {
        el.addEventListener('click', () => {
          if (submitted) return;
          selectedSet = new Set([Number(el.dataset.line)]);
          root.querySelectorAll('[data-line]').forEach((b) => b.classList.toggle('is-selected', selectedSet.has(Number(b.dataset.line))));
        });
      });

      root.querySelectorAll('[data-word]').forEach((el) => {
        el.addEventListener('click', () => {
          if (submitted) return;
          const w = el.dataset.word;
          if (selectedSet.has(w)) selectedSet.delete(w);
          else if (selectedSet.size < p.selectCount) selectedSet.add(w);
          el.classList.toggle('is-selected', selectedSet.has(w));
          const counter = root.querySelector('#activity-widget strong');
          if (counter) counter.textContent = `${selectedSet.size}/${p.selectCount}`;
        });
      });

      root.querySelectorAll('[data-match]').forEach((sel) => {
        sel.addEventListener('change', () => {
          matchValues[Number(sel.dataset.match)] = sel.value;
        });
      });

      root.querySelectorAll('[data-opt]').forEach((el) => {
        el.addEventListener('click', () => {
          if (submitted) return;
          selectedSingle = Number(el.dataset.opt);
          root.querySelectorAll('[data-opt]').forEach((b) => b.classList.toggle('is-selected', Number(b.dataset.opt) === selectedSingle));
        });
      });

      root.querySelectorAll('[data-trap]').forEach((el) => {
        el.addEventListener('click', () => {
          if (submitted) return;
          selectedSingle = el.dataset.trap;
          root.querySelectorAll('[data-trap]').forEach((b) => b.classList.toggle('is-selected', b.dataset.trap === selectedSingle));
        });
      });
    };

    renderBody();
  };

  paintList();
}

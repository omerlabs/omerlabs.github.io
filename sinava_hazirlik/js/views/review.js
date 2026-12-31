import { OUTCOMES, OUTCOME_BY_ID } from '../data/outcomes.js';
import { FLASHCARDS, QUIZ_QUESTIONS } from '../data/flashcards.js';
import { getState, setFlashcardStatus, recordQuizResult } from '../store.js';
import { esc, shuffle, formatTime } from '../utils.js';

let quizTimer = null;
export function cleanupReview() {
  if (quizTimer) {
    clearInterval(quizTimer);
    quizTimer = null;
  }
}

export function renderReview(root, params = {}) {
  cleanupReview();
  let tab = params.tab === 'quiz' ? 'quiz' : 'cards';
  let filterOutcome = params.outcome && OUTCOME_BY_ID[params.outcome] ? params.outcome : 'all';
  let onlyReview = false;
  let cardIndex = 0;
  let isFlipped = false;

  // Quiz durumu
  let quizMode = '60s'; // '60s' | '10q' | 'all'
  let quizRunning = false;
  let quizFinished = false;
  let quizList = [];
  let quizPos = 0;
  let quizScore = 0;
  let quizStreak = 0;
  let quizBestStreak = 0;
  let quizRemaining = 60;
  let lastQuizPicked = null;

  const paintShell = (contentHtml) => {
    root.innerHTML = `
      <div class="container view-enter" style="max-inline-size:880px">
        <header class="page-header row-between">
          <div>
            <h1>Hızlı Tekrar &amp; Süreli Mini Quiz</h1>
            <p>${FLASHCARDS.length} çevrilebilir flashcard ve ${QUIZ_QUESTIONS.length} hızlı quiz sorusuyla sınavdan önce tüm kavramları ve tuzakları pekiştir.</p>
          </div>
          <div class="tabs" role="tablist">
            <button type="button" class="tab-btn" data-tab="cards" role="tab" aria-selected="${tab === 'cards'}">🃏 Flashcard (${FLASHCARDS.length})</button>
            <button type="button" class="tab-btn" data-tab="quiz" role="tab" aria-selected="${tab === 'quiz'}">⚡ Mini Quiz</button>
          </div>
        </header>
        ${contentHtml}
      </div>
    `;

    root.querySelectorAll('[data-tab]').forEach((b) => {
      b.addEventListener('click', () => {
        cleanupReview();
        tab = b.dataset.tab;
        quizRunning = false;
        quizFinished = false;
        paint();
      });
    });
  };

  const paintCards = () => {
    const s = getState();
    let deck = FLASHCARDS.filter((c) => filterOutcome === 'all' || c.outcomeId === filterOutcome);
    if (onlyReview) deck = deck.filter((c) => s.flashcards[c.id] !== 'known');
    if (cardIndex >= deck.length) cardIndex = 0;

    const knownTotal = FLASHCARDS.filter((c) => s.flashcards[c.id] === 'known').length;
    const card = deck[cardIndex];

    paintShell(`
      <div class="card mb-2">
        <div class="row-between mb-1">
          <div class="chip-row">
            <button type="button" class="filter-chip ${filterOutcome === 'all' ? 'is-active' : ''}" data-co="all">Tümü</button>
            ${OUTCOMES.map((o) => `
              <button type="button" class="filter-chip ${filterOutcome === o.id ? 'is-active' : ''}" data-co="${o.id}">${esc(o.code)}</button>
            `).join('')}
          </div>
          <span class="badge badge-sage">Bilinen: ${knownTotal}/${FLASHCARDS.length}</span>
        </div>
        <label class="row small muted mt-1" style="cursor:pointer">
          <input type="checkbox" id="only-review-chk" ${onlyReview ? 'checked' : ''}>
          <span>Yalnızca henüz “Biliyorum” demediğim kartları göster</span>
        </label>
      </div>

      ${card ? `
        <div class="row-between small muted mb-1" style="max-inline-size:620px;margin-inline:auto">
          <span>${esc(card.category)} · ${esc(OUTCOME_BY_ID[card.outcomeId].code)}</span>
          <strong>${cardIndex + 1} / ${deck.length}</strong>
        </div>

        <div class="flashcard-stage mb-2">
          <button type="button" class="flashcard ${isFlipped ? 'is-flipped' : ''}" id="flip-card" aria-label="Kartı çevirmek için tıkla">
            <div class="flashcard-face">
              <span class="badge badge-indigo">Soru / İpucu</span>
              <div class="flashcard-prompt">${esc(card.front)}</div>
              <span class="small muted">Cevabı görmek için karta dokun veya Boşluk tuşuna bas</span>
            </div>
            <div class="flashcard-face flashcard-back">
              <span class="badge badge-sage">Cevap</span>
              <div class="flashcard-answer">${esc(card.back)}</div>
              ${card.example ? `<div class="flashcard-example">${esc(card.example)}</div>` : ''}
            </div>
          </button>
        </div>

        <div class="row" style="justify-content:center;gap:0.75rem">
          <button type="button" class="btn btn-secondary" id="prev-card">← Önceki</button>
          <button type="button" class="btn btn-danger" id="mark-review">Tekrar Et</button>
          <button type="button" class="btn btn-sage" id="mark-known">✓ Biliyorum</button>
          <button type="button" class="btn btn-secondary" id="next-card">Sonraki →</button>
        </div>
      ` : `
        <div class="card" style="text-align:center">
          <h3>Harika! Bu destedeki tüm kartları biliyorsun.</h3>
          <p class="muted">Filtreyi kaldırarak tekrar gözden geçirebilir ya da Mini Quiz’e geçebilirsin.</p>
          <button type="button" class="btn btn-primary" id="show-all-cards">Tüm Kartları Göster</button>
        </div>
      `}
    `);

    root.querySelectorAll('[data-co]').forEach((b) => {
      b.addEventListener('click', () => {
        filterOutcome = b.dataset.co;
        cardIndex = 0;
        isFlipped = false;
        paintCards();
      });
    });

    root.querySelector('#only-review-chk')?.addEventListener('change', (e) => {
      onlyReview = e.target.checked;
      cardIndex = 0;
      isFlipped = false;
      paintCards();
    });

    root.querySelector('#show-all-cards')?.addEventListener('click', () => {
      onlyReview = false;
      paintCards();
    });

    const flipBtn = root.querySelector('#flip-card');
    flipBtn?.addEventListener('click', () => {
      isFlipped = !isFlipped;
      flipBtn.classList.toggle('is-flipped', isFlipped);
    });

    root.querySelector('#prev-card')?.addEventListener('click', () => {
      cardIndex = (cardIndex - 1 + deck.length) % deck.length;
      isFlipped = false;
      paintCards();
    });
    root.querySelector('#next-card')?.addEventListener('click', () => {
      cardIndex = (cardIndex + 1) % deck.length;
      isFlipped = false;
      paintCards();
    });
    root.querySelector('#mark-known')?.addEventListener('click', () => {
      setFlashcardStatus(card.id, 'known');
      isFlipped = false;
      cardIndex = onlyReview ? 0 : (cardIndex + 1) % deck.length;
      paintCards();
    });
    root.querySelector('#mark-review')?.addEventListener('click', () => {
      setFlashcardStatus(card.id, 'review');
      isFlipped = false;
      cardIndex = (cardIndex + 1) % deck.length;
      paintCards();
    });
  };

  const finishQuiz = () => {
    cleanupReview();
    quizRunning = false;
    quizFinished = true;
    const totalAnswered = quizMode === '60s' ? Math.max(quizPos, quizScore) : quizList.length;
    recordQuizResult({
      mode: quizMode,
      correct: quizScore,
      total: quizMode === '60s' ? totalAnswered : quizList.length,
      bestStreak: quizBestStreak
    });
    paintQuiz();
  };

  const startQuiz = (mode) => {
    cleanupReview();
    quizMode = mode;
    const pool = shuffle(QUIZ_QUESTIONS.filter((q) => filterOutcome === 'all' || q.outcomeId === filterOutcome));
    quizList = mode === '10q' ? pool.slice(0, 10) : pool;
    quizPos = 0;
    quizScore = 0;
    quizStreak = 0;
    quizBestStreak = 0;
    quizRemaining = 60;
    lastQuizPicked = null;
    quizRunning = true;
    quizFinished = false;

    if (mode === '60s') {
      quizTimer = setInterval(() => {
        quizRemaining -= 1;
        const el = root.querySelector('#quiz-timer');
        if (el) {
          el.textContent = formatTime(quizRemaining);
          el.classList.toggle('is-low', quizRemaining <= 10);
        }
        if (quizRemaining <= 0) finishQuiz();
      }, 1000);
    }
    paintQuiz();
  };

  const paintQuiz = () => {
    const history = getState().quizHistory.slice(0, 5);

    if (!quizRunning && !quizFinished) {
      paintShell(`
        <div class="card mb-2">
          <h2 style="font-size:1.25rem">Kazanım Kapsamı</h2>
          <div class="chip-row mb-3">
            <button type="button" class="filter-chip ${filterOutcome === 'all' ? 'is-active' : ''}" data-qo="all">Tüm 7 Kazanım (${QUIZ_QUESTIONS.length} soru)</button>
            ${OUTCOMES.map((o) => `
              <button type="button" class="filter-chip ${filterOutcome === o.id ? 'is-active' : ''}" data-qo="${o.id}">${esc(o.code)}</button>
            `).join('')}
          </div>
          <div class="auto-grid">
            <div class="card card-tinted">
              <span class="badge badge-accent">⏱️ Hız Yarışı</span>
              <h3 class="mt-1">60 Saniyelik Quiz</h3>
              <p class="small muted">Süre bitmeden olabildiğince çok soruyu doğru yanıtla ve seri rekorunu kır.</p>
              <button type="button" class="btn btn-primary" data-start-q="60s">60 sn Başlat</button>
            </div>
            <div class="card card-tinted">
              <span class="badge badge-indigo">🎯 Kısa Set</span>
              <h3 class="mt-1">10 Soruluk Hızlı Tur</h3>
              <p class="small muted">Süre baskısı olmadan seçili kazanımlardan rastgele 10 soruluk ısınma turu.</p>
              <button type="button" class="btn btn-indigo" data-start-q="10q">10 Soru Başlat</button>
            </div>
            <div class="card card-tinted">
              <span class="badge badge-sage">📚 Tam Paket</span>
              <h3 class="mt-1">Tüm Sorular</h3>
              <p class="small muted">Seçili kapsamdaki bütün quiz sorularını baştan sona tamamla.</p>
              <button type="button" class="btn btn-sage" data-start-q="all">Hepsini Çöz</button>
            </div>
          </div>
        </div>

        ${history.length > 0 ? `
          <div class="card">
            <h3 style="font-size:1.05rem">Son Quiz Skorların</h3>
            <div class="table-wrap" role="region" aria-label="Son quiz skorları" tabindex="0">
              <table>
                <thead><tr><th>Mod</th><th>Doğru / Toplam</th><th>En Uzun Seri</th></tr></thead>
                <tbody>
                  ${history.map((h) => `
                    <tr>
                      <td>${h.mode === '60s' ? '60 sn Hız' : h.mode === '10q' ? '10 Soru' : 'Tüm Sorular'}</td>
                      <td><strong>${h.correct} / ${h.total}</strong></td>
                      <td>${h.bestStreak || 0}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        ` : ''}
      `);

      root.querySelectorAll('[data-qo]').forEach((b) => {
        b.addEventListener('click', () => { filterOutcome = b.dataset.qo; paintQuiz(); });
      });
      root.querySelectorAll('[data-start-q]').forEach((b) => {
        b.addEventListener('click', () => startQuiz(b.dataset.startQ));
      });
      return;
    }

    if (quizFinished) {
      const totalShown = quizMode === '60s' ? Math.max(quizPos, quizScore) : quizList.length;
      const pct = totalShown > 0 ? Math.round((quizScore / totalShown) * 100) : 0;
      paintShell(`
        <div class="card" style="text-align:center;padding:2.2rem 1.5rem">
          <span class="badge badge-sage mb-1">Quiz Tamamlandı!</span>
          <h2 style="font-size:2rem;margin-block:0.5rem">${quizScore} / ${totalShown}</h2>
          <p class="lead">Başarı oranı: <strong>%${pct}</strong> · En uzun doğru seri: <strong>${quizBestStreak}</strong></p>
          <div class="row mt-2" style="justify-content:center">
            <button type="button" class="btn btn-primary" id="replay-q">Aynı Modda Tekrar Oyna</button>
            <button type="button" class="btn btn-secondary" id="back-q-menu">Mod Seçimine Dön</button>
          </div>
        </div>
      `);
      root.querySelector('#replay-q')?.addEventListener('click', () => startQuiz(quizMode));
      root.querySelector('#back-q-menu')?.addEventListener('click', () => { quizFinished = false; paintQuiz(); });
      return;
    }

    const q = quizList[quizPos];
    if (!q) { finishQuiz(); return; }
    const o = OUTCOME_BY_ID[q.outcomeId];

    paintShell(`
      <div class="card">
        <div class="row-between mb-2">
          <div class="row">
            <span class="code-tag">${esc(o.code)}</span>
            <span class="badge badge-sage">Doğru: ${quizScore}</span>
            <span class="badge badge-amber">Seri: ${quizStreak}</span>
          </div>
          <div class="row">
            ${quizMode === '60s' ? `<span class="timer-pill ${quizRemaining <= 10 ? 'is-low' : ''}" id="quiz-timer">${formatTime(quizRemaining)}</span>` : `<span class="small muted"><strong>${quizPos + 1}/${quizList.length}</strong></span>`}
            <button type="button" class="btn btn-ghost btn-sm" id="quit-q">Bitir</button>
          </div>
        </div>

        <h2 style="font-size:1.3rem;margin-block:0.5rem 1rem">${esc(q.q)}</h2>

        <div class="options-grid">
          ${q.options.map((opt, i) => {
            let cls = '';
            if (lastQuizPicked !== null) {
              if (i === q.a) cls = 'is-correct';
              else if (i === lastQuizPicked) cls = 'is-wrong';
            }
            return `
              <button type="button" class="option-btn ${cls}" data-qopt="${i}" ${lastQuizPicked !== null ? 'disabled' : ''}>
                <span class="option-letter">${String.fromCharCode(65 + i)}</span>
                <span>${esc(opt)}</span>
              </button>
            `;
          }).join('')}
        </div>

        ${lastQuizPicked !== null ? `
          <div class="row-between mt-3">
            <span class="small"><strong>${lastQuizPicked === q.a ? '✓ Harika, doğru!' : '✕ Doğru yanıt yeşil ile işaretlendi.'}</strong></span>
            <button type="button" class="btn btn-primary btn-sm" id="next-q-btn">Sonraki Soru →</button>
          </div>
        ` : ''}
      </div>
    `);

    root.querySelector('#quit-q')?.addEventListener('click', finishQuiz);
    root.querySelectorAll('[data-qopt]').forEach((b) => {
      b.addEventListener('click', () => {
        if (lastQuizPicked !== null) return;
        const pick = Number(b.dataset.qopt);
        lastQuizPicked = pick;
        if (pick === q.a) {
          quizScore += 1;
          quizStreak += 1;
          quizBestStreak = Math.max(quizBestStreak, quizStreak);
        } else {
          quizStreak = 0;
        }
        paintQuiz();
      });
    });
    root.querySelector('#next-q-btn')?.addEventListener('click', () => {
      lastQuizPicked = null;
      quizPos += 1;
      if (quizPos >= quizList.length) finishQuiz();
      else paintQuiz();
    });
  };

  const paint = () => {
    if (tab === 'cards') paintCards();
    else paintQuiz();
  };

  paint();
}

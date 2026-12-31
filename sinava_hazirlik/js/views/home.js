import { OUTCOMES } from '../data/outcomes.js';
import { PRACTICES } from '../data/practices.js';
import { EXAMS } from '../data/exams.js';
import { FLASHCARDS } from '../data/flashcards.js';
import { getState, computeBadges } from '../store.js';
import { getIllustration } from '../svg.js';
import { esc } from '../utils.js';

export function renderHome(root) {
  const s = getState();
  const topicsDone = Object.keys(s.topicsRead).length;
  const practDone = PRACTICES.filter((p) => s.practices[p.id]?.correct).length;
  const examsDone = EXAMS.filter((e) => s.exams[e.id]?.completedAt).length;
  const cardsKnown = FLASHCARDS.filter((c) => s.flashcards[c.id] === 'known').length;
  const badges = computeBadges(PRACTICES, EXAMS, FLASHCARDS);
  const earnedCount = badges.filter((b) => b.earned).length;

  const overallPct = Math.round(
    (
      (topicsDone / OUTCOMES.length) * 0.2 +
      (practDone / PRACTICES.length) * 0.35 +
      (examsDone / EXAMS.length) * 0.3 +
      (cardsKnown / FLASHCARDS.length) * 0.15
    ) * 100
  );

  root.innerHTML = `
    <div class="container view-enter">
      <section class="hero">
        <div>
          <span class="hero-kicker">7. Sınıf · Türkçe · 1. Dönem 2. Yazılı</span>
          <h1>Yazılıya eksiksiz, sakin ve güvenle hazırlan.</h1>
          <p class="lead">
            MEB’in yayımladığı <strong>7 öğrenme çıktısı</strong> için özet konu kartları, tuzak uyarıları,
            <strong>${PRACTICES.length} interaktif alıştırma</strong>, <strong>4 tam açık uçlu yazılı provası</strong>,
            canlı kontrolcülü <strong>Yazma Atölyesi</strong> ve <strong>${FLASHCARDS.length} flashcard</strong> tek defterde.
          </p>
          <div class="row mt-2">
            <a href="#/konular" class="btn btn-primary btn-lg">Konularla Başla</a>
            <a href="#/denemeler" class="btn btn-secondary btn-lg">Yazılı Provasına Gir</a>
          </div>
          <p class="small muted mt-2 mb-1">
            💡 İlerleme kaydın, deneme cevapların ve rozetlerin yalnızca kendi cihazında saklanır; internet kesilse bile çalışmaya devam edebilirsin.
          </p>
        </div>
        <div class="hero-visual">
          ${getIllustration('hero')}
        </div>
      </section>

      <section class="stat-grid mb-3" aria-label="Genel hazırlık istatistikleri">
        <div class="stat-card">
          <span class="stat-value">%${overallPct}</span>
          <span class="stat-label">Genel Hazırlık</span>
          <div class="progress-track mt-1"><div class="progress-fill" style="width:${overallPct}%"></div></div>
        </div>
        <div class="stat-card">
          <span class="stat-value">${topicsDone}/${OUTCOMES.length}</span>
          <span class="stat-label">Konu Kartı Okundu</span>
        </div>
        <div class="stat-card">
          <span class="stat-value">${practDone}/${PRACTICES.length}</span>
          <span class="stat-label">Alıştırma Doğru</span>
        </div>
        <div class="stat-card">
          <span class="stat-value">${examsDone}/${EXAMS.length}</span>
          <span class="stat-label">Yazılı Provası</span>
        </div>
        <div class="stat-card">
          <span class="stat-value">${s.xp} XP</span>
          <span class="stat-label">${earnedCount}/${badges.length} Rozet · ${s.streakDays || 0} gün seri</span>
        </div>
      </section>

      <div class="section-heading">
        <h2>Çalışma İstasyonları</h2>
        <span class="muted small">İstediğin modülden hemen devam edebilirsin</span>
      </div>

      <section class="auto-grid mb-3">
        <a href="#/konular" class="card card-interactive">
          <span class="badge badge-indigo">7 Kart + Tuzaklar</span>
          <h3 class="mt-1">Konu Kartları &amp; Tuzak Rehberi</h3>
          <p class="muted small">MEB çözüm notlarındaki “tanık gösterme değildir”, “kıtlık değildir” gibi kritik uyarılarla tüm kazanımların özeti.</p>
          <span class="small"><strong>Aç →</strong></span>
        </a>
        <a href="#/alistirmalar" class="card card-interactive">
          <span class="badge badge-sage">${PRACTICES.length} Etkinlik</span>
          <h3 class="mt-1">İnteraktif Alıştırmalar</h3>
          <p class="muted small">Metinde cümle seç, şiirde mısra yakala, anahtar kelime avla, eşleştir ve tuzakları anında çöz.</p>
          <span class="small"><strong>Çöz →</strong></span>
        </a>
        <a href="#/denemeler" class="card card-interactive">
          <span class="badge badge-accent">4 Yazılı × 7 Soru</span>
          <h3 class="mt-1">Açık Uçlu Yazılı Provası</h3>
          <p class="muted small">40 dk zamanlayıcılı (veya süresiz) 1 MEB PDF + 3 özgün deneme. Otomatik kavram kontrolü + 100 puanlık rubrik.</p>
          <span class="small"><strong>Provaya Başla →</strong></span>
        </a>
        <a href="#/yazma" class="card card-interactive">
          <span class="badge badge-amber">T.Y.7.1</span>
          <h3 class="mt-1">Yazma Atölyesi</h3>
          <p class="muted small">Dilekçe, e-posta ve sosyal medya mesajı karşılaştırması, 4 senaryo ve canlı cümle/kısaltma/gerekçe kontrolcüsü.</p>
          <span class="small"><strong>Taslak Yaz →</strong></span>
        </a>
        <a href="#/tekrar" class="card card-interactive">
          <span class="badge badge-indigo">${FLASHCARDS.length} Kart + Quiz</span>
          <h3 class="mt-1">Hızlı Tekrar &amp; Mini Quiz</h3>
          <p class="muted small">Çevrilebilir flashcard desteleriyle kavramları pekiştir, 60 saniyelik hızlı quizde kendi rekorunu kır.</p>
          <span class="small"><strong>Tekrar Et →</strong></span>
        </a>
        <a href="#/karne" class="card card-interactive">
          <span class="badge badge-sage">PDF Çıktı</span>
          <h3 class="mt-1">Kazanım Karnesi &amp; Rozetler</h3>
          <p class="muted small">Zayıf ve güçlü kazanımlarını gör, tek tıkla yazdırılabilir karne ve özet çalışma kâğıdı al.</p>
          <span class="small"><strong>Karneyi Gör →</strong></span>
        </a>
      </section>

      <div class="section-heading">
        <h2>7 Öğrenme Çıktısı Haritası</h2>
        <a href="#/konular" class="small">Tümünü incele →</a>
      </div>

      <section class="auto-grid">
        ${OUTCOMES.map((o) => {
          const read = Boolean(s.topicsRead[o.id]);
          const oPracts = PRACTICES.filter((p) => p.outcomeId === o.id);
          const oDone = oPracts.filter((p) => s.practices[p.id]?.correct).length;
          const pct = Math.round((oDone / oPracts.length) * 100);
          return `
            <a href="#/konular?id=${o.id}" class="card card-interactive outcome-card" style="--outcome-color:${o.colorVar}">
              <div class="outcome-meta">
                <span class="code-tag">${esc(o.code)}</span>
                <span class="badge ${read ? 'badge-sage' : ''}">${read ? '✓ Okundu' : `Soru ${o.questionNo} · ${o.points}p`}</span>
              </div>
              <h3 class="outcome-title">${esc(o.shortTitle)}</h3>
              <p class="small muted mb-1">${esc(o.fullTitle)}</p>
              <div class="outcome-footer">
                <div class="row-between small muted mb-1">
                  <span>Alıştırma</span>
                  <strong>${oDone}/${oPracts.length}</strong>
                </div>
                <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
              </div>
            </a>
          `;
        }).join('')}
      </section>

      <div class="callout mt-3">
        <div class="callout-title">Bilgilendirme</div>
        <p class="small">
          1. prova, MEB Temel Eğitim Genel Müdürlüğü tarafından öğrencilerin yazılı öncesi çalışmaları amacıyla yayımlanan
          <em>7. Sınıf Türkçe 1. Dönem 2. Yazılı</em> çalışmasından uyarlanmıştır; örnek soru niteliği taşımaz. Diğer 3 prova ve tüm alıştırmalar özgündür.
        </p>
      </div>
    </div>
  `;
}

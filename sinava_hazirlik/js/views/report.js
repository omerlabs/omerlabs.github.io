import { OUTCOMES } from '../data/outcomes.js';
import { PRACTICES } from '../data/practices.js';
import { EXAMS } from '../data/exams.js';
import { FLASHCARDS } from '../data/flashcards.js';
import {
  getState,
  setProfile,
  computeBadges,
  resetAllData
} from '../store.js';
import { esc, askConfirm, showToast } from '../utils.js';

export function renderReport(root) {
  const paint = () => {
    const s = getState();
    const topicsDone = Object.keys(s.topicsRead).length;
    const practCorrect = PRACTICES.filter((p) => s.practices[p.id]?.correct).length;
    const examsDone = EXAMS.filter((e) => s.exams[e.id]?.completedAt).length;
    const cardsKnown = FLASHCARDS.filter((c) => s.flashcards[c.id] === 'known').length;
    const badges = computeBadges(PRACTICES, EXAMS, FLASHCARDS);
    const earned = badges.filter((b) => b.earned).length;

    const outcomeRows = OUTCOMES.map((o) => {
      const read = Boolean(s.topicsRead[o.id]);
      const oPracts = PRACTICES.filter((p) => p.outcomeId === o.id);
      const oOk = oPracts.filter((p) => s.practices[p.id]?.correct).length;
      const oCards = FLASHCARDS.filter((c) => c.outcomeId === o.id);
      const oKnown = oCards.filter((c) => s.flashcards[c.id] === 'known').length;
      const pct = Math.round(((read ? 25 : 0) + (oOk / oPracts.length) * 55 + (oKnown / oCards.length) * 20));
      return { o, read, oOk, oTotal: oPracts.length, oKnown, oCardTotal: oCards.length, pct };
    });

    const summaryText = [
      `7. Sınıf Türkçe — 1. Dönem 2. Yazılı Hazırlık Karnesi`,
      s.studentName ? `Öğrenci: ${s.studentName}${s.studentClass ? ` (${s.studentClass})` : ''}` : null,
      `XP: ${s.xp} | Günlük seri: ${s.streakDays || 0} gün | Rozet: ${earned}/${badges.length}`,
      `Konu kartı: ${topicsDone}/${OUTCOMES.length}`,
      `Alıştırma (doğru): ${practCorrect}/${PRACTICES.length}`,
      `Flashcard (biliyorum): ${cardsKnown}/${FLASHCARDS.length}`,
      `Yazılı provaları (${examsDone}/${EXAMS.length}):`,
      ...EXAMS.map((ex) => {
        const st = s.exams[ex.id];
        return `  - ${ex.title}: ${st?.completedAt ? `${st.score}/100 puan` : 'Henüz tamamlanmadı'}`;
      }),
      `Kaynak: https://omerlabs.github.io/sinava_hazirlik/`
    ].filter(Boolean).join('\n');

    root.innerHTML = `
      <div class="container view-enter">
        <div class="print-only print-header">
          <div>
            <div class="print-title">7. Sınıf Türkçe — Yazılıya Hazırlık Karnesi</div>
            <p class="small mb-0">1. Dönem 2. Yazılı · 7 Öğrenme Çıktısı Performans Özeti</p>
          </div>
          <div style="text-align:end" class="small">
            <div><strong>Ad Soyad:</strong> ${esc(s.studentName || '........................')}</div>
            <div><strong>Sınıf:</strong> ${esc(s.studentClass || '........')}</div>
          </div>
        </div>

        <header class="page-header row-between no-print">
          <div>
            <h1>Kazanım Karnesi &amp; Rozetler</h1>
            <p>Hangi kazanımlarda güçlü olduğunu, hangilerinde biraz daha tekrar gerektiğini tek bakışta gör. Karneni yazdırabilir veya kısa özet olarak kopyalayabilirsin.</p>
          </div>
          <div class="row">
            <span class="copy-wrap">
              <button type="button" class="btn btn-secondary" command="--copy" commandfor="share-summary-text" aria-label="Karne özet metnini kopyala">📋 Özeti Kopyala</button>
              <span class="copy-tip" role="status"></span>
            </span>
            <button type="button" class="btn btn-primary" id="print-report-btn">🖨️ Karneni Yazdır / PDF</button>
          </div>
        </header>

        <pre id="share-summary-text" class="sr-only">${esc(summaryText)}</pre>

        <section class="card mb-3 no-print">
          <h2 style="font-size:1.15rem">Karne Başlığı (İsteğe Bağlı)</h2>
          <p class="small muted mb-2">Bu bilgiler yalnızca kendi cihazında tutulur ve PDF/yazdırılan karnenin üstünde görünür.</p>
          <div class="adaptive-split">
            <div class="adaptive-split-inner two-col">
              <div class="field mb-0">
                <label for="prof-name">Ad Soyad</label>
                <input type="text" id="prof-name" value="${esc(s.studentName)}" placeholder="Örn. Elif Yılmaz">
              </div>
              <div class="field mb-0">
                <label for="prof-class">Sınıf / Şube</label>
                <input type="text" id="prof-class" value="${esc(s.studentClass)}" placeholder="Örn. 7/A">
              </div>
            </div>
          </div>
        </section>

        <section class="stat-grid mb-3">
          <div class="stat-card"><span class="stat-value">${s.xp} XP</span><span class="stat-label">Toplam Deneyim</span></div>
          <div class="stat-card"><span class="stat-value">${topicsDone}/${OUTCOMES.length}</span><span class="stat-label">Konu Kartı Okundu</span></div>
          <div class="stat-card"><span class="stat-value">${practCorrect}/${PRACTICES.length}</span><span class="stat-label">Alıştırma Doğru</span></div>
          <div class="stat-card"><span class="stat-value">${examsDone}/${EXAMS.length}</span><span class="stat-label">Yazılı Provası</span></div>
          <div class="stat-card"><span class="stat-value">${cardsKnown}/${FLASHCARDS.length}</span><span class="stat-label">Kart Bilindi</span></div>
          <div class="stat-card"><span class="stat-value">${earned}/${badges.length}</span><span class="stat-label">Kazanılan Rozet</span></div>
        </section>

        <section class="card mb-3">
          <h2 style="font-size:1.25rem">Kazanım Bazlı Durum</h2>
          <div class="table-wrap" role="region" aria-label="Kazanım bazlı ilerleme tablosu" tabindex="0">
            <table>
              <thead>
                <tr>
                  <th>Kazanım</th>
                  <th>Konu</th>
                  <th>Alıştırma</th>
                  <th>Flashcard</th>
                  <th>Hazırlık</th>
                </tr>
              </thead>
              <tbody>
                ${outcomeRows.map((row) => `
                  <tr>
                    <td>
                      <span class="code-tag">${esc(row.o.code)}</span>
                      <div class="small"><strong>${esc(row.o.shortTitle)}</strong></div>
                    </td>
                    <td><span class="badge ${row.read ? 'badge-sage' : ''}">${row.read ? '✓ Okundu' : 'Bekliyor'}</span></td>
                    <td>${row.oOk} / ${row.oTotal}</td>
                    <td>${row.oKnown} / ${row.oCardTotal}</td>
                    <td style="min-inline-size:130px">
                      <div class="row-between small"><strong>%${row.pct}</strong></div>
                      <div class="progress-track"><div class="progress-fill ${row.pct >= 75 ? '' : row.pct >= 40 ? 'amber' : 'accent'}" style="width:${row.pct}%"></div></div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </section>

        <section class="card mb-3">
          <h2 style="font-size:1.25rem">Yazılı Prova Sonuçları</h2>
          <div class="auto-grid">
            ${EXAMS.map((ex) => {
              const st = s.exams[ex.id];
              return `
                <div class="card card-tinted">
                  <span class="badge ${st?.completedAt ? 'badge-sage' : ''}">${st?.completedAt ? 'Tamamlandı' : 'Bekliyor'}</span>
                  <h3 class="mt-1" style="font-size:1.08rem">${esc(ex.title)}</h3>
                  <p class="stat-value" style="font-size:1.45rem;margin-block:0.35rem">${st?.completedAt ? `${st.score} / 100` : '— / 100'}</p>
                  <a href="#/denemeler?exam=${ex.id}" class="btn btn-secondary btn-sm no-print">${st?.completedAt ? 'Cevapları İncele' : 'Provaya Başla'}</a>
                </div>
              `;
            }).join('')}
          </div>
        </section>

        <section class="card mb-3">
          <h2 style="font-size:1.25rem">Başarı Rozetlerin (${earned}/${badges.length})</h2>
          <div class="auto-grid">
            ${badges.map((b) => `
              <div class="badge-card ${b.earned ? 'is-earned' : 'is-locked'}">
                <span class="badge-icon" aria-hidden="true">${b.icon}</span>
                <div>
                  <div style="font-weight:700">${esc(b.title)}</div>
                  <div class="small muted">${esc(b.desc)}</div>
                </div>
              </div>
            `).join('')}
          </div>
        </section>

        <section class="card no-print" style="border-color:var(--danger-soft)">
          <div class="row-between">
            <div>
              <h3 style="margin:0;color:var(--danger)">Verileri Sıfırla</h3>
              <p class="small muted mb-0">Bu cihazdaki tüm alıştırma, prova, taslak ve rozet ilerlemesini kalıcı olarak temizler.</p>
            </div>
            <button type="button" class="btn btn-danger btn-sm" id="reset-all-btn">Tüm İlerlemeyi Sıfırla</button>
          </div>
        </section>
      </div>
    `;

    const nameEl = root.querySelector('#prof-name');
    const clsEl = root.querySelector('#prof-class');
    const updateProfile = () => {
      setProfile(nameEl.value, clsEl.value);
      root.querySelector('#share-summary-text').textContent = [
        `7. Sınıf Türkçe — 1. Dönem 2. Yazılı Hazırlık Karnesi`,
        nameEl.value ? `Öğrenci: ${nameEl.value}${clsEl.value ? ` (${clsEl.value})` : ''}` : null,
        `XP: ${s.xp} | Günlük seri: ${s.streakDays || 0} gün | Rozet: ${earned}/${badges.length}`,
        `Konu kartı: ${topicsDone}/${OUTCOMES.length}`,
        `Alıştırma (doğru): ${practCorrect}/${PRACTICES.length}`,
        `Flashcard (biliyorum): ${cardsKnown}/${FLASHCARDS.length}`,
        ...EXAMS.map((ex) => {
          const st = s.exams[ex.id];
          return `  - ${ex.title}: ${st?.completedAt ? `${st.score}/100 puan` : 'Henüz tamamlanmadı'}`;
        }),
        `Kaynak: https://omerlabs.github.io/sinava_hazirlik/`
      ].filter(Boolean).join('\n');
    };
    nameEl?.addEventListener('input', updateProfile);
    clsEl?.addEventListener('input', updateProfile);

    root.querySelector('#print-report-btn')?.addEventListener('click', () => {
      paint();
      window.print();
    });

    root.querySelector('#reset-all-btn')?.addEventListener('click', async () => {
      const ok = await askConfirm(
        'Tüm ilerlemeyi sıfırla',
        'Tüm alıştırma skorların, yazılı cevapların, flashcard durumların ve rozetlerin silinecek. Emin misin?',
        'Evet, sıfırla'
      );
      if (ok) {
        resetAllData();
        showToast('Tüm veriler temizlendi.');
        paint();
      }
    });
  };

  paint();
}

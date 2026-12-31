import { WRITING_COMPARISON, WRITING_COMMON_RULES, WRITING_SCENARIOS } from '../data/writing.js';
import { analyzeWriting } from '../evaluator.js';
import { getState, saveWritingDraft } from '../store.js';
import { esc, copyText, showToast } from '../utils.js';

const TOOL_META = {
  petition: {
    label: 'Dilekçe',
    hint: 'Resmî makam talebi · Selam aranmaz · Kurum adı ortada, tarih/imza sağda, T.C./adres solda.'
  },
  email: {
    label: 'E-posta',
    hint: 'Hızlı, yazılı ve resmî iletişim · Kime ve Konu satırı + hitap + selam + bitiş.'
  },
  social: {
    label: 'Sosyal Medya Mesajı',
    hint: 'Kısa, açık ve saygılı · Kısaltma (“slm”, “mrb”, “tşk”) ve emoji kesinlikle yok!'
  }
};

export function renderWriting(root) {
  let scenarioId = WRITING_SCENARIOS[0].id;
  let tool = 'petition';

  const getDraftKey = () => `${scenarioId}:${tool}`;

  const renderSampleHtml = (sc, activeTool) => {
    const smp = sc.samples[activeTool];
    if (activeTool === 'petition') {
      return `
        <div class="doc-preview petition">
          <div class="petition-head" style="white-space:pre-line">${esc(smp.head)}</div>
          <p class="petition-body">${esc(smp.body)}</p>
          <p style="text-indent:1.75rem;margin-block-end:0">${esc(smp.closing)}</p>
          <div class="petition-sign" style="white-space:pre-line">${esc(smp.sign)}</div>
          <div class="petition-meta" style="white-space:pre-line">${esc(smp.meta)}</div>
        </div>
      `;
    }
    if (activeTool === 'email') {
      return `
        <div class="doc-preview email">
          <div class="email-head">
            <div><strong>Kime:</strong> ${esc(smp.to)}</div>
            <div><strong>Konu:</strong> ${esc(smp.subject)}</div>
          </div>
          <p style="white-space:pre-line;margin-block-end:0.6rem">${esc(smp.greeting)}</p>
          <p>${esc(smp.body)}</p>
          <p style="white-space:pre-line;margin-block-end:0">${esc(smp.closing)}</p>
        </div>
      `;
    }
    return `
      <div class="doc-preview social">
        <p style="margin-block-end:0.5rem"><strong>${esc(smp.greeting)}</strong></p>
        <p>${esc(smp.body)}</p>
        <p style="white-space:pre-line;margin-block-end:0">${esc(smp.closing)}</p>
      </div>
    `;
  };

  const paintLiveChecks = (analysis) => `
    <div class="row-between mb-1">
      <strong>Canlı Kural Kontrolü</strong>
      <span class="badge ${analysis.okCount === analysis.total ? 'badge-sage' : 'badge-indigo'}">${analysis.okCount} / ${analysis.total} tamam</span>
    </div>
    <ul class="live-check-list">
      ${analysis.checks.map((c) => `
        <li class="live-check-item ${c.status}">
          <span class="live-check-icon" aria-hidden="true">${c.status === 'ok' ? '✓' : c.status === 'warn' ? '!' : '✕'}</span>
          <div><strong>${esc(c.title)}</strong><div class="small">${esc(c.detail)}</div></div>
        </li>
      `).join('')}
    </ul>
  `;

  const paint = () => {
    const sc = WRITING_SCENARIOS.find((item) => item.id === scenarioId) || WRITING_SCENARIOS[0];
    const saved = getState().writingDrafts[getDraftKey()] || { reason: '', body: '' };
    const analysis = analyzeWriting({ tool, reason: saved.reason, body: saved.body, scenario: sc });

    root.innerHTML = `
      <div class="container view-enter">
        <header class="page-header row-between">
          <div>
            <h1>Yazma Atölyesi <span class="code-tag">T.Y.7.1</span></h1>
            <p>Dilekçe, e-posta ve sosyal medya mesajının biçim ve üslup farklarını incele; kendi taslağını yazarken canlı kural kontrolcüsü cümle sayısını, gerekçeni ve saygılı dili anında denetlesin.</p>
          </div>
          <button type="button" class="btn btn-secondary no-print" id="print-writing-btn">🖨️ Taslağı Yazdır</button>
        </header>

        <section class="card mb-3">
          <h2 style="font-size:1.2rem">1. Senaryo Seç</h2>
          <div class="chip-row mb-2">
            ${WRITING_SCENARIOS.map((item) => `
              <button type="button" class="filter-chip ${item.id === scenarioId ? 'is-active' : ''}" data-sc="${item.id}">${esc(item.title)}</button>
            `).join('')}
          </div>
          <div class="callout mb-0">
            <div class="callout-title">Görev</div>
            <p class="small mb-0">${esc(sc.prompt)}</p>
          </div>
        </section>

        <section class="card mb-3">
          <div class="row-between mb-2">
            <h2 style="font-size:1.2rem;margin:0">2. Yazışma Aracını Seç &amp; Taslağını Yaz</h2>
            <div class="tabs no-print" role="tablist" aria-label="Yazışma aracı">
              ${Object.entries(TOOL_META).map(([k, v]) => `
                <button type="button" class="tab-btn" data-tool="${k}" role="tab" aria-selected="${tool === k}">${esc(v.label)}</button>
              `).join('')}
            </div>
          </div>
          <p class="small muted mb-2">${esc(TOOL_META[tool].hint)}</p>

          <div class="adaptive-split">
            <div class="adaptive-split-inner has-side">
              <div class="stack">
                <div class="field mb-0">
                  <label for="w-reason">a) Bu yazışma aracını seçme nedenin nedir?</label>
                  <input type="text" id="w-reason" value="${esc(saved.reason)}" placeholder="Örn. ${esc(sc.samples[tool].goodReason)}">
                  <span class="field-hint">İpucu: “Kolay olduğu için” yerine amaca, hıza veya resmîliğe uygunluğunu yaz.</span>
                </div>

                <div class="field mb-0">
                  <label for="w-body">b) Gövde metnin (selam, hitap, bitiş ve ad HARİÇ 3–4 cümle)</label>
                  <textarea id="w-body" class="tall" placeholder="Duygu ve düşünceni, isteğinin gerekçesini ve talebini 3–4 düzgün cümleyle buraya yaz...">${esc(saved.body)}</textarea>
                  <span class="field-hint">Yazdıkların tarayıcında otomatik olarak kaydedilir.</span>
                </div>

                <div class="row no-print">
                  <button type="button" class="btn btn-secondary btn-sm" id="insert-sample-btn">Örnek Gövdeyi Yükle</button>
                  <button type="button" class="btn btn-ghost btn-sm" id="copy-draft-btn">📋 Metni Kopyala</button>
                  <button type="button" class="btn btn-ghost btn-sm" id="clear-draft-btn">Temizle</button>
                </div>
              </div>

              <div class="card card-tinted no-print" id="live-check-panel" style="padding:1rem">
                ${paintLiveChecks(analysis)}
              </div>
            </div>
          </div>
        </section>

        <section class="adaptive-split mb-3">
          <div class="adaptive-split-inner two-col">
            <div class="card">
              <div class="row-between mb-1">
                <h2 style="font-size:1.15rem;margin:0">Örnek ${esc(TOOL_META[tool].label)}</h2>
                <span class="badge badge-sage">Tam Puan Örneği</span>
              </div>
              <p class="small muted mb-2"><strong>Örnek “a” nedeni:</strong> ${esc(sc.samples[tool].goodReason)}</p>
              ${renderSampleHtml(sc, tool)}
            </div>

            <div class="card">
              <h2 style="font-size:1.15rem">Üç Araçta da Aranacak Ortak Özellikler</h2>
              <ul class="stack-sm small mb-2" style="padding-inline-start:1.2rem">
                ${WRITING_COMMON_RULES.map((r) => `<li>${esc(r)}</li>`).join('')}
              </ul>
              <div class="callout warn mb-0">
                <div class="callout-title">⚠️ Unutma</div>
                <p class="small mb-0">Selam, hitap, bitiş ifadesi ve ad-soyad 3–4 cümle sınırının <strong>dışında</strong> tutulur.</p>
              </div>
            </div>
          </div>
        </section>

        <section class="card">
          <h2 style="font-size:1.2rem">Dilekçe · E-posta · Sosyal Medya Mesajı Karşılaştırması</h2>
          <div class="table-wrap" role="region" aria-label="Yazışma araçları karşılaştırma tablosu" tabindex="0">
            <table>
              <thead>
                <tr>
                  <th>Özellik</th>
                  <th>Dilekçe</th>
                  <th>E-posta</th>
                  <th>Sosyal Medya Mesajı</th>
                </tr>
              </thead>
              <tbody>
                ${WRITING_COMPARISON.map((row) => `
                  <tr>
                    <th>${esc(row.feature)}</th>
                    <td>${esc(row.petition)}</td>
                    <td>${esc(row.email)}</td>
                    <td>${esc(row.social)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    `;

    root.querySelectorAll('[data-sc]').forEach((b) => {
      b.addEventListener('click', () => { scenarioId = b.dataset.sc; paint(); });
    });
    root.querySelectorAll('[data-tool]').forEach((b) => {
      b.addEventListener('click', () => { tool = b.dataset.tool; paint(); });
    });

    const reasonInput = root.querySelector('#w-reason');
    const bodyInput = root.querySelector('#w-body');
    const livePanel = root.querySelector('#live-check-panel');

    const onUpdate = () => {
      const draft = { reason: reasonInput.value, body: bodyInput.value };
      saveWritingDraft(getDraftKey(), draft);
      livePanel.innerHTML = paintLiveChecks(analyzeWriting({ tool, ...draft, scenario: sc }));
    };

    reasonInput?.addEventListener('input', onUpdate);
    bodyInput?.addEventListener('input', onUpdate);

    root.querySelector('#insert-sample-btn')?.addEventListener('click', () => {
      reasonInput.value = sc.samples[tool].goodReason;
      bodyInput.value = sc.samples[tool].body;
      onUpdate();
      showToast('Örnek taslak yüklendi; kendi cümlelerinle düzenleyebilirsin!');
    });

    root.querySelector('#clear-draft-btn')?.addEventListener('click', () => {
      reasonInput.value = '';
      bodyInput.value = '';
      onUpdate();
    });

    root.querySelector('#copy-draft-btn')?.addEventListener('click', () => {
      const text = `Araç: ${TOOL_META[tool].label}\nSeçim Nedeni: ${reasonInput.value}\n\n${bodyInput.value}`.trim();
      copyText(text);
    });

    root.querySelector('#print-writing-btn')?.addEventListener('click', () => window.print());
  };

  paint();
}

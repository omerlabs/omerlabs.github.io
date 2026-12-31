import { normalizeTr } from './utils.js';

/**
 * Açık uçlu yazılı cevabında otomatik anahtar kavram & tuzak kontrolü yapar.
 */
export function runAutoChecks(question, answerParts = []) {
  const combined = normalizeTr(answerParts.filter(Boolean).join(' '));
  if (!combined) {
    return {
      empty: true,
      items: []
    };
  }

  const items = (question.autoChecks || []).map((rule) => {
    if (rule.forbid) {
      const hitForbidden = rule.forbid.find((w) => combined.includes(normalizeTr(w)));
      if (hitForbidden) {
        return {
          status: 'warn',
          label: rule.label,
          detail: rule.warn || `Dikkat: “${hitForbidden}” ifadesi bu soruda tuzak olabilir.`
        };
      }
      return {
        status: 'ok',
        label: rule.label,
        detail: 'Tuzak ifadeye düşmemişsin!'
      };
    }

    const found = (rule.any || []).filter((w) => combined.includes(normalizeTr(w)));
    if (found.length > 0) {
      return {
        status: 'ok',
        label: rule.label,
        detail: `Yakalanan ipucu: ${found.slice(0, 3).join(', ')}`
      };
    }
    return {
      status: 'bad',
      label: rule.label,
      detail: 'Cevabında bu bölümle ilgili anahtar ifade görünmüyor; tekrar kontrol edebilirsin.'
    };
  });

  return { empty: false, items };
}

/**
 * T.Y.7.1 Yazma Atölyesi gerçek zamanlı kural kontrolcüsü.
 */
export function analyzeWriting({ tool, reason = '', body = '', scenario }) {
  const cleanBody = body.trim();
  const normBody = normalizeTr(cleanBody);
  const normReason = normalizeTr(reason);

  // Cümle sayacı (kısaltma noktalarını hariç tutmaya çalış)
  const sanitizedForSplit = cleanBody
    .replace(/(?<![\p{L}\p{N}])(T\.C|No|Mah|Cad|Sok|vb|Dr|Prof|Av)\./giu, '$1')
    .replace(/\b\d+\.\d+/g, '$&')
    .replace(/\.\.\./g, '…');
  const rawSentences = sanitizedForSplit
    .split(/[.!?…]+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 4 && /[\p{L}]/u.test(s));
  const sentenceCount = rawSentences.length;

  // Emoji tespiti
  const hasEmoji = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(cleanBody);

  // Günlük sohbet kısaltma tespiti (Unicode sınırlarıyla Türkçe harfleri doğru ayırır)
  const slangMatches = cleanBody.match(/(?<![\p{L}\p{N}])(slm|mrb|tşk|tsk|pls|knk|nbr|a\.s|s\.a|bi|yaa|ok)(?![\p{L}\p{N}])/giu) || [];

  // “Kolay olduğu için” tuzağı
  const weakReason = /(kolay oldugu|kolay diye|basit diye|kısa oldugu|kisa diye|canım istediği|canim istedigi|sevdiğim için|sevdigim icin)/.test(
    normReason.replaceAll('ğ', 'g').replaceAll('ı', 'i')
  );
  const goodReason = normReason.length >= 16 && !weakReason;

  // Araç bazlı selam/hitap/bitiş kontrolleri
  const checks = [];

  checks.push({
    status: goodReason ? 'ok' : normReason.length > 0 ? 'warn' : 'bad',
    title: '“a” Seçim gerekçesi',
    detail: !normReason
      ? 'Seçtiğin aracın amaca/muhataba uygunluğunu henüz yazmadın.'
      : weakReason
        ? '“Kolay olduğu için” gibi yüzeysel nedenler kabul edilmez. Hızlılık, resmîlik veya kayıt oluşturma gibi somut bir gerekçe yaz.'
        : normReason.length < 16
          ? 'Gerekçeni biraz daha açık yazarak amaca uygunluğunu vurgula.'
          : 'Gerekçen amaca ve muhataba uygun görünüyor.'
  });

  if (tool === 'petition') {
    const hasGreeting = /(merhaba|iyi günler|selam)/.test(normBody);
    checks.push({
      status: hasGreeting ? 'warn' : 'ok',
      title: 'Dilekçede selam aranmaz',
      detail: hasGreeting
        ? 'Dilekçede “Merhaba / İyi günler” gibi selam ifadeleri kullanılmaz; kurum başlığından sonra doğrudan açıklamaya geçilir.'
        : 'Harika! Dilekçede selam ifadesi kullanmadan resmî üslubu korumuşsun.'
    });
  }

  checks.push({
    status: sentenceCount >= 3 && sentenceCount <= 4 ? 'ok' : sentenceCount === 0 ? 'bad' : 'warn',
    title: `Gövde cümle sayısı (${sentenceCount} cümle)`,
    detail: sentenceCount === 0
      ? 'Gövde metnini yazmaya başla (selam, hitap, bitiş ve ad hariç 3–4 cümle olmalı).'
      : sentenceCount >= 3 && sentenceCount <= 4
        ? 'Tam hedef aralıktasın: 3–4 cümle!'
        : sentenceCount < 3
          ? `Şu an ${sentenceCount} cümle var; en az 3 cümleyle duygunu, gerekçeni ve isteğini açabilirsin.`
          : `Şu an ${sentenceCount} cümle var; MEB ölçütü gövde için 3–4 cümle sınırı istiyor, biraz sadeleştir.`
  });

  const hasRequest = (scenario?.requestKeywords || []).some((k) => normBody.includes(normalizeTr(k)));
  const hasReasonKw = (scenario?.reasonKeywords || []).some((k) => normBody.includes(normalizeTr(k)));
  const hasFeelingKw = (scenario?.feelingKeywords || []).some((k) => normBody.includes(normalizeTr(k)));

  checks.push({
    status: hasRequest ? 'ok' : 'bad',
    title: 'İstek açıkça belirtilmiş mi?',
    detail: hasRequest ? 'Talebin gövde metninde anlaşılır biçimde yer alıyor.' : 'İsteğini (neyin yapılmasını/açılmasını/eklenmesini istediğini) açıkça yaz.'
  });

  checks.push({
    status: hasReasonKw ? 'ok' : 'bad',
    title: 'Gerekçe mevcut mu?',
    detail: hasReasonKw ? 'İsteğinin nedeni/dayanağı metinde görülüyor.' : 'Bu isteği neden yaptığını somut bir gerekçeyle açıkla.'
  });

  checks.push({
    status: hasFeelingKw ? 'ok' : 'warn',
    title: 'Duygu ve düşünce ifadesi',
    detail: hasFeelingKw ? 'Duygu veya düşünceni nazik biçimde yansıtmışsın.' : '“...beni üzüyor / ...önemsiyorum / ...zorlanıyorum” gibi ölçülü bir duygu-düşünce ifadesi ekleyebilirsin.'
  });

  const respectIssues = [];
  if (hasEmoji) respectIssues.push('Emoji kullanılmamalıdır.');
  if (slangMatches.length > 0) respectIssues.push(`Şu kısaltma/sohbet ifadelerini düzelt: ${[...new Set(slangMatches)].join(', ')}`);

  checks.push({
    status: respectIssues.length > 0 ? 'bad' : 'ok',
    title: 'Saygılı dil (emoji ve kısaltma yok)',
    detail: respectIssues.length > 0
      ? respectIssues.join(' ')
      : 'Harika! Kısaltma ve emoji kullanmadan temiz bir Türkçe ile yazmışsın.'
  });

  const okCount = checks.filter((c) => c.status === 'ok').length;
  return { sentenceCount, hasEmoji, slangMatches, checks, okCount, total: checks.length };
}

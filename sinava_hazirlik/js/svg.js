// Hafif, özel SVG illüstrasyon kütüphanesi (çevrimdışı PWA ile uyumlu)

const BASE = (bg1, bg2, body) => `
<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
  <defs>
    <linearGradient id="g-${bg1.slice(1)}-${bg2.slice(1)}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${bg1}"/>
      <stop offset="100%" stop-color="${bg2}"/>
    </linearGradient>
  </defs>
  <rect width="360" height="200" rx="12" fill="url(#g-${bg1.slice(1)}-${bg2.slice(1)})"/>
  ${body}
</svg>`;

export const ILLUSTRATIONS = {
  hero: () => `
<svg viewBox="0 0 380 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Açık çalışma defteri ve kalem illüstrasyonu">
  <rect x="24" y="24" width="332" height="242" rx="28" fill="var(--bg-subtle)" stroke="var(--border)" stroke-width="2"/>
  <circle cx="84" cy="70" r="34" fill="var(--accent-soft)"/>
  <circle cx="300" cy="212" r="42" fill="var(--sage-soft)"/>
  <!-- Defter -->
  <g transform="translate(66 56)">
    <rect x="0" y="10" width="122" height="162" rx="12" fill="var(--surface-raised)" stroke="var(--indigo)" stroke-width="3"/>
    <rect x="122" y="10" width="122" height="162" rx="12" fill="var(--surface)" stroke="var(--indigo)" stroke-width="3"/>
    <line x1="122" y1="12" x2="122" y2="170" stroke="var(--indigo)" stroke-width="3"/>
    <!-- Sol sayfa -->
    <rect x="20" y="34" width="80" height="10" rx="5" fill="var(--accent)" opacity="0.88"/>
    <line x1="20" y1="62" x2="100" y2="62" stroke="var(--border-strong)" stroke-width="4" stroke-linecap="round"/>
    <line x1="20" y1="78" x2="90" y2="78" stroke="var(--border-strong)" stroke-width="4" stroke-linecap="round"/>
    <line x1="20" y1="94" x2="96" y2="94" stroke="var(--border-strong)" stroke-width="4" stroke-linecap="round"/>
    <rect x="20" y="114" width="76" height="36" rx="8" fill="var(--sage-soft)" stroke="var(--sage)" stroke-width="2"/>
    <path d="m34 132 7 7 15-15" fill="none" stroke="var(--sage)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="64" y1="128" x2="84" y2="128" stroke="var(--sage)" stroke-width="3" stroke-linecap="round"/>
    <line x1="64" y1="138" x2="80" y2="138" stroke="var(--sage)" stroke-width="3" stroke-linecap="round"/>
    <!-- Sağ sayfa -->
    <circle cx="156" cy="54" r="14" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="2"/>
    <text x="156" y="59" text-anchor="middle" font-size="12" font-weight="700" fill="var(--amber)" font-family="serif">7</text>
    <line x1="180" y1="48" x2="224" y2="48" stroke="var(--indigo)" stroke-width="4" stroke-linecap="round"/>
    <line x1="180" y1="61" x2="214" y2="61" stroke="var(--border-strong)" stroke-width="4" stroke-linecap="round"/>
    <line x1="142" y1="92" x2="224" y2="92" stroke="var(--border-strong)" stroke-width="4" stroke-linecap="round"/>
    <line x1="142" y1="108" x2="218" y2="108" stroke="var(--border-strong)" stroke-width="4" stroke-linecap="round"/>
    <line x1="142" y1="124" x2="206" y2="124" stroke="var(--border-strong)" stroke-width="4" stroke-linecap="round"/>
    <line x1="142" y1="140" x2="190" y2="140" stroke="var(--accent)" stroke-width="4" stroke-linecap="round"/>
  </g>
  <!-- Kalem -->
  <g transform="translate(268 38) rotate(26)">
    <rect x="0" y="0" width="18" height="118" rx="6" fill="var(--accent)"/>
    <rect x="0" y="0" width="18" height="18" rx="5" fill="var(--amber)"/>
    <polygon points="0,118 18,118 9,138" fill="#f3d7b6"/>
    <polygon points="6,131 12,131 9,138" fill="var(--ink)"/>
  </g>
  <!-- Yıldızlar -->
  <path d="M56 126l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z" fill="var(--amber)"/>
  <path d="M316 146l2.5 5.5 5.5 2.5-5.5 2.5-2.5 5.5-2.5-5.5-5.5-2.5 5.5-2.5Z" fill="var(--sage)"/>
</svg>`,

  birds: () => BASE('#1b2c43', '#354f7a', `
    <circle cx="288" cy="54" r="24" fill="#fbe9b7" opacity="0.95"/>
    <circle cx="72" cy="40" r="2" fill="#fff" opacity="0.75"/>
    <circle cx="118" cy="28" r="1.8" fill="#fff" opacity="0.65"/>
    <circle cx="185" cy="46" r="2.2" fill="#fff" opacity="0.8"/>
    <circle cx="222" cy="26" r="1.6" fill="#fff" opacity="0.6"/>
    <!-- Şehir ışıkları -->
    <rect x="0" y="138" width="44" height="62" fill="#101a29"/>
    <rect x="48" y="114" width="52" height="86" fill="#142033"/>
    <rect x="106" y="128" width="38" height="72" fill="#101a29"/>
    <rect x="150" y="106" width="58" height="94" fill="#142033"/>
    <rect x="216" y="126" width="46" height="74" fill="#101a29"/>
    <rect x="268" y="140" width="92" height="60" fill="#101a29"/>
    <g fill="#f7cf73" opacity="0.9">
      <rect x="58" y="126" width="8" height="10" rx="1"/><rect x="74" y="126" width="8" height="10" rx="1"/>
      <rect x="58" y="146" width="8" height="10" rx="1"/><rect x="164" y="118" width="10" height="12" rx="1"/>
      <rect x="182" y="118" width="10" height="12" rx="1"/><rect x="164" y="142" width="10" height="12" rx="1"/>
      <rect x="228" y="138" width="8" height="10" rx="1"/><rect x="16" y="150" width="8" height="10" rx="1"/>
    </g>
    <!-- Göçmen kuşlar -->
    <g fill="none" stroke="#fffdf8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <path d="M84 82q10-12 20 0q10-12 20 0"/>
      <path d="M138 66q9-10 18 0q9-10 18 0"/>
      <path d="M196 86q8-9 16 0q8-9 16 0"/>
      <path d="M236 62q7-8 14 0q7-8 14 0"/>
    </g>`),

  bee: () => BASE('#eaf5ef', '#f9f1d6', `
    <circle cx="95" cy="112" r="46" fill="#f7d167" opacity="0.45"/>
    <circle cx="268" cy="126" r="52" fill="#e9b2c4" opacity="0.4"/>
    <!-- Çiçekler -->
    <g transform="translate(95 118)">
      <path d="M0 0v68" stroke="#2e6e53" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="-18" cy="40" rx="18" ry="8" fill="#469271" transform="rotate(-28 -18 40)"/>
      <circle cx="0" cy="-22" r="14" fill="#c54d37" opacity=".88"/><circle cx="20" cy="-8" r="14" fill="#d96b52"/>
      <circle cx="14" cy="14" r="14" fill="#c54d37" opacity=".88"/><circle cx="-14" cy="14" r="14" fill="#d96b52"/>
      <circle cx="-20" cy="-8" r="14" fill="#c54d37" opacity=".88"/><circle cx="0" cy="0" r="12" fill="#f5c249"/>
    </g>
    <g transform="translate(268 124)">
      <path d="M0 0v64" stroke="#2e6e53" stroke-width="6" stroke-linecap="round"/>
      <circle cx="0" cy="-18" r="13" fill="#7a4c8c" opacity=".82"/><circle cx="18" cy="-4" r="13" fill="#9a6cb0"/>
      <circle cx="12" cy="15" r="13" fill="#7a4c8c" opacity=".82"/><circle cx="-12" cy="15" r="13" fill="#9a6cb0"/>
      <circle cx="-18" cy="-4" r="13" fill="#7a4c8c" opacity=".82"/><circle cx="0" cy="0" r="11" fill="#f5c249"/>
    </g>
    <!-- Uçuş çizgisi -->
    <path d="M126 102c32-44 82-44 114-14" fill="none" stroke="#9e6714" stroke-width="2.5" stroke-dasharray="6 6"/>
    <!-- Arı -->
    <g transform="translate(182 70)">
      <ellipse cx="-6" cy="-12" rx="10" ry="6" fill="#ffffff" stroke="#b8c9d9" stroke-width="1.5" transform="rotate(-25 -6 -12)"/>
      <ellipse cx="6" cy="-12" rx="10" ry="6" fill="#ffffff" stroke="#b8c9d9" stroke-width="1.5" transform="rotate(25 6 -12)"/>
      <ellipse cx="0" cy="0" rx="16" ry="11" fill="#f5be3b" stroke="#1b2c43" stroke-width="2"/>
      <line x1="-5" y1="-10" x2="-5" y2="10" stroke="#1b2c43" stroke-width="4"/>
      <line x1="4" y1="-10" x2="4" y2="10" stroke="#1b2c43" stroke-width="4"/>
      <circle cx="12" cy="-2" r="2" fill="#1b2c43"/>
    </g>`),

  dandelion: () => BASE('#dce2ec', '#eef2f7', `
    <!-- Gri şehir blokları -->
    <rect x="20" y="28" width="66" height="122" fill="#96a4b8"/>
    <rect x="96" y="48" width="52" height="102" fill="#adb9ca"/>
    <rect x="218" y="34" width="64" height="116" fill="#96a4b8"/>
    <rect x="292" y="60" width="54" height="90" fill="#adb9ca"/>
    <!-- Kaldırım ve çatlak -->
    <rect x="0" y="148" width="360" height="52" fill="#778497"/>
    <path d="M180 148l-8 16 10 12-6 18" fill="none" stroke="#364152" stroke-width="3.5"/>
    <!-- Sarı karahindiba -->
    <g transform="translate(180 146)">
      <path d="M0 0c-2-24 2-46 0-66" stroke="#2e6e53" stroke-width="5" stroke-linecap="round"/>
      <path d="M0 -18c-16-2-24-12-26-20 14 2 22 8 26 20Z" fill="#3a8463"/>
      <path d="M0 -14c16-4 22-14 24-22-12 4-20 10-24 22Z" fill="#2e6e53"/>
      <circle cx="0" cy="-70" r="24" fill="#f7ca3e"/>
      <circle cx="0" cy="-70" r="15" fill="#f2a918"/>
      <circle cx="0" cy="-70" r="30" fill="#f7ca3e" opacity="0.24"/>
    </g>`),

  shadow: () => BASE('#2b2135', '#4b3656', `
    <rect x="46" y="24" width="268" height="152" rx="10" fill="#fbe9b7" stroke="#c89d54" stroke-width="6"/>
    <!-- Ay -->
    <circle cx="256" cy="64" r="19" fill="#fffdf5"/>
    <circle cx="248" cy="60" r="16" fill="#fbe9b7"/>
    <!-- Bulut -->
    <path d="M196 90h48a12 12 0 0 0-2-24 16 16 0 0 0-30-4 12 12 0 0 0-16 28Z" fill="#4b3656" opacity="0.32"/>
    <!-- Tilki silüeti -->
    <path d="M108 158l8-42-10-26 20 14 22-14-6 26 24 16-20 12c20 0 38-6 48-22-2 26-20 40-46 40H108Z" fill="#241a2c"/>
    <path d="M100 176l18-24" stroke="#6c5178" stroke-width="4" stroke-linecap="round"/>`),

  clouds: () => BASE('#cde0f5', '#f9ebe4', `
    <circle cx="292" cy="56" r="26" fill="#ffd9a0" opacity="0.9"/>
    <g fill="#fffdf8" opacity="0.94">
      <path d="M36 96h94a20 20 0 0 0-4-39 28 28 0 0 0-52-8 18 18 0 0 0-38 47Z"/>
      <path d="M174 84h102a20 20 0 0 0-6-38 26 26 0 0 0-50-4 16 16 0 0 0-46 42Z"/>
    </g>
    <!-- İplik yağmur -->
    <g stroke="#6495c9" stroke-width="2" stroke-linecap="round" opacity="0.72">
      <line x1="68" y1="108" x2="60" y2="146"/><line x1="94" y1="108" x2="86" y2="146"/>
      <line x1="120" y1="108" x2="112" y2="146"/><line x1="208" y1="96" x2="200" y2="136"/>
      <line x1="234" y1="96" x2="226" y2="136"/>
    </g>
    <!-- Ufuk tepeleri -->
    <path d="M0 156q90-34 180 0t180-12v56H0Z" fill="#7aa689"/>
    <path d="M0 174q110-28 220 0t140-10v36H0Z" fill="#4f8064"/>`),

  dilim: () => BASE('#e8eef6', '#f9eae6', `
    <rect x="64" y="34" width="232" height="132" rx="16" fill="#fffdf8" stroke="#29466e" stroke-width="3"/>
    <rect x="64" y="34" width="232" height="28" rx="14" fill="#29466e"/>
    <circle cx="84" cy="48" r="4" fill="#ed826c"/><circle cx="98" cy="48" r="4" fill="#f5c249"/><circle cx="112" cy="48" r="4" fill="#6ec49e"/>
    <!-- İstatistik çubukları -->
    <rect x="92" y="122" width="24" height="28" rx="4" fill="#8fb4e8"/>
    <rect x="128" y="102" width="24" height="48" rx="4" fill="#2e6e53"/>
    <rect x="164" y="84" width="24" height="66" rx="4" fill="#c54d37"/>
    <!-- Konuşma balonu -->
    <rect x="208" y="82" width="66" height="42" rx="10" fill="#e6f2ec" stroke="#2e6e53" stroke-width="2"/>
    <line x1="220" y1="98" x2="262" y2="98" stroke="#2e6e53" stroke-width="3" stroke-linecap="round"/>
    <line x1="220" y1="110" x2="250" y2="110" stroke="#2e6e53" stroke-width="3" stroke-linecap="round"/>
    <circle cx="240" cy="144" r="10" fill="#fbe9b7" stroke="#9e6714" stroke-width="2"/>`),

  library: () => BASE('#f3ecde', '#e5eef5', `
    <rect x="46" y="30" width="268" height="142" rx="10" fill="#fffdf8" stroke="#8a7254" stroke-width="4"/>
    <rect x="64" y="74" width="232" height="8" rx="3" fill="#b49269"/>
    <rect x="64" y="126" width="232" height="8" rx="3" fill="#b49269"/>
    <!-- Üst raf kitapları -->
    <rect x="76" y="42" width="16" height="32" rx="2" fill="#c54d37"/>
    <rect x="95" y="48" width="14" height="26" rx="2" fill="#29466e"/>
    <rect x="112" y="40" width="18" height="34" rx="2" fill="#2e6e53"/>
    <rect x="134" y="46" width="15" height="28" rx="2" fill="#d9a13b"/>
    <rect x="210" y="44" width="16" height="30" rx="2" fill="#7a4c8c"/>
    <rect x="230" y="40" width="20" height="34" rx="2" fill="#2a6f7f"/>
    <rect x="254" y="48" width="15" height="26" rx="2" fill="#c54d37"/>
    <!-- Alt raf kitapları -->
    <rect x="82" y="92" width="18" height="34" rx="2" fill="#2e6e53"/>
    <rect x="104" y="98" width="16" height="28" rx="2" fill="#c54d37"/>
    <rect x="124" y="90" width="14" height="36" rx="2" fill="#29466e"/>
    <rect x="172" y="96" width="48" height="30" rx="4" fill="#fbe9b7" stroke="#9e6714" stroke-width="2"/>
    <line x1="196" y1="96" x2="196" y2="126" stroke="#9e6714" stroke-width="2"/>
    <rect x="238" y="92" width="16" height="34" rx="2" fill="#d9a13b"/>
    <rect x="258" y="96" width="18" height="30" rx="2" fill="#29466e"/>`),

  seagrass: () => BASE('#1c5a75', '#42a3a7', `
    <path d="M0 154q90-18 180 0t180-8v54H0Z" fill="#d7be8e"/>
    <g stroke="#2a8a63" stroke-width="6" stroke-linecap="round" fill="none">
      <path d="M68 164c-10-32 6-62-4-92"/><path d="M88 166c8-36-8-58 2-86"/>
      <path d="M168 164c-12-30 8-60-2-94"/><path d="M188 166c10-28-6-54 6-82"/>
      <path d="M272 162c-10-34 6-58-6-88"/><path d="M292 166c12-28-4-56 4-84"/>
    </g>
    <g fill="#f7cf73">
      <ellipse cx="130" cy="82" rx="18" ry="10"/><polygon points="112,82 98,74 98,90"/>
      <ellipse cx="236" cy="64" rx="14" ry="8" fill="#ed826c"/><polygon points="222,64 210,58 210,70" fill="#ed826c"/>
    </g>
    <circle cx="138" cy="79" r="2" fill="#1b2c43"/><circle cx="242" cy="62" r="1.8" fill="#1b2c43"/>
    <g fill="#e6f7fa" opacity="0.65"><circle cx="152" cy="48" r="5"/><circle cx="164" cy="34" r="3.5"/><circle cx="256" cy="42" r="4"/></g>`),

  compost: () => BASE('#eef5e9', '#f5ecda', `
    <rect x="82" y="88" width="196" height="86" rx="16" fill="#7c563a"/>
    <rect x="92" y="98" width="176" height="66" rx="10" fill="#543825"/>
    <path d="M108 88c0-32 42-48 72-48s72 16 72 48" fill="#3a8463"/>
    <circle cx="136" cy="128" r="9" fill="#d96b52"/><circle cx="176" cy="134" r="8" fill="#e6b460"/>
    <circle cx="218" cy="124" r="10" fill="#6ec49e"/><circle cx="198" cy="112" r="7" fill="#c54d37"/>
    <path d="M180 68v-28m0 14c-14-12-28-6-28-6s4 14 28 6Zm0-6c14-12 28-6 28-6s-4 14-28 6Z" stroke="#2e6e53" stroke-width="4" fill="#6ec49e" stroke-linecap="round"/>`),

  watch: () => BASE('#f3ece1', '#dfe7f2', `
    <circle cx="180" cy="100" r="64" fill="#fffdf8" stroke="#29466e" stroke-width="6"/>
    <circle cx="180" cy="100" r="54" fill="none" stroke="#c8bba3" stroke-width="2" stroke-dasharray="3 8"/>
    <line x1="180" y1="100" x2="180" y2="62" stroke="#1b2c43" stroke-width="5" stroke-linecap="round"/>
    <line x1="180" y1="100" x2="212" y2="112" stroke="#c54d37" stroke-width="4" stroke-linecap="round"/>
    <circle cx="180" cy="100" r="6" fill="#c54d37"/>
    <rect x="168" y="20" width="24" height="14" rx="4" fill="#b88d42"/>
    <circle cx="88" cy="60" r="8" fill="#9fb9d9" opacity="0.7"/><circle cx="274" cy="138" r="10" fill="#9fb9d9" opacity="0.7"/>`),

  bookstore: () => BASE('#faefe3', '#e8eef6', `
    <rect x="44" y="34" width="272" height="132" rx="12" fill="#fffdf8" stroke="#29466e" stroke-width="4"/>
    <rect x="44" y="34" width="272" height="28" rx="10" fill="#c54d37"/>
    <path d="M56 62h40v18a20 20 0 0 1-40 0Z" fill="#f3ebdc"/><path d="M106 62h40v18a20 20 0 0 1-40 0Z" fill="#c54d37"/>
    <path d="M156 62h40v18a20 20 0 0 1-40 0Z" fill="#f3ebdc"/><path d="M206 62h40v18a20 20 0 0 1-40 0Z" fill="#c54d37"/>
    <path d="M256 62h40v18a20 20 0 0 1-40 0Z" fill="#f3ebdc"/>
    <rect x="74" y="106" width="52" height="44" rx="4" fill="#2e6e53"/>
    <rect x="142" y="100" width="56" height="50" rx="4" fill="#e6b460"/>
    <rect x="214" y="110" width="60" height="40" rx="4" fill="#29466e"/>`),

  bicycle: () => BASE('#e5f2ec', '#f9f1de', `
    <rect x="0" y="152" width="360" height="48" fill="#6f8091"/>
    <line x1="0" y1="176" x2="360" y2="176" stroke="#fffdf8" stroke-width="4" stroke-dasharray="18 14"/>
    <circle cx="118" cy="134" r="32" fill="none" stroke="#1b2c43" stroke-width="6"/>
    <circle cx="242" cy="134" r="32" fill="none" stroke="#1b2c43" stroke-width="6"/>
    <path d="M118 134l44-52h52l28 52m-80-52l24 52h-68m84-52-8-18h20" fill="none" stroke="#c54d37" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="288" cy="48" r="22" fill="#f5c249" opacity="0.88"/>`),

  bench: () => BASE('#e6f1e9', '#faeed9', `
    <circle cx="88" cy="76" r="46" fill="#4f946f"/><circle cx="122" cy="88" r="34" fill="#2e6e53"/>
    <rect x="94" y="110" width="14" height="62" fill="#7c563a"/>
    <rect x="164" y="112" width="136" height="14" rx="4" fill="#b07b4f"/>
    <rect x="164" y="132" width="136" height="14" rx="4" fill="#9c6a42"/>
    <rect x="176" y="146" width="10" height="28" fill="#1b2c43"/>
    <rect x="278" y="146" width="10" height="28" fill="#1b2c43"/>
    <rect x="0" y="170" width="360" height="30" fill="#7fb08a"/>`),

  ebru: () => BASE('#e8eef6', '#fbece8', `
    <rect x="34" y="24" width="292" height="152" rx="14" fill="#fffdf8" stroke="#29466e" stroke-width="4"/>
    <path d="M38 110c48-48 96 42 144-8s96 40 140-18v88H38Z" fill="#2a6f7f" opacity="0.55"/>
    <path d="M38 134c54-34 102 28 156-16s88 26 128-6v60H38Z" fill="#c54d37" opacity="0.52"/>
    <path d="M38 78c46 28 96-38 152 6s86-32 132 10" fill="none" stroke="#e6b460" stroke-width="9" stroke-linecap="round" opacity="0.8"/>
    <circle cx="118" cy="70" r="16" fill="#29466e" opacity="0.68"/>
    <circle cx="242" cy="112" r="20" fill="#2e6e53" opacity="0.65"/>`),

  water: () => BASE('#d5ebf5', '#eef6fa', `
    <path d="M0 112q60-24 120 0t120 0 120 0v88H0Z" fill="#3f8cb2"/>
    <path d="M0 142q60-20 120 0t120 0 120 0v58H0Z" fill="#246285"/>
    <circle cx="102" cy="78" r="10" fill="#c54d37" opacity="0.8"/><circle cx="144" cy="90" r="7" fill="#e6b460"/>
    <circle cx="212" cy="76" r="8" fill="#7a4c8c" opacity="0.8"/><circle cx="256" cy="92" r="6" fill="#c54d37"/>
    <circle cx="180" cy="60" r="9" fill="#2e6e53" opacity="0.78"/>`),

  letters: () => BASE('#f8efe1', '#e8ebf2', `
    <rect x="64" y="62" width="166" height="106" rx="10" fill="#f3dfc0" stroke="#9e6714" stroke-width="3" transform="rotate(-6 147 115)"/>
    <rect x="118" y="48" width="176" height="114" rx="10" fill="#fffdf8" stroke="#29466e" stroke-width="3" transform="rotate(4 206 105)"/>
    <path d="m124 60 80 54 84-44" fill="none" stroke="#c54d37" stroke-width="3" stroke-linecap="round"/>
    <circle cx="204" cy="112" r="10" fill="#c54d37"/>`),

  lighthouse: () => BASE('#1b2c43', '#496387', `
    <circle cx="88" cy="50" r="18" fill="#fbe9b7"/>
    <polygon points="184,64 360,24 360,118" fill="#fae59b" opacity="0.28"/>
    <rect x="0" y="152" width="360" height="48" fill="#23486b"/>
    <path d="M126 164l22-36h48l24 36Z" fill="#3a434f"/>
    <polygon points="154,132 162,64 186,64 194,132" fill="#fffdf8"/>
    <rect x="160" y="88" width="28" height="16" fill="#c54d37"/>
    <rect x="158" y="50" width="32" height="16" rx="3" fill="#f7cf73"/>
    <polygon points="154,50 174,34 194,50" fill="#c54d37"/>`),

  science: () => BASE('#e8eef6', '#e6f2ec', `
    <circle cx="110" cy="100" r="46" fill="#fffdf8" stroke="#29466e" stroke-width="3"/>
    <ellipse cx="110" cy="100" rx="58" ry="18" fill="none" stroke="#c54d37" stroke-width="3" transform="rotate(-24 110 100)"/>
    <ellipse cx="110" cy="100" rx="58" ry="18" fill="none" stroke="#2e6e53" stroke-width="3" transform="rotate(24 110 100)"/>
    <circle cx="110" cy="100" r="10" fill="#29466e"/>
    <path d="M224 44h36l28 96a16 16 0 0 1-15 20h-62a16 16 0 0 1-15-20Z" fill="#fffdf8" stroke="#29466e" stroke-width="3"/>
    <path d="M206 116h72l10 24a12 12 0 0 1-11 16h-70a12 12 0 0 1-11-16Z" fill="#6ec49e"/>
    <circle cx="234" cy="96" r="6" fill="#c54d37"/><circle cx="250" cy="82" r="4" fill="#e6b460"/>`),

  recycle: () => BASE('#e6f2ec', '#eef5f8', `
    <rect x="64" y="64" width="66" height="98" rx="8" fill="#29466e"/>
    <rect x="147" y="64" width="66" height="98" rx="8" fill="#e6b460"/>
    <rect x="230" y="64" width="66" height="98" rx="8" fill="#2e6e53"/>
    <rect x="58" y="52" width="78" height="16" rx="5" fill="#1b2c43"/>
    <rect x="141" y="52" width="78" height="16" rx="5" fill="#9e6714"/>
    <rect x="224" y="52" width="78" height="16" rx="5" fill="#1e4e3a"/>
    <g fill="#fffdf8" font-size="11" font-weight="700" text-anchor="middle" font-family="sans-serif">
      <text x="97" y="118">KÂĞIT</text><text x="180" y="118">PLASTİK</text><text x="263" y="118">PİL</text>
    </g>`),

  sleep: () => BASE('#1c2740', '#334269', `
    <path d="M126 52a46 46 0 1 0 46 66 36 36 0 1 1-46-66Z" fill="#fbe9b7"/>
    <circle cx="242" cy="54" r="3" fill="#fff"/><circle cx="272" cy="78" r="2.2" fill="#fff"/><circle cx="212" cy="40" r="2" fill="#fff"/>
    <text x="210" y="112" font-size="24" font-weight="700" fill="#8fb4e8" font-family="serif">Z</text>
    <text x="236" y="92" font-size="18" font-weight="700" fill="#b4cdf0" font-family="serif">z</text>
    <text x="256" y="76" font-size="14" font-weight="700" fill="#dce8fa" font-family="serif">z</text>
    <path d="M60 154h240" stroke="#8fb4e8" stroke-width="6" stroke-linecap="round" opacity="0.4"/>`),

  sound: () => BASE('#faece8', '#e8eef6', `
    <circle cx="180" cy="100" r="18" fill="#c54d37"/>
    <path d="M140 66a50 50 0 0 0 0 68M220 66a50 50 0 0 1 0 68" fill="none" stroke="#29466e" stroke-width="5" stroke-linecap="round"/>
    <path d="M110 46a82 82 0 0 0 0 108M250 46a82 82 0 0 1 0 108" fill="none" stroke="#2e6e53" stroke-width="4" stroke-linecap="round" opacity="0.72"/>
    <path d="M80 28a112 112 0 0 0 0 144M280 28a112 112 0 0 1 0 144" fill="none" stroke="#e6b460" stroke-width="3" stroke-linecap="round" opacity="0.6"/>`),

  birdhouse: () => BASE('#e6f2ec', '#f9efd9', `
    <path d="M40 176h280" stroke="#7c563a" stroke-width="6" stroke-linecap="round"/>
    <rect x="172" y="128" width="16" height="48" fill="#7c563a"/>
    <rect x="128" y="74" width="104" height="66" rx="6" fill="#d9a15b" stroke="#7c563a" stroke-width="4"/>
    <polygon points="110,78 180,32 250,78" fill="#c54d37"/>
    <circle cx="180" cy="104" r="14" fill="#1b2c43"/>
    <rect x="174" y="122" width="12" height="6" rx="3" fill="#7c563a"/>
    <path d="M72 62q10-10 20 0q10-10 20 0" fill="none" stroke="#29466e" stroke-width="3" stroke-linecap="round"/>`),

  bakery: () => BASE('#f8eee0', '#e5eef6', `
    <circle cx="180" cy="104" r="46" fill="none" stroke="#c88435" stroke-width="20"/>
    <circle cx="180" cy="104" r="46" fill="none" stroke="#e6b460" stroke-width="10" stroke-dasharray="10 8"/>
    <g fill="#fffdf8" opacity="0.88">
      <circle cx="72" cy="48" r="5"/><circle cx="104" cy="76" r="4"/><circle cx="286" cy="54" r="5"/>
      <circle cx="264" cy="128" r="4"/><circle cx="92" cy="142" r="4.5"/><circle cx="242" cy="40" r="3.5"/>
    </g>`),

  books: () => BASE('#f6ece4', '#e6f2ec', `
    <rect x="76" y="128" width="208" height="28" rx="6" fill="#29466e"/>
    <rect x="92" y="98" width="176" height="28" rx="6" fill="#c54d37"/>
    <rect x="108" y="68" width="144" height="28" rx="6" fill="#2e6e53"/>
    <path d="M180 42l5 12 13 2-10 9 2 13-10-6-10 6 2-13-10-9 13-2Z" fill="#e6b460"/>`),

  basketball: () => BASE('#faede4', '#e8eef6', `
    <rect x="0" y="148" width="360" height="52" fill="#d9a15b" opacity="0.45"/>
    <circle cx="180" cy="96" r="50" fill="#d96b38" stroke="#1b2c43" stroke-width="4"/>
    <path d="M130 96h100M180 46v100M144 60c22 24 22 48 0 72M216 60c-22 24-22 48 0 72" fill="none" stroke="#1b2c43" stroke-width="3.5"/>`)
};

export function getIllustration(key) {
  const fn = ILLUSTRATIONS[key];
  if (fn) return fn();
  return ILLUSTRATIONS.library();
}

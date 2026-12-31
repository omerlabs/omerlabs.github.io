// 7 kazanım × 6 interaktif etkinlik = 42 etkinlik
// Türler: 'sentence_pick' | 'line_pick' | 'word_pool' | 'matching' | 'mcq' | 'trap_check'

export const PRACTICES = [
  // ================= O1: T.O.7.18 Düşünceyi Geliştirme Yolları =================
  {
    id: 'o1-1',
    outcomeId: 'o1',
    type: 'sentence_pick',
    title: 'Tanımlama Cümlesini Bul',
    difficulty: 'Kolay',
    prompt: 'Aşağıdaki metinde “tanımlama” yapılan cümleye tıkla.',
    sentences: [
      'Güneş enerjisi, doğada tükenmeyen ve çevreyi kirletmeyen enerji kaynaklarının başında gelir.',
      'Fotovoltaik panel; güneş ışığını doğrudan elektrik enerjisine dönüştüren teknolojik bir araçtır.',
      'Bu paneller evlerin çatılarında, tarlalarda ve sokak aydınlatmalarında kullanılabilir.',
      'Böylece fosil yakıtlara olan bağımlılık giderek azalır.'
    ],
    correctIndices: [1],
    explanation: '“Fotovoltaik panel nedir?” sorusuna doğrudan yanıt veren ikinci cümle bir tanımlamadır.'
  },
  {
    id: 'o1-2',
    outcomeId: 'o1',
    type: 'sentence_pick',
    title: 'Karşılaştırma Cümlesini Yakala',
    difficulty: 'Kolay',
    prompt: 'Metinde “karşılaştırma” yapılan cümleyi seç.',
    sentences: [
      'Kütüphaneler sessiz okuma alışkanlığı kazanmak için önemli mekânlardır.',
      'Birçok şehirde çocuklar hafta sonları mahalle kütüphanelerinde buluşur.',
      'Basılı kitaplardan not alan öğrenciler, yalnızca ekrandan okuyanlara göre ayrıntıları daha kolay hatırlar.',
      'Okuma kulüpleri bu deneyimi arkadaşlarla paylaşmayı keyifli hâle getirir.'
    ],
    correctIndices: [2],
    explanation: 'Basılı kitaptan okuyan öğrenciler ile ekrandan okuyan öğrenciler “göre” ve “daha” ifadeleriyle kıyaslanmıştır.'
  },
  {
    id: 'o1-3',
    outcomeId: 'o1',
    type: 'trap_check',
    title: 'Tuzak Avı: Bu Bir Tanık Gösterme mi?',
    difficulty: 'Orta',
    passage: '“Uzmanların yaptığı çalışmalar, düzenli yürüyüşün hafızayı güçlendirdiğini ve stresi azalttığını ortaya koymaktadır.”',
    prompt: 'Bu cümlede “tanık gösterme” kullanılmış mıdır?',
    isTrue: false,
    correctLabel: 'Hayır, tanık gösterme değildir',
    wrongLabel: 'Evet, tanık göstermedir',
    explanation: 'Adı verilen belirli bir uzman ve o uzmandan doğrudan aktarılan (tırnak içi) bir söz yoktur. MEB çözüm notuna göre yalnızca “uzmanlar / bilim insanları” demek tanık gösterme sayılmaz!'
  },
  {
    id: 'o1-4',
    outcomeId: 'o1',
    type: 'matching',
    title: 'Cümle ↔ Düşünceyi Geliştirme Yolu Eşleştirme',
    difficulty: 'Orta',
    prompt: 'Her cümleyi kullandığı düşünceyi geliştirme yoluyla eşleştir.',
    options: ['Tanımlama', 'Örneklendirme', 'Karşılaştırma', 'Tanık Gösterme'],
    items: [
      { text: 'Mercan resifleri, deniz canlılarının dörtte birine barınak sağlayan su altı ekosistemleridir.', answer: 'Tanımlama' },
      { text: 'Örneğin kaşık, bardak ve saklama kabı gibi eşyalarda cam tercih edilebilir.', answer: 'Örneklendirme' },
      { text: 'Kuzey yamaçlar güney yamaçlara kıyasla yıl boyunca daha serin kalır.', answer: 'Karşılaştırma' },
      { text: 'Prof. Dr. Murat Aydın, “Toprağı korumak geleceğimizi korumaktır.” der.', answer: 'Tanık Gösterme' }
    ],
    explanation: 'Tanımlama kavramı açıklar; örneklendirme somut ögeler sıralar; karşılaştırma kıyas yapar; tanık gösterme isimli bir uzmanın sözünü aktarır.'
  },
  {
    id: 'o1-5',
    outcomeId: 'o1',
    type: 'mcq',
    title: 'İlişki ve Anlatıma Katkı',
    difficulty: 'Zor',
    passage: 'Geri dönüşüm; kullanılmış maddelerin yeniden işlenerek ham madde olarak ekonomiye kazandırılmasıdır. Örneğin eski defter kâğıtları toplanıp yeni karton kutulara dönüştürülebilir. Böylece kesilen ağaç sayısı azalır.',
    prompt: 'Bu metindeki tanımlama ve örneklendirmenin birbiriyle ilişkisini ve anlatıma katkısını en iyi hangisi açıklar?',
    options: [
      'İkisi birbirinden bağımsızdır; sadece metni uzatırlar.',
      'Tanımlama kavramın ne olduğunu öğretir, örneklendirme ise bunu günlük hayattan somutlaştırarak anlatımı daha anlaşılır kılar.',
      'Örneklendirme tanımı çürütmek için verilmiştir.',
      'Her ikisi de okuyucuyu acele ettirerek harekete geçirir.'
    ],
    correctIndex: 1,
    explanation: 'Tanımlama + örneklendirme birlikte kullanıldığında önce soyut kavram açıklanır, ardından somut bir örnekle okurun zihninde netleştirilir.'
  },
  {
    id: 'o1-6',
    outcomeId: 'o1',
    type: 'sentence_pick',
    title: 'Sayısal Veri İçeren Cümleyi Bul',
    difficulty: 'Kolay',
    prompt: 'Metinde “sayısal verilerden yararlanma” kullanılan cümleye tıkla.',
    sentences: [
      'Bisiklet, şehir içi kısa mesafeler için çevreci bir ulaşım aracıdır.',
      'Son beş yılda düzenlenen kampanyalar sayesinde bisiklet kullananların oranı %24 artış gösterdi.',
      'Belediyeler güvenli şeritler çizerek sürücüleri korumaya çalışmaktadır.',
      'Ayrıca sabah saatlerinde bisikletle işe gitmek trafikte bekleme süresini azaltır.'
    ],
    correctIndices: [1],
    explanation: 'İkinci cümlede yer alan “%24 artış” ölçülebilir istatistiksel bir veridir ve düşünceyi somutlaştırır.'
  },

  // ================= O2: T.O.7.15 Anahtar Kelimeler =================
  {
    id: 'o2-1',
    outcomeId: 'o2',
    type: 'word_pool',
    title: 'Solucan Gübresi Metninde 4 Anahtar Kelime',
    difficulty: 'Kolay',
    passage: 'Mutfakta biriken sebze ve meyve kabukları, kırmızı Kaliforniya solucanları sayesinde verimli bir toprağa dönüşür. Solucanlar bu organik atıkları sindirerek besin değeri yüksek bir gübre üretir. Elde edilen gübre, bahçe bitkilerinin köklerini güçlendirir ve su tutma kapasitesini artırır.',
    prompt: 'Aşağıdaki havuzdan metnin içeriğini en iyi yansıtan 4 anahtar kelimeyi/ifadeyi seç.',
    words: ['solucan', 'organik atık', 'gübre', 'toprak', 'mutfak', 'çok', 'oldukça', 'önemli'],
    correctWords: ['solucan', 'organik atık', 'gübre', 'toprak'],
    selectCount: 4,
    explanation: '“mutfak”, “çok”, “oldukça”, “önemli” genel kelimelerdir. Metnin özünü “solucan”, “organik atık”, “gübre” ve “toprak” taşır.'
  },
  {
    id: 'o2-2',
    outcomeId: 'o2',
    type: 'word_pool',
    title: 'Su Döngüsü: Doğru 4 Kavram',
    difficulty: 'Orta',
    passage: 'Güneş’in ısısıyla denizlerdeki ve göllerdeki sular buharlaşarak gökyüzüne yükselir. Soğuk hava katmanlarıyla karşılaşan su buharı yoğunlaşır ve bulutları oluşturur. Ağırlığı artan damlacıklar yağmur veya kar olarak yeniden yeryüzüne iner. Bu kesintisiz döngü yaşamın devamı için vazgeçilmezdir.',
    prompt: 'Metnin sürecini en doğru özetleyen 4 anahtar kavramı seç.',
    words: ['buharlaşma', 'yoğunlaşma', 'yağış (yağmur/kar)', 'su döngüsü', 'vazgeçilmez', 'yeniden', 'güneşli', 'sıcak'],
    correctWords: ['buharlaşma', 'yoğunlaşma', 'yağış (yağmur/kar)', 'su döngüsü'],
    selectCount: 4,
    explanation: 'Süreci anlatan teknik ve konuyu taşıyan kavramlar (buharlaşma, yoğunlaşma, yağış, su döngüsü) en güçlü anahtar kelimelerdir.'
  },
  {
    id: 'o2-3',
    outcomeId: 'o2',
    type: 'trap_check',
    title: 'Tuzak Avı: Genel Kelime Anahtar Olur mu?',
    difficulty: 'Kolay',
    passage: 'Bir öğrenci, “Arılar ve Bitkiler” metninin dört anahtar kelimesi olarak “önemli, olay, oldukça, ilişki” sözcüklerini yazmıştır.',
    prompt: 'Bu öğrencinin seçimi anahtar kelime ölçütlerini tam karşılar mı?',
    isTrue: false,
    correctLabel: 'Hayır, bunlar çok genel sözcükler',
    wrongLabel: 'Evet, uygun anahtar kelimeler',
    explanation: '“önemli, olay, oldukça, ilişki” neredeyse her bilgilendirici metinde geçer; metnin konusunu (arı, çiçek tozu, döllenme, canlı çeşitliliği) ele vermez.'
  },
  {
    id: 'o2-4',
    outcomeId: 'o2',
    type: 'mcq',
    title: 'En Güçlü Anahtar Kelime Grubunu Seç',
    difficulty: 'Orta',
    passage: 'Deniz fenerleri, kıyıya yaklaşan gemilere karanlıkta ve siste güvenli rota gösterir. Yüksek kulelerden yayılan güçlü ışık huzmeleri, kayalıkların ve sığ bölgelerin fark edilmesini sağlar. Günümüzde uydu navigasyonu yaygınlaşsa da deniz fenerleri yedek güvenlik aracı olarak görevini sürdürmektedir.',
    prompt: 'Bu metin için hangi dörtlü anahtar kelime grubu en uygundur?',
    options: [
      'güvenli, güçlü, yüksek, günümüzde',
      'deniz feneri, gemi, ışık, güvenlik',
      'kıyı, karanlık, devam, araç',
      'yaklaşan, yayılan, yaygın, önemli'
    ],
    correctIndex: 1,
    explanation: '“deniz feneri, gemi, ışık, güvenlik” sözcüklerine bakan biri metni okumadan bile ne anlattığını hemen kavrayabilir.'
  },
  {
    id: 'o2-5',
    outcomeId: 'o2',
    type: 'mcq',
    title: '“b” Sorusunda Tutarlılık Kontrolü',
    difficulty: 'Orta',
    passage: 'Bir öğrenci “a” sorusuna “göç, kuş, manyetik alan, pusula” yazmış; fakat “b” sorusunda yalnızca “doğa” ve “mevsim” kelimelerinden söz etmiştir.',
    prompt: 'MEB değerlendirme ölçütüne göre bu öğrencinin “b” cevabındaki en büyük eksik nedir?',
    options: [
      'Cümlelerin sonuna ünlem koymamış olması.',
      '“a” sorusunda yazdığı dört anahtar kelimenin tamamını açıklamada kullanıp metinle ilişkisini göstermemiş olması.',
      'Metnin tümünü birebir kopyalamamış olması.',
      'Cevabının çok kısa olması.'
    ],
    correctIndex: 1,
    explanation: 'Yazılıda “b” açıklaması mutlaka “a” sorusunda seçilen dört anahtar kelimenin dördünü de kapsamalıdır.'
  },
  {
    id: 'o2-6',
    outcomeId: 'o2',
    type: 'word_pool',
    title: 'Tuzlu Göl ve Flamingolar',
    difficulty: 'Zor',
    passage: 'Tuz Gölü, sığ yapısı ve zengin besin kaynaklarıyla her yıl binlerce flamingoya ev sahipliği yapar. Yavrular bu geniş sulak alanda güvenle büyür. Ancak bilinçsiz su tüketimi ve kuraklık, gölün su seviyesini düşürerek flamingoların üreme alanlarını tehdit etmektedir.',
    prompt: 'Metnin hem konusunu hem de sorununu yansıtan 4 anahtar ifadeyi seç.',
    words: ['Tuz Gölü', 'flamingo', 'kuraklık', 'üreme alanı', 'her yıl', 'geniş', 'ancak', 'ev sahipliği'],
    correctWords: ['Tuz Gölü', 'flamingo', 'kuraklık', 'üreme alanı'],
    selectCount: 4,
    explanation: '“Tuz Gölü” ve “flamingo” konuyu; “kuraklık” ve “üreme alanı” ise metindeki ana tehlikeyi özetler.'
  },

  // ================= O3: T.O.7.8 Metnin Derin Anlamı =================
  {
    id: 'o3-1',
    outcomeId: 'o3',
    type: 'mcq',
    title: 'Özet mi, Çıkarım mı?',
    difficulty: 'Kolay',
    passage: 'Selim Bey, bozulan köstekli saatini yıllardır çekmecesinde saklıyordu. Bir pazar günü saati çıkarıp tozunu aldı ve camına uzun uzun baktı; yüzünde çocuksu bir tebessüm belirdi.',
    prompt: 'Aşağıdakilerden hangisi bu metinle ilgili bir “derin anlam çıkarımı”dır?',
    options: [
      'Selim Bey saati çekmeceden çıkarıp tozunu aldı.',
      'Saat köstekli ve bozuk olduğu için çalışmıyordu.',
      'Saatin çalışmamasına rağmen saklanması ve ona gülümsemesi, Selim Bey’in geçmiş anılarına duyduğu özlem ve bağlılığı gösterir.',
      'Selim Bey pazar günleri evini temizlemeyi seviyordu.'
    ],
    correctIndex: 2,
    explanation: 'İlk iki seçenek olayın özeti, dördüncüsü metinde kanıtı olmayan bir tahmindir. Üçüncü seçenek kanıtlı bir iç dünya çıkarımıdır.'
  },
  {
    id: 'o3-2',
    outcomeId: 'o3',
    type: 'matching',
    title: 'Sembol ↔ Temsil Ettiği Anlam',
    difficulty: 'Orta',
    prompt: 'Metinlerde sık kullanılan sembolleri temsil ettikleri derin anlamlarla eşleştir.',
    options: ['İmkânsızlığa rağmen umut ve direnç', 'Hız, telaş ve yabancılaşma', 'Geçmişe bağlılık ve hafıza', 'Özgürlük ve keşif arzusu'],
    items: [
      { text: 'Beton çatlağından çıkan sarı karahindiba', answer: 'İmkânsızlığa rağmen umut ve direnç' },
      { text: 'Gri dev binalar ve sürekli saate bakan kalabalık', answer: 'Hız, telaş ve yabancılaşma' },
      { text: 'Tavan arasındaki sararmış eski mektuplar', answer: 'Geçmişe bağlılık ve hafıza' },
      { text: 'Ufka doğru süzülen beyaz bulutlar', answer: 'Özgürlük ve keşif arzusu' }
    ],
    explanation: 'Edebî metinlerde mekân, nesne ve doğa unsurları çoğunlukla insan hâllerini ve soyut kavramları temsil eder.'
  },
  {
    id: 'o3-3',
    outcomeId: 'o3',
    type: 'sentence_pick',
    title: 'Dönüm Noktasını ve Kanıtı Bul',
    difficulty: 'Orta',
    prompt: 'Karakterin rutini kırdığını ve önceliğini değiştirdiğini en net kanıtlayan cümleye tıkla.',
    sentences: [
      'Derya her akşam kulaklığını takıp kimseye bakmadan eve yürürdü.',
      'Köşe başındaki yaşlı ağaçların altından hep aynı hızlı adımlarla geçerdi.',
      'O akşam sokağa yayılan keman sesini duyunca kulaklığını çıkardı, yavaşladı ve geç kalacağını bile bile köşede durup şarkının bitmesini bekledi.',
      'Ertesi gün yağmur yağacağı için hava serinlemeye başlamıştı.'
    ],
    correctIndices: [2],
    explanation: 'Kulaklığını çıkarması, yavaşlaması ve geç kalma pahasına beklemesi karakterin içindeki değişimin somut kanıtlarıdır.'
  },
  {
    id: 'o3-4',
    outcomeId: 'o3',
    type: 'mcq',
    title: 'Evrensel Ana Fikri Yakala',
    difficulty: 'Orta',
    passage: 'Küçük kasabanın terzisi, herkesin çöpe atacağı yıpranmış ceketleri yama yapıp yeniden giyilebilir hâle getiriyordu. Müşterileri yeni bir ceket almayı daha kolay bulsa da terzi her söküğü sabırla dikmeye devam etti.',
    prompt: 'Bu metnin evrensel ana fikri aşağıdakilerden hangisi olmaya en uygundur?',
    options: [
      'Terzi kasabadaki en eski dükkânın sahibidir.',
      'İnsanlar yeni ceket almaktan vazgeçmelidir.',
      'Sabır ve emekle onarmak, tüketip atmaktan daha kalıcı bir değer üretir.',
      'Yıpranmış ceketleri dikmek zaman alır.'
    ],
    correctIndex: 2,
    explanation: 'Ana fikir karaktere bağlı olmayan, tüm insanlar için geçerli, öğüt veya evrensel yargı niteliğinde bir cümledir.'
  },
  {
    id: 'o3-5',
    outcomeId: 'o3',
    type: 'trap_check',
    title: 'Tuzak Avı: Bu İyi Bir Ana Fikir mi?',
    difficulty: 'Kolay',
    passage: 'Bir öğrenci ana fikir olarak şunu yazmış: “Ali Bey otobüse binmeyip karahindibaya baktığı için mutlu oldu.”',
    prompt: 'Bu cümle tam puanlık evrensel bir ana fikir midir?',
    isTrue: false,
    correctLabel: 'Hayır, sadece öykü kahramanını anlatıyor',
    wrongLabel: 'Evet, tam puanlık ana fikir',
    explanation: 'Ana fikirde özel karakter adı (“Ali Bey”) ve olay tekrarı olmaz. Evrensel olmalıdır: “İnsan, küçük güzellikleri fark ederek modern yaşamın tekdüzeliğinden özgürleşebilir.”'
  },
  {
    id: 'o3-6',
    outcomeId: 'o3',
    type: 'mcq',
    title: 'Zıtlıktan Mesaj Çıkarma',
    difficulty: 'Zor',
    passage: 'Aynı avluda iki saksı vardı. Biri her gün özenle gölgeye taşınan gösterişli bir çiçek, diğeri rüzgâra ve güneşe açık unutulmuş küçük bir fesleğendi. Fırtına dindiğinde gösterişli çiçek eğilmişti ama fesleğen eskisinden de dik ve kokulu duruyordu.',
    prompt: 'İki çiçeğin karşılaştırılmasından çıkarılabilecek en derin mesaj nedir?',
    options: [
      'Fesleğenler her mevsimde büyüyen kolay bitkilerdir.',
      'Aşırı korunan ve zorluktan uzak kalanlar değil, güçlüklerle karşılaşanlar dayanıklı olur.',
      'Fırtınalı havalarda saksılar içeri alınmalıdır.',
      'Gösterişli çiçekler her zaman daha çabuk solar.'
    ],
    correctIndex: 1,
    explanation: 'Metin dış görünüş ve aşırı koruma ile zorluğa dayanma gücünü karşılaştırarak hayatın geneline dair derin bir yargı sunar.'
  },

  // ================= O4: T.O.7.4 Bağlamdan Söz Varlığı Tahmini =================
  {
    id: 'o4-1',
    outcomeId: 'o4',
    type: 'mcq',
    title: 'Bağlamdan Anlam: “izdiham”',
    difficulty: 'Kolay',
    passage: 'Kitap fuarının kapıları açılınca girişte büyük bir izdiham yaşandı. Yüzlerce kişi aynı anda içeri girmeye çalıştığı için koridorda adım atacak yer kalmadı.',
    prompt: 'Bağlamdan yararlanarak “izdiham” kelimesinin anlamını seç.',
    options: [
      'Sessiz ve düzenli sıra',
      'Aşırı kalabalıktan kaynaklanan yığılma, itiş kakış',
      'Büyük indirim kampanyası',
      'Okuma salonundaki boşluk'
    ],
    correctIndex: 1,
    explanation: 'İpucu: “Yüzlerce kişi aynı anda içeri girmeye çalıştığı için adım atacak yer kalmadı.”'
  },
  {
    id: 'o4-2',
    outcomeId: 'o4',
    type: 'mcq',
    title: 'Bağlamdan Anlam: “dingin”',
    difficulty: 'Kolay',
    passage: 'Fırtınalı gecenin ardından sabah gökyüzü açıldı, deniz öylesine dingin bir hâl aldı ki suyun yüzeyi cam gibi kıpırtısız duruyordu.',
    prompt: '“dingin” kelimesi bu metinde hangi anlamda kullanılmıştır?',
    options: [
      'Çok dalgalı ve gürültülü',
      'Sakin, durgun, hareketsiz',
      'Oldukça soğuk ve karanlık',
      'Derin ve tehlikeli'
    ],
    correctIndex: 1,
    explanation: 'İpucu: “cam gibi kıpırtısız duruyordu” ve öncesindeki “fırtınalı gece” ile oluşturduğu zıtlık.'
  },
  {
    id: 'o4-3',
    outcomeId: 'o4',
    type: 'sentence_pick',
    title: 'Bağlam İpucunu Doğrudan İşaretle',
    difficulty: 'Orta',
    prompt: '“metanet” kelimesinin anlamını çözmemizi sağlayan en güçlü ipucu cümlesine tıkla.',
    sentences: [
      'Dağcılar fırtına yüzünden zirveden dönmek zorunda kaldılar.',
      'Ekip lideri büyük bir metanet gösterdi.',
      'Herkes korkup paniklerken o hiç telaşa kapılmadı, sakinliğini koruyarak ekibi güvenle kamp alanına ulaştırdı.',
      'Kamp ateşinin etrafında sıcak çay içtiler.'
    ],
    correctIndices: [2],
    explanation: '“hiç telaşa kapılmadı, sakinliğini korudu” ayrıntısı “metanet”in “zorluk karşısında dayanıklılık ve soğukkanlılık” olduğunu ele verir.'
  },
  {
    id: 'o4-4',
    outcomeId: 'o4',
    type: 'matching',
    title: 'Kelime ↔ Bağlam İpucu Türü',
    difficulty: 'Orta',
    prompt: 'Her kelimeyi bağlamdan tahmin etmemizi sağlayan ipucuyla eşleştir.',
    options: ['Sonuç / etki ipucu', 'Doğrudan açıklama ipucu', 'Zıtlık ipucu'],
    items: [
      { text: '“Sesi cılız çıktı; ön sıradakiler bile duyamadı.”', answer: 'Sonuç / etki ipucu' },
      { text: '“Doğaçlama konuştu; bu sözler oyunun metninde yoktu.”', answer: 'Doğrudan açıklama ipucu' },
      { text: '“Eskiden ürkek olan yavru, bugün korkusuzca bahçede koşuyordu.”', answer: 'Zıtlık ipucu' }
    ],
    explanation: 'Bir kelimenin anlamını bazen yarattığı sonuç, bazen tanım gibi gelen açıklama, bazen de zıt anlamlısı çözdürür.'
  },
  {
    id: 'o4-5',
    outcomeId: 'o4',
    type: 'mcq',
    title: 'Bağlamdan Anlam: “yadigâr”',
    difficulty: 'Orta',
    passage: 'Dedem bu eski ahşap pusulayı dolaptan çıkarıp bana uzattı: “Bunu yıllar önce babamdan almıştım, o günden beri saklarım. Şimdi sana emanet, ailemizden bir yadigâr olarak koru.”',
    prompt: 'Metne göre “yadigâr” ne demektir?',
    options: [
      'Pahalı ve yeni alınan süs eşyası',
      'Geçmişten ve sevilen kişilerden kalan hatıra niteliğindeki eşya',
      'Yön bulmaya yarayan dijital uygulama',
      'Çabuk kırılan cam obje'
    ],
    correctIndex: 1,
    explanation: 'İpucu: “yıllar önce babamdan almıştım, o günden beri saklarım, emanet olarak koru.”'
  },
  {
    id: 'o4-6',
    outcomeId: 'o4',
    type: 'trap_check',
    title: 'Tuzak Avı: Gerçek Anlam mı, Bağlam Anlamı mı?',
    difficulty: 'Zor',
    passage: '“Tuğçe’nin sesi öyle cılız çıktı ki ön sıradaki öğrenciler bile ne dediğini duyamadı.”',
    prompt: 'Bu cümlede “cılız” kelimesini yalnızca “zayıf, çelimsiz vücutlu” şeklinde açıklamak doğru mudur?',
    isTrue: false,
    correctLabel: 'Hayır, burada “kısık / zor duyulan / güçsüz” demek',
    wrongLabel: 'Evet, sözlükteki ilk anlamı yeterlidir',
    explanation: 'Bir kelimenin bağlama göre kazandığı anlamı vermelisin. Ses için “çelimsiz vücutlu” uymaz; “kısık, güçsüz, zor duyulan” uygundur.'
  },

  // ================= O5: T.O.7.19 Söz Sanatları =================
  {
    id: 'o5-1',
    outcomeId: 'o5',
    type: 'line_pick',
    title: 'Şiirde Kişileştirme Olan Mısrayı Bul',
    difficulty: 'Kolay',
    prompt: 'Aşağıdaki dizelerden “kişileştirme” yapılan mısraya tıkla.',
    lines: [
      'Sabah erkenden çıktık bahçeye,',
      'Gökyüzünde üç küçük bulut vardı.',
      'Rüzgâr, yaprakların kulağına eski bir masal fısıldadı.',
      'Biz de sessizce çimenlere oturduk.'
    ],
    correctIndices: [2],
    explanation: 'İnsana özgü “fısıldama / masal anlatma” özelliği rüzgâra verilerek kişileştirme yapılmıştır.'
  },
  {
    id: 'o5-2',
    outcomeId: 'o5',
    type: 'line_pick',
    title: 'Edatsız Benzetmeyi Yakala',
    difficulty: 'Orta',
    prompt: 'İçinde “gibi” olmadığı hâlde “benzetme” yapılan mısraya tıkla.',
    lines: [
      'Bir de hafif olsaydık bir rüzgârdan,',
      'Yer alsaydık şu bulut kervanında,',
      'Cenup ufuklarına bakıyoruz,',
      'Şehrin üstünden geçen bulutların.'
    ],
    correctIndices: [1],
    explanation: '“bulut kervanında” ifadesinde bulutlar art arda ilerleyişleri bakımından bir kervana benzetilmiştir.'
  },
  {
    id: 'o5-3',
    outcomeId: 'o5',
    type: 'matching',
    title: 'Dize ↔ Söz Sanatı Eşleştirme',
    difficulty: 'Orta',
    prompt: 'Her dizeyi içinde bulunan baskın söz sanatıyla eşleştir.',
    options: ['Kişileştirme', 'Benzetme', 'Abartma', 'Karşıtlık (Tezat)'],
    items: [
      { text: 'Tohumları susamış tarlalara yağmur yağdı.', answer: 'Kişileştirme' },
      { text: 'Yağmur damlaları gümüş bir iplik gibi indi.', answer: 'Benzetme' },
      { text: 'Öyle ağladım ki gözyaşlarımdan nehir taştı.', answer: 'Abartma' },
      { text: 'Hem gülerim hâlime hem gizlice ağlarım.', answer: 'Karşıtlık (Tezat)' }
    ],
    explanation: 'Susamak (kişileştirme), gümüş iplik gibi (benzetme), nehri taşırmak (abartma), gülmek-ağlamak (tezat).'
  },
  {
    id: 'o5-4',
    outcomeId: 'o5',
    type: 'trap_check',
    title: 'Tuzak Avı: İki Farklı Söz Sanatı Kuralı',
    difficulty: 'Kolay',
    passage: 'Soru “Şiirde kullanılan iki farklı söz sanatını yazınız.” diyor. Bir öğrenci: (1) “Onların hevesine uyaraktan → kişileştirme”, (2) “Tohumları susamış tarlalara → kişileştirme” yazıyor.',
    prompt: 'Bu öğrenci tam puan alabilir mi?',
    isTrue: false,
    correctLabel: 'Hayır, ikisi de aynı söz sanatı',
    wrongLabel: 'Evet, farklı mısralar olduğu için olur',
    explanation: 'İki farklı mısra olsa da aynı söz sanatını iki kez yazmak isteneni karşılamaz; örneğin bir kişileştirme, bir benzetme seçilmelidir.'
  },
  {
    id: 'o5-5',
    outcomeId: 'o5',
    type: 'mcq',
    title: 'Konuşturma mı, Kişileştirme mi?',
    difficulty: 'Orta',
    passage: '“Kıyıdaki yaşlı çınar ağacı derin bir nefes alıp çocuklara döndü: ‘Gölgede oyun oynarken dallarımı kırmayın, ben sizin dedelerinizle de büyüdüm.’”',
    prompt: 'Bu ifadede belirgin olan söz sanatı hangisidir?',
    options: [
      'Konuşturma (intak) ve aynı zamanda kişileştirme (teşhis)',
      'Yalnızca abartma (mübalağa)',
      'Yalnızca karşıtlık (tezat)',
      'Söz sanatı yoktur, gerçek anlatımdır.'
    ],
    correctIndex: 0,
    explanation: 'Çınar ağacının doğrudan söz söylemesi konuşturmadır (intak). Her konuşturma aynı zamanda kişileştirme de içerir.'
  },
  {
    id: 'o5-6',
    outcomeId: 'o5',
    type: 'mcq',
    title: 'Anlatıma Katkıyı Doğru Gerekçelendirme',
    difficulty: 'Zor',
    passage: 'Ahmet Muhip Dıranas’ın “Uzansaydık yağarak iplik iplik” dizesinde yağmur ipliğe benzetilmiştir.',
    prompt: 'Bu söz sanatının şiirin anlatımına katkısını en nitelikli biçimde hangisi açıklar?',
    options: [
      'Şiire daha fazla kelime eklenmesini sağlamıştır.',
      'Yağmurun ince ince ve kesintisiz yağışını gözümüzde canlandırarak anlatımı tekdüzelikten kurtarır ve imge gücünü artırır.',
      'Yağmur hakkında bilimsel bir tanım yapar.',
      'Okura yağmurun zararlı olduğunu hatırlatır.'
    ],
    correctIndex: 1,
    explanation: 'Anlatıma katkı yazılırken sanatın okurun hayal gücünde, duygusunda ve görsel çağrışımında yarattığı somut etki belirtilmelidir.'
  },

  // ================= O6: T.O.7.20 İkna Etme Teknikleri (8 Başlık) =================
  {
    id: 'o6-1',
    outcomeId: 'o6',
    type: 'matching',
    title: 'İfade ↔ İkna Tekniği (Set 1 / 4)',
    difficulty: 'Kolay',
    prompt: 'Her ifadeyi ilk 4 ikna etme tekniğinden uygun olanıyla eşleştir.',
    options: ['Karşılıkta bulunma', 'Tutarlılık', 'Toplumsal kanıt', 'Sevgi (hoşlanma)'],
    items: [
      { text: '“Geçen yıl ücretsiz kitap ayracı vermiştik; bu yıl kulübümüze katıl.”', answer: 'Karşılıkta bulunma' },
      { text: '“Geçen hafta verdiğin sözü bu hafta da tutmalısın.”', answer: 'Tutarlılık' },
      { text: '“Sınıftaki arkadaşların neredeyse hepsi bu sınava katıldı.”', answer: 'Toplumsal kanıt' },
      { text: '“Size gerçekten değer verdiğim için bu öneriyi paylaşıyorum.”', answer: 'Sevgi (hoşlanma)' }
    ],
    explanation: 'Hediye/iyilik hatırlatma → Karşılıkta bulunma; önceki söz/ilke → Tutarlılık; çoğunluk/akran etkisi → Toplumsal kanıt; samimiyet/değer verme → Sevgi (hoşlanma).'
  },
  {
    id: 'o6-7',
    outcomeId: 'o6',
    type: 'matching',
    title: 'İfade ↔ İkna Tekniği (Set 2 / 4)',
    difficulty: 'Kolay',
    prompt: 'Her ifadeyi kalan 4 ikna etme tekniğinden uygun olanıyla eşleştir.',
    options: ['Otorite', 'Kıtlık (azlık)', 'Karşıtlık (zıtlık)', 'Uzlaşma'],
    items: [
      { text: '“Uzman eğitimcilerin yıllara dayanan gözlemleri bu yöntemi öne çıkarıyor.”', answer: 'Otorite' },
      { text: '“Atölye için yalnızca beş boş yer kaldı.”', answer: 'Kıtlık (azlık)' },
      { text: '“Ödevi ertelemek stresi artırır; erken bitirmek ise hafta sonunu kurtarır.”', answer: 'Karşıtlık (zıtlık)' },
      { text: '“Önce kırk dakika test çözelim, ardından yirmi dakika mola verelim.”', answer: 'Uzlaşma' }
    ],
    explanation: 'Uzman/unvan/kaynak → Otorite; sınırlı yer/zaman → Kıtlık (azlık); iki zıt durumu kıyaslama → Karşıtlık (zıtlık); ortak noktada buluşma → Uzlaşma.'
  },
  {
    id: 'o6-2',
    outcomeId: 'o6',
    type: 'trap_check',
    title: 'MEB Tuzağı 1: Bu Karşılıkta Bulunma mı?',
    difficulty: 'Orta',
    passage: '“Yapay zekâ destekli değerlendirme mekanizmalarıyla kullanıcılara kişiselleştirilmiş geri bildirimler sunan platform…”',
    prompt: 'Bu cümle “karşılıkta bulunma” tekniğine örnek olur mu?',
    isTrue: false,
    correctLabel: 'Hayır, bu sadece platformun bir özelliğidir',
    wrongLabel: 'Evet, karşılıkta bulunma tekniğidir',
    explanation: 'MEB çözüm notu: “Kişiselleştirilmiş geri bildirim” platformun kendi işlevini tanıtır; okura yapılan ve karşılık beklenen bir iyilik/hediye değildir.'
  },
  {
    id: 'o6-3',
    outcomeId: 'o6',
    type: 'trap_check',
    title: 'MEB Tuzağı 2: Bu Kıtlık (Azlık) mı?',
    difficulty: 'Orta',
    passage: '“Yabancı Dil Öğrenme Platformu (DİLİM), 16 Haziran’da erişime açıldı.”',
    prompt: 'Bu cümlede “kıtlık (azlık)” tekniği kullanılmış mıdır?',
    isTrue: false,
    correctLabel: 'Hayır, yalnızca açılış tarihi veriliyor',
    wrongLabel: 'Evet, kıtlık tekniğidir',
    explanation: 'MEB çözüm notu: 16 Haziran platformun açılış tarihidir; son başvuru ya da sınırlı kontenjan gibi bir kısıt bildirmez.'
  },
  {
    id: 'o6-4',
    outcomeId: 'o6',
    type: 'sentence_pick',
    title: 'Otorite Cümlesini Seç',
    difficulty: 'Kolay',
    prompt: 'Metinde “otorite” ikna tekniğinin kullanıldığı cümleye tıkla.',
    sentences: [
      'Sağlıklı beslenmek gün boyu enerjik kalmamıza yardımcı olur.',
      'Belediyenin açtığı aşçılık atölyesi her hafta farklı tarifler sunuyor.',
      'Atölye programı, Beslenme ve Diyetetik uzmanları ile İl Millî Eğitim Müdürlüğünün ortak rehberliğinde hazırlanmıştır.',
      'Katılımcılar öğrendiklerini evde aileleriyle paylaşabilir.'
    ],
    correctIndices: [2],
    explanation: 'Alanında uzman kişiler ve yetkili bir kurumun rehberliği anılarak güvenilirlik (otorite) sağlanmıştır.'
  },
  {
    id: 'o6-5',
    outcomeId: 'o6',
    type: 'mcq',
    title: 'İki Tekniğin Birlikte Etkisi',
    difficulty: 'Zor',
    passage: 'DİLİM platformu metninde hem “MEB tarafından geliştirildiği” (otorite) hem de “453 bin 222 kullanıcıya ulaştığı” (toplumsal kanıt) belirtilmiştir.',
    prompt: 'Bu iki tekniğin birbiriyle ilişkisini ve metnin amacına katkısını en iyi hangisi özetler?',
    options: [
      'Toplumsal kanıt korku oluşturur, otorite ise zamanı kısıtlar.',
      'Toplumsal kanıt yaygınlığı göstererek merak uyandırır; otorite yetkili kurum desteğiyle güven verir. Merak ve güven birbirini tamamlayarak okurun platformu deneme isteğini artırır.',
      'İkisi de metinde gereksiz tekrar oluşturmuştur.',
      'Toplumsal kanıt yalnız öğretmenlere, otorite yalnız öğrencilere hitap eder.'
    ],
    correctIndex: 1,
    explanation: 'Tıpkı MEB çözüm anahtarındaki gibi: merak (toplumsal kanıt) + güven (otorite) birlikte okuru denemeye özendirir.'
  },
  {
    id: 'o6-6',
    outcomeId: 'o6',
    type: 'sentence_pick',
    title: 'Gerçek Kıtlık (Azlık) Cümlesini Bul',
    difficulty: 'Orta',
    prompt: 'Bu metinde GERÇEK bir “kıtlık (azlık)” örneği var. O cümleye tıkla.',
    sentences: [
      'Bilim müzemiz 12 Mayıs tarihinde kapılarını ziyaretçilere açtı.',
      'Müzede uzay, robotik ve doğa bilimleri bölümleri bulunuyor.',
      'Yaz dönemi ücretsiz teleskop atölyesinde yalnızca son 8 koltuk kaldı; başvurular pazar gecesi kapanıyor.',
      'Ziyaretçiler rehber eşliğinde deneyleri yakından inceleyebilir.'
    ],
    correctIndices: [2],
    explanation: 'Açılış tarihi kıtlık değildir ama “son 8 koltuk kaldı; başvurular pazar gecesi kapanıyor” gerçek bir kıtlık/süre sınırıdır.'
  },
  {
    id: 'o6-8',
    outcomeId: 'o6',
    type: 'mcq',
    title: 'Karşıtlık mı, Uzlaşma mı, Tutarlılık mı?',
    difficulty: 'Orta',
    passage: '“Sabahları geç kalkmak tüm günü koşturmayla geçirmenize yol açar; oysa yarım saat erken kalkmak size sakin bir başlangıç kazandırır.”',
    prompt: 'Bu cümlede hangi ikna etme tekniği kullanılmıştır?',
    options: [
      'Karşıtlık (Zıtlık)',
      'Uzlaşma',
      'Tutarlılık',
      'Sevgi (Hoşlanma)'
    ],
    correctIndex: 0,
    explanation: 'İki zıt durum (geç kalkmak ↔ erken kalkmak) yan yana konularak istenen seçenek daha cazip gösterilmiştir.'
  },
  {
    id: 'o6-9',
    outcomeId: 'o6',
    type: 'mcq',
    title: 'Uzlaşma Cümlesini Yakala',
    difficulty: 'Orta',
    prompt: 'Aşağıdaki cümlelerden hangisi “uzlaşma” ikna etme tekniğine örnektir?',
    options: [
      'Önce kırk dakika test çözelim, ardından yirmi dakika mola verelim.',
      'Geçen hafta verdiğin sözü bu hafta da tutmalısın.',
      'Atölye için yalnızca beş boş yer kaldı.',
      'Size gerçekten değer verdiğim için bu öneriyi paylaşıyorum.'
    ],
    correctIndex: 0,
    explanation: 'İki tarafın da beklentilerini (çalışma ve dinlenme) kısmen karşılayan ortak bir noktada buluşulduğu için uzlaşmadır.'
  },

  // ================= O7: T.Y.7.1 Yazma Süreci =================
  {
    id: 'o7-1',
    outcomeId: 'o7',
    type: 'trap_check',
    title: 'MEB Tuzağı: “Kolay Olduğu İçin”',
    difficulty: 'Kolay',
    passage: 'Bir öğrenci “a” sorusunda “Sosyal medya mesajı”nı seçmiş ve gerekçe olarak yalnızca “Kolay olduğu için.” yazmış.',
    prompt: 'Bu seçim nedeni tam puan almak için yeterli midir?',
    isTrue: false,
    correctLabel: 'Hayır, amaca/muhataba uygunluk açıklanmamış',
    wrongLabel: 'Evet, kısa ve net bir neden',
    explanation: 'MEB notu: “Kolay olduğu için” gibi açıklanmamış nedenler yetersizdir. “İsteğimi kısa sürede iletip hızlı yanıt almamı sağladığı için” gibi amaca dayalı bir neden yazılmalıdır.'
  },
  {
    id: 'o7-2',
    outcomeId: 'o7',
    type: 'matching',
    title: 'Biçim Özelliği ↔ Yazışma Aracı',
    difficulty: 'Kolay',
    prompt: 'Her bitiş/hitap/selam özelliğini en uygun olduğu yazışma aracıyla eşleştir.',
    options: ['Dilekçe', 'E-posta', 'Sosyal medya mesajı'],
    items: [
      { text: 'Selam aranmaz; “Gereğinin yapılmasını saygılarımla arz ederim.” ile biter.', answer: 'Dilekçe' },
      { text: '“Kime” ve “Konu” satırı vardır; “Saygılarımla.” ile biter.', answer: 'E-posta' },
      { text: 'Kısa ve hızlıdır; “Teşekkür ederim.” ile bitebilir, kısaltma ve emoji yoktur.', answer: 'Sosyal medya mesajı' }
    ],
    explanation: 'Üç aracın da selam, hitap, bitiş ve dil özellikleri net biçimde ayrılmalıdır.'
  },
  {
    id: 'o7-3',
    outcomeId: 'o7',
    type: 'mcq',
    title: '3–4 Cümle Sınırı Nasıl Hesaplanır?',
    difficulty: 'Orta',
    passage: 'Soru: “Seçtiğiniz araca uygun 3–4 cümlelik bir metin yazınız.”',
    prompt: 'MEB açıklamasına göre hangi ifadeler bu 3–4 cümle sınırının DIŞINDA tutulur?',
    options: [
      'Gerekçe bildiren cümleler.',
      'Selam, hitap, bitiş ifadesi ve ad.',
      'Duygu ve düşünce bildiren cümleler.',
      'İstek cümlesi.'
    ],
    correctIndex: 1,
    explanation: 'Selam, hitap, bitiş ifadesi ve ad-soyad 3–4 cümlelik gövde sınırının dışındadır; yalnızca gövde metninde 3–4 cümle aranır.'
  },
  {
    id: 'o7-4',
    outcomeId: 'o7',
    type: 'mcq',
    title: 'Uygun Olmayan İfadeyi Yakala',
    difficulty: 'Kolay',
    passage: 'Bir öğrenci okul müdürüne sosyal medya mesajı yazacaktır.',
    prompt: 'Aşağıdaki açılış ve kapanışlardan hangisi yazım ve üslup açısından DOĞRUDUR?',
    options: [
      'Slm müdürüm 😊 kütüphane kapalı ya açsana pls.',
      'Merhaba Sayın Müdürüm, ... Teşekkür ederim. Elif, 7/A',
      'Kanka müdürüm, bi zahmet öğlen açalım kütüphaneyi 🙏',
      'Mrb, kütüphaneyi açarsanız süper olur tşk.'
    ],
    correctIndex: 1,
    explanation: 'Sosyal medya mesajı da olsa muhatap okul müdürüdür: kısaltma, argo ve emoji kullanmadan kısa, açık ve saygılı bir dil gerekir.'
  },
  {
    id: 'o7-5',
    outcomeId: 'o7',
    type: 'trap_check',
    title: 'Dilekçede Selam Aranır mı?',
    difficulty: 'Kolay',
    passage: 'T.C. / ATATÜRK ORTAOKULU MÜDÜRLÜĞÜNE / ANKARA başlığından hemen sonra “Merhaba, okulunuzun 7/A sınıfı...” diye başlayan bir dilekçe yazıldı.',
    prompt: 'Resmî bir dilekçede “Merhaba / İyi günler” gibi selam ifadeleri kullanmak doğru bir biçim kuralı mıdır?',
    isTrue: false,
    correctLabel: 'Hayır, dilekçede selam aranmaz',
    wrongLabel: 'Evet, mutlaka selamla başlanmalıdır',
    explanation: 'MEB tablosuna göre dilekçede selam aranmaz; kurum başlığından sonra doğrudan “Okulunuzun ... sınıfında öğrenim gören...” diye başlanır.'
  },
  {
    id: 'o7-6',
    outcomeId: 'o7',
    type: 'mcq',
    title: 'Dilekçe Bölümlerini Kontrol Et',
    difficulty: 'Orta',
    passage: 'Bir öğrenci dilekçesinde kurum adını ortaladı, gövde metninde isteğini ve gerekçesini yazdı, “Gereğinin yapılmasını saygılarımla arz ederim.” ile bitirdi.',
    prompt: 'Dilekçenin tam bir resmî biçim taşıması için aşağıdakilerden hangisi de eklenmelidir?',
    options: [
      'Sağ altta tarih, imza, ad-soyad; sol altta T.C. kimlik numarası ve adres.',
      'En üstte renkli emojiler ve “Konu:” etiketi.',
      'Metnin ortasında “Selamlar!” selamlaşması.',
      'İsteğin 12 cümlelik ayrıntılı hikâyesi.'
    ],
    correctIndex: 0,
    explanation: 'Resmî dilekçe düzeninde tarih–imza–ad-soyad ve T.C. Kimlik No.–adres bilgileri dilekçeyi eksiksiz kılar.'
  }
];

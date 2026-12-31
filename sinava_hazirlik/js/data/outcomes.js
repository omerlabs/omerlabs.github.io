export const OUTCOMES = [
  {
    id: 'o1',
    code: 'T.O.7.18',
    shortTitle: 'Düşünceyi Geliştirme Yolları',
    fullTitle: 'Bilgilendirici metinde düşünceyi geliştirme yollarını belirlemeye yönelik çözümleme yapabilme',
    questionNo: 1,
    points: 14,
    colorVar: 'var(--o1)',
    illus: 'birds',
    summary: 'Yazar bir fikri daha anlaşılır, somut ve inandırıcı kılmak için tanımlama, örneklendirme, karşılaştırma, tanık gösterme, benzetme ve sayısal verilerden yararlanabilir.',
    concepts: [
      {
        name: 'Tanımlama',
        clue: '“Nedir?” sorusuna yanıt verir; genellikle “...dır / ...dir” ile biter.',
        example: 'Işık kirliliği; ışık kaynağının konumu, yeri, yönü, zamanı ve yoğunluğu bakımından yanlış ve uygunsuz biçimde kullanılmasıdır.'
      },
      {
        name: 'Örneklendirme',
        clue: 'Genel bir yargıyı somut örneklerle açıklar. “Örneğin, mesela, gibi, arasındadır” ipuçlarına bak.',
        example: 'Örneğin binaların dış cephelerindeki aydınlatmalar, reklam panoları ve sokak lambaları kuşların yönlerini şaşırmasına neden olur.'
      },
      {
        name: 'Karşılaştırma',
        clue: 'İki varlık, yer, durum veya zaman arasındaki benzerlik ya da farkı gösterir (“daha, göre, en, -ken, oysa”).',
        example: 'Kuşlar, ışıkların az olduğu kırsal bölgelerde yönlerini daha kolay bulurken ışıkların yoğun olduğu şehirlerde daha çok zorlanır.'
      },
      {
        name: 'Tanık Gösterme',
        clue: 'Hem adı verilen uzman/tanınmış bir kişi hem de o kişiden doğrudan aktarılan (tırnak içi) söz birlikte bulunmalıdır.',
        example: 'Doğa araştırmacısı Dr. Selin Kaya şöyle der: “Gece gökyüzü, göçmen kuşların en eski pusulasıdır.”'
      },
      {
        name: 'Benzetme',
        clue: 'Aralarında ilgi bulunan iki varlıktan zayıf olanı güçlü olana benzeterek anlatımı somutlaştırır.',
        example: 'Toprak, yağmurdan önce kurumuş bir sünger gibi suyu içine çekmeyi bekler.'
      },
      {
        name: 'Sayısal Verilerden Yararlanma',
        clue: 'İddiayı istatistik, yüzde, ölçüm ya da güvenilir sayısal sonuçlarla destekler.',
        example: 'Şehir merkezlerindeki aydınlatma düzenlemesinden sonra kuş çarpmaları %38 oranında azaldı.'
      }
    ],
    traps: [
      {
        title: '“Bilim insanlarının araştırmaları...” tanık gösterme DEĞİLDİR!',
        detail: 'MEB çözüm notu özellikle uyarır: Tanık gösterme için adı verilen bir kişi ve o kişiden aktarılan bir söz olmalıdır. Sadece “uzmanlar diyor ki / araştırmalar gösteriyor ki” yetmez.'
      },
      {
        title: '“b” sorusunu boş bırakma: İlişki + Anlatıma Katkı',
        detail: 'İki yolu yazmak yeterli değil. Bu yolların birbirini nasıl tamamladığını (ör. tanımlama kavramı öğretir, örneklendirme somutlaştırır) ve anlatımı nasıl güçlendirdiğini (açık, anlaşılır, somut, etkili kılar) birlikte yazmalısın.'
      },
      {
        title: 'Örneklendirme sadece “örneğin” kelimesiyle gelmez',
        detail: 'Önlemleri sıralayan veya yararlanılan araçları tek tek sayan cümleler de örneklendirmedir.'
      }
    ],
    strategy: [
      'Metni okurken her cümleye şu soruları sor: “Bu neyi tanımlıyor?”, “Örnek mi sıralıyor?”, “İki durumu kıyaslıyor mu?”, “İsimli bir uzmanın sözü var mı?”',
      'İki farklı düşünceyi geliştirme yolunu seç ve ilgili cümleyi metinden eksiksiz (tırnak içinde) aktar.',
      'Açıklama bölümünde mutlaka iki noktaya değin: (1) İki yol birbiriyle nasıl bağlantılı? (2) Anlatıma ne kattı?'
    ],
    checklist: [
      'İki farklı düşünceyi geliştirme yolunun adını doğru yazdım.',
      'Her iki yol için metindeki ilgili cümleyi tam yazdım.',
      'Tanık gösterme yazdıysam kişi adı + o kişinin sözü gerçekten var.',
      'İki yolun birbiriyle ilişkisini (tamamlama/somutlaştırma/açıklama) belirttim.',
      'Anlatıma katkısını (açık, anlaşılır, somut, etkili) ifade ettim.'
    ]
  },
  {
    id: 'o2',
    code: 'T.O.7.15',
    shortTitle: 'Anahtar Kelimeler',
    fullTitle: 'Bilgilendirici metinde anahtar kelimeleri belirlemeye yönelik çözümleme yapabilme',
    questionNo: 2,
    points: 14,
    colorVar: 'var(--o2)',
    illus: 'bee',
    summary: 'Anahtar kelimeler, metnin konusunu ve temel fikrini taşıyan en kritik kavramlardır. Tek başına bakıldığında bile metnin ne hakkında olduğunu sezdirirler.',
    concepts: [
      {
        name: 'Konuyu Taşıyan Kavram',
        clue: '“Bu metin en çok neden söz ediyor?” sorusunun çekirdek sözcüğüdür.',
        example: 'Arılar ve bitkiler metninde “arı”, “bitki”, “çiçek” gibi kavramlar.'
      },
      {
        name: 'Süreci Anlatan İfade',
        clue: 'Metindeki olayın ya da ilişkinin nasıl gerçekleştiğini gösterir.',
        example: '“çiçek tozu”, “bal özü”, “döllenme”, “tohum”, “çoğalma”.'
      },
      {
        name: 'Sonuç / Önemi Gösteren Kavram',
        clue: 'Olayın doğaya veya insana etkisini özetleyen anahtar ifadedir.',
        example: '“canlı çeşitliliği”, “doğal yaşam”.'
      }
    ],
    traps: [
      {
        title: 'Genel ve boş kelimeleri seçme!',
        detail: '“önemli”, “olay”, “durum”, “bazı”, “olarak”, “çok”, “oldukça” gibi her metinde geçebilecek sözcükler anahtar kelime olmaz.'
      },
      {
        title: '“a” ve “b” birbiriyle tutarlı olmalı!',
        detail: 'MEB ölçütü: “a” sorusunda yazdığın dört anahtar kelimenin tamamını “b” sorusundaki açıklamada tek tek kullanmalı ve metnin konusuyla bağlantısını göstermelisin.'
      },
      {
        title: 'Tek başına çok geçmeyen ama özü taşıyan kavram',
        detail: 'Bir kelimenin anahtar olması için sadece sık tekrarlanması şart değildir; metnin amacını özetleyen “canlı çeşitliliği” gibi söz grupları da güçlü anahtar ifadelerdir.'
      }
    ],
    strategy: [
      'Metni okuduktan sonra kendine tek cümlelik başlık bul. Anahtar kelimeler çoğu zaman bu başlığın parçalarıdır.',
      'Altı çizilebilecek isim ve kavram gruplarını çıkar; bağlaç, sıfat ve genel kelimeleri ele.',
      '“b” sorusunda şu kalıbı kullan: “Metin [konu]nu anlatır. ‘[kelime 1]’ doğrudan konuyu; ‘[kelime 2]’ ve ‘[kelime 3]’ sürecin nasıl işlediğini; ‘[kelime 4]’ ise sonucunu/önemini gösterir.”'
    ],
    checklist: [
      'İstenen sayıda (genelde 4) kavram/söz grubu yazdım.',
      'Her biri metne özgü, bilgi taşıyan sözcükler (genel kelimeler değil).',
      'Yazdığım 4 anahtar kelimenin dördünü de “b” açıklamasında kullandım.',
      'Her kelimenin metnin konusu veya anlatılan süreçle bağını açıkladım.'
    ]
  },
  {
    id: 'o3',
    code: 'T.O.7.8',
    shortTitle: 'Metnin Derin Anlamı',
    fullTitle: 'Metnin derin anlamını belirlemeye yönelik üst düzey çıkarımlar yapabilme',
    questionNo: 3,
    points: 14,
    colorVar: 'var(--o3)',
    illus: 'dandelion',
    summary: 'Yüzey anlam “metinde ne oldu?” sorusudur; derin anlam ise semboller, karşıtlıklar ve karakterin eylemleri üzerinden “yazar bize insan ve hayat hakkında ne sezdirmek istiyor?” sorusuna yanıt verir.',
    concepts: [
      {
        name: 'Metinden Kanıt Gösterme',
        clue: 'Yorumun havada kalmamalı; karakterin davranışına veya metindeki ayrıntıya yaslanmalı.',
        example: '“Saatine baktığı hâlde otobüse binmemesi”, rutinden çıkıp önceliğini değiştirdiğinin kanıtıdır.'
      },
      {
        name: 'Sembol ve Temsil',
        clue: 'Bir mekân, nesne ya da bitki daha büyük bir kavramı simgeleyebilir.',
        example: 'Büyük şehir → hız, telaş, tekdüzelik ve yabancılaşma. Karahindiba → imkânsızlıklara rağmen yaşama tutunma.'
      },
      {
        name: 'Karşılaştırmayla Ana Fikir',
        clue: 'İki zıt unsuru yan yana koyup aradaki gerilimden evrensel mesaj çıkar.',
        example: '“İnsan, küçük ve doğal güzellikleri fark ederek modern yaşamın tekdüzeliğinden zihnen özgürleşebilir.”'
      }
    ],
    traps: [
      {
        title: 'Metni özetlemek çıkarım yapmak değildir!',
        detail: '“Ali Bey otobüse binmedi ve çiçeğe baktı.” sadece olayın tekrarıdır. “Bu davranış, iç dünyasında telaşın yerini dinginliğin aldığını gösterir.” demek çıkarımdır.'
      },
      {
        title: 'Kanıtsız yorum eksik puan getirir',
        detail: 'Soru “metinden kanıtlarla destekleyiniz” diyorsa mutlaka metindeki en az 2 somut davranışı/ayrıntıyı (saatine bakması, gülümsemesi vb.) yaz.'
      },
      {
        title: 'Ana fikir öğüt ya da evrensel yargı olmalı',
        detail: 'Ana fikir karaktere özel isimle (“Ali Bey mutlu oldu”) yazılmaz; tüm insanlar için geçerli bir cümle olmalıdır.'
      }
    ],
    strategy: [
      'Önce metindeki iki zıt atmosferi bul (gri–sarı, telaş–dinginlik, eski–yeni, beton–doğa).',
      'Karakterin önceki hâli ile sonraki hâli arasındaki dönüm noktasını işaretle.',
      'Her yorumun yanına “bunu metinde ... ifadesinden anlıyoruz” kanıtını ekle.'
    ],
    checklist: [
      'Karakterin iç dünyasındaki değişimi olay özeti yapmadan yorumladım.',
      'Yorumlarımı metinden en az 2 somut kanıtla destekledim.',
      'Metindeki iki zıt unsurun (ör. şehir ↔ karahindiba) temsil ettiği anlamları karşılaştırdım.',
      'Ana fikri özel isim içermeyen, evrensel bir yargı cümlesi olarak yazdım.'
    ]
  },
  {
    id: 'o4',
    code: 'T.O.7.4',
    shortTitle: 'Bağlamdan Anlam Tahmini',
    fullTitle: 'Metinde geçen anlamını bilmediği söz varlığı unsurlarının anlamını tahmin edebilme',
    questionNo: 4,
    points: 14,
    colorVar: 'var(--o4)',
    illus: 'shadow',
    summary: 'Bilinmeyen bir kelimenin anlamını sözlük olmadan çözmenin yolu, onun önündeki ve arkasındaki cümlelerde gizlenen bağlam ipuçlarını yakalamaktır.',
    concepts: [
      {
        name: 'Açıklama / Örnek İpucu',
        clue: 'Hemen sonraki cümle kelimenin ne olduğunu tarif eder.',
        example: '“silüet” sonrası: “kulaklarını ve kuyruğunu seçebiliyor ancak gözlerini ve ağzını göremiyordu.”'
      },
      {
        name: 'Sonuç / Etki İpucu',
        clue: 'Kelimenin yol açtığı durum anlamı ele verir.',
        example: '“cılız” sonrası: “ön sıradaki öğrenciler bile ne dediğini duyamadı.”'
      },
      {
        name: 'Durum / Zıtlık İpucu',
        clue: 'Normalde yapılanla şu an yapılan arasındaki fark kelimeyi çözdürür.',
        example: '“doğaçlama” sonrası: “Bu sözler oyunun metninde yoktu.”'
      }
    ],
    traps: [
      {
        title: 'Sadece kelimenin sözlük anlamını yazıp ipucunu boş bırakma!',
        detail: 'Soru iki parça ister: (1) Anlamına ilişkin tahminin, (2) Metinden yararlandığın ipucu. İkisini de doldurman gerekir.'
      },
      {
        title: 'İpucu olarak aynı cümleyi kopyalayıp geçme',
        detail: 'İpucu, anlamı açıklayan veya sonucunu gösteren ayrıntıdır; genellikle bir önceki ya da sonraki cümlede bulunur.'
      },
      {
        title: 'Kelimenin türünü ve mecaz/gerçek anlamını kontrol et',
        detail: 'Örneğin “cılız” normalde “zayıf bedenli” demek olsa da “sesi cılız çıktı” bağlamında “kısık, zor duyulan, güçsüz” anlamındadır.'
      }
    ],
    strategy: [
      'Altı çizili kelimenin yerine kendi bulduğun anlamı koy ve cümleyi tekrar oku; anlam doğal akıyor mu?',
      'Cümlenin hemen öncesindeki ve sonrasındaki sebep-sonuç bağlarını ara.',
      'Tahminini sade bir Türkçe ile yaz, hemen altına “Metinden yararlandığım ipucu” olarak dayanağını ekle.'
    ],
    checklist: [
      'Her üç kelime için bağlama uygun bir anlam tahmini yazdım.',
      'Tahminimi cümlede kelimenin yerine koyarak test ettim.',
      'Her tahmin için metindeki somut bağlam ipucunu yazdım.'
    ]
  },
  {
    id: 'o5',
    code: 'T.O.7.19',
    shortTitle: 'Söz Sanatları',
    fullTitle: 'Metindeki söz sanatlarını belirlemeye yönelik çözümleme yapabilme',
    questionNo: 5,
    points: 14,
    colorVar: 'var(--o5)',
    illus: 'clouds',
    summary: 'Söz sanatları anlatımı düz ve tekdüze olmaktan kurtarır; okurun hayal gücünü harekete geçirerek duyguyu daha canlı, çarpıcı ve etkili hissettirir.',
    concepts: [
      {
        name: 'Kişileştirme (Teşhis)',
        clue: 'İnsana özgü duygu, düşünce, davranış veya amaçların insan dışındaki varlıklara verilmesidir.',
        example: '“Onların hevesine uyaraktan”, “Güzel’e ve Yeni’ye doğru koşan (bulutlar)”, “Tohumları susamış tarlalara”.'
      },
      {
        name: 'Benzetme (Teşbih)',
        clue: 'İki varlık/durum arasında ortak özellik üzerinden ilgi kurmaktır (“gibi, sanki, kadar” olabilir ya da edatsız kurulabilir).',
        example: '“bulut kervanında” (bulut→kervan), “Uzansaydık yağarak iplik iplik” (yağmur→iplik), “Sanki bulutlarla bir, akıyoruz”.'
      },
      {
        name: 'Abartma (Mübalağa)',
        clue: 'Bir durumu veya duyguyu olduğundan çok daha büyük ya da küçük göstermektir.',
        example: '“Gözyaşlarım sel oldu.”, “Bir of çeksem karşıki dağlar yıkılır.”'
      },
      {
        name: 'Konuşturma (İntak)',
        clue: 'İnsan dışındaki bir varlığın doğrudan konuşturulmasıdır. (Her konuşturmada kişileştirme de vardır!)',
        example: '“Küçük fidan fısıldadı: ‘Bana biraz daha güneş verin.’”'
      },
      {
        name: 'Karşıtlık (Tezat)',
        clue: 'Birbirine zıt duygu, durum veya kavramların aynı dizede/cümlede birlikte kullanılmasıdır.',
        example: '“Gülerken ağladım sessizce.”, “Karanlık gecede parlayan umut.”'
      }
    ],
    traps: [
      {
        title: '“İki farklı söz sanatı” diyor!',
        detail: 'İki farklı mısrada da olsa ikisini de “kişileştirme” yazarsan eksik puan alırsın. Birisi örneğin kişileştirme ise diğeri benzetme (veya abartma/tezat) olmalıdır.'
      },
      {
        title: '“Anlatıma katkısı” sadece “güzel yapmış” olamaz',
        detail: 'Gerekçelendir: “Bulutları kervana benzeterek gökyüzündeki sıralı yolculuğu gözümüzde canlandırır; hayal gücünü harekete geçirir.” gibi somut bir etki yaz.'
      },
      {
        title: 'Edat olmadan da benzetme olur',
        detail: '“bulut kervanı” ya da “yağarak iplik iplik” dizelerinde “gibi” yoktur ama güçlü benzetme vardır.'
      }
    ],
    strategy: [
      'Şiiri önce hayal ederek oku: İnsan gibi davranan varlık var mı? (Kişileştirme) Bir şey başka bir şeye benzetiliyor mu? (Benzetme) Aşırı büyük/küçük ifade var mı? (Abartma)',
      'Bulduğun mısrayı şiirden birebir aktar.',
      '“b” sorusunda her iki sanatın okurun zihninde/duygu dünyasında ne oluşturduğunu ayrı ayrı açıkla.'
    ],
    checklist: [
      'Birbirinden FARKLI iki söz sanatı seçtim.',
      'Her iki söz sanatının geçtiği mısrayı şiirden birebir yazdım.',
      'Anlatıma katkısını “güzel olmuş” gibi genel ifadeler yerine gerekçeyle açıkladım.'
    ]
  },
  {
    id: 'o6',
    code: 'T.O.7.20',
    shortTitle: 'İkna Etme Teknikleri',
    fullTitle: 'Metinde kullanılan ikna etme tekniklerini belirlemeye yönelik çözümleme yapabilme',
    questionNo: 6,
    points: 14,
    colorVar: 'var(--o6)',
    illus: 'dilim',
    summary: 'Tanıtıcı veya yönlendirici metinler, okurun güvenini kazanıp harekete geçmesini sağlamak için 8 temel ikna etme tekniğinden yararlanır.',
    concepts: [
      {
        name: '1. Karşılıkta Bulunma',
        clue: 'Bir iyilik, hediye ya da emek sunarak karşı taraftan benzer bir davranış bekleme.',
        example: '“Geçen yıl ücretsiz kitap ayracı vermiştik; bu yıl kulübümüze katıl.”'
      },
      {
        name: '2. Tutarlılık',
        clue: 'Kişinin daha önce verdiği sözleri, yaptığı seçimleri ya da benimsediği ilkeleri hatırlatarak aynı çizgide kalmasını isteme.',
        example: '“Geçen hafta verdiğin sözü bu hafta da tutmalısın.”'
      },
      {
        name: '3. Toplumsal Kanıt',
        clue: 'Çoğunluğun veya akranların ne yaptığını göstererek “sen de onlara uy” mesajı verme.',
        example: '“Sınıftaki arkadaşların neredeyse hepsi bu sınava katıldı.”'
      },
      {
        name: '4. Sevgi (Hoşlanma)',
        clue: 'Samimiyet, iltifat ve duygusal bağ kurarak mesajı daha kolay kabul ettirme.',
        example: '“Size gerçekten değer verdiğim için bu öneriyi paylaşıyorum.”'
      },
      {
        name: '5. Otorite',
        clue: 'Uzmanlık, unvan, deneyim veya güvenilir kaynaklara dayanma.',
        example: '“Uzman eğitimcilerin yıllara dayanan gözlemleri bu yöntemi öne çıkarıyor.”'
      },
      {
        name: '6. Kıtlık (Azlık)',
        clue: 'Zamanın, kontenjanın veya ürünün sınırlı olduğunu vurgulayarak hızlı karar aldırma.',
        example: '“Atölye için yalnızca beş boş yer kaldı.”'
      },
      {
        name: '7. Karşıtlık (Zıtlık)',
        clue: 'İki durumu yan yana koyup istenen seçeneği daha cazip gösterme.',
        example: '“Ödevi ertelemek stresi artırır; erken bitirmek ise hafta sonunu kurtarır.”'
      },
      {
        name: '8. Uzlaşma',
        clue: 'İki tarafın da beklentilerini kısmen karşılayan ortak bir noktada buluşma.',
        example: '“Önce kırk dakika test çözelim, ardından yirmi dakika mola verelim.”'
      }
    ],
    traps: [
      {
        title: 'MEB Uyarısı: “Kişiselleştirilmiş geri bildirim” karşılıkta bulunma DEĞİLDİR!',
        detail: 'Platformun işlevini/özelliğini anlatmak bir iyilik ya da karşılık beklentisi değildir. Karşılıkta bulunma için hediye, emek veya karşılık beklenen bir jest olmalıdır.'
      },
      {
        title: 'MEB Uyarısı: “16 Haziran’da erişime açıldı” kıtlık (azlık) DEĞİLDİR!',
        detail: 'Açılış tarihi bir süre sınırı ya da kontenjan azlığı bildirmez. Kıtlık için “son gün”, “yalnızca beş boş yer kaldı”, “bitmeden” gibi bir kısıt gerekir.'
      },
      {
        title: 'Karşıtlık ile Uzlaşma’yı karıştırma!',
        detail: 'Karşıtlık iki zıt durumu kıyaslayıp birini üstün/cazip gösterir (“ertelemek stres artırır, erken bitirmek rahatlatır”). Uzlaşma ise iki tarafı orta noktada buluşturur (“40 dk test, 20 dk mola”).'
      },
      {
        title: '“b” sorusunda üçlü bağ kur',
        detail: 'Tekniklerin birbiriyle ilişkisi (ör. toplumsal kanıt merak uyandırır, otorite güven oluşturur; merak + güven birbirini tamamlar) ve metnin amacı (bilgilendirmek, tanıtmak, kullanmaya özendirmek) mutlaka yazılmalıdır.'
      }
    ],
    strategy: [
      '8 tekniğin ipuçlarını tek tek tara: hediye/iyilik (karşılık), eski söz/ilke (tutarlılık), çoğunluk/sayı (toplumsal kanıt), değer/samimiyet (sevgi), kurum/uzman (otorite), süre/kontenjan sınırı (kıtlık), iki zıt seçenek (karşıtlık), orta yol (uzlaşma).',
      'Tarihlerle son tarihleri, ürün özellikleriyle hediyeleri birbirinden ayır.',
      'Tabloda tekniğin adını ve metindeki birebir alıntıyı eşleştir; “b” sorusunda tekniklerin birlikte okura etkisini yaz.'
    ],
    checklist: [
      'Metinde gerçekten bulunan iki ikna etme tekniğini 8 başlıktan doğru seçtim.',
      'Her teknik için metindeki birebir ifadeyi alıntıladım.',
      'Açılış tarihini kıtlık, ürün özelliğini karşılıkta bulunma sanmadım.',
      'İki tekniğin birbirini nasıl tamamladığını ve metnin amacına katkısını açıkladım.'
    ]
  },
  {
    id: 'o7',
    code: 'T.Y.7.1',
    shortTitle: 'Yazma Süreci ve Yazışma Araçları',
    fullTitle: 'Yazma sürecini yönetebilme (Dilekçe, E-posta, Sosyal Medya Mesajı)',
    questionNo: 7,
    points: 16,
    colorVar: 'var(--o7)',
    illus: 'library',
    summary: 'Doğru iletişim için muhataba ve amaca en uygun yazışma aracını seçmek, gerekçeyi açıkça anlatmak ve o aracın selam–hitap–bitiş–dil kurallarına uymak gerekir.',
    concepts: [
      {
        name: 'Dilekçe',
        clue: 'Resmî makama (müdürlük, belediye) yazılır. Selam aranmaz; kurum adı ortada, tarih/imza/ad sağda, T.C./adres solda yer alır.',
        example: 'Hitap: “... ORTAOKULU MÜDÜRLÜĞÜNE” · Bitiş: “Gereğinin yapılmasını saygılarımla arz ederim.”'
      },
      {
        name: 'E-posta',
        clue: 'Hızlı, yazılı ve resmî bir iletişim yoludur. Kime, Konu, selam, hitap, gövde ve saygılı bitiş içerir.',
        example: 'Hitap: “Sayın Müdürüm,” · Selam: “Merhaba.” · Bitiş: “Saygılarımla.”'
      },
      {
        name: 'Sosyal Medya Mesajı',
        clue: 'Kısa, açık ve saygılıdır; hızlı dönüş sağlar. Resmî bir kişiye yazarken kısaltma (“slm”, “mrb”) ve emoji kullanılmaz!',
        example: 'Açılış: “Merhaba Sayın Müdürüm,” · Bitiş: “Teşekkür ederim.”'
      }
    ],
    traps: [
      {
        title: '“Kolay olduğu için” gerekçe sayılmaz!',
        detail: 'MEB notu: Seçim nedenin aracın amaca, muhataba veya eldeki olanaklara uygunluğunu açıklamalıdır (ör. “resmî kayıt oluşturduğu için”, “hızlı yanıt sağladığı için”).'
      },
      {
        title: '3–4 cümle sınırına dikkat et!',
        detail: 'MEB açıklaması: Selam, hitap, bitiş ifadesi ve ad; 3–4 cümlelik gövde sınırı dışındadır. Gövde metnini tam 3–4 anlamlı cümlede tut.'
      },
      {
        title: 'Sosyal medya mesajında bile kısaltma ve emoji YOK!',
        detail: 'Muhatap okul müdürü gibi yetkili bir kişidir; samimi ama saygılı, düzgün Türkçe kullanılmalıdır.'
      }
    ],
    strategy: [
      '“a” sorusunda aracı seç ve mantıklı, amaca dayalı bir neden yaz.',
      '“b” sorusunda şu 4 öğeyi kontrol et: (1) Uygun hitap/selam/bitiş, (2) Duygu ve düşünce, (3) İsteğin açık gerekçesi, (4) Gövdede 3–4 düzgün cümle.',
      'Yazını bitirdikten sonra yazım ve noktalama kontrolü yap; dilekçede tarih–imza–adres düzenini unutma.'
    ],
    checklist: [
      'Yazışma aracını seçtim ve “kolay olduğu için” dışında mantıklı bir neden yazdım.',
      'Seçtiğim araca uygun selam/hitap/bitiş yapısını kullandım.',
      'Gövde metnimde 3–4 cümle var (selam, hitap, bitiş ve ad hariç).',
      'Duygu/düşüncemi ve isteğimin gerekçesini açıkça belirttim.',
      'Kısaltma ve emoji kullanmadım; dilim saygılı ve anlaşılır.'
    ]
  }
];

export const OUTCOME_BY_ID = Object.fromEntries(OUTCOMES.map((o) => [o.id, o]));

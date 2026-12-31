// 4 tam yazılı × 7 açık uçlu soru = 28 soru (her yazılı 100 puan: 6×14 + 16)

export const EXAMS = [
  // =========================================================================
  // DENEME 1 — MEB 7. SINIF TÜRKÇE 1. DÖNEM 2. YAZILI (BİREBİR ÇALIŞMA)
  // =========================================================================
  {
    id: 'meb-1',
    title: '1. Prova — MEB Çalışma Yazılısı (Birebir)',
    badge: 'MEB PDF',
    durationMin: 40,
    totalPoints: 100,
    description: 'Temel Eğitim Genel Müdürlüğünün yayımladığı 1. Dönem 2. Yazılıya Hazırlanıyorum çalışmasının birebir etkileşimli sürümü ve çözüm ölçütleri.',
    disclaimer: 'Not: Bu içerik Temel Eğitim Genel Müdürlüğü tarafından çalışma amacıyla hazırlanmıştır; örnek soru niteliği taşımaz.',
    questions: [
      {
        id: 'meb-1-q1',
        no: 1,
        outcomeId: 'o1',
        points: 14,
        illus: 'birds',
        passageType: 'prose',
        passage: [
          'Her yıl pek çok kuş, üreme ve beslenme alanlarına ulaşmak için uzun mesafeler katederek göç eder. Bu yolculukların bir bölümü gece gerçekleşir. Kuşlar yönlerini bulurken yıldızlardan, Ay’dan ve Dünya’nın manyetik alanından yararlanır ancak hızla büyüyen şehirler, bu yolculuğu zorlaştıran ışık kirliliği sorununu ortaya çıkarmıştır. Işık kirliliği; ışık kaynağının konumu, yeri, yönü, zamanı ve yoğunluğu bakımından yanlış ve uygunsuz biçimde kullanılmasıdır.',
          'Şehirlerdeki birçok ışık kaynağı, kuşların yön bulma becerilerini olumsuz etkiler. Örneğin binaların dış cephelerindeki aydınlatmalar, reklam panoları ve sokak lambaları kuşların yönlerini şaşırmasına neden olur. Kuşlar, ışıkların az olduğu kırsal bölgelerde yönlerini daha kolay bulurken ışıkların yoğun olduğu şehirlerde daha çok zorlanır. Göç dönemlerinde parlak ışıkların bulunduğu bölgelerden geçerken rotalarından uzaklaşan kuşlar, binaların camlarına çarpabilir.',
          'Bilim insanlarının araştırmaları, gereksiz yapay aydınlatmanın azaltılmasının -enerji tasarrufu sağlamak açısından da önemli olan bu uygulamanın- ışık kirliliğinin kuşlar üzerindeki olumsuz etkilerini hafifletebileceğini göstermektedir. Dış aydınlatma araçlarının yalnızca ihtiyaç duyulan alanları aydınlatacak biçimde düzenlenmesi ve göç dönemlerinde binalardaki gereksiz ışıkların kapatılması, alınabilecek önlemler arasındadır.'
        ],
        parts: [
          { label: 'a)', text: 'Metinde kullanılan düşünceyi geliştirme yollarından ikisini belirleyerek bu yolların kullanıldığı cümleleri yazınız.', placeholder: '1. Yol ve metindeki cümlesi:\n2. Yol ve metindeki cümlesi:', rows: 4 },
          { label: 'b)', text: 'Belirlediğiniz düşünceyi geliştirme yollarının birbiriyle ilişkisini ve anlatıma katkısını açıklayınız.', placeholder: 'İki yolun birbirini nasıl tamamladığını ve anlatıma katkısını yazınız...', rows: 4 }
        ],
        autoChecks: [
          { label: 'Düşünceyi geliştirme yolu adı', any: ['tanımlama', 'örneklendirme', 'karşılaştırma'] },
          { label: 'Tuzak kontrolü (tanık gösterme)', forbid: ['tanık gösterme'], warn: 'Dikkat: “Bilim insanlarının araştırmaları...” cümlesinde kişi adı ve doğrudan söz olmadığı için “tanık gösterme” kabul edilmez!' },
          { label: 'İlişki ifadesi', any: ['tamamla', 'açıkla', 'somut', 'ilişki', 'pekiştir', 'destek'] },
          { label: 'Anlatıma katkı', any: ['açık', 'anlaşılır', 'etkili', 'somut', 'kalıcı', 'ikna'] }
        ],
        rubric: [
          { id: 'r1', text: 'İki geçerli düşünceyi geliştirme yolunu (tanımlama, örneklendirme, karşılaştırma) doğru belirledim.', pts: 4 },
          { id: 'r2', text: 'Her iki yol için metindeki ilgili cümleyi doğru ve eksiksiz yazdım.', pts: 4 },
          { id: 'r3', text: 'İki yolun birbiriyle ilişkisini (birbirini tamamlama, açıklama, somutlaştırma) açıkladım.', pts: 3 },
          { id: 'r4', text: 'Anlatımı açık, anlaşılır, somut veya etkili hâle getirdiğini belirttim.', pts: 3 }
        ],
        modelAnswer: 'a)\n• Tanımlama: “Işık kirliliği; ışık kaynağının konumu, yeri, yönü, zamanı ve yoğunluğu bakımından yanlış ve uygunsuz biçimde kullanılmasıdır.”\n• Örneklendirme: “Örneğin binaların dış cephelerindeki aydınlatmalar, reklam panoları ve sokak lambaları kuşların yönlerini şaşırmasına neden olur.” (veya “Dış aydınlatma araçlarının... alınabilecek önlemler arasındadır.” / “Kuşlar yönlerini bulurken yıldızlardan, Ay’dan... yararlanır.”)\n• Karşılaştırma: “Kuşlar, ışıkların az olduğu kırsal bölgelerde yönlerini daha kolay bulurken ışıkların yoğun olduğu şehirlerde daha çok zorlanır.”\n\nb) Metindeki düşünceyi geliştirme yolları birbirini tamamlar. Tanımlama sayesinde önce ışık kirliliğinin ne olduğunu öğreniriz. Örneklendirme, bu kirliliğin çevremizde nerelerde görüldüğünü göstererek tanımı somutlaştırır. Karşılaştırma ise kırsal bölgeler ile şehirler arasındaki farkı göstererek ışık kirliliğinin kuşları nasıl etkilediğini daha iyi anlamamızı sağlar. Böylece anlatım daha açık, anlaşılır ve etkili olur.',
        notes: 'MEB Notu: “Tanık gösterme” cevabı kabul edilmez. “Bilim insanlarının araştırmaları...” cümlesinde adı verilen bir kişi ve bu kişiden aktarılan bir söz yoktur.'
      },
      {
        id: 'meb-1-q2',
        no: 2,
        outcomeId: 'o2',
        points: 14,
        illus: 'bee',
        passageType: 'prose',
        passage: [
          'Arılar doğadaki bitkilerin çoğalmasında önemli bir rol oynar. Bir arı, çiçeklerden bal özü toplarken vücuduna çiçek tozları yapışır. Arı başka bir çiçeğe konduğunda bu tozların bir kısmı yeni çiçeğe taşınır. Böylece arı, bitkilerin döllenmesine ve tohum oluşmasına yardımcı olur. Bu olay, bitkilerin çoğalmasına ve doğadaki canlı çeşitliliğinin devam etmesine katkıda bulunur. Arılar ise çiçeklerden topladıkları bal özünü besin üretiminde kullanır. Arıların ve bitkilerin bu karşılıklı ilişkisi, doğal yaşamın devamlılığı açısından oldukça önemlidir.'
        ],
        parts: [
          { label: 'a)', text: 'Metnin anahtar kelimelerinden dördünü yazınız.', placeholder: 'Örn. 1. ..., 2. ..., 3. ..., 4. ...', rows: 2 },
          { label: 'b)', text: 'Yazdığınız anahtar kelimelerin metnin içeriğiyle ilişkisini açıklayınız.', placeholder: 'Yazdığınız dört kelimenin tamamını kullanarak metinle bağını açıklayınız...', rows: 4 }
        ],
        autoChecks: [
          { label: 'Uygun kavram kullanımı (en az 2 güçlü kavram)', any: ['arı', 'bitki', 'çiçek', 'bal özü', 'döllenme', 'tohum', 'çoğalma', 'çeşitlilik', 'doğal yaşam'] },
          { label: 'Konu bağlantısı', any: ['ilişki', 'konu', 'içerik', 'doğa', 'önem', 'yansıt', 'anlat', 'yarar'] }
        ],
        rubric: [
          { id: 'r1', text: 'Metne özgü ve bilgi taşıyan dört anahtar kelime/söz grubu yazdım.', pts: 6 },
          { id: 'r2', text: '“a” sorusunda yazdığım dört anahtar kelimenin tamamını açıklamada kullandım.', pts: 4 },
          { id: 'r3', text: 'Kelimelerin metnin konusuyla ve anlatılan olayla bağlantısını açıkladım.', pts: 4 }
        ],
        modelAnswer: 'a) Kabul edilebilecek anahtar kelimeler: arı, bitki, çiçek, çiçek tozu, bal özü, döllenme, tohum, çoğalma, canlı çeşitliliği, doğal yaşam.\n\nb) Örnek cevap (arı, çiçek tozu, çoğalma, canlı çeşitliliği): Metin, arıların doğadaki önemini anlatır. Metnin konusu arıların doğadaki önemi olduğu için “arı”, konuyla doğrudan ilişkili bir anahtar kelimedir. “Çiçek tozu” ve “çoğalma”, arıların bitkilere nasıl yarar sağladığını; “canlı çeşitliliği” ise bu yararın doğadaki önemini anlamamızı sağlar. Bu nedenle dört kelime de metnin içeriğini yansıtır.',
        notes: 'MEB Notu: Örnek cevaptakilerden farklı ama metinle ilgili anahtar kelimeler seçilmişse bu kelimelere uygun açıklamalar da kabul edilir.'
      },
      {
        id: 'meb-1-q3',
        no: 3,
        outcomeId: 'o3',
        points: 14,
        illus: 'dandelion',
        passageType: 'prose',
        passage: [
          'Zamanın su gibi akıp gittiği bu büyük şehirde insanlar gökyüzüne bakmayı çoktan unutmuştu. Dev binaların camlarına yansıyan sadece kendi telaşlı yüzleriydi. Ali Bey de her sabah aynı saatte evden çıkar, aynı otobüse biner, aynı gri binadaki masasına otururdu. Ta ki bir sabah otobüs durağının hemen yanındaki beton çatlağından inatla boy veren cılız ama parlak sarı renkteki karahindibayı görene kadar... Ali Bey duraksadı, saatine baktı. Otobüs durakta durdu ama Ali Bey ilk defa o sabah otobüse binmedi. Eğilip o küçük çiçeğe uzun uzun gülümsedi.'
        ],
        parts: [
          { label: 'a)', text: 'Ali Bey’in her gün bindiği otobüse binmek yerine beton çatlağından çıkan karahindibayla ilgilenmesi, onun iç dünyasında ve hayata bakış açısında nasıl bir değişime işaret etmektedir? Cevabınızı metinden kanıtlarla destekleyiniz.', placeholder: 'İç dünyasındaki değişimi ve metindeki kanıtları yazınız...', rows: 4 },
          { label: 'b)', text: 'Metinde betimlenen büyük şehir ile karahindibanın temsil ettiği özellikleri karşılaştırarak metnin ana fikrini yazınız.', placeholder: 'Büyük şehir ↔ karahindiba karşılaştırması ve evrensel ana fikir...', rows: 4 }
        ],
        autoChecks: [
          { label: 'İç dünya / bakış açısı değişimi', any: ['uyanış', 'rutin', 'tekdüze', 'dingin', 'huzur', 'sevinç', 'bakış', 'fark et', 'küçük güzellik', 'değer'] },
          { label: 'Metinden kanıt', any: ['saat', 'otobüs', 'gülümse', 'binme', 'duraksad', 'eğil'] },
          { label: 'Şehir ↔ karahindiba karşıtlığı', any: ['şehir', 'karahindiba', 'beton', 'telaş', 'yabancılaş', 'tutun', 'umut', 'diren'] }
        ],
        rubric: [
          { id: 'r1', text: 'Ali Bey’in rutinden kopuşunu ve iç dünyasındaki değişimi yorumladım.', pts: 4 },
          { id: 'r2', text: 'Yorumumu metinden somut kanıtlarla (saatine bakıp binmemesi, gülümsemesi vb.) destekledim.', pts: 3 },
          { id: 'r3', text: 'Büyük şehir (telaş/tekdüzelik/yabancılaşma) ile karahindibayı (yaşama tutunma/umut) karşılaştırdım.', pts: 4 },
          { id: 'r4', text: 'Özel isim içermeyen, evrensel bir ana fikir cümlesi yazdım.', pts: 3 }
        ],
        modelAnswer: 'a) Ali Bey’in otobüse binmeyip çiçeği izlemesi, onun ezberlenmiş ve kendisini kuşatan rutine karşı bir “uyanış” yaşadığını gösterir. Çiçeğe uzun uzun gülümsemesi, iç dünyasındaki telaşın yerini dinginliğe ve sevince bıraktığını düşündürür. Saatine baktığı hâlde otobüse binmemesi ise hayata bakış açısının değiştiğine, artık küçük güzelliklere de değer verdiğine işaret eder.\n\nb) Büyük şehir ve rutini; insanın hız, telaş ve tekdüzelik içinde kendisine ve doğaya yabancılaşmasını temsil eder. Beton çatlağından çıkan karahindiba ise imkânsızlıklara rağmen yaşama tutunmayı simgeler. Ana fikir: “İnsan, küçük ve doğal güzellikleri fark ederek modern yaşamın tekdüzeliğinden zihnen özgürleşebilir.”',
        notes: 'Sadece olayı özetlemek puan kaybettirir. Mutlaka kanıt + yorum + evrensel yargı üçlüsünü kur.'
      },
      {
        id: 'meb-1-q4',
        no: 4,
        outcomeId: 'o4',
        points: 14,
        illus: 'shadow',
        passageType: 'prose',
        passageTitle: 'Ay Nereye Gitti?',
        passage: [
          'Gölge oyunu başlamak üzereydi. Tuğçe, ışıkla perde arasına kartondan yaptığı tilkiyi yerleştirdi. Perdede tilkinin <mark class="kw-underline">silüeti</mark> belirdi. Seyirciler onun sivri kulaklarını ve uzun kuyruğunu seçebiliyor ancak gözlerini ve ağzını göremiyordu.',
          'Tuğçe’nin ilk sözü, “Bu gece ay ne kadar parlak!” olacaktı. Sesi öyle <mark class="kw-underline">cılız</mark> çıktı ki ön sıradaki öğrenciler bile ne dediğini duyamadı. Tuğçe derin bir nefes alıp sözünü daha yüksek sesle tekrarladı. Tam o sırada Alper’in tuttuğu kartondan yapılmış ay, çubuğundan ayrılıp yere düştü. Perdede tilkinin gölgesi kaldı.',
          'Tuğçe bir an durdu, <mark class="kw-underline">doğaçlama</mark> konuşmaya başladı. “Ay nereye gitti? Yoksa bulutlar onu sakladı mı?” dedi. Bu sözler oyunun metninde yoktu. Alper, Tuğçe’nin ne yapmak istediğini anlayınca masadaki karton bulutu perdenin arkasına tuttu. Oyun böyle devam etti.'
        ],
        parts: [
          { label: 'a) silüet — Anlam tahmini & ipucu', text: '“silüet” kelimesinin anlam tahminini ve metindeki ipucunu yazınız.', placeholder: 'Tahmin: ...\nMetinden ipucu: ...', rows: 3 },
          { label: 'b) cılız — Anlam tahmini & ipucu', text: '“cılız” kelimesinin anlam tahminini ve metindeki ipucunu yazınız.', placeholder: 'Tahmin: ...\nMetinden ipucu: ...', rows: 3 },
          { label: 'c) doğaçlama — Anlam tahmini & ipucu', text: '“doğaçlama” kelimesinin anlam tahminini ve metindeki ipucunu yazınız.', placeholder: 'Tahmin: ...\nMetinden ipucu: ...', rows: 3 }
        ],
        autoChecks: [
          { label: 'silüet tahmini', any: ['gölge', 'karaltı', 'kenar çizgi', 'dış hat', 'biçim'] },
          { label: 'cılız tahmini', any: ['zayıf', 'güçsüz', 'kısık', 'belirsiz', 'duyul'] },
          { label: 'doğaçlama tahmini', any: ['hazırlıksız', 'metne dayan', 'metne bağlı', 'aklına geldiği', 'içe doğduğu', 'o an', 'spontane'] }
        ],
        rubric: [
          { id: 'r1', text: '“silüet” için doğru anlam tahmini ve metinden ipucu yazdım.', pts: 5 },
          { id: 'r2', text: '“cılız” için bağlama uygun tahmin (“kısık/zayıf/zor duyulan”) ve ipucu yazdım.', pts: 4 },
          { id: 'r3', text: '“doğaçlama” için doğru anlam tahmini ve metinden ipucu yazdım.', pts: 5 }
        ],
        modelAnswer: 'a) silüet\n• Tahmin: Bir şeyin yalnız kenar çizgileriyle beliren görüntüsü (gölge, karaltı, dış hatlarıyla görünen biçimi).\n• İpucu: Seyirciler tilkinin kulaklarını ve kuyruğunu seçebilirken gözlerini ve ağzını göremez.\n\nb) cılız\n• Tahmin: Belli belirsiz bir biçimde (zayıf, güçsüz, kısık, zor duyulan).\n• İpucu: Ön sıradaki öğrenciler bile Tuğçe’nin ilk sözünü duyamaz.\n\nc) doğaçlama\n• Tahmin: Bir metne dayanmadan içe doğduğu gibi konuşmak/oynamak (hazırlıksız, o anda aklına geldiği gibi).\n• İpucu: Kartondan ay düşünce Tuğçe, oyunun metninde yer almayan sözler söyleyerek oyunu sürdürür.',
        notes: 'Verilen cevaplar örnektir; metinle uyumlu benzer tahmin ve ipuçları da kabul edilir.'
      },
      {
        id: 'meb-1-q5',
        no: 5,
        outcomeId: 'o5',
        points: 14,
        illus: 'clouds',
        passageType: 'poem',
        passageTitle: 'Şehrin Üstünden Geçen Bulutlar',
        passage: [
          'Bakıp imreniyorum akınına\nŞehrin üstünden geçen bulutların.\nBelki gidiyorlardır yakınına\nRüyamızı kuşatan hudutların.',
          'Evler, ağaçlar, sular, ben ve bu an\nSanki bulutlarla bir, akıyoruz;\nOnların hevesine uyaraktan\nCenup ufuklarına bakıyoruz.',
          'Bir de hafif olsaydık bir rüzgârdan,\nYer alsaydık şu bulut kervanında,\nGüzel’e ve Yeni’ye doğru koşan\nBu sonrasız gidişin bir yanında;',
          'Dağlara, denizlere, ovalara\nUzansaydık yağarak iplik iplik,\nTohumları susamış tarlalara\nBahar, gölge ve yağmur götürseydik.',
          'Bakıp imreniyorum akınına\nŞehrin üstünden uçan bulutların.\nGidiyor, gidiyorlar yakınına\nRüyamızı kuşatan hudutların.'
        ],
        poemAuthor: 'Ahmet Muhip Dıranas',
        glossary: 'cenup: güney.  hudut: sınır.',
        parts: [
          { label: 'a)', text: 'Şiirde kullanılan iki farklı söz sanatını belirleyerek bu söz sanatlarının kullanıldığı mısraları yazınız.', placeholder: '1. Söz sanatı ve mısra:\n2. Farklı söz sanatı ve mısra:', rows: 4 },
          { label: 'b)', text: 'Belirlediğiniz söz sanatları, şiirin anlatımına nasıl katkı sağlamaktadır? Gerekçelendirerek açıklayınız.', placeholder: 'Her iki söz sanatının anlatıma katkısını gerekçelendiriniz...', rows: 4 }
        ],
        autoChecks: [
          { label: 'Kişileştirme tespiti', any: ['kişileştir', 'teşhis'] },
          { label: 'Benzetme tespiti', any: ['benzet', 'teşbih'] },
          { label: 'Anlatıma katkı', any: ['hayal', 'canlandır', 'tekdüze', 'hareket', 'özgürlük', 'etkili', 'hissettir', 'güçlü'] }
        ],
        rubric: [
          { id: 'r1', text: 'Birbirinden FARKLI iki söz sanatını (ör. kişileştirme ve benzetme) doğru belirledim.', pts: 4 },
          { id: 'r2', text: 'Her iki söz sanatının geçtiği mısrayı şiirden birebir yazdım.', pts: 4 },
          { id: 'r3', text: 'Kişileştirmenin ve benzetmenin anlatıma katkısını gerekçeyle açıkladım.', pts: 6 }
        ],
        modelAnswer: 'a)\n• Kişileştirme: “Onların hevesine uyaraktan” / “Güzel’e ve Yeni’ye doğru koşan” / “Tohumları susamış tarlalara”\n• Benzetme: “Yer alsaydık şu bulut kervanında” / “Evler, ağaçlar, sular, ben ve bu an / Sanki bulutlarla bir, akıyoruz” / “Uzansaydık yağarak iplik iplik”\n\nb) “Onların hevesi” ifadesindeki kişileştirme, bulutlara insan özelliği verir ve şiire hareket katar. “Bulut kervanı” benzetmesi, bulutların gökyüzündeki yolculuğunu gözümüzde canlandırır. Bu söz sanatları, anlatımı tekdüzelikten kurtarıp hayal gücünü harekete geçirerek şairin özgürlük arzusunu ve bulutlarla birlikte uzaklara gitme isteğini okura daha güçlü bir şekilde hissettirir.',
        notes: 'İki farklı mısra da olsa aynı söz sanatını iki kez yazma. Biri kişileştirme ise diğeri benzetme olmalı.'
      },
      {
        id: 'meb-1-q6',
        no: 6,
        outcomeId: 'o6',
        points: 14,
        illus: 'dilim',
        passageType: 'prose',
        passage: [
          'Millî Eğitim Bakanlığının “Eğitimde Yapay Zekâ Politika Belgesi ve Eylem Planı (2025-2029)” kapsamında öğrencilerin yanı sıra öğretmenler, veliler, gençler ve yaşam boyu öğrenmeye devam eden tüm bireylere yönelik tasarlanan Yabancı Dil Öğrenme Platformu (DİLİM), 16 Haziran’da erişime açıldı.',
          'Yabancı dil öğrenme süreçlerini dijital teknolojilerle desteklemek amacıyla geliştirilen “DİLİM”; kullanıcıların konuşma, yazma, okuma ve dinleme becerilerini geliştirmesine katkı sağlıyor.',
          'Yapay zekâ destekli değerlendirme mekanizmalarıyla kullanıcılara kişiselleştirilmiş geri bildirimler sunan platformda, bireylerin eksiklerini fark ederek kendi öğrenme hızlarına uygun şekilde ilerlemeleri amaçlanıyor.',
          'Kullanıma sunulduğu tarihten bu yana 453 bin 222 kullanıcıya ulaşan platformda, 9 milyon 909 bin 174 işlem gerçekleştirildi.',
          '(...)',
          'Ayrıca öğretim programlarıyla uyumlu soru havuzunun oluşturulması ve platformdaki yapay zekâ asistanının yeteneklerinin geliştirilmesi de Bakanlığın 2027 yılı hedefleri arasında yer alıyor.'
        ],
        passageSource: 'https://www.meb.gov.tr (Erişim Tarihi ve Saati: 23.12.2026, 13.50)',
        parts: [
          { label: 'a)', text: 'Metinde kullanılan iki ikna etme tekniğini belirleyerek bu tekniklerin kullanıldığı bölümleri yazınız.', placeholder: '1. Teknik — Metindeki ifade:\n2. Teknik — Metindeki ifade:', rows: 4 },
          { label: 'b)', text: 'Belirlediğiniz ikna etme tekniklerinin birbiriyle ilişkisini ve metnin amacına katkısını açıklayınız.', placeholder: 'Merak/güven ilişkisi ve metnin amacına katkısını yazınız...', rows: 4 }
        ],
        autoChecks: [
          { label: 'Toplumsal kanıt', any: ['toplumsal kanıt'] },
          { label: 'Otorite', any: ['otorite'] },
          { label: 'Tuzak uyarısı', forbid: ['karşılıkta bulunma', 'kıtlık'], warn: 'MEB Notu: “Kişiselleştirilmiş geri bildirim” karşılıkta bulunma, “16 Haziran” ise kıtlık (azlık) tekniği DEĞİLDİR!' },
          { label: 'İlişki / amaç bağı', any: ['güven', 'merak', 'tanıt', 'bilgilendir', 'özendir', 'deneme'] }
        ],
        rubric: [
          { id: 'r1', text: '“Toplumsal kanıt” tekniğini ve 453 bin 222 kullanıcı / 9 milyon işlem ifadesini yazdım.', pts: 4 },
          { id: 'r2', text: '“Otorite” tekniğini ve Millî Eğitim Bakanlığı bölümünü yazdım.', pts: 4 },
          { id: 'r3', text: 'İki tekniğin birbirini nasıl tamamladığını (merak + güven) açıkladım.', pts: 3 },
          { id: 'r4', text: 'Metnin amacını (bilgilendirmek, tanıtmak, kullanmaya özendirmek) ve katkısını belirttim.', pts: 3 }
        ],
        modelAnswer: 'a)\n• Toplumsal kanıt: “…453 bin 222 kullanıcıya ulaşan platformda, 9 milyon 909 bin 174 işlem gerçekleştirildi.” (İnsanların yaygın davranışlara uyma eğiliminden yararlanılmıştır.)\n• Otorite: “Millî Eğitim Bakanlığının ‘Eğitimde Yapay Zekâ Politika Belgesi ve Eylem Planı (2025-2029)’ kapsamında…” (Yetkili ve uzman kurumun güvenilirliğinden yararlanılmıştır. “…Bakanlığın 2027 yılı hedefleri arasında yer alıyor.” da kabul edilir.)\n\nb) Metin; DİLİM’i tanıtmakta ve okuru platformu kullanmaya özendirmektedir. Toplumsal kanıt, platformu çok sayıda kişinin kullandığını göstererek okurda merak uyandırır. Otorite ise platformun yetkili bir kurumun çalışması olduğunu göstererek güven oluşturur. Merak ve güven birbirini tamamlar. Böylece okurun platformu deneme isteği artar ve metin amacına ulaşır.',
        notes: 'MEB Notu: “Karşılıkta bulunma” ve “Kıtlık (azlık)” cevapları kabul edilmez!'
      },
      {
        id: 'meb-1-q7',
        no: 7,
        outcomeId: 'o7',
        points: 16,
        illus: 'library',
        passageType: 'prose',
        passage: [
          'Okulunuzun kütüphanesi öğle aralarında kapalıdır. Kitap okumayı sevdiğiniz için bu durumdan rahatsızlık duyuyor ve kütüphanenin öğle aralarında da açık olmasını istiyorsunuz. İsteğinizi okul müdürüne yazılı olarak iletmeye karar veriyorsunuz.'
        ],
        parts: [
          { label: 'a)', text: 'İsteğinizi iletmek için yazışma araçlarından birini (Dilekçe / E-posta / Sosyal medya mesajı) seçiniz ve seçiminizin nedenini yazınız.', placeholder: 'Seçiminiz ve amaca/muhataba uygun nedeni...', rows: 3 },
          { label: 'b)', text: 'Seçtiğiniz araca uygun, 3-4 cümlelik bir metin yazınız. Metninizde duygu ve düşünceleriniz ile isteğinizin gerekçesine yer veriniz. Araca uygun selam, hitap ve bitiş ifadeleri kullanınız.', placeholder: 'Seçtiğiniz yazışma aracına uygun tam metninizi buraya yazınız...', rows: 7 }
        ],
        autoChecks: [
          { label: 'Araç seçimi', any: ['dilekçe', 'e-posta', 'eposta', 'sosyal medya'] },
          { label: 'Tuzak: yetersiz neden', forbid: ['kolay olduğu için'], warn: 'MEB Notu: “Kolay olduğu için” gibi açıklanmamış nedenler yeterli değildir!' },
          { label: 'Saygılı hitap / bitiş', any: ['müdürlüğüne', 'müdürüm', 'saygılarımla', 'teşekkür ederim', 'arz ederim'] },
          { label: 'Gerekçe & istek', any: ['kütüphane', 'kitap', 'öğle'] }
        ],
        rubric: [
          { id: 'r1', text: 'Bir yazışma aracı seçip amaca/muhataba uygun mantıklı bir neden yazdım (“kolay olduğu için” değil).', pts: 3 },
          { id: 'r2', text: 'Seçtiğim aracın selam, hitap, bitiş ve biçim kurallarına uydum.', pts: 4 },
          { id: 'r3', text: 'Duygu, düşünce, istek ve gerekçemi açıkça belirttim.', pts: 4 },
          { id: 'r4', text: 'Selam/hitap/bitiş/ad dışında gövde metnini 3–4 anlamlı cümlede tuttum.', pts: 3 },
          { id: 'r5', text: 'Saygılı, anlaşılır bir dil kullandım; kısaltma ve emoji kullanmadım.', pts: 2 }
        ],
        modelAnswer: 'Örnek (E-posta seçildiyse):\nKime: Okul müdürü\nKonu: Kütüphanenin Öğle Aralarında Açılması\nSayın Müdürüm,\nMerhaba. Okul kütüphanemizin öğle aralarında kapalı olması beni üzmektedir. Kitap okumayı çok seviyorum ve öğle aralarını kitap okuyarak değerlendirmek istiyorum ancak kütüphanenin kapalı olması bu isteğimi gerçekleştirmemi engelliyor. Kütüphanemizin öğle aralarında da öğrencilerin kullanımına açılmasını istiyorum.\nSaygılarımla.\nElif Yılmaz, 7/A\n\n(Tüm 3 aracın birebir MEB örnekleri Yazma Atölyesi sayfasında mevcuttur!)',
        notes: 'Selam, hitap, bitiş ifadesi ve ad; 3–4 cümlelik yazı sınırının dışında tutulur.'
      }
    ]
  },

  // =========================================================================
  // DENEME 2 — ÖZGÜN PARALEL DENEME (Doğa, Teknoloji ve Günlük Yaşam)
  // =========================================================================
  {
    id: 'ozgun-2',
    title: '2. Prova — Özgün Paralel Deneme',
    badge: 'Özgün Set A',
    durationMin: 40,
    totalPoints: 100,
    description: 'MEB kazanım ve soru yapısına birebir paralel, tamamen yeni metinler ve şiirlerle hazırlanmış kapsamlı yazılı provası.',
    questions: [
      {
        id: 'ozgun-2-q1',
        no: 1,
        outcomeId: 'o1',
        points: 14,
        illus: 'seagrass',
        passageType: 'prose',
        passage: [
          'Deniz çayırları, sığ ve güneş ışığı alan kıyılarda yetişen, kökleri ve yaprakları bulunan çiçekli deniz bitkileridir. Bu bitkiler yalnızca balıklara barınak sağlamakla kalmaz, aynı zamanda kıyı erozyonunu önleyerek deniz ekosistemini korur.',
          'Akdeniz kıyılarında görülen deniz çayırları, örneğin kıyı balıklarının yavrularına, denizatı ve küçük kabuklulara güvenli bir saklanma alanı sunar. Bir metrekarelik deniz çayırı alanı, aynı büyüklükteki çıplak kumlu zemine göre çok daha fazla canlıya ev sahipliği yapar.',
          'Deniz araştırmaları, demir atan teknelerin bu hassas bitkilere ciddi zarar verdiğini göstermektedir. Şamandıra sistemlerinin yaygınlaştırılması ve kıyıların temiz tutulması, alınabilecek önlemler arasındadır.'
        ],
        parts: [
          { label: 'a)', text: 'Metinde kullanılan düşünceyi geliştirme yollarından ikisini belirleyerek ilgili cümleleri yazınız.', placeholder: '1. Yol ve cümlesi:\n2. Yol ve cümlesi:', rows: 4 },
          { label: 'b)', text: 'Belirlediğiniz yolların birbiriyle ilişkisini ve anlatıma katkısını açıklayınız.', placeholder: 'İlişki ve anlatıma katkıyı açıklayınız...', rows: 4 }
        ],
        autoChecks: [
          { label: 'Geçerli yollar', any: ['tanımlama', 'örneklendirme', 'karşılaştırma'] },
          { label: 'Tanık gösterme tuzağı', forbid: ['tanık gösterme'], warn: 'Dikkat: “Deniz araştırmaları...” cümlesinde kişi adı ve aktarılan söz yok, tanık gösterme değildir!' },
          { label: 'İlişki & katkı', any: ['tamamla', 'somut', 'açık', 'anlaşılır', 'etkili'] }
        ],
        rubric: [
          { id: 'r1', text: 'İki farklı düşünceyi geliştirme yolunu (tanımlama, örneklendirme, karşılaştırma) doğru belirledim.', pts: 4 },
          { id: 'r2', text: 'İlgili cümleleri metinden eksiksiz yazdım.', pts: 4 },
          { id: 'r3', text: 'İki yolun birbiriyle ilişkisini açıkladım.', pts: 3 },
          { id: 'r4', text: 'Anlatıma katkısını (somut, anlaşılır, açık, etkili) belirttim.', pts: 3 }
        ],
        modelAnswer: 'a)\n• Tanımlama: “Deniz çayırları, sığ ve güneş ışığı alan kıyılarda yetişen, kökleri ve yaprakları bulunan çiçekli deniz bitkileridir.”\n• Örneklendirme: “Akdeniz kıyılarında görülen deniz çayırları, örneğin kıyı balıklarının yavrularına, denizatı ve küçük kabuklulara güvenli bir saklanma alanı sunar.”\n• Karşılaştırma: “Bir metrekarelik deniz çayırı alanı, aynı büyüklükteki çıplak kumlu zemine göre çok daha fazla canlıya ev sahipliği yapar.”\n\nb) Tanımlama önce deniz çayırının ne olduğunu öğretir. Örneklendirme bu bitkinin kimlere yuva olduğunu somutlaştırır. Karşılaştırma ise çıplak kumlu zeminle aradaki farkı göstererek önemini pekiştirir. Yollar birbirini tamamlayarak anlatımı daha açık, somut ve etkili hâle getirir.',
        notes: 'Not: “Deniz araştırmaları...” ifadesinde isimli uzman ve doğrudan alıntı olmadığından tanık gösterme yoktur.'
      },
      {
        id: 'ozgun-2-q2',
        no: 2,
        outcomeId: 'o2',
        points: 14,
        illus: 'compost',
        passageType: 'prose',
        passage: [
          'Evlerde ortaya çıkan sebze kabukları, çay posası ve kuru yapraklar doğru koşullarda bekletildiğinde kompost adı verilen doğal bir gübreye dönüşür. Nem ve hava dengesi korunduğunda yararlı mikroorganizmalar bu organik atıkları hızla parçalar. Elde edilen kompost toprağa karıştırıldığında toprağın su tutma gücü yükselir ve bitkiler kimyasal gübreye ihtiyaç duymadan daha sağlıklı büyür. Bu yöntem hem çöp miktarını azaltır hem de doğadaki madde döngüsünü destekler.'
        ],
        parts: [
          { label: 'a)', text: 'Metnin anahtar kelimelerinden dördünü yazınız.', placeholder: '4 anahtar kelime/kavram yazınız...', rows: 2 },
          { label: 'b)', text: 'Yazdığınız anahtar kelimelerin metnin içeriğiyle ilişkisini açıklayınız.', placeholder: 'Seçtiğiniz 4 kelimenin hepsini kullanarak metinle bağını açıklayınız...', rows: 4 }
        ],
        autoChecks: [
          { label: 'Güçlü kavramlar', any: ['kompost', 'organik atık', 'doğal gübre', 'gübre', 'toprak', 'mikroorganizma', 'madde döngü', 'çöp'] },
          { label: 'İlişki kurma', any: ['ilişki', 'konu', 'içerik', 'yansıt', 'süreç', 'açıkla'] }
        ],
        rubric: [
          { id: 'r1', text: 'Metni temsil eden dört güçlü anahtar kelime/söz grubu seçtim.', pts: 6 },
          { id: 'r2', text: 'Seçtiğim dört kelimenin dördünü de “b” açıklamasında kullandım.', pts: 4 },
          { id: 'r3', text: 'Her kelimenin metnin konusu ve süreciyle bağlantısını açıkladım.', pts: 4 }
        ],
        modelAnswer: 'a) kompost, organik atık, toprak, madde döngüsü (veya doğal gübre, mikroorganizma, çöp miktarı).\n\nb) Metin, evsel atıklardan kompost üretiminin doğaya yararlarını anlatır. “kompost” doğrudan konunun merkezindedir. “organik atık”, kompostun ham maddesini; “toprak”, elde edilen gübrenin kullanım alanını; “madde döngüsü” ise bu sürecin doğa açısından önemini gösterir. Bu nedenle dört kavram metnin içeriğini eksiksiz yansıtır.'
      },
      {
        id: 'ozgun-2-q3',
        no: 3,
        outcomeId: 'o3',
        points: 14,
        illus: 'watch',
        passageType: 'prose',
        passageTitle: 'Tamir Edilmeyen Saat',
        passage: [
          'Büyük alışveriş merkezindeki ışıklı vitrinler herkesi hızlı alışverişe çağırıyordu. Kerem’in de telefonundaki bildirimler hiç susmuyor, saatinin her tıkı bir sonraki görevini hatırlatıyordu. Bir akşam yağmurdan kaçarken arka sokaktaki küçük saatçi dükkânına sığındı. Kemal Usta, tezgâhtaki eski duvar saatinin çarklarını büyüteçle inceliyordu ama saati henüz kurmamıştı. “Neden çalıştırmıyorsunuz?” diye sordu Kerem. Usta gülümseyerek, “Bazen zamanı kovalamayı bırakıp sessizliği dinlemek gerekir.” dedi. Kerem o akşam eve dönerken telefonunu sessize aldı ve yağmur damlalarının sesini dinleyerek ağır ağır yürüdü.'
        ],
        parts: [
          { label: 'a)', text: 'Kerem’in telefonunu sessize alıp ağır ağır yürümesi, iç dünyasında nasıl bir değişime işaret etmektedir? Metinden kanıtlarla destekleyiniz.', placeholder: 'Değişimi ve metindeki kanıtları yazınız...', rows: 4 },
          { label: 'b)', text: 'Işıklı alışveriş merkezi ile küçük saatçi dükkânının temsil ettiği özellikleri karşılaştırarak metnin ana fikrini yazınız.', placeholder: 'Karşılaştırma ve evrensel ana fikir...', rows: 4 }
        ],
        autoChecks: [
          { label: 'İç dünya değişimi', any: ['yavaşla', 'telaş', 'dingin', 'huzur', 'farkındalık', 'zaman', 'an'] },
          { label: 'Metinden kanıt', any: ['telefon', 'sessiz', 'yağmur', 'ağır ağır', 'dinle'] },
          { label: 'Karşıtlık', any: ['alışveriş', 'dükkân', 'tüketim', 'hız', 'sakin', 'gelenek', 'sade'] }
        ],
        rubric: [
          { id: 'r1', text: 'Kerem’in telaşlı hayat tarzından uzaklaşıp anı yaşamaya yöneldiğini yorumladım.', pts: 4 },
          { id: 'r2', text: 'Telefonunu sessize alması ve yağmuru dinleyerek yürümesini kanıt gösterdim.', pts: 3 },
          { id: 'r3', text: 'Işıklı AVM (hız/tüketim/gürültü) ile küçük dükkânı (sadelik/dinginlik/sabır) karşılaştırdım.', pts: 4 },
          { id: 'r4', text: 'Evrensel bir ana fikir cümlesi yazdım.', pts: 3 }
        ],
        modelAnswer: 'a) Kerem’in sürekli bildirimlere yetişmeye çalışan telaşlı hâlinden çıkıp telefonunu sessize alması, dış baskıları bir kenara bırakarak iç huzur aradığını gösterir. Yağmur damlalarını dinleyerek ağır ağır yürümesi ise artık anın tadını çıkarmaya ve çevresini fark etmeye başladığının kanıtıdır.\n\nb) Işıklı alışveriş merkezi; hızı, gürültüyü ve tüketim telaşını temsil ederken küçük saatçi dükkânı sabrı, sadeliği ve dinginliği simgeler. Ana fikir: “İnsan, sürekli koşuşturmayı bırakıp yavaşladığında hayatın gerçek huzurunu ve küçük ayrıntıların değerini fark eder.”'
      },
      {
        id: 'ozgun-2-q4',
        no: 4,
        outcomeId: 'o4',
        points: 14,
        illus: 'bookstore',
        passageType: 'prose',
        passageTitle: 'Kırtasiye Vitrini',
        passage: [
          'Yeni okul döneminin ilk haftasında kırtasiyenin önünde büyük bir <mark class="kw-underline">izdiham</mark> oluştu. Yüzlerce öğrenci ve veli aynı anda içeri girmeye çalıştığı için kapıdan geçmek neredeyse imkânsızdı.',
          'İçeride defter seçen Eda, yanlışlıkla yanındaki raftan bir kalemliği düşürdü. Kalemler yere saçılınca yüzü kızardı, çok <mark class="kw-underline">mahcup</mark> oldu ve başını öne eğip hemen kalemleri toplamaya başladı.',
          'Kırtasiyeci amca ona gülümsedi ve defter raflarının yanında sergilediği yeni setleri gösterdi. “Bu defterlerde eski Anadolu motifleri ile modern çizgileri <mark class="kw-underline">harmanladık</mark>; ikisini tek bir tasarımda birleştirdik.” dedi.'
        ],
        parts: [
          { label: 'a) izdiham — Anlam tahmini & ipucu', text: 'Tahmininizi ve metinden yararlandığınız ipucunu yazınız.', placeholder: 'Tahmin: ...\nMetinden ipucu: ...', rows: 3 },
          { label: 'b) mahcup — Anlam tahmini & ipucu', text: 'Tahmininizi ve metinden yararlandığınız ipucunu yazınız.', placeholder: 'Tahmin: ...\nMetinden ipucu: ...', rows: 3 },
          { label: 'c) harmanladık — Anlam tahmini & ipucu', text: 'Tahmininizi ve metinden yararlandığınız ipucunu yazınız.', placeholder: 'Tahmin: ...\nMetinden ipucu: ...', rows: 3 }
        ],
        autoChecks: [
          { label: 'izdiham tahmini', any: ['kalabalık', 'yığılma', 'sıkış', 'itiş'] },
          { label: 'mahcup tahmini', any: ['utan', 'çekin', 'sıkıl'] },
          { label: 'harmanladık tahmini', any: ['birleştir', 'karıştır', 'kaynaş', 'bir araya'] }
        ],
        rubric: [
          { id: 'r1', text: '“izdiham” anlam tahmini + ipucunu doğru yazdım.', pts: 5 },
          { id: 'r2', text: '“mahcup” anlam tahmini + ipucunu doğru yazdım.', pts: 4 },
          { id: 'r3', text: '“harmanladık” anlam tahmini + ipucunu doğru yazdım.', pts: 5 }
        ],
        modelAnswer: 'a) izdiham — Tahmin: Aşırı kalabalıktan doğan yığılma, sıkışıklık. İpucu: Yüzlerce öğrenci ve velinin aynı anda içeri girmeye çalışması ve kapıdan geçmenin imkânsızlaşması.\n\nb) mahcup — Tahmin: Utanmış, çekinmiş, sıkılmış. İpucu: Kalemleri düşürünce Eda’nın yüzünün kızarması ve başını öne eğmesi.\n\nc) harmanladık — Tahmin: İki farklı unsuru uyumlu biçimde birleştirdik, kaynaştırdık. İpucu: “...ikisini tek bir tasarımda birleştirdik.” cümlesi.'
      },
      {
        id: 'ozgun-2-q5',
        no: 5,
        outcomeId: 'o5',
        points: 14,
        illus: 'wind',
        passageType: 'poem',
        passageTitle: 'Rüzgârın Defteri',
        passage: [
          'Sabah rüzgârı çaldı penceremin camını,\nEski bir dost gibi selamladı sokağı.\nYapraklar ince birer mektup gibi süzüldü,\nUykulu çatılar yavaşça gerinip uyandı.',
          'Bir çınar dalı eğilip fısıldadı bana:\n“Yaz bu mavi sabahı unutma defterine!”\nDünyalar sığdı o an küçük kalbimin içine,\nGökyüzü gülümsedi yürürken güneşle.'
        ],
        poemAuthor: 'Özgün çalışma şiiri',
        parts: [
          { label: 'a)', text: 'Şiirde kullanılan iki farklı söz sanatını belirleyip ilgili mısraları yazınız.', placeholder: '1. Farklı sanat ve mısra:\n2. Farklı sanat ve mısra:', rows: 4 },
          { label: 'b)', text: 'Bu söz sanatlarının şiirin anlatımına katkısını gerekçelendirerek açıklayınız.', placeholder: 'Anlatıma katkıyı gerekçelendiriniz...', rows: 4 }
        ],
        autoChecks: [
          { label: 'Söz sanatları', any: ['kişileştir', 'benzet', 'konuştur', 'abartma', 'teşhis', 'teşbih', 'intak', 'mübalağa'] },
          { label: 'Katkı gerekçesi', any: ['canlandır', 'hayal', 'duygu', 'etkili', 'sıcak', 'tekdüze'] }
        ],
        rubric: [
          { id: 'r1', text: 'Birbirinden FARKLI iki söz sanatını doğru tespit ettim (ör. kişileştirme/benzetme/konuşturma/abartma).', pts: 4 },
          { id: 'r2', text: 'İlgili mısraları şiirden eksiksiz yazdım.', pts: 4 },
          { id: 'r3', text: 'Sanatların okurun hayal dünyasına ve şiirin duygusuna katkısını gerekçelendirdim.', pts: 6 }
        ],
        modelAnswer: 'a)\n• Kişileştirme: “Uykulu çatılar yavaşça gerinip uyandı.” / “Gökyüzü gülümsedi yürürken güneşle.”\n• Benzetme: “Yapraklar ince birer mektup gibi süzüldü,” / “Eski bir dost gibi selamladı sokağı.”\n• (Alternatifler) Konuşturma: “Bir çınar dalı eğilip fısıldadı bana: ‘Yaz bu mavi sabahı unutma defterine!’” | Abartma: “Dünyalar sığdı o an küçük kalbimin içine,”\n\nb) Kişileştirme çatılara ve gökyüzüne insan özellikleri yükleyerek sabahı canlı ve sıcak bir tabloya dönüştürür. Benzetme ise yaprakların düşüşünü mektuba benzeterek görüntüyü zihnimizde somutlaştırır. Böylece şiirin anlatımı tekdüzelikten kurtulur ve okurda neşeli bir sabah hissi uyandırır.'
      },
      {
        id: 'ozgun-2-q6',
        no: 6,
        outcomeId: 'o6',
        points: 14,
        illus: 'bicycle',
        passageType: 'prose',
        passage: [
          'Türkiye Sağlıklı Şehirler Birliği ve İl Millî Eğitim Müdürlüğünün desteğiyle hayata geçirilen “Pedal Kenti” güvenli bisiklet yolu ağı, geçen yıl 140 bin öğrenci ve veli tarafından düzenli olarak kullanıldı.',
          'Trafikte beklemek hem zaman kaybettirir hem yorgunluk yaratır; oysa bisikletle ulaşım hem zaman kazandırır hem zindelik verir. Uygulamada yer alan akıllı harita özelliği ise kullanıcıların en güvenli rotaları anında görmesini sağlıyor. Ayrıca 10 Nisan tarihinde yeni mahalle bağlantıları da ulaşıma açıldı.',
          'Uzmanların denetiminde hazırlanan bu ağ, şehir içi ulaşımı daha sağlıklı ve çevre dostu hâle getirmeyi amaçlıyor.'
        ],
        parts: [
          { label: 'a)', text: 'Metinde kullanılan iki ikna etme tekniğini ve metindeki ifadelerini yazınız.', placeholder: '1. Teknik — İfade:\n2. Teknik — İfade:', rows: 4 },
          { label: 'b)', text: 'Bu iki tekniğin birbiriyle ilişkisini ve metnin amacına katkısını açıklayınız.', placeholder: 'İki tekniğin birlikte oluşturduğu etkiyi yazınız...', rows: 4 }
        ],
        autoChecks: [
          { label: 'Geçerli teknikler', any: ['otorite', 'toplumsal kanıt', 'karşıtlık', 'zıtlık'] },
          { label: 'Tuzak uyarısı', forbid: ['kıtlık', 'karşılıkta bulunma'], warn: 'Dikkat: “10 Nisan’da açıldı” kıtlık, “akıllı harita özelliği” karşılıkta bulunma DEĞİLDİR!' },
          { label: 'Amaç ve etki', any: ['güven', 'merak', 'özendir', 'teşvik', 'tanıt', 'cazip'] }
        ],
        rubric: [
          { id: 'r1', text: 'Metinde bulunan iki tekniği (otorite, toplumsal kanıt veya karşıtlık/zıtlık) doğru belirledim.', pts: 4 },
          { id: 'r2', text: 'Her teknik için metindeki birebir ifadeyi alıntıladım.', pts: 4 },
          { id: 'r3', text: 'Tekniklerin birbiriyle ilişkisini açıkladım.', pts: 3 },
          { id: 'r4', text: 'Metnin amacına (tanıtmak/bisiklet kullanımına özendirmek) katkısını belirttim.', pts: 3 }
        ],
        modelAnswer: 'a) (Aşağıdakilerden herhangi ikisi kabul edilir)\n• Otorite: “Türkiye Sağlıklı Şehirler Birliği ve İl Millî Eğitim Müdürlüğünün desteğiyle...”\n• Toplumsal kanıt: “...geçen yıl 140 bin öğrenci ve veli tarafından düzenli olarak kullanıldı.”\n• Karşıtlık (Zıtlık): “Trafikte beklemek hem zaman kaybettirir hem yorgunluk yaratır; oysa bisikletle ulaşım hem zaman kazandırır hem zindelik verir.”\n\nb) Otorite tekniği projenin güvenilir ve denetimli olduğunu gösterirken toplumsal kanıt yaygınlığı ortaya koyarak merak uyandırır; karşıtlık ise bisikleti trafikte beklemeye göre çok daha cazip hâle getirir. Teknikler birbirini tamamlayarak okuru bisiklet yollarını kullanmaya özendirir.'
      },
      {
        id: 'ozgun-2-q7',
        no: 7,
        outcomeId: 'o7',
        points: 16,
        illus: 'bench',
        passageType: 'prose',
        passage: [
          'Okul bahçenizde güneşli günlerde oturabileceğiniz gölgelik alan ve bank sayısı yetersizdir. Teneffüslerde dinlenmekte zorlanıyorsunuz. Okul müdürüne bu konuda yazılı bir istek iletmeye karar veriyorsunuz.'
        ],
        parts: [
          { label: 'a)', text: 'Dilekçe, E-posta veya Sosyal medya mesajı araçlarından birini seçiniz ve nedenini yazınız.', placeholder: 'Seçiminiz ve mantıklı gerekçesi...', rows: 3 },
          { label: 'b)', text: 'Seçtiğiniz araca uygun, selam/hitap/bitiş ifadeleri içeren 3–4 cümlelik metninizi yazınız.', placeholder: 'Metninizi buraya yazınız...', rows: 7 }
        ],
        autoChecks: [
          { label: 'Araç seçimi', any: ['dilekçe', 'e-posta', 'eposta', 'sosyal medya'] },
          { label: 'Hitap / bitiş', any: ['müdürlüğüne', 'müdürüm', 'saygılarımla', 'teşekkür ederim', 'arz ederim'] },
          { label: 'Konu & gerekçe', any: ['bank', 'gölgelik', 'güneş', 'teneffüs', 'dinlen'] }
        ],
        rubric: [
          { id: 'r1', text: 'Mantıklı ve amaca dayalı bir araç seçim nedeni yazdım.', pts: 3 },
          { id: 'r2', text: 'Araca uygun selam/hitap/bitiş ve biçim kurallarını uyguladım.', pts: 4 },
          { id: 'r3', text: 'Duygu/düşünce, istek ve gerekçeyi açıkça belirttim.', pts: 4 },
          { id: 'r4', text: 'Gövde metninde tam 3–4 anlamlı cümle kullandım.', pts: 3 },
          { id: 'r5', text: 'Saygılı dil kullandım; kısaltma ve emoji eklemedim.', pts: 2 }
        ],
        modelAnswer: 'Örnek (Dilekçe seçildiyse):\nT.C.\nCUMHURİYET ORTAOKULU MÜDÜRLÜĞÜNE\nİZMİR\nOkulunuzun 7/C sınıfında öğrenim gören 312 numaralı öğrenciyim. Teneffüslerde bahçedeki banklar yetersiz kaldığı ve gölgelik alan bulunmadığı için sıcak günlerde dinlenmekte zorlanıyoruz. Bahçemize yeni banklar ve gölgelik bir alan eklenmesini talep ediyorum.\nGereğinin yapılmasını saygılarımla arz ederim.'
      }
    ]
  },

  // =========================================================================
  // DENEME 3 — ÖZGÜN PARALEL DENEME (Kültür, Bilim ve Sanat)
  // =========================================================================
  {
    id: 'ozgun-3',
    title: '3. Prova — Özgün Paralel Deneme',
    badge: 'Özgün Set B',
    durationMin: 40,
    totalPoints: 100,
    description: 'Ebru sanatı, mikroplastikler, mektuplar ve özgün bir sonbahar şiiriyle sınava tam hâkimiyet kazandıran 3. tam yazılı provası.',
    questions: [
      {
        id: 'ozgun-3-q1',
        no: 1,
        outcomeId: 'o1',
        points: 14,
        illus: 'ebru',
        passageType: 'prose',
        passage: [
          'Ebru; yoğunlaştırılmış su üzerine özel boyaların serpilmesi ve oluşan desenlerin kâğıda aktarılması esasına dayanan geleneksel bir kâğıt süsleme sanatıdır. Bu sanatta fırçalar genellikle at kılından ve gül dalından yapılır.',
          'Geleneksel desenlerden örneğin battal, taraklı, gelgit ve lale motifleri yüzyıllardır sanatçılar tarafından uygulanmaktadır. Dijital çizimler her defasında birebir kopyalanabilirken ebru teknesinde ortaya çıkan her kâğıt birbirinden farklı ve benzersizdir.',
          'Ebru sanatçısı Mustafa Düzgünman, bir konuşmasında “Su, sabrın ve ahengin en zarif aynasıdır.” diyerek bu sanatın ruhunu özetlemiştir.'
        ],
        parts: [
          { label: 'a)', text: 'Metinde kullanılan düşünceyi geliştirme yollarından ikisini belirleyerek ilgili cümleleri yazınız.', placeholder: '1. Yol ve cümlesi:\n2. Yol ve cümlesi:', rows: 4 },
          { label: 'b)', text: 'Seçtiğiniz yolların birbiriyle ilişkisini ve anlatıma katkısını açıklayınız.', placeholder: 'İlişki ve anlatıma katkı...', rows: 4 }
        ],
        autoChecks: [
          { label: 'Geçerli yollar', any: ['tanımlama', 'örneklendirme', 'karşılaştırma', 'tanık gösterme'] },
          { label: 'İlişki & katkı', any: ['somut', 'güven', 'tamamla', 'açık', 'anlaşılır', 'etkili', 'inandır'] }
        ],
        rubric: [
          { id: 'r1', text: 'İki farklı düşünceyi geliştirme yolunu doğru belirledim (burada gerçek bir tanık gösterme de var!).', pts: 4 },
          { id: 'r2', text: 'İlgili cümleleri metinden eksiksiz yazdım.', pts: 4 },
          { id: 'r3', text: 'İki yolun birbiriyle ilişkisini açıkladım.', pts: 3 },
          { id: 'r4', text: 'Anlatıma katkısını net biçimde belirttim.', pts: 3 }
        ],
        modelAnswer: 'a)\n• Tanımlama: “Ebru; yoğunlaştırılmış su üzerine özel boyaların serpilmesi ve oluşan desenlerin kâğıda aktarılması esasına dayanan geleneksel bir kâğıt süsleme sanatıdır.”\n• Tanık gösterme: “Ebru sanatçısı Mustafa Düzgünman, bir konuşmasında ‘Su, sabrın ve ahengin en zarif aynasıdır.’ diyerek bu sanatın ruhunu özetlemiştir.”\n• (Diğer geçerliler: Örneklendirme — battal, taraklı, gelgit ve lale motifleri; Karşılaştırma — dijital çizimler ↔ ebru.)\n\nb) Bu metinde kişi adı ve doğrudan söz olduğu için gerçekten tanık gösterme vardır! Tanımlama ebrunun ne olduğunu öğretirken tanık gösterme usta bir sanatçının sözüyle anlatımı inandırıcı ve etkileyici kılar. Örneklendirme ve karşılaştırma ise kavramı zihinde somutlaştırır.',
        notes: 'Karşılaştır: Deneme 1 ve 2’de kişi adı yoktu; bu metinde ise hem “Mustafa Düzgünman” adı hem tırnak içi sözü var — bu gerçek tanık göstermedir!'
      },
      {
        id: 'ozgun-3-q2',
        no: 2,
        outcomeId: 'o2',
        points: 14,
        illus: 'water',
        passageType: 'prose',
        passage: [
          'Zamanla güneş ışığı ve dalgaların etkisiyle parçalanan plastik çöpler, gözle görülemeyecek kadar küçük mikroplastiklere dönüşür. Bu minik parçacıklar deniz ve göl sularına karışarak balıklar ve diğer su canlıları tarafından yutulabilir. Mikroplastiklerin besin zinciri yoluyla diğer canlılara taşınması, ekosistem sağlığını ciddi biçimde riske atar. Tek kullanımlık plastikleri azaltmak bu kirliliği önlemenin en etkili adımıdır.'
        ],
        parts: [
          { label: 'a)', text: 'Metnin anahtar kelimelerinden dördünü yazınız.', placeholder: '4 anahtar kelime yazınız...', rows: 2 },
          { label: 'b)', text: 'Yazdığınız anahtar kelimelerin metnin içeriğiyle ilişkisini açıklayınız.', placeholder: 'Seçtiğiniz 4 kelimenin hepsini kullanarak metinle bağını açıklayınız...', rows: 4 }
        ],
        autoChecks: [
          { label: 'Güçlü kavramlar', any: ['mikroplastik', 'plastik', 'su canlı', 'besin zinciri', 'kirlilik', 'ekosistem', 'balık'] },
          { label: 'İlişki kurma', any: ['ilişki', 'konu', 'içerik', 'yansıt', 'etki', 'sorun'] }
        ],
        rubric: [
          { id: 'r1', text: 'Metnin özünü taşıyan 4 anahtar kelime yazdım.', pts: 6 },
          { id: 'r2', text: 'Dört kelimenin dördünü de “b” açıklamasında kullandım.', pts: 4 },
          { id: 'r3', text: 'Her kelimenin metindeki sorun ve süreçle bağlantısını açıkladım.', pts: 4 }
        ],
        modelAnswer: 'a) mikroplastik, su canlıları, besin zinciri, kirlilik (veya plastik, ekosistem sağlığı).\n\nb) Metin, plastik kirliliğinin mikroplastiklere dönüşerek doğaya verdiği zararı anlatır. “mikroplastik” ana sorunu, “su canlıları” doğrudan etkilenen grubu, “besin zinciri” zararın nasıl yayıldığını ve “kirlilik” önlenmesi gereken temel tehdidi özetler.'
      },
      {
        id: 'ozgun-3-q3',
        no: 3,
        outcomeId: 'o3',
        points: 14,
        illus: 'letters',
        passageType: 'prose',
        passageTitle: 'Tavan Arasındaki Mektuplar',
        passage: [
          'Zeynep her sorununu birkaç saniyede kısa mesajla çözmeye alışmıştı; beklemek ona göre zaman kaybıydı. Tavan arasını toplarken dedesinin gençliğinde babaannesine yazdığı bir kutu mektup buldu. Bazı mektupların ulaşması haftalar sürmüştü ama sararmış kâğıtlarda tek bir acele çizgi bile yoktu. Zeynep bir mektubu okuyunca gözleri doldu; o akşam telefonundan kısacık yazmak yerine oturup şehir dışındaki arkadaşına uzun bir mektup yazmaya başladı.'
        ],
        parts: [
          { label: 'a)', text: 'Zeynep’in telefonla mesaj atmak yerine uzun bir mektup yazmaya başlaması nasıl bir değişime işaret eder? Kanıtlarla açıklayınız.', placeholder: 'Değişimi ve metindeki kanıtları yazınız...', rows: 4 },
          { label: 'b)', text: 'Kısa anlık mesajlar ile eski mektupların temsil ettiği özellikleri karşılaştırarak metnin ana fikrini yazınız.', placeholder: 'Karşılaştırma ve ana fikir...', rows: 4 }
        ],
        autoChecks: [
          { label: 'Değişim yorumu', any: ['sabır', 'özen', 'duygu', 'bağ', 'emek', 'değer', 'fark et'] },
          { label: 'Metinden kanıt', any: ['gözleri dol', 'oturup', 'arkadaş', 'uzun bir mektup', 'sararmış'] },
          { label: 'Karşıtlık', any: ['kısa mesaj', 'hız', 'mektup', 'sabır', 'derin', 'kalıcı'] }
        ],
        rubric: [
          { id: 'r1', text: 'Zeynep’in hıza dayalı iletişimden özenli ve duygulu iletişime geçtiğini yorumladım.', pts: 4 },
          { id: 'r2', text: 'Gözlerinin dolmasını ve uzun mektup yazmasını kanıt olarak gösterdim.', pts: 3 },
          { id: 'r3', text: 'Kısa mesaj (hız/yüzeysellik) ile mektubu (sabır/özen/kalıcılık) karşılaştırdım.', pts: 4 },
          { id: 'r4', text: 'Evrensel bir ana fikir cümlesi yazdım.', pts: 3 }
        ],
        modelAnswer: 'a) Önceden beklemeyi zaman kaybı sayan Zeynep’in, mektubu okuyunca gözlerinin dolması ve uzun bir mektup yazmaya başlaması; onun iletişimin hızından çok duygusal derinliğine ve emeğine değer vermeye başladığını gösterir.\n\nb) Kısa mesajlar hızı ve anlık tüketimi temsil ederken eski mektuplar sabrı, özeni ve kalıcı bağları simgeler. Ana fikir: “Özenle ve sabırla kurulan iletişim, insan ilişkilerine hızdan çok daha kalıcı bir anlam kazandırır.”'
      },
      {
        id: 'ozgun-3-q4',
        no: 4,
        outcomeId: 'o4',
        points: 14,
        illus: 'lighthouse',
        passageType: 'prose',
        passageTitle: 'Kayıkhanedeki Fener',
        passage: [
          'Sahile inen uzun yolu yürümek istemeyen çocuklar, çam ağaçlarının arasından geçen <mark class="kw-underline">kestirme</mark> bir patika seçti ve böylece limana on dakika daha erken ulaştılar.',
          'Fırtınalı günlerin aksine o akşam koy öylesine <mark class="kw-underline">dingin</mark> görünüyordu ki deniz yüzeyi cam gibi pürüzsüz ve sessizdi.',
          'Kayıkhanenin duvarındaki pirinç pusulayı gösteren yaşlı balıkçı, “Bu pusula babamdan bana kalan en kıymetli <mark class="kw-underline">yadigâr</mark>; kırk yıldır hatırasını yaşatmak için onu gözüm gibi saklıyorum.” dedi.'
        ],
        parts: [
          { label: 'a) kestirme — Anlam tahmini & ipucu', text: 'Tahmininizi ve metinden yararlandığınız ipucunu yazınız.', placeholder: 'Tahmin: ...\nMetinden ipucu: ...', rows: 3 },
          { label: 'b) dingin — Anlam tahmini & ipucu', text: 'Tahmininizi ve metinden yararlandığınız ipucunu yazınız.', placeholder: 'Tahmin: ...\nMetinden ipucu: ...', rows: 3 },
          { label: 'c) yadigâr — Anlam tahmini & ipucu', text: 'Tahmininizi ve metinden yararlandığınız ipucunu yazınız.', placeholder: 'Tahmin: ...\nMetinden ipucu: ...', rows: 3 }
        ],
        autoChecks: [
          { label: 'kestirme tahmini', any: ['kısa yol', 'en kısa', 'çabuk', 'daha kısa'] },
          { label: 'dingin tahmini', any: ['sakin', 'durgun', 'sessiz', 'kıpırtısız', 'huzurlu'] },
          { label: 'yadigâr tahmini', any: ['hatıra', 'emanet', 'anı', 'geçmiş'] }
        ],
        rubric: [
          { id: 'r1', text: '“kestirme” tahmini ve ipucunu doğru yazdım.', pts: 5 },
          { id: 'r2', text: '“dingin” tahmini ve ipucunu doğru yazdım.', pts: 4 },
          { id: 'r3', text: '“yadigâr” tahmini ve ipucunu doğru yazdım.', pts: 5 }
        ],
        modelAnswer: 'a) kestirme — Tahmin: Hedefe daha çabuk ulaştıran kısa yol. İpucu: Uzun yolu yürümek istememeleri ve limana on dakika erken ulaşmaları.\n\nb) dingin — Tahmin: Sakin, durgun, sessiz. İpucu: Fırtınalı günlerle zıtlık ve “cam gibi pürüzsüz ve sessiz” ifadesi.\n\nc) yadigâr — Tahmin: Sevilen birinden ya da geçmişten kalan kıymetli hatıra eşya. İpucu: “babamdan bana kalan”, “kırk yıldır hatırasını yaşatmak için saklıyorum”.'
      },
      {
        id: 'ozgun-3-q5',
        no: 5,
        outcomeId: 'o5',
        points: 14,
        illus: 'train',
        passageType: 'poem',
        passageTitle: 'Sonbahar Treni',
        passage: [
          'Altın bir nehir gibi uzanıyor raylar,\nTepelerin ardına saklanmış eski bahar.\nAkşamüstü vagonlar yorgun birer ses gibi\nHem gülerek giderler hem sessizce ağlarlar.',
          'İstasyonun ışığı göz kırpar yolculara,\nBiletler birer kuş gibi konar avuçlara.\nDüşünceli bulutlar eşlik eder bizlere,\nÇizerek beyaz izler serin dağ doruklarına.'
        ],
        poemAuthor: 'Özgün çalışma şiiri',
        parts: [
          { label: 'a)', text: 'Şiirde kullanılan iki farklı söz sanatını belirleyip mısralarını yazınız.', placeholder: '1. Söz sanatı ve mısra:\n2. Farklı söz sanatı ve mısra:', rows: 4 },
          { label: 'b)', text: 'Söz sanatlarının şiirin anlatımına katkısını gerekçelendiriniz.', placeholder: 'Anlatıma katkıyı açıklayınız...', rows: 4 }
        ],
        autoChecks: [
          { label: 'Farklı söz sanatları', any: ['benzet', 'kişileştir', 'tezat', 'karşıtlık', 'teşbih', 'teşhis'] },
          { label: 'Katkı gerekçesi', any: ['canlandır', 'hayal', 'duygu', 'zıt', 'etkili', 'tekdüze'] }
        ],
        rubric: [
          { id: 'r1', text: 'Birbirinden FARKLI iki söz sanatı belirledim (benzetme / kişileştirme / karşıtlık).', pts: 4 },
          { id: 'r2', text: 'Doğru mısraları şiirden aktardım.', pts: 4 },
          { id: 'r3', text: 'Katkıyı gerekçelendirerek açıkladım.', pts: 6 }
        ],
        modelAnswer: 'a)\n• Benzetme: “Altın bir nehir gibi uzanıyor raylar,” / “Biletler birer kuş gibi konar avuçlara.”\n• Kişileştirme: “İstasyonun ışığı göz kırpar yolculara,” / “Düşünceli bulutlar eşlik eder bizlere,”\n• Karşıtlık (Tezat): “Hem gülerek giderler hem sessizce ağlarlar.”\n\nb) “Altın bir nehir gibi” benzetmesi rayların akşam güneşi altındaki parıltısını gözümüzde canlandırır. “Göz kırpar” ve “düşünceli bulutlar” kişileştirmeleri doğaya ve nesnelere canlılık katar. “Gülerek” ve “ağlarlar” karşıtlığı ise yolculuğun hem umut hem hüzün taşıyan duygusunu güçlü kılar.'
      },
      {
        id: 'ozgun-3-q6',
        no: 6,
        outcomeId: 'o6',
        points: 14,
        illus: 'science',
        passageType: 'prose',
        passage: [
          'TÜBİTAK ve Üniversitelerarası Bilim Kurulunun danışmanlığında düzenlenen “Genç Bilim Şenliği”, geçen yıl 68 ilden 215 bin öğrenciyi bir araya getirdi.',
          'Siz değerli gençlerimizin merakına ve emeğine gerçekten inandığımız için bu programı özenle hazırladık. Şenliğe katılan her okula, deneylerde kullanılmak üzere ücretsiz bir başlangıç gözlem seti hediye edilerek bilimsel merakın desteklenmesi hedefleniyor.',
          'Bu yılki atölyelerde son 40 takım kontenjanı kalmıştır; başvurular 15 Mayıs saat 17.00’de sona erecektir.'
        ],
        parts: [
          { label: 'a)', text: 'Metinde kullanılan ikna etme tekniklerinden ikisini belirleyerek ilgili bölümleri yazınız.', placeholder: '1. Teknik — İfade:\n2. Teknik — İfade:', rows: 4 },
          { label: 'b)', text: 'Seçtiğiniz iki tekniğin birbiriyle ilişkisini ve metnin amacına katkısını açıklayınız.', placeholder: 'Tekniklerin birbirini nasıl tamamladığını yazınız...', rows: 4 }
        ],
        autoChecks: [
          { label: 'Geçerli teknikler', any: ['otorite', 'toplumsal kanıt', 'kıtlık', 'azlık', 'karşılıkta bulunma', 'sevgi', 'hoşlanma'] },
          { label: 'Amaç ve etki', any: ['güven', 'merak', 'acele', 'katıl', 'özendir', 'teşvik', 'bilim', 'bağ'] }
        ],
        rubric: [
          { id: 'r1', text: 'Metinde yer alan iki tekniği (otorite, toplumsal kanıt, sevgi, karşılıkta bulunma veya kıtlık) doğru belirledim.', pts: 4 },
          { id: 'r2', text: 'Her teknik için metindeki birebir ifadeyi alıntıladım.', pts: 4 },
          { id: 'r3', text: 'İki tekniğin birbirini nasıl tamamladığını açıkladım.', pts: 3 },
          { id: 'r4', text: 'Metnin amacına (şenliği tanıtmak ve katılımı artırmak) katkısını yazdım.', pts: 3 }
        ],
        modelAnswer: 'a) (Aşağıdakilerden herhangi ikisi doğru kabul edilir)\n• Otorite: “TÜBİTAK ve Üniversitelerarası Bilim Kurulunun danışmanlığında...”\n• Toplumsal kanıt: “...geçen yıl 68 ilden 215 bin öğrenciyi bir araya getirdi.”\n• Sevgi (hoşlanma): “Siz değerli gençlerimizin merakına ve emeğine gerçekten inandığımız için...”\n• Karşılıkta bulunma: “...ücretsiz bir başlangıç gözlem seti hediye edilerek...” (Gerçek bir hediye/jest!)\n• Kıtlık (azlık): “...son 40 takım kontenjanı kalmıştır; başvurular 15 Mayıs saat 17.00’de sona erecektir.” (Gerçek bir sınırlama!)\n\nb) Örneğin sevgi (hoşlanma) okurla duygusal bağ kurarken otorite etkinliğin güvenilirliğini kanıtlar; kıtlık ise kontenjan bitmeden harekete geçme duygusu oluşturur. Böylece okurun şenliğe başvurma isteği artar.',
        notes: 'Farkı gör: Bu metinde hem gerçek bir “hediye” (karşılıkta bulunma), hem “son kontenjan ve son tarih” (kıtlık) hem de “değerli gençlerimize inandığımız için” (sevgi/hoşlanma) örneği vardır.'
      },
      {
        id: 'ozgun-3-q7',
        no: 7,
        outcomeId: 'o7',
        points: 16,
        illus: 'recycle',
        passageType: 'prose',
        passage: [
          'Sınıflarınızda kâğıt, plastik ve pil için ayrı geri dönüşüm kutuları bulunmadığından tüm atıklar aynı çöpe atılıyor. Çevre bilincini önemsediğiniz için bu durumdan rahatsızlık duyuyorsunuz. Okul müdürüne sınıflara ayrıştırma kutusu konulması isteğinizi yazılı olarak iletin.'
        ],
        parts: [
          { label: 'a)', text: 'Dilekçe, E-posta veya Sosyal medya mesajı araçlarından birini seçiniz ve nedenini yazınız.', placeholder: 'Seçiminiz ve amaca uygun nedeni...', rows: 3 },
          { label: 'b)', text: 'Seçtiğiniz araca uygun 3–4 cümlelik metninizi yazınız.', placeholder: 'Metninizi yazınız...', rows: 7 }
        ],
        autoChecks: [
          { label: 'Araç seçimi', any: ['dilekçe', 'e-posta', 'eposta', 'sosyal medya'] },
          { label: 'Hitap / bitiş', any: ['müdürlüğüne', 'müdürüm', 'saygılarımla', 'teşekkür ederim', 'arz ederim'] },
          { label: 'Konu & gerekçe', any: ['geri dönüşüm', 'kutu', 'atık', 'çevre', 'kâğıt', 'plastik'] }
        ],
        rubric: [
          { id: 'r1', text: 'Uygun bir araç seçimi ve mantıklı gerekçe yazdım.', pts: 3 },
          { id: 'r2', text: 'Aracın selam/hitap/bitiş kurallarına uydum.', pts: 4 },
          { id: 'r3', text: 'Duygu, istek ve çevre gerekçesini açıkça belirttim.', pts: 4 },
          { id: 'r4', text: 'Gövde metnini 3–4 cümlede tuttum.', pts: 3 },
          { id: 'r5', text: 'Saygılı dil kullandım; kısaltma ve emoji yok.', pts: 2 }
        ],
        modelAnswer: 'Örnek (E-posta):\nKime: Okul müdürü\nKonu: Sınıflara Geri Dönüşüm Kutuları Hakkında\nSayın Müdürüm,\nMerhaba. Çevre temizliğini ve geri dönüşümü çok önemsiyorum. Sınıflarımızda kâğıt, plastik ve pil için ayrı kutular olmadığı için kullanılabilir atıklar çöpe karışmaktadır. Her sınıfa ayrıştırma kutuları konulmasını rica ediyorum.\nSaygılarımla.\nZeynep Kaya, 7/B'
      }
    ]
  },

  // =========================================================================
  // DENEME 4 — ÖZGÜN PARALEL DENEME (Spor, Sağlık, Çevre ve Yardımlaşma)
  // =========================================================================
  {
    id: 'ozgun-4',
    title: '4. Prova — Final Genel Deneme',
    badge: 'Özgün Set C',
    durationMin: 40,
    totalPoints: 100,
    description: 'Yazılı öncesi son hız ve özgüven provası! Tüm 7 kazanımın en seçkin soru kalıplarını içeren final denemesi.',
    questions: [
      {
        id: 'ozgun-4-q1',
        no: 1,
        outcomeId: 'o1',
        points: 14,
        illus: 'sleep',
        passageType: 'prose',
        passage: [
          'Uyku; beynin gün boyu öğrendiği bilgileri düzenlediği, vücudun kendini onardığı temel bir biyolojik ihtiyaçtır. Yeterli uyku alan ortaokul öğrencileri, geç saatlere kadar ekran başında kalan akranlarına göre derste çok daha kolay odaklanır.',
          'Düzenli uyku alışkanlığını desteklemek için örneğin odanın serin ve karanlık tutulması, yatmadan bir saat önce telefon ve tabletin kapatılması gibi basit adımlar atılabilir.',
          'Sağlık araştırmalarında düzenli 8–9 saat uyuyan öğrencilerin hafıza testlerinde %30 daha yüksek başarı gösterdiği gözlemlenmiştir.'
        ],
        parts: [
          { label: 'a)', text: 'Metinde kullanılan düşünceyi geliştirme yollarından ikisini belirleyerek ilgili cümleleri yazınız.', placeholder: '1. Yol ve cümlesi:\n2. Yol ve cümlesi:', rows: 4 },
          { label: 'b)', text: 'Seçtiğiniz yolların birbiriyle ilişkisini ve anlatıma katkısını açıklayınız.', placeholder: 'İlişki ve anlatıma katkı...', rows: 4 }
        ],
        autoChecks: [
          { label: 'Geçerli yollar', any: ['tanımlama', 'karşılaştırma', 'örneklendirme', 'sayısal'] },
          { label: 'Tanık gösterme tuzağı', forbid: ['tanık gösterme'], warn: 'Dikkat: İsimli bir uzman sözü yok; “%30” sayısal veridir, tanık gösterme değildir!' },
          { label: 'İlişki & katkı', any: ['somut', 'tamamla', 'destek', 'anlaşılır', 'inandır', 'açık'] }
        ],
        rubric: [
          { id: 'r1', text: 'İki farklı düşünceyi geliştirme yolunu doğru seçtim (tanımlama, karşılaştırma, örneklendirme, sayısal veri).', pts: 4 },
          { id: 'r2', text: 'İlgili cümleleri metinden eksiksiz yazdım.', pts: 4 },
          { id: 'r3', text: 'Yolların birbiriyle ilişkisini açıkladım.', pts: 3 },
          { id: 'r4', text: 'Anlatıma katkısını belirttim.', pts: 3 }
        ],
        modelAnswer: 'a)\n• Tanımlama: “Uyku; beynin gün boyu öğrendiği bilgileri düzenlediği, vücudun kendini onardığı temel bir biyolojik ihtiyaçtır.”\n• Sayısal verilerden yararlanma: “Sağlık araştırmalarında düzenli 8–9 saat uyuyan öğrencilerin hafıza testlerinde %30 daha yüksek başarı gösterdiği gözlemlenmiştir.”\n• (Diğer geçerliler: Karşılaştırma ve Örneklendirme.)\n\nb) Tanımlama uykunun işlevini öğretir; sayısal veriler ise bu yararı ölçülebilir bir oranla (%30) kanıtlayarak anlatımı daha inandırıcı, somut ve ikna edici hâle getirir.'
      },
      {
        id: 'ozgun-4-q2',
        no: 2,
        outcomeId: 'o2',
        points: 14,
        illus: 'sound',
        passageType: 'prose',
        passage: [
          'Büyük kentlerde trafik yoğunluğu, inşaat makineleri ve yüksek sesli reklam duyuruları gürültü kirliliğine yol açar. Uzun süre yüksek desibelli sese maruz kalmak insanlarda dikkat dağınıklığına, uyku bozukluğuna ve yorgunluğa neden olabilir. Sessiz park alanlarının artırılması ve araçlarda gereksiz korna kullanımının önlenmesi, kent yaşamındaki stresi belirgin biçimde azaltabilir.'
        ],
        parts: [
          { label: 'a)', text: 'Metnin anahtar kelimelerinden dördünü yazınız.', placeholder: '4 anahtar kelime yazınız...', rows: 2 },
          { label: 'b)', text: 'Yazdığınız anahtar kelimelerin metnin içeriğiyle ilişkisini açıklayınız.', placeholder: 'Dört kelimenin tamamını kullanarak metinle bağını açıklayınız...', rows: 4 }
        ],
        autoChecks: [
          { label: 'Güçlü kavramlar', any: ['gürültü', 'trafik', 'desibel', 'dikkat', 'uyku', 'kent', 'stres', 'park', 'korna'] },
          { label: 'İlişki kurma', any: ['ilişki', 'konu', 'içerik', 'yansıt', 'neden', 'çözüm'] }
        ],
        rubric: [
          { id: 'r1', text: 'Metne özgü dört anahtar kelime/kavram seçtim.', pts: 6 },
          { id: 'r2', text: 'Dört kelimenin hepsini açıklamada kullandım.', pts: 4 },
          { id: 'r3', text: 'Kelimelerin konu, neden ve sonuçla bağlantısını açıkladım.', pts: 4 }
        ],
        modelAnswer: 'a) gürültü kirliliği, trafik, dikkat dağınıklığı, uyku bozukluğu (veya stres, kent yaşamı, park alanları).\n\nb) Metin, şehirlerdeki gürültünün insan sağlığına etkilerini ve çözüm önerilerini anlatır. “gürültü kirliliği” ana konuyu, “trafik” başlıca nedeni, “dikkat dağınıklığı” ve “uyku bozukluğu” ise olumsuz sonuçları özetler.'
      },
      {
        id: 'ozgun-4-q3',
        no: 3,
        outcomeId: 'o3',
        points: 14,
        illus: 'birdhouse',
        passageType: 'prose',
        passageTitle: 'Kuş Evi',
        passage: [
          'Mert ve Arda boş tahtalardan kuş evi yapmaya karar verdiler. Arda bir saatte çivileri eğri büğrü çakıp boyayı aceleyle sürdü ve hemen oyun oynamaya gitti. Mert ise tahtaların kenarlarını zımparaladı, çatının yağmur geçirmemesi için ek parça yerleştirdi; işi iki gün sürdü ama pes etmedi. İlk bahar fırtınası dindiğinde aceleyle yapılan evin çatısı açılmıştı, Mert’in yaptığı evde ise iki serçe huzurla ötüyordu.'
        ],
        parts: [
          { label: 'a)', text: 'Mert’in iki gün boyunca pes etmeyip özenle çalışması onun karakteri ve hayata bakışı hakkında ne gösterir? Kanıtlarla açıklayınız.', placeholder: 'Yorum ve metinden kanıtlar...', rows: 4 },
          { label: 'b)', text: 'İki kuş evini ve yapılış süreçlerini karşılaştırarak metnin ana fikrini yazınız.', placeholder: 'Karşılaştırma ve evrensel ana fikir...', rows: 4 }
        ],
        autoChecks: [
          { label: 'Karakter yorumu', any: ['sabır', 'sorumluluk', 'özen', 'azim', 'kararlı', 'emek'] },
          { label: 'Metinden kanıt', any: ['zımpara', 'ek parça', 'iki gün', 'pes et', 'yağmur', 'serçe'] },
          { label: 'Ana fikir', any: ['kalıcı', 'acele', 'sabır', 'emek', 'sağlam', 'özen'] }
        ],
        rubric: [
          { id: 'r1', text: 'Mert’in sabırlı, sorumlu ve özenli tutumunu yorumladım.', pts: 4 },
          { id: 'r2', text: 'Zımparalaması, çatıya ek parça koyması ve iki gün pes etmemesini kanıt gösterdim.', pts: 3 },
          { id: 'r3', text: 'Acele yapılan ev ile özenle yapılan evi sonuçlarıyla karşılaştırdım.', pts: 4 },
          { id: 'r4', text: 'Özel isim içermeyen evrensel ana fikir yazdım.', pts: 3 }
        ],
        modelAnswer: 'a) Mert’in tahtaları zımparalaması, yağmura karşı ek parça eklemesi ve iki gün boyunca pes etmemesi; onun işini ciddiye alan, sabırlı, sorumluluk sahibi ve başkasının (kuşların) güvenliğini düşünen biri olduğunu gösterir.\n\nb) Aceleyle yapılan kuş evi özensizliği ve geçiciliği temsil ederken Mert’in yaptığı ev sabır, emek ve sağlamlığı simgeler. Ana fikir: “Sabır ve özenle yapılan işler zorluklara dayanır ve kalıcı sonuçlar verir.”'
      },
      {
        id: 'ozgun-4-q4',
        no: 4,
        outcomeId: 'o4',
        points: 14,
        illus: 'bakery',
        passageType: 'prose',
        passageTitle: 'Kar Yağarken Fırında',
        passage: [
          'Takımın son saniyede yenilmesine rağmen kaptan sahadan çıkarken yüzünde <mark class="kw-underline">buruk</mark> bir gülümseme vardı; hem üzgündü hem de arkadaşlarının mücadelesiyle gurur duyuyordu.',
          'Fırıncı Hasan Amca gerçekten çok <mark class="kw-underline">cömert</mark> bir insandı; soğuk havalarda yoldan geçen çocuklara hiçbir ücret almadan sıcak simit dağıtırdı.',
          'Dışarıda rüzgârla karışan kar tanelerinin cama vuruşu ve içerideki ney sesi öylesine <mark class="kw-underline">ahenkli</mark> bir bütün oluşturdu ki tüm sesler birbiriyle kusursuz bir uyum içindeydi.'
        ],
        parts: [
          { label: 'a) buruk — Anlam tahmini & ipucu', text: 'Tahmininizi ve metinden ipucunuzu yazınız.', placeholder: 'Tahmin: ...\nMetinden ipucu: ...', rows: 3 },
          { label: 'b) cömert — Anlam tahmini & ipucu', text: 'Tahmininizi ve metinden ipucunuzu yazınız.', placeholder: 'Tahmin: ...\nMetinden ipucu: ...', rows: 3 },
          { label: 'c) ahenkli — Anlam tahmini & ipucu', text: 'Tahmininizi ve metinden ipucunuzu yazınız.', placeholder: 'Tahmin: ...\nMetinden ipucu: ...', rows: 3 }
        ],
        autoChecks: [
          { label: 'buruk tahmini', any: ['hüzün', 'üzgün', 'acı', 'kırık', 'eksik'] },
          { label: 'cömert tahmini', any: ['eli açık', 'paylaş', 'yardımsever', 'vermekten çekin', 'bonkör'] },
          { label: 'ahenkli tahmini', any: ['uyum', 'düzen', 'denge', 'melodi'] }
        ],
        rubric: [
          { id: 'r1', text: '“buruk” tahmini ve ipucunu doğru yazdım.', pts: 5 },
          { id: 'r2', text: '“cömert” tahmini ve ipucunu doğru yazdım.', pts: 4 },
          { id: 'r3', text: '“ahenkli” tahmini ve ipucunu doğru yazdım.', pts: 5 }
        ],
        modelAnswer: 'a) buruk — Tahmin: İçinde hüzün ve kırgınlık barındıran, tam sevinçli olmayan. İpucu: “hem üzgündü hem de gurur duyuyordu.”\n\nb) cömert — Tahmin: Eli açık, paylaşmayı seven. İpucu: Çocuklara hiçbir ücret almadan sıcak simit dağıtması.\n\nc) ahenkli — Tahmin: Birbiriyle uyumlu, kulağa hoş gelen. İpucu: “...tüm sesler birbiriyle kusursuz bir uyum içindeydi.”'
      },
      {
        id: 'ozgun-4-q5',
        no: 5,
        outcomeId: 'o5',
        points: 14,
        illus: 'lighthouse',
        passageType: 'poem',
        passageTitle: 'Deniz Fenerinin Nöbeti',
        passage: [
          'Karanlık kayalarda uyanık bir göz gibi,\nNöbet tutar fenerimiz yorulmadan gece boyu.\nDalgalar öfkeyle döver taş duvarları,\nBir nefeslik rüzgâr devirir koskoca dağları.',
          'Gümüş bir iz çizer gemilerin yoluna,\nYıldızlar gülümser mavi suyun koynuna.'
        ],
        poemAuthor: 'Özgün çalışma şiiri',
        parts: [
          { label: 'a)', text: 'Şiirde kullanılan iki farklı söz sanatını belirleyip mısralarını yazınız.', placeholder: '1. Söz sanatı ve mısra:\n2. Farklı söz sanatı ve mısra:', rows: 4 },
          { label: 'b)', text: 'Belirlediğiniz söz sanatlarının şiirin anlatımına katkısını gerekçelendiriniz.', placeholder: 'Katkıyı gerekçelendiriniz...', rows: 4 }
        ],
        autoChecks: [
          { label: 'Farklı sanatlar', any: ['benzet', 'kişileştir', 'abartma', 'teşbih', 'teşhis', 'mübalağa'] },
          { label: 'Katkı gerekçesi', any: ['canlandır', 'hayal', 'güç', 'duygu', 'etkili', 'gerilim', 'büyük'] }
        ],
        rubric: [
          { id: 'r1', text: 'Birbirinden FARKLI iki söz sanatı seçtim.', pts: 4 },
          { id: 'r2', text: 'İlgili mısraları doğru yazdım.', pts: 4 },
          { id: 'r3', text: 'Her iki sanatın anlatıma katkısını gerekçelendirdim.', pts: 6 }
        ],
        modelAnswer: 'a)\n• Benzetme: “Karanlık kayalarda uyanık bir göz gibi,” (fener → uyanık göz)\n• Kişileştirme: “Dalgalar öfkeyle döver taş duvarları,” / “Yıldızlar gülümser mavi suyun koynuna.”\n• Abartma: “Bir nefeslik rüzgâr devirir koskoca dağları.”\n\nb) Benzetme, fenerin görevini (çevreyi sürekli kollama) gözümüzde somutlaştırır. Kişileştirme dalgalara öfke duygusu vererek fırtınayı canlı kılar. Abartma ise rüzgârın şiddetini çarpıcı biçimde hissettirir.'
      },
      {
        id: 'ozgun-4-q6',
        no: 6,
        outcomeId: 'o6',
        points: 14,
        illus: 'books',
        passageType: 'prose',
        passage: [
          'Kültür ve Turizm Bakanlığı onaylı “Kitap Kumbarası” kampanyası, altı ay içinde 92 bin okura ulaştı ve köy okullarına 180 bin kitap gönderildi.',
          'Geçen dönem kitap paylaşımına destek sözü veren okurlarımızı aynı dayanışma çizgisinde buluşmaya bekliyoruz. Gelin siz de uzun saatler yerine haftada yalnızca bir gününüzün on dakikasını ayırın; biz de kalan düzenleme işini üstlenelim.',
          'Kampanyaya bağış yapan her öğrenciye, okuma kulübünün dijital dergisine üç aylık ücretsiz üyelik armağan ediliyor. Ayrıca bu dönem yalnızca son 12 okulun kitaplığı tamamlanmak üzere olduğundan destek başvuruları cuma günü kapanıyor.'
        ],
        parts: [
          { label: 'a)', text: 'Metinde kullanılan iki ikna etme tekniğini ve metindeki ifadelerini yazınız.', placeholder: '1. Teknik — İfade:\n2. Teknik — İfade:', rows: 4 },
          { label: 'b)', text: 'Bu tekniklerin birbiriyle ilişkisini ve metnin amacına katkısını açıklayınız.', placeholder: 'Tekniklerin birbirini tamamlama biçimini ve metnin amacını yazınız...', rows: 4 }
        ],
        autoChecks: [
          { label: 'Geçerli teknikler', any: ['otorite', 'toplumsal kanıt', 'karşılıkta bulunma', 'kıtlık', 'azlık', 'tutarlılık', 'uzlaşma'] },
          { label: 'Amaç ve etki', any: ['güven', 'merak', 'katıl', 'bağış', 'acele', 'destek', 'özendir', 'ortak'] }
        ],
        rubric: [
          { id: 'r1', text: 'Metinde bulunan iki tekniği (otorite, toplumsal kanıt, tutarlılık, uzlaşma, karşılıkta bulunma veya kıtlık) doğru seçtim.', pts: 4 },
          { id: 'r2', text: 'İlgili alıntıları metinden birebir yazdım.', pts: 4 },
          { id: 'r3', text: 'Tekniklerin birbiriyle ilişkisini açıkladım.', pts: 3 },
          { id: 'r4', text: 'Metnin amacına (bağışa/katılıma özendirmek) katkısını yazdım.', pts: 3 }
        ],
        modelAnswer: 'a) (Herhangi ikisi kabul edilir)\n• Otorite: “Kültür ve Turizm Bakanlığı onaylı...”\n• Toplumsal kanıt: “...92 bin okura ulaştı ve köy okullarına 180 bin kitap gönderildi.”\n• Tutarlılık: “Geçen dönem kitap paylaşımına destek sözü veren okurlarımızı aynı dayanışma çizgisinde buluşmaya bekliyoruz.”\n• Uzlaşma: “...haftada yalnızca bir gününüzün on dakikasını ayırın; biz de kalan düzenleme işini üstlenelim.”\n• Karşılıkta bulunma: “...üç aylık ücretsiz üyelik armağan ediliyor.”\n• Kıtlık (azlık): “...yalnızca son 12 okulun kitaplığı... başvurular cuma günü kapanıyor.”\n\nb) Toplumsal kanıt ve otorite kampanyaya duyulan güveni ve ilgiyi artırır; tutarlılık önceki sözü hatırlatır, uzlaşma ortak bir kolaylık sunar, karşılıkta bulunma ve kıtlık ise okuru hemen destek vermeye yönlendirir. Böylece metin okuru kampanyaya katılmaya özendirme amacına ulaşır.'
      },
      {
        id: 'ozgun-4-q7',
        no: 7,
        outcomeId: 'o7',
        points: 16,
        illus: 'basketball',
        passageType: 'prose',
        passage: [
          'Okulunuzun basketbol sahası ders dışı kulüp saatlerinde kilitli tutuluyor. Spor yapmayı sevdiğiniz için bu durumdan rahatsızsınız ve sahanın öğretmen gözetiminde açık tutulmasını istiyorsunuz. İsteğinizi okul müdürüne yazılı olarak iletin.'
        ],
        parts: [
          { label: 'a)', text: 'Dilekçe, E-posta veya Sosyal medya mesajı araçlarından birini seçiniz ve nedenini yazınız.', placeholder: 'Seçiminiz ve mantıklı gerekçesi...', rows: 3 },
          { label: 'b)', text: 'Seçtiğiniz araca uygun 3–4 cümlelik metninizi yazınız.', placeholder: 'Metninizi yazınız...', rows: 7 }
        ],
        autoChecks: [
          { label: 'Araç seçimi', any: ['dilekçe', 'e-posta', 'eposta', 'sosyal medya'] },
          { label: 'Hitap / bitiş', any: ['müdürlüğüne', 'müdürüm', 'saygılarımla', 'teşekkür ederim', 'arz ederim'] },
          { label: 'Konu & gerekçe', any: ['saha', 'basketbol', 'spor', 'kulüp', 'gözetim'] }
        ],
        rubric: [
          { id: 'r1', text: 'Mantıklı bir yazışma aracı seçimi ve gerekçesi yazdım.', pts: 3 },
          { id: 'r2', text: 'Selam/hitap/bitiş kurallarına uydum.', pts: 4 },
          { id: 'r3', text: 'Duygu, istek ve gerekçeyi açıkça yazdım.', pts: 4 },
          { id: 'r4', text: 'Gövdede 3–4 anlamlı cümle kullandım.', pts: 3 },
          { id: 'r5', text: 'Saygılı dil; kısaltma ve emoji yok.', pts: 2 }
        ],
        modelAnswer: 'Örnek (Sosyal medya mesajı):\nMerhaba Sayın Müdürüm,\nArkadaşlarımla spor yapmayı çok seviyoruz. Basketbol sahası kulüp saatlerinde kapalı olduğu için düzenli egzersiz yapamıyor ve buna üzülüyoruz. Sahanın öğretmen gözetiminde kullanıma açılmasını sağlayabilir misiniz?\nTeşekkür ederim.\nEfe, 7/D'
      }
    ]
  }
];

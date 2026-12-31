// 45 Flashcard + 42 Süreli Mini Quiz sorusu

export const FLASHCARDS = [
  // Düşünceyi Geliştirme Yolları
  { id: 'fc-1', outcomeId: 'o1', category: 'Düşünceyi Geliştirme', front: 'Tanımlama nedir?', back: '“Bu nedir?” sorusuna yanıt veren, bir kavramın temel özelliklerini açıklayan cümlelerdir.', example: '“Işık kirliliği; ışığın yanlış ve uygunsuz biçimde kullanılmasıdır.”' },
  { id: 'fc-2', outcomeId: 'o1', category: 'Düşünceyi Geliştirme', front: 'Örneklendirme nasıl anlaşılır?', back: 'Genel bir düşünceyi somutlaştırmak için örnekler sayılır. “Örneğin” sözcüğü şart değildir.', example: '“Reklam panoları, dış cephe ışıkları ve sokak lambaları kuşları şaşırtır.”' },
  { id: 'fc-3', outcomeId: 'o1', category: 'Düşünceyi Geliştirme', front: 'Karşılaştırmanın ipuçları nelerdir?', back: '“daha, en, göre, -ken, oysa, kıyasla” gibi sözcüklerle iki unsur benzerlik veya fark yönünden kıyaslanır.', example: '“Kırsal bölgelerde yön bulmak şehirlerden daha kolaydır.”' },
  { id: 'fc-4', outcomeId: 'o1', category: 'Düşünceyi Geliştirme', front: 'Tanık göstermenin 2 şartı nedir?', back: '1) Adı verilen uzman/tanınmış bir kişi, 2) O kişiden doğrudan aktarılan (tırnak içi) söz.', example: '“Dr. Selin Kaya: ‘Gece gökyüzü kuşların pusulasıdır.’ der.”' },
  { id: 'fc-5', outcomeId: 'o1', category: 'Düşünceyi Geliştirme', front: '“Bilim insanlarının araştırmaları...” neden tanık gösterme DEĞİLDİR?', back: 'Çünkü adı verilen belirli bir kişi ve o kişiden aktarılmış doğrudan bir söz yoktur.', example: 'MEB çözüm anahtarının en kritik tuzaklarından biri!' },
  { id: 'fc-6', outcomeId: 'o1', category: 'Düşünceyi Geliştirme', front: 'Sayısal verilerden yararlanma nedir?', back: 'İddiayı istatistik, yüzde, ölçüm ve araştırmaya dayalı sayılarla inandırıcı kılmaktır.', example: '“Geri dönüşüm oranı son yılda %18 yükseldi.”' },
  { id: 'fc-7', outcomeId: 'o1', category: 'Düşünceyi Geliştirme', front: 'Tanımlama + örneklendirme ilişkisi nasıl açıklanır?', back: 'Tanımlama kavramın ne olduğunu öğretir; örneklendirme çevreden somut örneklerle tanımı netleştirir.', example: 'Sonuç: Anlatım daha açık, anlaşılır ve etkili olur.' },

  // Anahtar Kelimeler
  { id: 'fc-8', outcomeId: 'o2', category: 'Anahtar Kelime', front: 'Anahtar kelime nedir?', back: 'Metnin konusunu, sürecini ve temel mesajını taşıyan, tek başına bile metni çağrıştıran kritik sözcük/söz gruplarıdır.', example: 'Arı metninde: “arı, çiçek tozu, çoğalma, canlı çeşitliliği”.' },
  { id: 'fc-9', outcomeId: 'o2', category: 'Anahtar Kelime', front: 'Hangi kelimeler anahtar kelime OLMAZ?', back: '“önemli, durum, olay, çok, bazı, oldukça, olarak” gibi genel ve her metinde geçebilen sözcükler.', example: 'Bu kelimeler metnin konusunu ayırt edemez.' },
  { id: 'fc-10', outcomeId: 'o2', category: 'Anahtar Kelime', front: 'Anahtar kelime sorusunun “b” şıkkı nasıl yazılır?', back: '“a”da yazdığın 4 kelimenin DÖRDÜNÜ DE açıklamada geçirerek her birinin metnin konusuyla bağlantısını açıkla.', example: '“‘Çiçek tozu’ arıların bitkilere nasıl yardım ettiğini gösterir.”' },
  { id: 'fc-11', outcomeId: 'o2', category: 'Anahtar Kelime', front: 'Sadece en çok tekrarlanan kelime mi anahtar olur?', back: 'Hayır! Az geçse bile metnin sonucunu veya önemini özetleyen kavramlar (“canlı çeşitliliği” gibi) güçlü anahtar sözlerdir.', example: 'Bağlam ve anlam yükü tekrardan daha belirleyicidir.' },
  { id: 'fc-12', outcomeId: 'o2', category: 'Anahtar Kelime', front: 'Anahtar kelime bulma kısa taktiği?', back: 'Metne tek cümlelik başlık koy; o başlığın çekirdek isimlerini ve süreç kavramlarını seç.', example: '“Arıların doğadaki çoğalmaya katkısı” → arı, çiçek tozu, döllenme, doğa.' },

  // Derin Anlam / Çıkarım
  { id: 'fc-13', outcomeId: 'o3', category: 'Derin Anlam', front: 'Yüzey anlam ile derin anlam farkı?', back: 'Yüzey anlam “Ne oldu?” sorusudur; derin anlam semboller ve eylemler üzerinden “Neyi simgeliyor / ne mesaj veriyor?” sorusudur.', example: 'Otobüse binmemesi (yüzey) → rutine uyanış ve değişim (derin).' },
  { id: 'fc-14', outcomeId: 'o3', category: 'Derin Anlam', front: '“Kanıtlarla destekleyiniz” ne ister?', back: 'Yorumunu destekleyen en az 2 somut davranışı, nesneyi ya da ifadeyi doğrudan metinden göstermeni ister.', example: '“Saatine baktığı hâlde binmemesi” ve “çiçeğe uzun uzun gülümsemesi”.' },
  { id: 'fc-15', outcomeId: 'o3', category: 'Derin Anlam', front: 'İyi bir ana fikir cümlesinin 2 şartı?', back: '1) Evrensel olmalı (karakterin özel adı geçmemeli), 2) Hayatla ilgili genel bir yargı/mesaj sunmalı.', example: '“İnsan, küçük güzellikleri fark ederek tekdüzelikten özgürleşebilir.”' },
  { id: 'fc-16', outcomeId: 'o3', category: 'Derin Anlam', front: '“Karahindiba” metinde neyi simgeliyordu?', back: 'Beton çatlağından çıktığı için imkânsızlıklara rağmen yaşama tutunmayı, direnci ve doğal güzelliği.', example: 'Büyük şehir ise hız, telaş, tekdüzelik ve yabancılaşmayı simgeler.' },
  { id: 'fc-17', outcomeId: 'o3', category: 'Derin Anlam', front: 'Dönüm noktası nasıl bulunur?', back: 'Karakterin alışılagelmiş davranışının (“her sabah aynı...”) ilk kez kırıldığı (“ta ki...”, “ilk defa...”) ana bak.', example: 'Metindeki asıl değişim tam bu cümlede gizlidir.' },

  // Bağlamdan Kelime Tahmini
  { id: 'fc-18', outcomeId: 'o4', category: 'Bağlam ve Söz Varlığı', front: '“silüet” kelimesinin bağlam anlamı?', back: 'Bir şeyin yalnız kenar çizgileriyle beliren görüntüsü; gölge, karaltı.', example: 'İpucu: “Kulaklarını ve kuyruğunu seçebiliyor, gözlerini göremiyordu.”' },
  { id: 'fc-19', outcomeId: 'o4', category: 'Bağlam ve Söz Varlığı', front: '“cılız” (ses için) bağlam anlamı?', back: 'Zayıf, güçsüz, kısık, zor duyulan, belli belirsiz.', example: 'İpucu: “Ön sıradaki öğrenciler bile ne dediğini duyamadı.”' },
  { id: 'fc-20', outcomeId: 'o4', category: 'Bağlam ve Söz Varlığı', front: '“doğaçlama” bağlam anlamı?', back: 'Bir metne bağlı kalmadan, hazırlıksız, içe doğduğu gibi konuşmak veya oynamak.', example: 'İpucu: “Bu sözler oyunun metninde yoktu.”' },
  { id: 'fc-21', outcomeId: 'o4', category: 'Bağlam ve Söz Varlığı', front: 'Bağlamdan tahmin sorusunda 2 zorunlu alan?', back: '1) Kelimenin anlamına ilişkin tahminin, 2) Metinden yararlandığın somut ipucu.', example: 'Yalnız tahmin yazıp ipucunu boş bırakırsan puan kırılır.' },
  { id: 'fc-22', outcomeId: 'o4', category: 'Bağlam ve Söz Varlığı', front: 'Kelime tahmini kontrol testi nedir?', back: 'Bulduğun anlamı altı çizili kelimenin yerine koy ve cümleyi yeniden oku; doğal akıyorsa tahminin güçlüdür.', example: '“Sesi öyle kısık çıktı ki duyamadılar.” → Tam uyuyor!' },
  { id: 'fc-23', outcomeId: 'o4', category: 'Bağlam ve Söz Varlığı', front: '“izdiham” nedir?', back: 'Aşırı kalabalıktan kaynaklanan sıkışma, yığılma ve itiş kakış.', example: '“Girişte yüzlerce kişi yığılınca adım atacak yer kalmadı.”' },
  { id: 'fc-24', outcomeId: 'o4', category: 'Bağlam ve Söz Varlığı', front: '“dingin” nedir?', back: 'Sakin, durgun, kıpırtısız ve huzurlu.', example: '“Fırtına dindi; deniz cam gibi dinginleşti.”' },
  { id: 'fc-25', outcomeId: 'o4', category: 'Bağlam ve Söz Varlığı', front: '“metanet” nedir?', back: 'Zorluk ve tehlike karşısında dayanıklı kalabilme, soğukkanlılık.', example: '“Herkes paniklerken o sakinliğini koruyup metanet gösterdi.”' },

  // Söz Sanatları
  { id: 'fc-26', outcomeId: 'o5', category: 'Söz Sanatları', front: 'Kişileştirme (Teşhis) nedir?', back: 'İnsana özgü duygu, düşünce veya davranışların insan dışındaki varlıklara aktarılmasıdır.', example: '“Tohumları susamış tarlalara”, “Onların hevesine uyaraktan”.' },
  { id: 'fc-27', outcomeId: 'o5', category: 'Söz Sanatları', front: 'Benzetme (Teşbih) nedir?', back: 'İki varlık/durum arasında ortak özellik üzerinden ilgi kurmaktır. Edatlı ya da edatsız olabilir.', example: '“bulut kervanı”, “yağarak iplik iplik”, “Sanki bulutlarla bir”.' },
  { id: 'fc-28', outcomeId: 'o5', category: 'Söz Sanatları', front: 'Abartma (Mübalağa) nedir?', back: 'Bir durumu, duyguyu veya özelliği olduğundan çok daha büyük ya da küçük göstermektir.', example: '“Gözyaşlarım sel oldu.”, “Bir of çeksem dağlar yıkılır.”' },
  { id: 'fc-29', outcomeId: 'o5', category: 'Söz Sanatları', front: 'Konuşturma (İntak) nedir?', back: 'İnsan dışındaki bir varlığın doğrudan konuşturulmasıdır. İçinde her zaman kişileştirme de vardır.', example: '“Fidan: ‘Bana güneş verin!’ dedi.”' },
  { id: 'fc-30', outcomeId: 'o5', category: 'Söz Sanatları', front: 'Karşıtlık (Tezat) nedir?', back: 'Zıt anlamlı duygu, kavram veya durumların aynı dizede bir arada kullanılmasıdır.', example: '“Karanlıkta parlayan umut.”, “Gülerken ağladım.”' },
  { id: 'fc-31', outcomeId: 'o5', category: 'Söz Sanatları', front: '“bulut kervanı” neden benzetmedir?', back: '“gibi” edatı olmasa bile bulutlar art arda dizilip ilerlemeleri bakımından kervana benzetilmiştir.', example: 'Edat olmadan kurulan benzetmelere dikkat!' },
  { id: 'fc-32', outcomeId: 'o5', category: 'Söz Sanatları', front: 'Söz sanatlarının anlatıma katkısı nasıl yazılır?', back: 'Anlatımı tekdüzelikten kurtardığını, hayal gücünü harekete geçirdiğini ve duyguyu somut/etkili kıldığını gerekçelendir.', example: 'Yalnızca “şiiri güzelleştirmiş” demek yeterli değildir.' },

  // İkna Etme Teknikleri
  { id: 'fc-33', outcomeId: 'o6', category: 'İkna Teknikleri', front: 'Toplumsal kanıt tekniği nedir?', back: 'Çok sayıda kişinin bir şeyi kullandığını/tercih ettiğini sayısal verilerle göstererek okurda merak ve uyma isteği oluşturmaktır.', example: '“453 bin 222 kullanıcıya ulaşan platform...”' },
  { id: 'fc-34', outcomeId: 'o6', category: 'İkna Teknikleri', front: 'Otorite tekniği nedir?', back: 'Yetkili kurum, bakanlık, üniversite veya uzman adına yaslanarak okurda güven oluşturmaktır.', example: '“Millî Eğitim Bakanlığının Politika Belgesi kapsamında...”' },
  { id: 'fc-35', outcomeId: 'o6', category: 'İkna Teknikleri', front: 'Karşılıkta bulunma tekniği nedir?', back: 'Okura önce karşılık beklenir biçimde bir iyilik, hediye ya da ücretsiz ayrıcalık sunmaktır.', example: '“Ürünün sıradan özelliği buna örnek OLMAZ!”' },
  { id: 'fc-36', outcomeId: 'o6', category: 'İkna Teknikleri', front: 'Kıtlık (azlık) tekniği nedir?', back: 'Sürenin biteceğini veya sayının sınırlı olduğunu vurgulayarak okuru acele ettirmektir.', example: '“Son 20 kontenjan; cuma günü kapanıyor!”' },
  { id: 'fc-37', outcomeId: 'o6', category: 'İkna Teknikleri', front: '“16 Haziran’da erişime açıldı” kıtlık mıdır?', back: 'Hayır! MEB uyarısına göre bu yalnızca açılış tarihidir; süre sınırı veya azlık bildirmez.', example: 'Açılış tarihini son başvuru tarihiyle karıştırma.' },
  { id: 'fc-38', outcomeId: 'o6', category: 'İkna Teknikleri', front: 'Toplumsal kanıt + Otorite birlikte nasıl çalışır?', back: 'Toplumsal kanıt merak uyandırır, otorite güven oluşturur. Merak ve güven birbirini tamamlayarak harekete geçirir.', example: 'Metnin amacı: bilgilendirmek, tanıtmak, özendirmek.' },

  // Yazma Süreci
  { id: 'fc-39', outcomeId: 'o7', category: 'Yazma Süreci', front: 'Dilekçede selam yazılır mı?', back: 'Hayır! Dilekçede selam aranmaz; kurum başlığından sonra doğrudan resmî açıklamaya geçilir.', example: 'Bitiş: “Gereğinin yapılmasını saygılarımla arz ederim.”' },
  { id: 'fc-40', outcomeId: 'o7', category: 'Yazma Süreci', front: 'E-postanın temel bölümleri nelerdir?', back: 'Kime, Konu, hitap (“Sayın Müdürüm,”), selam (“Merhaba.”), 3–4 cümlelik gövde, bitiş (“Saygılarımla.”), ad ve sınıf.', example: 'Hızlı, yazılı ve resmî iletişim sağlar.' },
  { id: 'fc-41', outcomeId: 'o7', category: 'Yazma Süreci', front: 'Resmî kişiye sosyal medya mesajında ne YASAK?', back: 'Kısaltma (“mrb”, “slm”, “tşk”), argo ve emoji kullanmak yasaktır.', example: 'Kısa, açık ve saygılı bir dil kullan.' },
  { id: 'fc-42', outcomeId: 'o7', category: 'Yazma Süreci', front: '3–4 cümle sınırına neler DÂHİL DEĞİL?', back: 'Selam, hitap, bitiş ifadesi ve ad-soyad cümle sayımının dışındadır.', example: 'Bu kural MEB PDF çözüm sayfasında açıkça yazılıdır.' },
  { id: 'fc-43', outcomeId: 'o7', category: 'Yazma Süreci', front: '“Kolay olduğu için” gerekçesi neden geçersiz?', back: 'Aracın amaca, muhataba ya da eldeki olanaklara uygunluğunu açıklamaz.', example: 'Doğru: “İsteğimi hızlı ve resmî biçimde ilettiği için.”' },
  { id: 'fc-44', outcomeId: 'o7', category: 'Yazma Süreci', front: 'Dilekçenin alt kısmında sağ ve sol tarafta ne olur?', back: 'Sağda: tarih, imza, ad-soyad. Solda: T.C. Kimlik No. ve açık adres.', example: 'Üstte ortada: T.C., kurum adı ve il.' },
  { id: 'fc-45', outcomeId: 'o7', category: 'Yazma Süreci', front: 'Üç yazışma aracında ortak aranan 4 şart?', back: '1) Duygu/düşünce açıklığı, 2) İstek + gerekçe, 3) Seçilen araca uygunluk, 4) Anlamlı bütünlük.', example: 'Yazını bitirince bu 4 maddeyi mutlaka tikle.' }
];

export const QUIZ_QUESTIONS = [
  { id: 'q-1', outcomeId: 'o1', q: '“Işık kirliliği; ışığın yanlış ve uygunsuz kullanılmasıdır.” cümlesinde hangi düşünceyi geliştirme yolu vardır?', options: ['Tanımlama', 'Tanık gösterme', 'Benzetme', 'Örneklendirme'], a: 0 },
  { id: 'q-2', outcomeId: 'o1', q: '“Bilim insanlarının araştırmaları...” ifadesi neden tanık gösterme sayılmaz?', options: ['Sayı içermediği için', 'Adı verilen bir kişi ve onun doğrudan sözü olmadığı için', 'Çok uzun olduğu için', 'Olumsuz bir cümle olduğu için'], a: 1 },
  { id: 'q-3', outcomeId: 'o1', q: '“Kırsal bölgelerde yönlerini daha kolay bulurken şehirlerde daha çok zorlanır.” hangi yoldur?', options: ['Örneklendirme', 'Tanımlama', 'Karşılaştırma', 'Sayısal veri'], a: 2 },
  { id: 'q-4', outcomeId: 'o1', q: '“Örneğin reklam panoları, dış cephe ışıkları ve sokak lambaları...” cümlesi hangi yoldur?', options: ['Örneklendirme', 'Benzetme', 'Tanık gösterme', 'Karşılaştırma'], a: 0 },
  { id: 'q-5', outcomeId: 'o1', q: 'Aşağıdakilerden hangisi sayısal verilerden yararlanmaya örnektir?', options: ['Birçok şehirde ağaçlar çiçek açtı.', 'Katılımcıların %72’si kütüphaneyi düzenli ziyaret ettiğini belirtti.', 'Kitap okumak zihni geliştirir.', 'Prof. Kaya: “Kitaplar dostumuzdur.” dedi.'], a: 1 },
  { id: 'q-6', outcomeId: 'o1', q: 'Tanımlama ve örneklendirme bir arada kullanıldığında anlatıma temel katkısı nedir?', options: ['Konuyu gizler.', 'Önce kavramı öğretir, sonra somutlaştırarak anlatımı anlaşılır kılar.', 'İki zıt fikir sunar.', 'Metni kısaltır.'], a: 1 },

  { id: 'q-7', outcomeId: 'o2', q: 'Arıların doğadaki rolünü anlatan bir metinde hangisi anahtar kelime OLMAZ?', options: ['çiçek tozu', 'döllenme', 'oldukça', 'canlı çeşitliliği'], a: 2 },
  { id: 'q-8', outcomeId: 'o2', q: 'Anahtar kelime sorusunun “b” şıkkında ne yapılmalıdır?', options: ['Yeni kelimeler uydurulmalı.', '“a” şıkkındaki 4 kelimenin dördü de açıklamada metinle ilişkilendirilmeli.', 'Metin baştan yazılmalı.', 'Sadece en uzun kelime açıklanmalı.'], a: 1 },
  { id: 'q-9', outcomeId: 'o2', q: 'Hangisi bir geri dönüşüm metni için en güçlü anahtar kelime dörtlüsüdür?', options: ['önemli, çok, yararlı, yeni', 'plastik, ayrıştırma, geri dönüşüm, çevre', 'olay, bazı, bugün, insanlar', 'sürekli, daha, güzel, ev'], a: 1 },
  { id: 'q-10', outcomeId: 'o2', q: 'Anahtar kelimeler neden önemlidir?', options: ['Sadece süs olarak kullanılır.', 'Metnin konusunu, sürecini ve mesajını özetler.', 'Cümle sayısını artırır.', 'Her zaman fiillerden oluşur.'], a: 1 },
  { id: 'q-11', outcomeId: 'o2', q: '“Canlı çeşitliliği” ifadesi arılar metninde neyi temsil eder?', options: ['Arının rengini', 'Sürecin doğadaki sonucunu ve önemini', 'Bir söz sanatını', 'Metnin yazıldığı yeri'], a: 1 },
  { id: 'q-12', outcomeId: 'o2', q: 'Aşağıdakilerden hangisi metne özgü bir anahtar kelime sayılır?', options: ['bazen', 'olabilir', 'polen (çiçek tozu)', 'çokça'], a: 2 },

  { id: 'q-13', outcomeId: 'o3', q: '“Ali Bey saatine baktığı hâlde otobüse binmedi.” cümlesi derin anlamda neyi gösterir?', options: ['Otobüsün dolu olduğunu', 'Hayata bakış açısının ve önceliklerinin değiştiğini', 'Saatinin bozulduğunu', 'İşten ayrıldığını'], a: 1 },
  { id: 'q-14', outcomeId: 'o3', q: 'Beton çatlağından çıkan karahindiba metinde neyi temsil eder?', options: ['Şehirdeki kirliliği', 'İmkânsızlıklara rağmen yaşama tutunmayı', 'Trafik sorununu', 'Hızlı yaşamı'], a: 1 },
  { id: 'q-15', outcomeId: 'o3', q: 'Aşağıdakilerden hangisi evrensel bir ana fikirdir?', options: ['Ali Bey o sabah mutlu oldu.', 'İnsan, küçük güzellikleri fark ederek tekdüzelikten zihnen özgürleşebilir.', 'Karahindiba sarı bir çiçektir.', 'Şehirde dev binalar vardı.'], a: 1 },
  { id: 'q-16', outcomeId: 'o3', q: '“Metinden kanıtlarla destekleyiniz” ifadesi bizden ne ister?', options: ['Başka bir kitaptan örnek', 'Metindeki somut eylem ve ayrıntıları dayanak göstermek', 'Sadece duygusal bir başlık', 'Resim çizmek'], a: 1 },
  { id: 'q-17', outcomeId: 'o3', q: 'Hangisi çıkarım değil, yalnızca yüzey özettir?', options: ['Çiçeğe gülümsemesi içindeki telaşın dinginliğe dönüştüğünü gösterir.', 'Ali Bey otobüs durağında durup karahindibaya baktı.', 'Büyük şehir hız ve yabancılaşmayı simgeler.', 'Küçük bir doğa parçası insanın zihnini özgürleştirebilir.'], a: 1 },
  { id: 'q-18', outcomeId: 'o3', q: 'Bir öyküde büyük şehir ve gri binalar genellikle neyi simgeleyebilir?', options: ['Hız, telaş ve tekdüzeliği', 'Mevsim değişikliğini', 'Tatil sevincini', 'Köy hayatını'], a: 0 },

  { id: 'q-19', outcomeId: 'o4', q: '“Perdede tilkinin silüeti belirdi; kulakları seçiliyor ama gözleri görünmüyordu.” cümlesinde “silüet” nedir?', options: ['Renkli tablo', 'Dış hatlarıyla görünen gölge/karaltı', 'Küçük oyuncak', 'Müzik sesi'], a: 1 },
  { id: 'q-20', outcomeId: 'o4', q: '“Sesi cılız çıktı; ön sıradakiler bile duyamadı.” cümlesinde “cılız” nedir?', options: ['Gür ve yüksek', 'Kısık, güçsüz, zor duyulan', 'Neşeli', 'Çok hızlı'], a: 1 },
  { id: 'q-21', outcomeId: 'o4', q: '“Bu sözler oyunun metninde yoktu; doğaçlama konuştu.” cümlesinde “doğaçlama” nedir?', options: ['Ezberden', 'Hazırlıksız, metne bağlı kalmadan', 'Yüksek sesle', 'Fısıldayarak'], a: 1 },
  { id: 'q-22', outcomeId: 'o4', q: '“Fırtınadan sonra deniz dinginleşti, cam gibi kıpırtısız oldu.” — “dingin” nedir?', options: ['Öfkeli', 'Sakin, durgun', 'Bulanık', 'Karanlık'], a: 1 },
  { id: 'q-23', outcomeId: 'o4', q: '“Herkes paniklerken kaptan metanetini korudu.” — “metanet” nedir?', options: ['Tembellik', 'Zorluk karşısında soğukkanlılık ve dayanıklılık', 'Merak', 'Şaşkınlık'], a: 1 },
  { id: 'q-24', outcomeId: 'o4', q: 'Bağlamdan tahmin yaparken tahminin doğruluğunu nasıl kontrol edersin?', options: ['Kelimenin harflerini sayarak', 'Bulduğun anlamı cümlede kelimenin yerine koyup okuyarak', 'En uzun seçeneği işaretleyerek', 'Sadece başlığa bakarak'], a: 1 },

  { id: 'q-25', outcomeId: 'o5', q: '“Tohumları susamış tarlalara” dizesinde hangi söz sanatı vardır?', options: ['Kişileştirme', 'Benzetme', 'Abartma', 'Tezat'], a: 0 },
  { id: 'q-26', outcomeId: 'o5', q: '“Yer alsaydık şu bulut kervanında” dizesinde bulutlar neye benzetilmiştir?', options: ['Yağmura', 'Rüzgâra', 'Kervana', 'İpliğe'], a: 2 },
  { id: 'q-27', outcomeId: 'o5', q: '“Uzansaydık yağarak iplik iplik” dizesinde hangi söz sanatı vardır?', options: ['Benzetme', 'Konuşturma', 'Abartma', 'Karşıtlık'], a: 0 },
  { id: 'q-28', outcomeId: 'o5', q: '“Onların hevesine uyaraktan” ifadesi hangi söz sanatına örnektir?', options: ['Tezat', 'Mübalağa', 'Kişileştirme', 'Konuşturma'], a: 2 },
  { id: 'q-29', outcomeId: 'o5', q: '“Gülerim hâlime, gizlice ağlarım.” dizesinde hangi söz sanatı belirgindir?', options: ['Karşıtlık (Tezat)', 'Benzetme', 'Konuşturma', 'Abartma'], a: 0 },
  { id: 'q-30', outcomeId: 'o5', q: 'Her konuşturma (intak) sanatının içinde zorunlu olarak hangi sanat da bulunur?', options: ['Abartma', 'Kişileştirme (Teşhis)', 'Karşıtlık', 'Benzetme'], a: 1 },

  { id: 'q-31', outcomeId: 'o6', q: '“453 bin 222 kullanıcıya ulaştı, 9 milyon 909 bin işlem yapıldı.” hangi ikna tekniğidir?', options: ['Kıtlık', 'Toplumsal kanıt', 'Karşılıkta bulunma', 'Otorite'], a: 1 },
  { id: 'q-32', outcomeId: 'o6', q: '“Millî Eğitim Bakanlığının politika belgesi kapsamında...” hangi ikna tekniğidir?', options: ['Otorite', 'Kıtlık', 'Toplumsal kanıt', 'Karşılıkta bulunma'], a: 0 },
  { id: 'q-33', outcomeId: 'o6', q: '“Kişiselleştirilmiş geri bildirim sunan platform” neden karşılıkta bulunma değildir?', options: ['Çok pahalı olduğu için', 'Bir hediye/iyilik değil, platformun kendi özelliği olduğu için', 'Sayı içermediği için', 'Tarih bildirdiği için'], a: 1 },
  { id: 'q-34', outcomeId: 'o6', q: '“16 Haziran’da erişime açıldı.” cümlesi neden kıtlık (azlık) tekniği değildir?', options: ['Sadece açılış tarihidir, süre sınırı bildirmez.', 'Çok fazla kişi olduğu için', 'Otorite bildirdiği için', 'Cümle kısa olduğu için'], a: 0 },
  { id: 'q-35', outcomeId: 'o6', q: '“Son 10 bilet! Kampanya bu gece bitiyor!” hangi ikna tekniğidir?', options: ['Otorite', 'Toplumsal kanıt', 'Kıtlık (azlık)', 'Karşılıkta bulunma'], a: 2 },
  { id: 'q-36', outcomeId: 'o6', q: '“Kayıt olan ilk herkese ücretsiz defter hediye.” hangi ikna tekniğidir?', options: ['Karşılıkta bulunma', 'Otorite', 'Toplumsal kanıt', 'Tanımlama'], a: 0 },

  { id: 'q-37', outcomeId: 'o7', q: 'Hangi yazışma aracında selam ifadesi (“Merhaba”) ARANMAZ?', options: ['Dilekçe', 'E-posta', 'Sosyal medya mesajı', 'Hepsinde aranır'], a: 0 },
  { id: 'q-38', outcomeId: 'o7', q: '“Gereğinin yapılmasını saygılarımla arz ederim.” hangi yazışma aracının bitişidir?', options: ['Sosyal medya mesajı', 'Dilekçe', 'Günlük', 'Mektup'], a: 1 },
  { id: 'q-39', outcomeId: 'o7', q: 'Okul müdürüne yazılan sosyal medya mesajında hangisi kesinlikle yer almamalıdır?', options: ['Hitap', 'Kısaltma ve emoji', 'İsteğin gerekçesi', 'Teşekkür ifadesi'], a: 1 },
  { id: 'q-40', outcomeId: 'o7', q: '“Seçiminizin nedeni” için hangisi GEÇERSİZ/YETERSİZ bir cevaptır?', options: ['Hızlı yanıt almamı sağladığı için.', 'Resmî bir talep iletmek için en uygun tür olduğundan.', 'Kolay olduğu için.', 'Yazılı ve resmî kayıt oluşturduğu için.'], a: 2 },
  { id: 'q-41', outcomeId: 'o7', q: '3–4 cümlelik yazı sınırının DIŞINDA tutulanlar hangileridir?', options: ['Gerekçe cümlesi', 'Selam, hitap, bitiş ifadesi ve ad', 'Duygu bildiren cümle', 'İstek cümlesi'], a: 1 },
  { id: 'q-42', outcomeId: 'o7', q: 'E-postanın üst bölümünde hangi iki bilgi başlığı bulunur?', options: ['T.C. No. ve Adres', 'Kime ve Konu', 'İmza ve Tarih', 'Bölüm ve Sınıf'], a: 1 }
];

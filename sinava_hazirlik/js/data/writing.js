export const WRITING_COMPARISON = [
  {
    feature: 'Selam',
    petition: 'Aranmaz.',
    email: '“Merhaba.”, “İyi günler.”',
    social: '“Merhaba”, “İyi günler”'
  },
  {
    feature: 'Hitap',
    petition: '“... ORTAOKULU MÜDÜRLÜĞÜNE”',
    email: '“Sayın Müdürüm,”',
    social: '“Sayın Müdürüm”, “Müdürüm”'
  },
  {
    feature: 'Bitiş',
    petition: '“Gereğinin yapılmasını saygılarımla arz ederim.”',
    email: '“Saygılarımla.”',
    social: '“Teşekkür ederim.”, “Saygılarımla.”'
  },
  {
    feature: 'Dil ve Üslup',
    petition: 'Resmî, saygılı ve açık; duygular ölçülü.',
    email: 'Saygılı, resmî, açık ve anlaşılır.',
    social: 'Kısa, açık ve saygılı; kısaltma ve emoji yok.'
  },
  {
    feature: 'Biçim Öğeleri',
    petition: 'T.C., kurum adı ve il ortada; tarih, imza, ad-soyad sağda; T.C. Kimlik No. ve adres solda.',
    email: 'Kime ve Konu satırı yer alır.',
    social: 'Kısa mesaj düzeninde; sonda ad ve sınıf.'
  }
];

export const WRITING_COMMON_RULES = [
  'Duygu ve düşüncelerin açık ve anlaşılır biçimde ifade edilmesi',
  'Yazının amacına uygun bir isteğin ve gerekçesinin belirtilmesi',
  'Yazının “a” sorusunda seçilen yazışma aracının biçimine uygun olması',
  'Selam, hitap, bitiş ve ad dışında gövde metninin 3–4 cümleden oluşması',
  'Kısaltma (“mrb”, “slm”, “tşk”) ve emoji kullanılmaması'
];

export const WRITING_SCENARIOS = [
  {
    id: 'kutuphane',
    title: 'Kütüphanenin Öğle Aralarında Açılması (MEB PDF)',
    prompt: 'Okulunuzun kütüphanesi öğle aralarında kapalıdır. Kitap okumayı sevdiğiniz için bu durumdan rahatsızlık duyuyor ve kütüphanenin öğle aralarında da açık olmasını istiyorsunuz. İsteğinizi okul müdürüne yazılı olarak iletin.',
    requestKeywords: ['kütüphane', 'açıl', 'açık', 'öğle'],
    reasonKeywords: ['kitap', 'oku', 'seviyor', 'değerlendir', 'kapalı'],
    feelingKeywords: ['üz', 'rahatsız', 'istiyor', 'seviyor', 'engel'],
    samples: {
      petition: {
        head: 'T.C.\nATATÜRK ORTAOKULU MÜDÜRLÜĞÜNE\nANKARA',
        body: 'Okulunuzun 7/A sınıfında öğrenim gören 245 numaralı öğrenciyim. Kitap okumayı çok seviyorum ancak okul kütüphanesi öğle aralarında kapalı olduğu için kitap okuyamıyorum. Kütüphanenin öğle aralarında da açık olmasını talep ediyorum.',
        closing: 'Gereğinin yapılmasını saygılarımla arz ederim.',
        sign: '05.01.2027\nİmza\nElif YILMAZ',
        meta: 'T.C. Kimlik No.: 11111111111\nAdres: Turkuaz Mah., Yıldız Cad., No.: 54\nÇankaya / ANKARA',
        goodReason: 'Okul müdürüne resmî ve kayıtlı bir istek iletmek için en uygun yazı türüdür.'
      },
      email: {
        to: 'Okul müdürü',
        subject: 'Kütüphanenin Öğle Aralarında Açılması',
        greeting: 'Sayın Müdürüm,\nMerhaba.',
        body: 'Okul kütüphanemizin öğle aralarında kapalı olması beni üzmektedir. Kitap okumayı çok seviyorum ve öğle aralarını kitap okuyarak değerlendirmek istiyorum ancak kütüphanenin kapalı olması bu isteğimi gerçekleştirmemi engelliyor. Kütüphanemizin öğle aralarında da öğrencilerin kullanımına açılmasını istiyorum.',
        closing: 'Saygılarımla.\nElif Yılmaz, 7/A',
        goodReason: 'İsteğimi okul müdürüne hızlı, yazılı ve resmî biçimde ulaştırır.'
      },
      social: {
        greeting: 'Merhaba Sayın Müdürüm,',
        body: 'Kitap okumayı çok seviyorum. Kütüphanemiz öğle aralarında kapalı olduğu için kitap okuyamıyor ve bu duruma üzülüyorum. Bence öğle araları kitap okumak için çok uygun. Kütüphanemizi öğle aralarında da açabilir misiniz?',
        closing: 'Teşekkür ederim.\nElif, 7/A',
        goodReason: 'İsteğimi kısa sürede iletir ve hızlı cevap almamı sağlar.'
      }
    }
  },
  {
    id: 'golgelik',
    title: 'Okul Bahçesine Gölgelik ve Bank Talebi',
    prompt: 'Okul bahçenizde güneşli günlerde oturabileceğiniz gölgelik alan ve bank sayısı yetersizdir. Teneffüslerde dinlenmekte zorlanıyorsunuz. Okul müdürüne bu konuda bir yazı yazın.',
    requestKeywords: ['bank', 'gölgelik', 'otur', 'ekle', 'yapıl', 'kurul'],
    reasonKeywords: ['güneş', 'sıcak', 'dinlen', 'yetersiz', 'teneffüs'],
    feelingKeywords: ['zorlan', 'üz', 'rahatsız', 'istiyor', 'sevin'],
    samples: {
      petition: {
        head: 'T.C.\nCUMHURİYET ORTAOKULU MÜDÜRLÜĞÜNE\nİZMİR',
        body: 'Okulunuzun 7/C sınıfında öğrenim gören 312 numaralı öğrenciyim. Teneffüslerde bahçedeki banklar yetersiz kaldığı ve gölgelik alan bulunmadığı için sıcak günlerde dinlenmekte zorlanıyoruz. Bahçemize yeni banklar ve gölgelik bir alan eklenmesini talep ediyorum.',
        closing: 'Gereğinin yapılmasını saygılarımla arz ederim.',
        sign: '12.01.2027\nİmza\nKerem DEMİR',
        meta: 'T.C. Kimlik No.: 22222222222\nAdres: Çınar Mah., Lale Sok., No.: 12\nKarşıyaka / İZMİR',
        goodReason: 'Yapısal bir düzenleme talebini okul yönetimine resmî biçimde iletir.'
      },
      email: {
        to: 'Okul müdürü',
        subject: 'Okul Bahçesine Gölgelik ve Bank Talebi',
        greeting: 'Sayın Müdürüm,\nİyi günler.',
        body: 'Bahçemizde gölgelik alan ve oturma banklarının az olması teneffüslerde hepimizi zorlamaktadır. Güneşli günlerde arkadaşlarımızla dinlenip sohbet edecek uygun bir yer bulamıyoruz. Okul bahçemize birkaç bank ve gölgelik eklenmesi konusunda desteklerinizi rica ediyorum.',
        closing: 'Saygılarımla.\nKerem Demir, 7/C',
        goodReason: 'İsteğimi ayrıntılı ve resmî bir dille hızlıca okul müdürüne ulaştırır.'
      },
      social: {
        greeting: 'İyi günler Sayın Müdürüm,',
        body: 'Okul bahçemizde oturabileceğimiz bank sayısı çok az. Güneşli havalarda gölge alan olmadığı için teneffüslerde dinlenmekte zorlanıyoruz. Bahçemize gölgelik ve birkaç bank eklenebilir mi?',
        closing: 'Teşekkür ederim.\nKerem, 7/C',
        goodReason: 'Konuyu kısa, net ve saygılı biçimde hemen iletmemi sağlar.'
      }
    }
  },
  {
    id: 'geridonusum',
    title: 'Sınıflara Geri Dönüşüm Kutusu Talebi',
    prompt: 'Sınıflarda kâğıt, plastik ve pil için ayrı geri dönüşüm kutuları bulunmadığından atıklar aynı çöpe gidiyor. Çevre bilincini önemsiyor ve sınıflara ayrıştırma kutusu konulmasını istiyorsunuz.',
    requestKeywords: ['kutu', 'geri dönüşüm', 'ayrıştır', 'konul', 'yerleştir'],
    reasonKeywords: ['çevre', 'kâğıt', 'plastik', 'pil', 'çöp', 'israf', 'atık'],
    feelingKeywords: ['önems', 'üz', 'rahatsız', 'istiyor', 'sevin', 'endişe'],
    samples: {
      petition: {
        head: 'T.C.\nMEHMET AKİF ORTAOKULU MÜDÜRLÜĞÜNE\nBURSA',
        body: 'Okulunuzun 7/B sınıfında öğrenim gören 178 numaralı öğrenciyim. Sınıflarımızda ayrıştırma kutuları bulunmadığı için kâğıt ve plastik atıkların aynı çöpe atılması beni üzmektedir. Doğayı korumaya katkı sağlamak amacıyla sınıflara ayrı geri dönüşüm kutuları konulmasını talep ediyorum.',
        closing: 'Gereğinin yapılmasını saygılarımla arz ederim.',
        sign: '14.01.2027\nİmza\nZeynep KAYA',
        meta: 'T.C. Kimlik No.: 33333333333\nAdres: Nilüfer Mah., Okul Cad., No.: 8\nNilüfer / BURSA',
        goodReason: 'Okul genelini ilgilendiren kalıcı bir uygulama talebini resmî kayda geçirir.'
      },
      email: {
        to: 'Okul müdürü',
        subject: 'Sınıflara Geri Dönüşüm Kutuları Hakkında',
        greeting: 'Sayın Müdürüm,\nMerhaba.',
        body: 'Çevre temizliğini ve geri dönüşümü çok önemsiyorum. Sınıflarımızda kâğıt, plastik ve pil için ayrı kutular olmadığı için kullanılabilir atıklar çöpe karışmaktadır. Her sınıfa ayrıştırma kutuları konulmasını ve bu konuda bilgilendirme yapılmasını rica ediyorum.',
        closing: 'Saygılarımla.\nZeynep Kaya, 7/B',
        goodReason: 'Hem çevre gerekçesini hem de önerimi hızlı ve düzenli bir şekilde iletir.'
      },
      social: {
        greeting: 'Merhaba Sayın Müdürüm,',
        body: 'Sınıflarda ayrı geri dönüşüm kutuları olmadığı için kâğıt ve plastikler aynı çöpe gidiyor. Bu durum çevreye verdiğimiz önemi gölgelediği için beni üzüyor. Sınıflarımıza ayrıştırma kutuları koyabilir miyiz?',
        closing: 'Saygılarımla.\nZeynep, 7/B',
        goodReason: 'Önerimi kısa sürede iletip hızlı geri bildirim almamı sağlar.'
      }
    }
  },
  {
    id: 'spor',
    title: 'Spor Sahasının Kulüp Saatlerinde Açık Tutulması',
    prompt: 'Okulun basketbol sahası ders dışı kulüp saatlerinde kilitli tutuluyor. Spor yapmayı sevdiğiniz için sahanın gözetmen eşliğinde açık tutulmasını okul müdüründen talep edin.',
    requestKeywords: ['saha', 'salon', 'basketbol', 'açık', 'açıl', 'kullan'],
    reasonKeywords: ['spor', 'egzersiz', 'sağlık', 'kulüp', 'kilitli', 'ders dışı'],
    feelingKeywords: ['seviyor', 'istiyor', 'üz', 'rahatsız', 'heyecan', 'mutlu'],
    samples: {
      petition: {
        head: 'T.C.\nYUNUS EMRE ORTAOKULU MÜDÜRLÜĞÜNE\nESKİŞEHİR',
        body: 'Okulunuzun 7/D sınıfında öğrenim gören 409 numaralı öğrenciyim. Spor yapmayı çok seviyorum ancak basketbol sahası ders dışı saatlerde kilitli olduğu için arkadaşlarımla düzenli egzersiz yapamıyoruz. Sahanın bir öğretmen gözetiminde kulüp saatlerinde kullanıma açılmasını talep ediyorum.',
        closing: 'Gereğinin yapılmasını saygılarımla arz ederim.',
        sign: '18.01.2027\nİmza\nEfe ARSLAN',
        meta: 'T.C. Kimlik No.: 44444444444\nAdres: Bağlar Mah., Park Sok., No.: 21\nTepebaşı / ESKİŞEHİR',
        goodReason: 'Gözetmenlik ve kullanım izni gerektiren bir konuyu resmî yolla talep etmeyi sağlar.'
      },
      email: {
        to: 'Okul müdürü',
        subject: 'Basketbol Sahasının Kulüp Saatlerinde Kullanımı',
        greeting: 'Sayın Müdürüm,\nİyi günler.',
        body: 'Okul takımına hazırlanmak ve sağlıklı kalmak için düzenli spor yapmayı çok önemsiyorum. Ancak basketbol sahasının kulüp saatlerinde kapalı kalması bu hedefimizi zorlaştırmaktadır. Sahanın güvenli şekilde, öğretmen gözetiminde açık tutulmasını talep ediyorum.',
        closing: 'Saygılarımla.\nEfe Arslan, 7/D',
        goodReason: 'Güvenlik önerisiyle birlikte resmî bir mesajı hızla ulaştırır.'
      },
      social: {
        greeting: 'Merhaba Sayın Müdürüm,',
        body: 'Arkadaşlarımla spor yapmayı çok seviyoruz. Basketbol sahası kulüp saatlerinde kapalı olduğu için antrenman yapamıyoruz ve buna üzülüyoruz. Sahanın öğretmen gözetiminde kullanıma açılma imkânı var mı?',
        closing: 'Teşekkür ederim.\nEfe, 7/D',
        goodReason: 'Öğrencilerin beklentisini kısa ve saygılı bir dille hemen iletir.'
      }
    }
  }
];

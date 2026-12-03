// Arayüz metinleri. Şartname §7: her dil ayrı; otomatik çeviriyle dil eklenmez,
// insan gözünden geçmemiş dil YAYINA ALINMAZ.
//
// Durum:
//   tr, en — dolu.
//   ar, ru — İSKELET. Değerler bilerek boş ("") bırakıldı; t() bunları
//            İngilizce'ye düşürür, böylece sayfa boş kalmaz ama çevirinin
//            beklediği de açıkça görünür. Çevirmen her anahtarı doldurmalı.

export const diller = ["tr", "en", "ar", "fr", "ru"] as const;
export type Dil = (typeof diller)[number];

// YAYINDAKİ diller: sayfalar yalnızca bunlar için üretilir, dil seçicide ve
// hreflang/sitemap'te yalnızca bunlar görünür. ar/ru şimdilik ASKIDA (çeviri
// gelince buraya eklenir — ör. ["en", "tr", "ar", "ru"]). `diller` ise tip ve
// içerik çevirileri (Sanity'deki ad.ar/ad.ru) için tam kümedir; ona dokunma.
export const aktifDiller: readonly Dil[] = ["en", "tr", "ar", "fr", "ru"];

export const varsayilanDil: Dil = "en";
export const rtlDiller: readonly Dil[] = ["ar"];

// Dil seçicide gösterilen adlar — BAYRAK DEĞİL, dilin kendi adı (endonim).
// Şartname §7 ve §20: bayrak ikonu kullanılmaz.
export const dilAdlari: Record<Dil, string> = {
  tr: "Türkçe",
  en: "English",
  ar: "العربية",
  fr: "Français",
  ru: "Русский",
};

export type UISozluk = Record<string, string>;

const tr: UISozluk = {
  "site.ad": "Pekparts",
  "site.sahip": "Pekmezcioğlu Otomotiv",
  "site.aciklama":
    "İş makinesi, jeneratör, traktör ve otobüs motorları için yedek parça. Deutz ve muadil parçalar.",

  "a11y.anaIcerige": "Ana içeriğe geç",
  "a11y.menuAc": "Menüyü aç",
  "a11y.menuKapat": "Menüyü kapat",

  "nav.anasayfa": "Ana sayfa",
  "nav.urunler": "Ürünler",
  "nav.markalar": "Markalar",
  "nav.hakkimizda": "Hakkımızda",
  "nav.iletisim": "İletişim",

  "ara.etiket": "Parça ara",
  "ara.placeholder": "Parça numarası veya ad…",
  "ara.buton": "Ara",

  "ustbar.telefon": "Telefon",
  "ustbar.whatsapp": "WhatsApp",

  "dil.sec": "Dil",

  "whatsapp.acikla": "WhatsApp'tan yazın",
  "whatsapp.mesaj": "Merhaba, bir parça hakkında bilgi almak istiyorum.",

  // Ürün WhatsApp sipariş/sor + "bulamadın mı?" teşviki
  "urun.whatsappSiparis": "WhatsApp'tan sor / sipariş ver",
  "urun.whatsappMesaj": "Merhaba, bu parça hakkında bilgi almak istiyorum:\n{marka} · {no} · {ad}",
  "sor.baslik": "Aradığınızı bulamadınız mı?",
  "sor.metin": "Parça numarasını veya parçanın fotoğrafını WhatsApp'tan gönderin; bulup size dönelim.",
  "sor.buton": "WhatsApp'tan parça sor",

  "hero.baslik": "İstanbul'dan Deutz motor yedek parçaları",
  "hero.altbaslik":
    "1976'dan beri sektörde. Deutz başta olmak üzere iş makinesi, jeneratör, traktör ve otobüs motorları için yedek parça. Parça numarasını girin, biz stoğu kontrol edelim.",

  "yapim.baslik": "Katalog yükleniyor",
  "yapim.metin":
    "Ürün kataloğu ve arama çok yakında burada. Şimdilik aradığınız parça için doğrudan bize ulaşın.",

  "iletisim.baslik": "Parça mı arıyorsunuz?",
  "iletisim.metin":
    "Parça numarasını veya fotoğrafı gönderin, stok durumunu aynı gün kontrol edelim.",

  // Ana sayfa bölümleri (§4)
  "home.kategoriler": "Kategoriler",
  "home.markalar": "Markaya göre gözat",
  "home.oneCikan": "Öne çıkan ürünler",
  "home.tumunuGor": "Tümünü gör",
  "home.hakkindaBaslik": "Pekparts hakkında",
  "home.hakkindaMetin":
    "1976'dan beri iş makinesi, jeneratör, traktör ve otobüs motorları için yedek parça tedarik ediyoruz — başta Deutz olmak üzere. Parça numarasıyla arayın, stok durumunu aynı gün paylaşalım.",
  "home.hakkindaBag": "Daha fazla bilgi",
  "home.seoBaslik": "Deutz Yedek Parça Tedarikçisi ve İhracatçısı",
"home.seoAciklama":
  "Deutz motor yedek parçaları: filtre, conta, yakıt sistemi parçaları. İş makinesi, jeneratör, traktör ve otobüs motorları için stoktan dünya geneline ihracat.",

  "footer.hakkinda": "Kurumsal",
  "footer.iletisim": "İletişim",
  "footer.yasal": "Yasal",
  "footer.kvkk": "KVKK Aydınlatma Metni",
  "footer.cerez": "Çerez Politikası",
  "footer.haklar": "Tüm hakları saklıdır.",
  "footer.markaNot":
    "Deutz ve diğer motor markaları için yedek parça tedarik ediyoruz. Marka adları yalnızca parça uyumluluğunu belirtmek için kullanılır.",

  "genel.todo": "PekParts olarak güvenilir yedek parça çözümleri sunuyoruz.",

  // Stok rozeti
  "stok.stokta": "Stokta",
  "stok.siparise-bagli": "Siparişe bağlı",
  "stok.tukendi": "Tükendi",

  // Ürün kartı / detay
  "urun.fiyatSor": "Fiyat sor",
  "urun.uyumluMotorlar": "Uyumlu motorlar",
  "urun.marka": "Marka",
  "urun.kategori": "Kategori",
  "urun.parcaNo": "Parça no",
  "urun.muadilNo": "Muadil no",
  "urun.digerYazim": "Diğer yazımlar",
  "urun.gorselYok": "Görsel hazırlanıyor",
  "urun.gorselAcilim": "{ad} — parça no {no}",
  "urun.detay": "Ürün detayı",
  "urun.digerMotor": "+{sayi} motor daha",
  "urun.seoKapanis": "Fiyat için WhatsApp'tan yazın veya teklif isteyin. İstanbul'dan gönderim.",

  // Sayfa açıklamaları (SEO)
  "seo.hakkimizda":
    "1976'dan beri Deutz ve diğer dizel motorlar için yedek parça tedarik eden, İstanbul merkezli Pekmezcioğlu Otomotiv'in markası Pekparts hakkında.",
  "seo.iletisim":
    "Pekparts ile telefon, WhatsApp veya e-posta üzerinden iletişime geçin. Adres: İkitelli OSB, Başakşehir, İstanbul. Parça numaranızı gönderin, aynı gün dönelim.",

  // Listeleme + filtreler
  "liste.tumUrunler": "Tüm ürünler",
  "liste.kategoriBaslik": "{ad}",
  "liste.markaBaslik": "{ad} yedek parçaları",
  "liste.markaAciklama":
    "{ad} yedek parçaları: {kategoriler} ve daha fazlası. Katalogda {sayi} parça. Parça numarasıyla arayın, WhatsApp'tan fiyat alın.",
  "liste.kategoriSeoBaslik": "{ad} – Motor Yedek Parçaları",
  "liste.kategoriAciklama":
    "{ad} kategorisinde {sayi} parça: {markalar}. Parça numarasıyla arayın, WhatsApp'tan fiyat alın. İstanbul'dan gönderim.",
  "liste.markaMotorBaslik": "{marka} · {motor}",
  "liste.sonucSayisi": "{sayi} ürün",
  "liste.sonucYok": "Bu filtrelerle eşleşen ürün yok.",
  "filtre.baslik": "Filtreler",
  "filtre.ac": "Filtreleri aç",
  "filtre.kategori": "Kategori",
  "filtre.marka": "Marka",
  "filtre.motor": "Motor modeli",
  "filtre.stok": "Stok durumu",
  "filtre.temizle": "Filtreleri temizle",

  // Arama
  "ara.baslik": "Arama",
  "ara.aranan": "Aranan: {sorgu}",
  "ara.sonucSayisi": "{sayi} sonuç bulundu",
  "ara.yukleniyor": "Aranıyor…",
  "ara.ipucu": "Parça numarasını boşluksuz veya boşluklu girebilirsiniz; ikisi de aynı sonucu verir.",
  "ara.jsGerekli": "Arama için tarayıcınızda JavaScript gereklidir. Aradığınız parçayı doğrudan WhatsApp'tan da sorabilirsiniz.",
  "ara.bosBaslik": "Aradığınız parçayı bulamadık",
  "ara.bosMetin":
    "Numarayı veya parçanın fotoğrafını WhatsApp'tan gönderin, stok durumunu kontrol edip size dönelim.",
  "ara.whatsappBos": "WhatsApp'tan sorun",
  "ara.waMesaj": "Merhaba, şu parçayı arıyorum: {sorgu}",

  // Teklif formu
  "teklif.baslik": "Bu parça için teklif alın",
  "teklif.aciklama": "Bilgilerinizi bırakın, genellikle aynı gün içinde dönüş yapıyoruz.",
  "form.ad": "Adınız",
  "form.iletisim": "Telefon veya e-posta",
  "form.adet": "Adet",
  "form.mesaj": "Mesajınız (opsiyonel)",
  "form.gonder": "Teklif iste",
  "form.kvkkOnay": "Kişisel verilerimin işlenmesine ilişkin aydınlatma metnini okudum, onaylıyorum.",
  "form.kvkkBaglanti": "Aydınlatma metni",
  "form.zorunlu": "Zorunlu alan",
  "form.onizleme":
    "Bu bir önizlemedir; form gönderimi çok yakında etkinleşecek. Şimdilik WhatsApp veya telefondan ulaşın.",
  "form.gonderiliyor": "Gönderiliyor…",
  "teklif.onayBaslik": "Talebiniz alındı",
  "teklif.onayMetin": "Genellikle aynı gün içinde dönüş yapıyoruz.",
  "teklif.hata": "Gönderilemedi. Lütfen telefon veya WhatsApp'tan bize ulaşın.",

  // İletişim
  "iletisim.formBaslik": "Bize yazın",
  "iletisim.harita": "Konum",
  "iletisim.bilgiler": "İletişim bilgileri",
  "iletisim.eposta": "E-posta",
  "iletisim.adres": "Adres",
  "iletisim.saatler": "Çalışma saatleri",

  // 404
  "404.baslik": "Sayfa bulunamadı",
  "404.metin":
    "Aradığınız sayfa taşınmış veya kaldırılmış olabilir. Aradığınız parçayı numarasıyla bulun ya da WhatsApp'tan sorun.",
  "404.anasayfa": "Ana sayfaya dön",

  // 410 (kalıcı olarak kaldırılmış eski sayfalar)
  "410.baslik": "Bu sayfa artık mevcut değil",
  "410.metin":
    "Eski sitemizin bu sayfası kaldırıldı. Aradığınız parçayı numarasıyla bulun ya da WhatsApp'tan sorun — yardımcı olalım.",
};

const en: UISozluk = {
  "site.ad": "Pekparts",
  "site.sahip": "Pekmezcioğlu Otomotiv",
  "site.aciklama":
    "Spare parts for construction machinery, generator, tractor and bus engines. Deutz and aftermarket parts.",

  "a11y.anaIcerige": "Skip to main content",
  "a11y.menuAc": "Open menu",
  "a11y.menuKapat": "Close menu",

  "nav.anasayfa": "Home",
  "nav.urunler": "Products",
  "nav.markalar": "Brands",
  "nav.hakkimizda": "About",
  "nav.iletisim": "Contact",

  "ara.etiket": "Search parts",
  "ara.placeholder": "Part number or name…",
  "ara.buton": "Search",

  "ustbar.telefon": "Phone",
  "ustbar.whatsapp": "WhatsApp",

  "dil.sec": "Language",

  "whatsapp.acikla": "Message us on WhatsApp",
  "whatsapp.mesaj": "Hello, I would like information about a part.",

  // Product WhatsApp ask/order + "can't find it?" prompt
  "urun.whatsappSiparis": "Ask / order on WhatsApp",
  "urun.whatsappMesaj": "Hello, I'd like information about this part:\n{marka} · {no} · {ad}",
  "sor.baslik": "Can't find what you're looking for?",
  "sor.metin": "Send the part number or a photo of the part on WhatsApp and we'll find it and get back to you.",
  "sor.buton": "Ask for a part on WhatsApp",

  "hero.baslik": "Deutz engine spare parts from Istanbul",
  "hero.altbaslik":
    "In the trade since 1976. Spare parts for construction machinery, generator, tractor and bus engines — Deutz first of all. Enter the part number and we will check stock.",

  "yapim.baslik": "Catalogue loading",
  "yapim.metin":
    "The product catalogue and search are coming very soon. For now, reach us directly for the part you need.",

  "iletisim.baslik": "Looking for a part?",
  "iletisim.metin":
    "Send the part number or a photo and we will check availability the same day.",

  // Home page sections (§4)
  "home.kategoriler": "Categories",
  "home.markalar": "Browse by brand",
  "home.oneCikan": "Featured products",
  "home.tumunuGor": "View all",
  "home.hakkindaBaslik": "About Pekparts",
  "home.hakkindaMetin":
    "Since 1976 we have supplied spare parts for construction machinery, generator, tractor and bus engines — Deutz above all. Search by part number and we'll share stock status the same day.",
  "home.hakkindaBag": "Learn more",
  "home.seoBaslik": "Deutz Spare Parts Supplier & Exporter",
"home.seoAciklama":
  "Deutz engine spare parts: filters, gaskets, fuel system components. In-stock spare parts for construction machinery, generators, tractors, and buses — shipped worldwide.",
  

  "footer.hakkinda": "Company",
  "footer.iletisim": "Contact",
  "footer.yasal": "Legal",
  "footer.kvkk": "Privacy Notice (KVKK)",
  "footer.cerez": "Cookie Policy",
  "footer.haklar": "All rights reserved.",
  "footer.markaNot":
    "We supply spare parts for Deutz and other engine brands. Brand names are used only to indicate part compatibility.",

  "genel.todo": "PekParts provides reliable spare parts solutions.",

  // Stock badge
  "stok.stokta": "In stock",
  "stok.siparise-bagli": "On order",
  "stok.tukendi": "Out of stock",

  // Product card / detail
  "urun.fiyatSor": "Ask price",
  "urun.uyumluMotorlar": "Compatible engines",
  "urun.marka": "Brand",
  "urun.kategori": "Category",
  "urun.parcaNo": "Part no",
  "urun.muadilNo": "Cross-ref no",
  "urun.digerYazim": "Also written as",
  "urun.gorselYok": "Image coming soon",
  "urun.gorselAcilim": "{ad} — part no {no}",
  "urun.detay": "Product detail",
  "urun.digerMotor": "+{sayi} more engines",
  "urun.seoKapanis": "Ask for a price on WhatsApp or request a quote. Shipped from Istanbul.",

  // Page descriptions (SEO)
  "seo.hakkimizda":
    "About Pekparts, a brand of Pekmezcioğlu Otomotiv: an Istanbul supplier of spare parts for Deutz and other diesel engines since 1976.",
  "seo.iletisim":
    "Contact Pekparts by phone, WhatsApp or e-mail. Address: İkitelli OSB, Başakşehir, Istanbul. Send your part number and we reply the same day.",

  // Listing + filters
  "liste.tumUrunler": "All products",
  "liste.kategoriBaslik": "{ad}",
  "liste.markaBaslik": "{ad} spare parts",
  "liste.markaAciklama":
    "{ad} spare parts: {kategoriler} and more. {sayi} parts in our catalog. Search by part number and get a price on WhatsApp.",
  "liste.kategoriSeoBaslik": "{ad} – Engine Spare Parts",
  "liste.kategoriAciklama":
    "{ad}: {sayi} parts in our catalog, including {markalar}. Search by part number and get a price on WhatsApp. Shipped from Istanbul.",
  "liste.markaMotorBaslik": "{marka} · {motor}",
  "liste.sonucSayisi": "{sayi} products",
  "liste.sonucYok": "No products match these filters.",
  "filtre.baslik": "Filters",
  "filtre.ac": "Open filters",
  "filtre.kategori": "Category",
  "filtre.marka": "Brand",
  "filtre.motor": "Engine model",
  "filtre.stok": "Availability",
  "filtre.temizle": "Clear filters",

  // Search
  "ara.baslik": "Search",
  "ara.aranan": "Searched: {sorgu}",
  "ara.sonucSayisi": "{sayi} results found",
  "ara.yukleniyor": "Searching…",
  "ara.ipucu": "You can type the part number with or without spaces; both give the same result.",
  "ara.jsGerekli": "Search requires JavaScript in your browser. You can also ask us for the part directly on WhatsApp.",
  "ara.bosBaslik": "We couldn't find that part",
  "ara.bosMetin":
    "Send the number or a photo of the part on WhatsApp and we'll check availability and get back to you.",
  "ara.whatsappBos": "Ask on WhatsApp",
  "ara.waMesaj": "Hello, I'm looking for this part: {sorgu}",

  // Quote form
  "teklif.baslik": "Request a quote for this part",
  "teklif.aciklama": "Leave your details — we usually reply the same day.",
  "form.ad": "Your name",
  "form.iletisim": "Phone or e-mail",
  "form.adet": "Quantity",
  "form.mesaj": "Your message (optional)",
  "form.gonder": "Request quote",
  "form.kvkkOnay": "I have read and accept the personal data processing notice.",
  "form.kvkkBaglanti": "Privacy notice",
  "form.zorunlu": "Required field",
  "form.onizleme":
    "This is a preview; form submission goes live very soon. For now, reach us on WhatsApp or by phone.",
  "form.gonderiliyor": "Sending…",
  "teklif.onayBaslik": "Your request has been received",
  "teklif.onayMetin": "We usually get back to you the same day.",
  "teklif.hata": "Could not send. Please reach us by phone or WhatsApp.",

  // Contact
  "iletisim.formBaslik": "Write to us",
  "iletisim.harita": "Location",
  "iletisim.bilgiler": "Contact details",
  "iletisim.eposta": "E-mail",
  "iletisim.adres": "Address",
  "iletisim.saatler": "Working hours",

  // 404
  "404.baslik": "Page not found",
  "404.metin":
    "The page you're looking for may have moved or been removed. Find your part by its number, or ask us on WhatsApp.",
  "404.anasayfa": "Back to home",

  // 410 (permanently removed old pages)
  "410.baslik": "This page is no longer available",
  "410.metin":
    "This page from our old site has been removed. Find the part you need by its number, or ask us on WhatsApp — we'll help.",
};

// ar / fr / ru — Claude taslak çevirisi (Aralık 2026). Şartname §7 gereği
// yayından önce anadili konuşan biri gözden geçirmeli. Eksik anahtar boş kalır,
// t() İngilizce'ye düşer. "genel.todo" bilerek çevrilmedi: yer tutucu
// metnin İngilizce kalması seed-guard'ın onu yakalamasını sağlar.
const bosIskelet: UISozluk = Object.fromEntries(
  Object.keys(tr).map((k) => [k, ""]),
);

const ar: UISozluk = {
  ...bosIskelet,
  "site.ad": "Pekparts",
  "site.sahip": "Pekmezcioğlu Otomotiv",
  "site.aciklama":
    "قطع غيار لمحركات معدات البناء والمولدات والجرارات والحافلات. قطع دويتز الأصلية والبديلة.",

  "a11y.anaIcerige": "انتقل إلى المحتوى الرئيسي",
  "a11y.menuAc": "افتح القائمة",
  "a11y.menuKapat": "أغلق القائمة",

  "nav.anasayfa": "الرئيسية",
  "nav.urunler": "المنتجات",
  "nav.markalar": "العلامات التجارية",
  "nav.hakkimizda": "من نحن",
  "nav.iletisim": "اتصل بنا",

  "ara.etiket": "ابحث عن قطعة",
  "ara.placeholder": "رقم القطعة أو اسمها…",
  "ara.buton": "بحث",

  "ustbar.telefon": "الهاتف",
  "ustbar.whatsapp": "واتساب",

  "dil.sec": "اللغة",

  "whatsapp.acikla": "راسلنا على واتساب",
  "whatsapp.mesaj": "مرحباً، أريد معلومات عن قطعة غيار.",

  "urun.whatsappSiparis": "اسأل / اطلب عبر واتساب",
  "urun.whatsappMesaj": "مرحباً، أريد معلومات عن هذه القطعة:\n{marka} · {no} · {ad}",
  "sor.baslik": "لم تجد ما تبحث عنه؟",
  "sor.metin": "أرسل رقم القطعة أو صورتها على واتساب، وسنبحث عنها ونرد عليك.",
  "sor.buton": "اسأل عن قطعة على واتساب",

  "hero.baslik": "قطع غيار محركات دويتز من إسطنبول",
  "hero.altbaslik":
    "في هذا المجال منذ عام 1976. قطع غيار لمحركات معدات البناء والمولدات والجرارات والحافلات، وفي مقدمتها دويتز. أدخل رقم القطعة وسنتحقق من توفرها.",

  "yapim.baslik": "جارٍ تحميل الكتالوج",
  "yapim.metin": "كتالوج المنتجات والبحث متاحان قريباً. حتى ذلك الحين، تواصل معنا مباشرة بخصوص القطعة التي تحتاجها.",

  "iletisim.baslik": "تبحث عن قطعة؟",
  "iletisim.metin": "أرسل رقم القطعة أو صورتها، وسنتحقق من توفرها في اليوم نفسه.",

  "home.kategoriler": "الفئات",
  "home.markalar": "تصفح حسب العلامة التجارية",
  "home.oneCikan": "منتجات مميزة",
  "home.tumunuGor": "عرض الكل",
  "home.hakkindaBaslik": "عن Pekparts",
  "home.hakkindaMetin":
    "منذ عام 1976 نورّد قطع غيار لمحركات معدات البناء والمولدات والجرارات والحافلات، وخاصة دويتز. ابحث برقم القطعة وسنخبرك بحالة التوفر في اليوم نفسه.",
  "home.hakkindaBag": "المزيد عنا",
  "home.seoBaslik": "مورّد ومصدّر قطع غيار دويتز",
  "home.seoAciklama":
    "قطع غيار محركات دويتز: فلاتر وجوانات وقطع نظام الوقود. قطع متوفرة لمعدات البناء والمولدات والجرارات والحافلات، مع الشحن إلى جميع أنحاء العالم.",

  "footer.hakkinda": "الشركة",
  "footer.iletisim": "اتصل بنا",
  "footer.yasal": "قانوني",
  "footer.kvkk": "إشعار الخصوصية (KVKK)",
  "footer.cerez": "سياسة ملفات تعريف الارتباط",
  "footer.haklar": "جميع الحقوق محفوظة.",
  "footer.markaNot":
    "نورّد قطع غيار لمحركات دويتز وغيرها. تُستخدم أسماء العلامات التجارية فقط للدلالة على توافق القطع.",

  "stok.stokta": "متوفر",
  "stok.siparise-bagli": "حسب الطلب",
  "stok.tukendi": "غير متوفر",

  "urun.fiyatSor": "اسأل عن السعر",
  "urun.uyumluMotorlar": "المحركات المتوافقة",
  "urun.marka": "العلامة التجارية",
  "urun.kategori": "الفئة",
  "urun.parcaNo": "رقم القطعة",
  "urun.muadilNo": "الرقم البديل",
  "urun.digerYazim": "يُكتب أيضاً",
  "urun.gorselYok": "الصورة قريباً",
  "urun.gorselAcilim": "{ad} — رقم القطعة {no}",
  "urun.detay": "تفاصيل المنتج",
  "urun.digerMotor": "+{sayi} محركات أخرى",
  "urun.seoKapanis": "اسأل عن السعر على واتساب أو اطلب عرض سعر. الشحن من إسطنبول.",

  "seo.hakkimizda":
    "عن Pekparts، علامة تابعة لشركة Pekmezcioğlu Otomotiv: مورّد في إسطنبول لقطع غيار محركات دويتز وغيرها من محركات الديزل منذ عام 1976.",
  "seo.iletisim":
    "تواصل مع Pekparts عبر الهاتف أو واتساب أو البريد الإلكتروني. العنوان: İkitelli OSB، Başakşehir، إسطنبول. أرسل رقم القطعة وسنرد في اليوم نفسه.",

  "liste.tumUrunler": "جميع المنتجات",
  "liste.kategoriBaslik": "{ad}",
  "liste.markaBaslik": "قطع غيار {ad}",
  "liste.markaAciklama":
    "قطع غيار {ad}: {kategoriler} والمزيد. {sayi} قطعة في الكتالوج. ابحث برقم القطعة واحصل على السعر عبر واتساب.",
  "liste.kategoriSeoBaslik": "{ad} – قطع غيار المحركات",
  "liste.kategoriAciklama":
    "{ad}: {sayi} قطعة في الكتالوج، منها {markalar}. ابحث برقم القطعة واحصل على السعر عبر واتساب. الشحن من إسطنبول.",
  "liste.markaMotorBaslik": "{marka} · {motor}",
  "liste.sonucSayisi": "{sayi} منتج",
  "liste.sonucYok": "لا توجد منتجات تطابق هذه الفلاتر.",
  "filtre.baslik": "الفلاتر",
  "filtre.ac": "افتح الفلاتر",
  "filtre.kategori": "الفئة",
  "filtre.marka": "العلامة التجارية",
  "filtre.motor": "طراز المحرك",
  "filtre.stok": "التوفر",
  "filtre.temizle": "مسح الفلاتر",

  "ara.baslik": "بحث",
  "ara.aranan": "نتائج البحث عن: {sorgu}",
  "ara.sonucSayisi": "تم العثور على {sayi} نتيجة",
  "ara.yukleniyor": "جارٍ البحث…",
  "ara.ipucu": "يمكنك كتابة رقم القطعة مع المسافات أو بدونها، والنتيجة واحدة.",
  "ara.jsGerekli": "يتطلب البحث تفعيل JavaScript في متصفحك. يمكنك أيضاً السؤال عن القطعة مباشرة على واتساب.",
  "ara.bosBaslik": "لم نعثر على هذه القطعة",
  "ara.bosMetin": "أرسل الرقم أو صورة القطعة على واتساب، وسنتحقق من توفرها ونرد عليك.",
  "ara.whatsappBos": "اسأل على واتساب",
  "ara.waMesaj": "مرحباً، أبحث عن هذه القطعة: {sorgu}",

  "teklif.baslik": "اطلب عرض سعر لهذه القطعة",
  "teklif.aciklama": "اترك بياناتك، وعادةً نرد في اليوم نفسه.",
  "form.ad": "الاسم",
  "form.iletisim": "الهاتف أو البريد الإلكتروني",
  "form.adet": "الكمية",
  "form.mesaj": "رسالتك (اختياري)",
  "form.gonder": "اطلب عرض سعر",
  "form.kvkkOnay": "قرأت إشعار معالجة البيانات الشخصية وأوافق عليه.",
  "form.kvkkBaglanti": "إشعار الخصوصية",
  "form.zorunlu": "حقل مطلوب",
  "form.onizleme": "هذه معاينة؛ سيتم تفعيل إرسال النموذج قريباً. حتى ذلك الحين، تواصل معنا عبر واتساب أو الهاتف.",
  "form.gonderiliyor": "جارٍ الإرسال…",
  "teklif.onayBaslik": "تم استلام طلبك",
  "teklif.onayMetin": "عادةً نرد عليك في اليوم نفسه.",
  "teklif.hata": "تعذر الإرسال. يرجى التواصل معنا عبر الهاتف أو واتساب.",

  "iletisim.formBaslik": "راسلنا",
  "iletisim.harita": "الموقع",
  "iletisim.bilgiler": "بيانات الاتصال",
  "iletisim.eposta": "البريد الإلكتروني",
  "iletisim.adres": "العنوان",
  "iletisim.saatler": "ساعات العمل",

  "404.baslik": "الصفحة غير موجودة",
  "404.metin": "ربما نُقلت الصفحة التي تبحث عنها أو حُذفت. ابحث عن القطعة برقمها، أو اسألنا على واتساب.",
  "404.anasayfa": "العودة إلى الرئيسية",

  "410.baslik": "هذه الصفحة لم تعد متاحة",
  "410.metin": "حُذفت هذه الصفحة من موقعنا القديم. ابحث عن القطعة التي تحتاجها برقمها، أو اسألنا على واتساب وسنساعدك.",
};

const fr: UISozluk = {
  ...bosIskelet,
  "site.ad": "Pekparts",
  "site.sahip": "Pekmezcioğlu Otomotiv",
  "site.aciklama":
    "Pièces détachées pour moteurs d’engins de chantier, de groupes électrogènes, de tracteurs et de bus. Pièces Deutz d’origine et adaptables.",

  "a11y.anaIcerige": "Aller au contenu principal",
  "a11y.menuAc": "Ouvrir le menu",
  "a11y.menuKapat": "Fermer le menu",

  "nav.anasayfa": "Accueil",
  "nav.urunler": "Produits",
  "nav.markalar": "Marques",
  "nav.hakkimizda": "À propos",
  "nav.iletisim": "Contact",

  "ara.etiket": "Rechercher une pièce",
  "ara.placeholder": "Référence ou nom de la pièce…",
  "ara.buton": "Rechercher",

  "ustbar.telefon": "Téléphone",
  "ustbar.whatsapp": "WhatsApp",

  "dil.sec": "Langue",

  "whatsapp.acikla": "Écrivez-nous sur WhatsApp",
  "whatsapp.mesaj": "Bonjour, je souhaite des informations sur une pièce.",

  "urun.whatsappSiparis": "Demander / commander sur WhatsApp",
  "urun.whatsappMesaj": "Bonjour, je souhaite des informations sur cette pièce :\n{marka} · {no} · {ad}",
  "sor.baslik": "Vous ne trouvez pas ce que vous cherchez ?",
  "sor.metin": "Envoyez la référence ou une photo de la pièce sur WhatsApp : nous la trouvons et revenons vers vous.",
  "sor.buton": "Demander une pièce sur WhatsApp",

  "hero.baslik": "Pièces détachées pour moteurs Deutz, depuis Istanbul",
  "hero.altbaslik":
    "Dans le métier depuis 1976. Pièces détachées pour moteurs d’engins de chantier, de groupes électrogènes, de tracteurs et de bus, Deutz en tête. Saisissez la référence et nous vérifions le stock.",

  "yapim.baslik": "Chargement du catalogue",
  "yapim.metin": "Le catalogue et la recherche arrivent très bientôt. En attendant, contactez-nous directement pour la pièce dont vous avez besoin.",

  "iletisim.baslik": "Vous cherchez une pièce ?",
  "iletisim.metin": "Envoyez la référence ou une photo : nous vérifions la disponibilité le jour même.",

  "home.kategoriler": "Catégories",
  "home.markalar": "Parcourir par marque",
  "home.oneCikan": "Produits à la une",
  "home.tumunuGor": "Tout voir",
  "home.hakkindaBaslik": "À propos de Pekparts",
  "home.hakkindaMetin":
    "Depuis 1976, nous fournissons des pièces détachées pour moteurs d’engins de chantier, de groupes électrogènes, de tracteurs et de bus, surtout Deutz. Recherchez par référence et nous vous indiquons la disponibilité le jour même.",
  "home.hakkindaBag": "En savoir plus",
  "home.seoBaslik": "Fournisseur et exportateur de pièces Deutz",
  "home.seoAciklama":
    "Pièces détachées pour moteurs Deutz : filtres, joints, pièces du circuit d’injection. Pièces en stock pour engins de chantier, groupes électrogènes, tracteurs et bus, expédiées dans le monde entier.",

  "footer.hakkinda": "Entreprise",
  "footer.iletisim": "Contact",
  "footer.yasal": "Mentions légales",
  "footer.kvkk": "Politique de confidentialité (KVKK)",
  "footer.cerez": "Politique relative aux cookies",
  "footer.haklar": "Tous droits réservés.",
  "footer.markaNot":
    "Nous fournissons des pièces pour moteurs Deutz et d’autres marques. Les noms de marque servent uniquement à indiquer la compatibilité.",

  "stok.stokta": "En stock",
  "stok.siparise-bagli": "Sur commande",
  "stok.tukendi": "Épuisé",

  "urun.fiyatSor": "Demander le prix",
  "urun.uyumluMotorlar": "Moteurs compatibles",
  "urun.marka": "Marque",
  "urun.kategori": "Catégorie",
  "urun.parcaNo": "Réf.",
  "urun.muadilNo": "Réf. équivalente",
  "urun.digerYazim": "Autres écritures",
  "urun.gorselYok": "Image bientôt disponible",
  "urun.gorselAcilim": "{ad} — réf. {no}",
  "urun.detay": "Détail du produit",
  "urun.digerMotor": "+{sayi} autres moteurs",
  "urun.seoKapanis": "Demandez le prix sur WhatsApp ou un devis. Expédition depuis Istanbul.",

  "seo.hakkimizda":
    "À propos de Pekparts, marque de Pekmezcioğlu Otomotiv : fournisseur stambouliote de pièces pour moteurs Deutz et autres moteurs diesel depuis 1976.",
  "seo.iletisim":
    "Contactez Pekparts par téléphone, WhatsApp ou e-mail. Adresse : İkitelli OSB, Başakşehir, Istanbul. Envoyez votre référence, nous répondons le jour même.",

  "liste.tumUrunler": "Tous les produits",
  "liste.kategoriBaslik": "{ad}",
  "liste.markaBaslik": "Pièces détachées {ad}",
  "liste.markaAciklama":
    "Pièces détachées {ad} : {kategoriler} et plus. {sayi} pièces au catalogue. Recherchez par référence et obtenez un prix sur WhatsApp.",
  "liste.kategoriSeoBaslik": "{ad} – Pièces détachées moteur",
  "liste.kategoriAciklama":
    "{ad} : {sayi} pièces au catalogue, dont {markalar}. Recherchez par référence et obtenez un prix sur WhatsApp. Expédition depuis Istanbul.",
  "liste.markaMotorBaslik": "{marka} · {motor}",
  "liste.sonucSayisi": "{sayi} produits",
  "liste.sonucYok": "Aucun produit ne correspond à ces filtres.",
  "filtre.baslik": "Filtres",
  "filtre.ac": "Ouvrir les filtres",
  "filtre.kategori": "Catégorie",
  "filtre.marka": "Marque",
  "filtre.motor": "Modèle de moteur",
  "filtre.stok": "Disponibilité",
  "filtre.temizle": "Effacer les filtres",

  "ara.baslik": "Recherche",
  "ara.aranan": "Recherche : {sorgu}",
  "ara.sonucSayisi": "{sayi} résultats",
  "ara.yukleniyor": "Recherche en cours…",
  "ara.ipucu": "Vous pouvez saisir la référence avec ou sans espaces : le résultat est le même.",
  "ara.jsGerekli": "La recherche nécessite JavaScript dans votre navigateur. Vous pouvez aussi nous demander la pièce directement sur WhatsApp.",
  "ara.bosBaslik": "Nous n’avons pas trouvé cette pièce",
  "ara.bosMetin": "Envoyez la référence ou une photo de la pièce sur WhatsApp : nous vérifions la disponibilité et revenons vers vous.",
  "ara.whatsappBos": "Demander sur WhatsApp",
  "ara.waMesaj": "Bonjour, je cherche cette pièce : {sorgu}",

  "teklif.baslik": "Demander un devis pour cette pièce",
  "teklif.aciklama": "Laissez vos coordonnées : nous répondons généralement le jour même.",
  "form.ad": "Votre nom",
  "form.iletisim": "Téléphone ou e-mail",
  "form.adet": "Quantité",
  "form.mesaj": "Votre message (facultatif)",
  "form.gonder": "Demander un devis",
  "form.kvkkOnay": "J’ai lu et j’accepte la notice sur le traitement des données personnelles.",
  "form.kvkkBaglanti": "Politique de confidentialité",
  "form.zorunlu": "Champ obligatoire",
  "form.onizleme": "Ceci est un aperçu ; l’envoi du formulaire sera bientôt activé. En attendant, contactez-nous sur WhatsApp ou par téléphone.",
  "form.gonderiliyor": "Envoi en cours…",
  "teklif.onayBaslik": "Votre demande a bien été reçue",
  "teklif.onayMetin": "Nous répondons généralement le jour même.",
  "teklif.hata": "Envoi impossible. Contactez-nous par téléphone ou sur WhatsApp.",

  "iletisim.formBaslik": "Écrivez-nous",
  "iletisim.harita": "Localisation",
  "iletisim.bilgiler": "Coordonnées",
  "iletisim.eposta": "E-mail",
  "iletisim.adres": "Adresse",
  "iletisim.saatler": "Horaires",

  "404.baslik": "Page introuvable",
  "404.metin": "La page que vous cherchez a peut-être été déplacée ou supprimée. Trouvez votre pièce par sa référence, ou demandez-nous sur WhatsApp.",
  "404.anasayfa": "Retour à l’accueil",

  "410.baslik": "Cette page n’existe plus",
  "410.metin": "Cette page de notre ancien site a été supprimée. Trouvez la pièce dont vous avez besoin par sa référence, ou demandez-nous sur WhatsApp : nous vous aiderons.",
};

const ru: UISozluk = {
  ...bosIskelet,
  "site.ad": "Pekparts",
  "site.sahip": "Pekmezcioğlu Otomotiv",
  "site.aciklama":
    "Запчасти для двигателей строительной техники, генераторов, тракторов и автобусов. Оригинальные и неоригинальные запчасти Deutz.",

  "a11y.anaIcerige": "Перейти к основному содержанию",
  "a11y.menuAc": "Открыть меню",
  "a11y.menuKapat": "Закрыть меню",

  "nav.anasayfa": "Главная",
  "nav.urunler": "Каталог",
  "nav.markalar": "Бренды",
  "nav.hakkimizda": "О компании",
  "nav.iletisim": "Контакты",

  "ara.etiket": "Поиск запчастей",
  "ara.placeholder": "Номер или название детали…",
  "ara.buton": "Найти",

  "ustbar.telefon": "Телефон",
  "ustbar.whatsapp": "WhatsApp",

  "dil.sec": "Язык",

  "whatsapp.acikla": "Написать в WhatsApp",
  "whatsapp.mesaj": "Здравствуйте, хочу узнать о запчасти.",

  "urun.whatsappSiparis": "Спросить / заказать в WhatsApp",
  "urun.whatsappMesaj": "Здравствуйте, хочу узнать об этой детали:\n{marka} · {no} · {ad}",
  "sor.baslik": "Не нашли нужную деталь?",
  "sor.metin": "Отправьте номер детали или её фото в WhatsApp — мы найдём её и ответим вам.",
  "sor.buton": "Спросить о детали в WhatsApp",

  "hero.baslik": "Запчасти для двигателей Deutz из Стамбула",
  "hero.altbaslik":
    "Работаем с 1976 года. Запчасти для двигателей строительной техники, генераторов, тракторов и автобусов, прежде всего Deutz. Введите номер детали, и мы проверим наличие.",

  "yapim.baslik": "Каталог загружается",
  "yapim.metin": "Каталог и поиск скоро появятся. Пока что свяжитесь с нами напрямую по нужной детали.",

  "iletisim.baslik": "Ищете деталь?",
  "iletisim.metin": "Отправьте номер детали или фото, и мы проверим наличие в тот же день.",

  "home.kategoriler": "Категории",
  "home.markalar": "Поиск по бренду",
  "home.oneCikan": "Избранные товары",
  "home.tumunuGor": "Смотреть все",
  "home.hakkindaBaslik": "О Pekparts",
  "home.hakkindaMetin":
    "С 1976 года мы поставляем запчасти для двигателей строительной техники, генераторов, тракторов и автобусов, прежде всего Deutz. Ищите по номеру детали, и мы сообщим о наличии в тот же день.",
  "home.hakkindaBag": "Подробнее",
  "home.seoBaslik": "Поставщик и экспортёр запчастей Deutz",
  "home.seoAciklama":
    "Запчасти для двигателей Deutz: фильтры, прокладки, детали топливной системы. Запчасти в наличии для строительной техники, генераторов, тракторов и автобусов с доставкой по всему миру.",

  "footer.hakkinda": "Компания",
  "footer.iletisim": "Контакты",
  "footer.yasal": "Правовая информация",
  "footer.kvkk": "Политика конфиденциальности (KVKK)",
  "footer.cerez": "Политика использования cookie",
  "footer.haklar": "Все права защищены.",
  "footer.markaNot":
    "Мы поставляем запчасти для двигателей Deutz и других брендов. Названия брендов используются только для указания совместимости.",

  "stok.stokta": "В наличии",
  "stok.siparise-bagli": "Под заказ",
  "stok.tukendi": "Нет в наличии",

  "urun.fiyatSor": "Узнать цену",
  "urun.uyumluMotorlar": "Совместимые двигатели",
  "urun.marka": "Бренд",
  "urun.kategori": "Категория",
  "urun.parcaNo": "Номер детали",
  "urun.muadilNo": "Номер аналога",
  "urun.digerYazim": "Другие варианты записи",
  "urun.gorselYok": "Фото скоро появится",
  "urun.gorselAcilim": "{ad} — номер детали {no}",
  "urun.detay": "Подробнее о товаре",
  "urun.digerMotor": "ещё двигателей: {sayi}",
  "urun.seoKapanis": "Узнайте цену в WhatsApp или запросите предложение. Отправка из Стамбула.",

  "seo.hakkimizda":
    "О Pekparts — бренде компании Pekmezcioğlu Otomotiv, поставщика запчастей для двигателей Deutz и других дизельных двигателей из Стамбула с 1976 года.",
  "seo.iletisim":
    "Свяжитесь с Pekparts по телефону, в WhatsApp или по e-mail. Адрес: İkitelli OSB, Başakşehir, Стамбул. Отправьте номер детали — ответим в тот же день.",

  "liste.tumUrunler": "Все товары",
  "liste.kategoriBaslik": "{ad}",
  "liste.markaBaslik": "Запчасти {ad}",
  "liste.markaAciklama":
    "Запчасти {ad}: {kategoriler} и другое. В каталоге деталей: {sayi}. Ищите по номеру детали и узнавайте цену в WhatsApp.",
  "liste.kategoriSeoBaslik": "{ad} – запчасти для двигателей",
  "liste.kategoriAciklama":
    "{ad}: деталей в каталоге: {sayi}, в том числе {markalar}. Ищите по номеру детали и узнавайте цену в WhatsApp. Отправка из Стамбула.",
  "liste.markaMotorBaslik": "{marka} · {motor}",
  "liste.sonucSayisi": "Товаров: {sayi}",
  "liste.sonucYok": "Нет товаров по этим фильтрам.",
  "filtre.baslik": "Фильтры",
  "filtre.ac": "Открыть фильтры",
  "filtre.kategori": "Категория",
  "filtre.marka": "Бренд",
  "filtre.motor": "Модель двигателя",
  "filtre.stok": "Наличие",
  "filtre.temizle": "Сбросить фильтры",

  "ara.baslik": "Поиск",
  "ara.aranan": "Запрос: {sorgu}",
  "ara.sonucSayisi": "Найдено: {sayi}",
  "ara.yukleniyor": "Идёт поиск…",
  "ara.ipucu": "Номер детали можно вводить с пробелами или без — результат будет одинаковым.",
  "ara.jsGerekli": "Для поиска нужен JavaScript в браузере. Вы также можете спросить о детали напрямую в WhatsApp.",
  "ara.bosBaslik": "Мы не нашли эту деталь",
  "ara.bosMetin": "Отправьте номер или фото детали в WhatsApp — мы проверим наличие и ответим вам.",
  "ara.whatsappBos": "Спросить в WhatsApp",
  "ara.waMesaj": "Здравствуйте, ищу эту деталь: {sorgu}",

  "teklif.baslik": "Запросить цену на эту деталь",
  "teklif.aciklama": "Оставьте контакты — обычно мы отвечаем в тот же день.",
  "form.ad": "Ваше имя",
  "form.iletisim": "Телефон или e-mail",
  "form.adet": "Количество",
  "form.mesaj": "Сообщение (необязательно)",
  "form.gonder": "Запросить цену",
  "form.kvkkOnay": "Я прочитал(а) уведомление об обработке персональных данных и согласен(на).",
  "form.kvkkBaglanti": "Политика конфиденциальности",
  "form.zorunlu": "Обязательное поле",
  "form.onizleme": "Это предварительный просмотр; отправка формы скоро заработает. Пока что пишите нам в WhatsApp или звоните.",
  "form.gonderiliyor": "Отправка…",
  "teklif.onayBaslik": "Ваш запрос получен",
  "teklif.onayMetin": "Обычно мы отвечаем в тот же день.",
  "teklif.hata": "Не удалось отправить. Свяжитесь с нами по телефону или в WhatsApp.",

  "iletisim.formBaslik": "Напишите нам",
  "iletisim.harita": "Расположение",
  "iletisim.bilgiler": "Контактные данные",
  "iletisim.eposta": "E-mail",
  "iletisim.adres": "Адрес",
  "iletisim.saatler": "Часы работы",

  "404.baslik": "Страница не найдена",
  "404.metin": "Страница, которую вы ищете, могла быть перемещена или удалена. Найдите деталь по номеру или спросите нас в WhatsApp.",
  "404.anasayfa": "На главную",

  "410.baslik": "Эта страница больше недоступна",
  "410.metin": "Эта страница нашего старого сайта удалена. Найдите нужную деталь по номеру или спросите нас в WhatsApp — мы поможем.",
};

export const ui: Record<Dil, UISozluk> = { tr, en, ar, fr, ru };

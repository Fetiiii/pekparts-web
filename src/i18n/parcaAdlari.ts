// Kategori ve parça adı çevirileri (ar/fr/ru). Sanity'de o dilde ad YOKSA
// build anında bunlar kullanılır; Sanity'ye girilen çeviri her zaman önce gelir.
//
// TASLAK — Claude tarafından Aralık 2026'da yazıldı. Şartname §7 gereği yayına
// almadan önce her dilde anadili konuşan biri (tercihen sektörden) kontrol etmeli.
//
// Parça adları İngilizce ada göre eşlenir (büyük/küçük harf ve tire önemsiz).
// Yeni bir ürün adı eklenince buraya bir satır eklenmezse o ürün İngilizce kalır.

import type { Cevrilebilir } from "@/lib/tipler";

type Ceviri = { ar: string; fr: string; ru: string };

export const KATEGORI_ADLARI: Record<string, Ceviri> = {
  diger: { ar: "أخرى", fr: "Autres pièces", ru: "Прочее" },
  filtreler: { ar: "الفلاتر", fr: "Filtres", ru: "Фильтры" },
  "gasketlar-keceler": { ar: "الجوانات والأختام", fr: "Joints et bagues d'étanchéité", ru: "Прокладки и уплотнения" },
  "kayis-kasnak": { ar: "السيور والبكرات", fr: "Courroies et poulies", ru: "Ремни и шкивы" },
  "motor-ic-parcalari": { ar: "أجزاء المحرك الداخلية", fr: "Pièces internes du moteur", ru: "Внутренние детали двигателя" },
  pompalar: { ar: "المضخات", fr: "Pompes", ru: "Насосы" },
  "sensor-elektrik": { ar: "الحساسات والكهرباء", fr: "Capteurs et électricité", ru: "Датчики и электрика" },
  "sogutma-sistemi": { ar: "نظام التبريد", fr: "Système de refroidissement", ru: "Система охлаждения" },
  turbo: { ar: "الشاحن التوربيني", fr: "Turbocompresseur", ru: "Турбокомпрессор" },
  "yakit-sistemi": { ar: "نظام حقن الوقود", fr: "Système d'injection", ru: "Топливная система" },
  "yatak-burc": { ar: "السبائك والجلب", fr: "Coussinets et bagues", ru: "Вкладыши и втулки" },
};

// [İngilizce ad, ar, fr, ru]
const PARCA_TABLOSU: [string, string, string, string][] = [
  ["Actuator", "مشغّل", "Actionneur", "Исполнительный механизм"],
  ["Air Blower Cover Gasket", "جوان غطاء منفاخ الهواء", "Joint de couvercle de soufflante", "Прокладка крышки воздуходувки"],
  ["Air Filter", "فلتر هواء", "Filtre à air", "Воздушный фильтр"],
  ["Big End Bearing", "سبيكة ذراع التوصيل", "Coussinet de bielle", "Вкладыш шатунный"],
  ["Big End Bearing 0,25 Oversized", "سبيكة ذراع التوصيل مقاس زائد 0.25", "Coussinet de bielle cote réparation +0,25", "Вкладыш шатунный ремонтный +0,25"],
  ["Big End Bush", "جلبة ذراع التوصيل", "Bague de tête de bielle", "Втулка нижней головки шатуна"],
  ["Blower Jacket", "غلاف المنفاخ", "Carter de soufflante", "Кожух вентилятора"],
  ["Bracket", "حامل", "Support", "Кронштейн"],
  ["Breather Valve", "صمام التنفيس", "Soupape de reniflard", "Клапан сапуна"],
  ["Cable Harness", "ضفيرة أسلاك", "Faisceau de câbles", "Жгут проводов"],
  ["Camshaft Bearing", "سبيكة عمود الكامات", "Coussinet d'arbre à cames", "Вкладыш распредвала"],
  ["Camshaft Bush", "جلبة عمود الكامات", "Bague d'arbre à cames", "Втулка распредвала"],
  ["Clutch Sleeve", "جلبة القابض", "Manchon d'embrayage", "Втулка сцепления"],
  ["Connecting Rod", "ذراع التوصيل", "Bielle", "Шатун"],
  ["Conrod Bearing", "سبيكة ذراع التوصيل", "Coussinet de bielle", "Вкладыш шатунный"],
  ["Conrod Bearing 0,50 Oversized", "سبيكة ذراع التوصيل مقاس زائد 0.50", "Coussinet de bielle cote réparation +0,50", "Вкладыш шатунный ремонтный +0,50"],
  ["Conrod Bush", "جلبة ذراع التوصيل", "Bague de bielle", "Втулка шатуна"],
  ["Conta Seti", "طقم جوانات", "Jeu de joints", "Комплект прокладок"],
  ["Control Rod", "قضيب التحكم", "Tige de commande", "Тяга управления"],
  ["Control Unit", "وحدة التحكم", "Unité de commande", "Блок управления"],
  ["Converter", "محوّل", "Convertisseur", "Преобразователь"],
  ["Crankcase", "علبة عمود المرفق", "Carter moteur", "Картер двигателя"],
  ["Crankschaft Bearing 0,25 Oversized", "سبيكة عمود المرفق مقاس زائد 0.25", "Coussinet de vilebrequin cote réparation +0,25", "Вкладыш коренной ремонтный +0,25"],
  ["Crankschaft Bearing Set", "طقم سبائك عمود المرفق", "Jeu de coussinets de vilebrequin", "Комплект коренных вкладышей"],
  ["Crankshaft Bearing", "سبيكة عمود المرفق", "Coussinet de vilebrequin", "Вкладыш коренной"],
  ["Cylinder Head", "رأس الأسطوانة", "Culasse", "Головка блока цилиндров"],
  ["Cylinder Head Cover", "غطاء رأس الأسطوانة", "Couvre-culasse", "Крышка головки блока цилиндров"],
  ["Cylinder Head Gasket", "جوان رأس الأسطوانة", "Joint de culasse", "Прокладка ГБЦ"],
  ["Cylinder Liner Kit", "طقم قميص الأسطوانة", "Kit chemise de cylindre", "Комплект гильзы цилиндра"],
  ["Cylinder Sleeve", "قميص الأسطوانة", "Chemise de cylindre", "Гильза цилиндра"],
  ["Diesel Nozzle Fuel Injector", "بخاخ وقود ديزل", "Injecteur diesel", "Дизельная форсунка"],
  ["Dosing Pump", "مضخة جرعات", "Pompe doseuse", "Дозирующий насос"],
  ["Engine", "محرك", "Moteur", "Двигатель"],
  ["Exhaust Manifold Gasket", "جوان مجمع العادم", "Joint de collecteur d'échappement", "Прокладка выпускного коллектора"],
  ["Exhaust Valve", "صمام العادم", "Soupape d'échappement", "Выпускной клапан"],
  ["Fan Clutch", "قابض المروحة", "Embrayage de ventilateur", "Муфта вентилятора"],
  ["Fuel Filter", "فلتر وقود", "Filtre à carburant", "Топливный фильтр"],
  ["Fuel Filter Head", "رأس فلتر الوقود", "Tête de filtre à carburant", "Корпус топливного фильтра"],
  ["Fuel Heating", "سخان الوقود", "Réchauffeur de carburant", "Подогреватель топлива"],
  ["Fuel Injection Pump", "مضخة حقن الوقود", "Pompe d'injection", "Топливный насос высокого давления (ТНВД)"],
  ["Fuel Injector", "بخاخ وقود", "Injecteur de carburant", "Топливная форсунка"],
  ["Fuel Prefilter", "فلتر وقود أولي", "Préfiltre à carburant", "Фильтр грубой очистки топлива"],
  ["Fuel Pump", "مضخة وقود", "Pompe à carburant", "Топливный насос"],
  ["Fuel Rail", "مجرى الوقود", "Rampe d'injection", "Топливная рампа"],
  ["Full Gasket Kit", "طقم جوانات كامل", "Pochette de joints complète", "Полный комплект прокладок"],
  ["Gasket", "جوان", "Joint", "Прокладка"],
  ["Head Gasket", "جوان رأس الأسطوانة", "Joint de culasse", "Прокладка ГБЦ"],
  ["Heating Flange", "فلنجة تسخين", "Bride de préchauffage", "Фланец подогрева воздуха"],
  ["Housing", "غلاف", "Boîtier", "Корпус"],
  ["Hydraulic Pump", "مضخة هيدروليكية", "Pompe hydraulique", "Гидравлический насос"],
  ["Injection Pump", "مضخة حقن", "Pompe d'injection", "Насос впрыска (ТНВД)"],
  ["Injector", "بخاخ", "Injecteur", "Форсунка"],
  ["Injector Pump", "مضخة حقن", "Pompe d'injection", "Насос впрыска (ТНВД)"],
  ["Intake Manifold Gasket", "جوان مجمع السحب", "Joint de collecteur d'admission", "Прокладка впускного коллектора"],
  ["Interconnect Cable", "كابل توصيل", "Câble de liaison", "Соединительный кабель"],
  ["Interconnection Cable", "كابل توصيل", "Câble de liaison", "Соединительный кабель"],
  ["Level Sensor", "حساس مستوى", "Capteur de niveau", "Датчик уровня"],
  ["Lubricating Oil Pump", "مضخة زيت التزييت", "Pompe de lubrification", "Масляный насос системы смазки"],
  ["Main Bearing", "سبيكة رئيسية", "Coussinet de palier", "Вкладыш коренной"],
  ["Oil Cooler", "مبرد زيت", "Refroidisseur d'huile", "Масляный радиатор"],
  ["Oil Cooler Cover Gasket", "جوان غطاء مبرد الزيت", "Joint de couvercle de refroidisseur d'huile", "Прокладка крышки масляного радиатора"],
  ["Oil Filter", "فلتر زيت", "Filtre à huile", "Масляный фильтр"],
  ["Oil Level Sensor", "حساس مستوى الزيت", "Capteur de niveau d'huile", "Датчик уровня масла"],
  ["Oil Pan Gasket", "جوان كرتير الزيت", "Joint de carter d'huile", "Прокладка поддона картера"],
  ["Oil Pressure Switch", "حساس ضغط الزيت", "Manocontact de pression d'huile", "Датчик давления масла"],
  ["Oil Pump", "مضخة زيت", "Pompe à huile", "Масляный насос"],
  ["Oil Pump Gasket", "جوان مضخة الزيت", "Joint de pompe à huile", "Прокладка масляного насоса"],
  ["Oil Seal", "صوفة زيت", "Joint spi", "Сальник"],
  ["Pipe/Line/Lead", "أنبوب", "Tuyau / conduite", "Трубка / магистраль"],
  ["Piston", "مكبس (بستم)", "Piston", "Поршень"],
  ["Piston Cooling Nozzle", "بخاخ تبريد المكبس", "Gicleur de refroidissement de piston", "Форсунка охлаждения поршня"],
  ["Piston Ring Set", "طقم شنابر المكبس", "Jeu de segments", "Комплект поршневых колец"],
  ["Plug", "سدادة", "Bouchon", "Заглушка"],
  ["Plug-in Connector", "موصل كهربائي", "Connecteur", "Штекерный разъём"],
  ["Pressure Sensor", "حساس ضغط", "Capteur de pression", "Датчик давления"],
  ["Pulley", "بكرة", "Poulie", "Шкив"],
  ["Pump Gear Set", "طقم تروس المضخة", "Jeu de pignons de pompe", "Комплект шестерён насоса"],
  ["Pump Shaft", "عمود المضخة", "Arbre de pompe", "Вал насоса"],
  ["Pushrod", "قضيب الدفع", "Tige de culbuteur", "Штанга толкателя"],
  ["Relay", "مرحّل (ريليه)", "Relais", "Реле"],
  ["Relief Valve", "صمام تنفيس الضغط", "Soupape de décharge", "Редукционный клапан"],
  ["Repair Kit", "طقم إصلاح", "Kit de réparation", "Ремкомплект"],
  ["Repair Set", "طقم إصلاح", "Kit de réparation", "Ремкомплект"],
  ["Ring", "حلقة", "Bague", "Кольцо"],
  ["Rocker Arm Shaft", "عمود الأذرع المتأرجحة", "Axe de culbuteurs", "Ось коромысел"],
  ["Roller Tappet", "تابع بكرة", "Poussoir à galet", "Роликовый толкатель"],
  ["Rubber Sleeve", "جلبة مطاطية", "Manchon en caoutchouc", "Резиновая втулка"],
  ["Sensor", "حساس", "Capteur", "Датчик"],
  ["Sensor Cable", "كابل الحساس", "Câble de capteur", "Кабель датчика"],
  ["Service Gauge", "مقياس الصيانة", "Indicateur d'entretien", "Сервисный индикатор"],
  ["Slide Valve", "صمام منزلق", "Tiroir", "Золотник"],
  ["Small End Bushes", "جلب ذراع التوصيل", "Bagues de pied de bielle", "Втулки верхней головки шатуна"],
  ["Solenoid", "ملف لولبي (سلونويد)", "Solénoïde", "Соленоид"],
  ["Speed Sensor", "حساس السرعة", "Capteur de vitesse", "Датчик частоты вращения"],
  ["Tank", "خزان", "Réservoir", "Бак"],
  ["Temperature Sensor", "حساس الحرارة", "Capteur de température", "Датчик температуры"],
  ["Thermostat", "ثرموستات", "Thermostat", "Термостат"],
  ["Throttle Lever", "ذراع الخانق", "Levier d'accélérateur", "Рычаг управления оборотами"],
  ["Throttle Valve", "صمام الخانق", "Papillon des gaz", "Дроссельная заслонка"],
  ["Thrust Washer", "حلقة دفع", "Rondelle de butée", "Упорная шайба"],
  ["Timing Belt", "سير التوقيت", "Courroie de distribution", "Ремень ГРМ"],
  ["Turbocharger", "شاحن توربيني (تيربو)", "Turbocompresseur", "Турбокомпрессор"],
  ["V-Belt", "سير V", "Courroie trapézoïdale", "Клиновой ремень"],
  ["V-Grooved Pulley", "بكرة سير V", "Poulie à gorge en V", "Шкив клинового ремня"],
  ["Valve Cover Gasket", "جوان غطاء الصمامات", "Joint de cache-culbuteurs", "Прокладка клапанной крышки"],
  ["Valve Guide", "دليل الصمام", "Guide de soupape", "Направляющая втулка клапана"],
  ["Valve Mechanism Cover Gasket", "جوان غطاء آلية الصمامات", "Joint de cache-culbuteurs", "Прокладка клапанной крышки"],
  ["Valve Seat", "قاعدة الصمام", "Siège de soupape", "Седло клапана"],
  ["Valve Seat Insert", "حلقة قاعدة الصمام", "Bague de siège de soupape", "Вставное седло клапана"],
  ["Water Pipe", "أنبوب الماء", "Tuyau d'eau", "Водяная трубка"],
  ["Water Pump", "مضخة ماء", "Pompe à eau", "Водяной насос (помпа)"],
  ["Water Pump Gasket", "جوان مضخة الماء", "Joint de pompe à eau", "Прокладка водяного насоса"],
];

/** Eşleme anahtarı: küçük harf, tire/boşluk farkı yok ("Level-Sensor" = "level sensor"). */
export function adAnahtari(ad: string): string {
  return ad.toLowerCase().replace(/[-\s]+/g, " ").trim();
}

const PARCA_ADLARI = new Map(PARCA_TABLOSU.map(([en, ar, fr, ru]) => [adAnahtari(en), { ar, fr, ru }]));

/** Eksik ar/fr/ru alanlarını tablodan doldurur; var olan değerlere dokunmaz. */
function tamamla(alan: Cevrilebilir, ceviri: Ceviri | undefined): Cevrilebilir {
  if (!ceviri) return alan;
  return { ...alan, ar: alan.ar || ceviri.ar, fr: alan.fr || ceviri.fr, ru: alan.ru || ceviri.ru };
}

export function parcaAdiCevir(ad: Cevrilebilir): Cevrilebilir {
  return tamamla(ad, PARCA_ADLARI.get(adAnahtari(ad.en || ad.tr || "")));
}

export function kategoriAdiCevir(slug: string, ad: Cevrilebilir): Cevrilebilir {
  return tamamla(ad, KATEGORI_ADLARI[slug]);
}

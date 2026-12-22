/* ===== Ayarlar ===== */
const DONATION_URL = ""; // Bağış linki eklendiğinde bağış bölümü otomatik görünür.
const HOME_PRODUCTS = 6;
const HOME_NEWS = 5;
const NEWS_PER_PAGE = 5;

const LANGS = [
  { code:"tr", name:"Türkçe" }, { code:"en", name:"English" }, { code:"es", name:"Español" },
  { code:"de", name:"Deutsch" }, { code:"fr", name:"Français" }, { code:"ru", name:"Русский" },
  { code:"it", name:"Italiano" }, { code:"pt", name:"Português" }, { code:"ar", name:"العربية" },
  { code:"zh", name:"中文" }, { code:"ja", name:"日本語" }, { code:"ko", name:"한국어" },
  { code:"hi", name:"हिन्दी" }, { code:"id", name:"Bahasa Indonesia" }, { code:"nl", name:"Nederlands" },
  { code:"pl", name:"Polski" }
];
const RTL = ["ar"];

/* ===== Arayüz metinleri ===== */
const UI = {
  tr:{contactNav:"İletişim",contactTitle:"İletişim",contactText:"Bize e-posta veya GitHub üzerinden ulaşabilirsiniz.",emailLabel:"E-posta",githubLabel:"GitHub",products:"Ürünler",news:"Duyurular",settings:"Ayarlar",theme:"Görünüm",language:"Dil",system:"Sistem",light:"Açık",dark:"Koyu",heroTitle:"Yazılımı sade, işe yarar ve herkes için",heroLead:"Canomorph; diyagram, dil öğrenme, ses ve günlük yaşamı kolaylaştıran araçlar geliştirir.",heroCta:"Ürünleri keşfet",productsTitle:"Ürünlerimiz",allProducts:"Tüm ürünleri görüntüle",newsTitle:"Duyurular",allNews:"Tüm duyuruları görüntüle",prev:"Önceki",next:"Sonraki",donateTitle:"Bizi destekleyin",donateText:"Geliştirdiğimiz uygulamaları ücretsiz ve açık tutmamıza yardımcı olabilirsiniz.",donateBtn:"Bağış yap",site:"Web sitesi",repo:"Kaynak kodu",download:"İndir",allNewsTitle:"Tüm duyurular",allProductsTitle:"Tüm ürünler"},
  en:{contactNav:"Contact",contactTitle:"Contact",contactText:"You can reach us by email or on GitHub.",emailLabel:"Email",githubLabel:"GitHub",products:"Products",news:"News",settings:"Settings",theme:"Appearance",language:"Language",system:"System",light:"Light",dark:"Dark",heroTitle:"Simple, useful software for everyone",heroLead:"Canomorph builds tools for diagrams, language learning, audio and everyday life.",heroCta:"Explore products",productsTitle:"Our products",allProducts:"View all products",newsTitle:"News",allNews:"View all news",prev:"Previous",next:"Next",donateTitle:"Support us",donateText:"You can help us keep the apps we build free and open.",donateBtn:"Donate",site:"Website",repo:"Source code",download:"Download",allNewsTitle:"All news",allProductsTitle:"All products"},
  es:{contactNav:"Contacto",contactTitle:"Contacto",contactText:"Puedes contactarnos por correo electrónico o en GitHub.",emailLabel:"Correo electrónico",githubLabel:"GitHub",products:"Productos",news:"Anuncios",settings:"Ajustes",theme:"Apariencia",language:"Idioma",system:"Sistema",light:"Claro",dark:"Oscuro",heroTitle:"Software sencillo y útil para todos",heroLead:"Canomorph crea herramientas para diagramas, aprendizaje de idiomas, audio y la vida diaria.",heroCta:"Explorar productos",productsTitle:"Nuestros productos",allProducts:"Ver todos los productos",newsTitle:"Anuncios",allNews:"Ver todos los anuncios",prev:"Anterior",next:"Siguiente",donateTitle:"Apóyanos",donateText:"Puedes ayudarnos a mantener gratuitas y abiertas las aplicaciones que creamos.",donateBtn:"Donar",site:"Sitio web",repo:"Código fuente",download:"Descargar",allNewsTitle:"Todos los anuncios",allProductsTitle:"Todos los productos"},
  de:{contactNav:"Kontakt",contactTitle:"Kontakt",contactText:"Sie erreichen uns per E-Mail oder auf GitHub.",emailLabel:"E-Mail",githubLabel:"GitHub",products:"Produkte",news:"Neuigkeiten",settings:"Einstellungen",theme:"Darstellung",language:"Sprache",system:"System",light:"Hell",dark:"Dunkel",heroTitle:"Einfache, nützliche Software für alle",heroLead:"Canomorph entwickelt Werkzeuge für Diagramme, Sprachenlernen, Audio und den Alltag.",heroCta:"Produkte entdecken",productsTitle:"Unsere Produkte",allProducts:"Alle Produkte anzeigen",newsTitle:"Neuigkeiten",allNews:"Alle Neuigkeiten anzeigen",prev:"Zurück",next:"Weiter",donateTitle:"Unterstützen Sie uns",donateText:"Sie können uns helfen, unsere Apps kostenlos und offen zu halten.",donateBtn:"Spenden",site:"Webseite",repo:"Quellcode",download:"Herunterladen",allNewsTitle:"Alle Neuigkeiten",allProductsTitle:"Alle Produkte"},
  fr:{contactNav:"Contact",contactTitle:"Contact",contactText:"Vous pouvez nous joindre par e-mail ou sur GitHub.",emailLabel:"E-mail",githubLabel:"GitHub",products:"Produits",news:"Actualités",settings:"Paramètres",theme:"Apparence",language:"Langue",system:"Système",light:"Clair",dark:"Sombre",heroTitle:"Des logiciels simples et utiles pour tous",heroLead:"Canomorph crée des outils pour les diagrammes, l'apprentissage des langues, l'audio et le quotidien.",heroCta:"Découvrir les produits",productsTitle:"Nos produits",allProducts:"Voir tous les produits",newsTitle:"Actualités",allNews:"Voir toutes les actualités",prev:"Précédent",next:"Suivant",donateTitle:"Soutenez-nous",donateText:"Vous pouvez nous aider à garder nos applications gratuites et ouvertes.",donateBtn:"Faire un don",site:"Site web",repo:"Code source",download:"Télécharger",allNewsTitle:"Toutes les actualités",allProductsTitle:"Tous les produits"},
  ru:{contactNav:"Контакты",contactTitle:"Контакты",contactText:"Вы можете связаться с нами по электронной почте или на GitHub.",emailLabel:"Эл. почта",githubLabel:"GitHub",products:"Продукты",news:"Новости",settings:"Настройки",theme:"Оформление",language:"Язык",system:"Системная",light:"Светлая",dark:"Тёмная",heroTitle:"Простое и полезное ПО для всех",heroLead:"Canomorph создаёт инструменты для диаграмм, изучения языков, звука и повседневной жизни.",heroCta:"Смотреть продукты",productsTitle:"Наши продукты",allProducts:"Все продукты",newsTitle:"Новости",allNews:"Все новости",prev:"Назад",next:"Вперёд",donateTitle:"Поддержите нас",donateText:"Вы можете помочь нам сохранить наши приложения бесплатными и открытыми.",donateBtn:"Пожертвовать",site:"Сайт",repo:"Исходный код",download:"Скачать",allNewsTitle:"Все новости",allProductsTitle:"Все продукты"},
  it:{contactNav:"Contatti",contactTitle:"Contatti",contactText:"Puoi contattarci via e-mail o su GitHub.",emailLabel:"E-mail",githubLabel:"GitHub",products:"Prodotti",news:"Annunci",settings:"Impostazioni",theme:"Aspetto",language:"Lingua",system:"Sistema",light:"Chiaro",dark:"Scuro",heroTitle:"Software semplice e utile per tutti",heroLead:"Canomorph crea strumenti per diagrammi, apprendimento delle lingue, audio e vita quotidiana.",heroCta:"Esplora i prodotti",productsTitle:"I nostri prodotti",allProducts:"Vedi tutti i prodotti",newsTitle:"Annunci",allNews:"Vedi tutti gli annunci",prev:"Precedente",next:"Successivo",donateTitle:"Sostienici",donateText:"Puoi aiutarci a mantenere gratuite e aperte le app che sviluppiamo.",donateBtn:"Dona",site:"Sito web",repo:"Codice sorgente",download:"Scarica",allNewsTitle:"Tutti gli annunci",allProductsTitle:"Tutti i prodotti"},
  pt:{contactNav:"Contato",contactTitle:"Contato",contactText:"Você pode nos contatar por e-mail ou no GitHub.",emailLabel:"E-mail",githubLabel:"GitHub",products:"Produtos",news:"Novidades",settings:"Configurações",theme:"Aparência",language:"Idioma",system:"Sistema",light:"Claro",dark:"Escuro",heroTitle:"Software simples e útil para todos",heroLead:"A Canomorph cria ferramentas para diagramas, aprendizado de idiomas, áudio e o dia a dia.",heroCta:"Explorar produtos",productsTitle:"Nossos produtos",allProducts:"Ver todos os produtos",newsTitle:"Novidades",allNews:"Ver todas as novidades",prev:"Anterior",next:"Próximo",donateTitle:"Apoie-nos",donateText:"Você pode nos ajudar a manter os aplicativos que criamos gratuitos e abertos.",donateBtn:"Doar",site:"Site",repo:"Código-fonte",download:"Baixar",allNewsTitle:"Todas as novidades",allProductsTitle:"Todos os produtos"},
  ar:{contactNav:"اتصل بنا",contactTitle:"اتصل بنا",contactText:"يمكنك التواصل معنا عبر البريد الإلكتروني أو على GitHub.",emailLabel:"البريد الإلكتروني",githubLabel:"GitHub",products:"المنتجات",news:"الإعلانات",settings:"الإعدادات",theme:"المظهر",language:"اللغة",system:"النظام",light:"فاتح",dark:"داكن",heroTitle:"برمجيات بسيطة ومفيدة للجميع",heroLead:"تطور Canomorph أدوات للرسوم البيانية وتعلم اللغات والصوت والحياة اليومية.",heroCta:"استكشف المنتجات",productsTitle:"منتجاتنا",allProducts:"عرض جميع المنتجات",newsTitle:"الإعلانات",allNews:"عرض جميع الإعلانات",prev:"السابق",next:"التالي",donateTitle:"ادعمنا",donateText:"يمكنك مساعدتنا في إبقاء التطبيقات التي نطورها مجانية ومفتوحة المصدر.",donateBtn:"تبرع",site:"الموقع",repo:"الشفرة المصدرية",download:"تحميل",allNewsTitle:"جميع الإعلانات",allProductsTitle:"جميع المنتجات"},
  zh:{contactNav:"联系我们",contactTitle:"联系我们",contactText:"您可以通过电子邮件或 GitHub 与我们联系。",emailLabel:"电子邮件",githubLabel:"GitHub",products:"产品",news:"动态",settings:"设置",theme:"外观",language:"语言",system:"跟随系统",light:"浅色",dark:"深色",heroTitle:"简洁实用的软件，服务所有人",heroLead:"Canomorph 开发图表、语言学习、音频及日常生活工具。",heroCta:"探索产品",productsTitle:"我们的产品",allProducts:"查看全部产品",newsTitle:"动态",allNews:"查看全部动态",prev:"上一页",next:"下一页",donateTitle:"支持我们",donateText:"您的支持可以帮助我们让所开发的应用保持免费和开放。",donateBtn:"捐赠",site:"网站",repo:"源代码",download:"下载",allNewsTitle:"全部动态",allProductsTitle:"全部产品"},
  ja:{contactNav:"お問い合わせ",contactTitle:"お問い合わせ",contactText:"メールまたは GitHub からご連絡いただけます。",emailLabel:"メール",githubLabel:"GitHub",products:"製品",news:"お知らせ",settings:"設定",theme:"テーマ",language:"言語",system:"システム",light:"ライト",dark:"ダーク",heroTitle:"誰にでも使いやすく役立つソフトウェア",heroLead:"Canomorph は図表、語学学習、オーディオ、日常生活を助けるツールを開発しています。",heroCta:"製品を見る",productsTitle:"製品一覧",allProducts:"すべての製品を見る",newsTitle:"お知らせ",allNews:"すべてのお知らせを見る",prev:"前へ",next:"次へ",donateTitle:"応援する",donateText:"開発中のアプリを無料かつオープンに保つためにご支援いただけます。",donateBtn:"寄付する",site:"ウェブサイト",repo:"ソースコード",download:"ダウンロード",allNewsTitle:"すべてのお知らせ",allProductsTitle:"すべての製品"},
  ko:{contactNav:"문의",contactTitle:"문의",contactText:"이메일 또는 GitHub로 연락해 주세요.",emailLabel:"이메일",githubLabel:"GitHub",products:"제품",news:"공지",settings:"설정",theme:"테마",language:"언어",system:"시스템",light:"라이트",dark:"다크",heroTitle:"모두를 위한 간단하고 유용한 소프트웨어",heroLead:"Canomorph는 다이어그램, 언어 학습, 오디오, 일상생활을 돕는 도구를 만듭니다.",heroCta:"제품 둘러보기",productsTitle:"우리의 제품",allProducts:"모든 제품 보기",newsTitle:"공지",allNews:"모든 공지 보기",prev:"이전",next:"다음",donateTitle:"후원하기",donateText:"개발한 앱을 무료이며 열린 상태로 유지하는 데 도움을 주실 수 있습니다.",donateBtn:"후원하기",site:"웹사이트",repo:"소스 코드",download:"다운로드",allNewsTitle:"모든 공지",allProductsTitle:"모든 제품"},
  hi:{contactNav:"संपर्क",contactTitle:"संपर्क",contactText:"आप हमसे ईमेल या GitHub पर संपर्क कर सकते हैं।",emailLabel:"ईमेल",githubLabel:"GitHub",products:"उत्पाद",news:"घोषणाएँ",settings:"सेटिंग्स",theme:"थीम",language:"भाषा",system:"सिस्टम",light:"लाइट",dark:"डार्क",heroTitle:"सभी के लिए सरल और उपयोगी सॉफ़्टवेयर",heroLead:"Canomorph डायग्राम, भाषा सीखने, ऑडियो और रोज़मर्रा के काम के लिए उपकरण बनाता है।",heroCta:"उत्पाद देखें",productsTitle:"हमारे उत्पाद",allProducts:"सभी उत्पाद देखें",newsTitle:"घोषणाएँ",allNews:"सभी घोषणाएँ देखें",prev:"पिछला",next:"अगला",donateTitle:"हमारा समर्थन करें",donateText:"आप हमारे बनाए ऐप्स को मुफ़्त और खुला रखने में मदद कर सकते हैं।",donateBtn:"दान करें",site:"वेबसाइट",repo:"सोर्स कोड",download:"डाउनलोड",allNewsTitle:"सभी घोषणाएँ",allProductsTitle:"सभी उत्पाद"},
  id:{contactNav:"Kontak",contactTitle:"Kontak",contactText:"Anda dapat menghubungi kami melalui email atau GitHub.",emailLabel:"Email",githubLabel:"GitHub",products:"Produk",news:"Pengumuman",settings:"Pengaturan",theme:"Tampilan",language:"Bahasa",system:"Sistem",light:"Terang",dark:"Gelap",heroTitle:"Perangkat lunak sederhana dan berguna untuk semua",heroLead:"Canomorph membuat alat untuk diagram, belajar bahasa, audio, dan kehidupan sehari-hari.",heroCta:"Jelajahi produk",productsTitle:"Produk kami",allProducts:"Lihat semua produk",newsTitle:"Pengumuman",allNews:"Lihat semua pengumuman",prev:"Sebelumnya",next:"Berikutnya",donateTitle:"Dukung kami",donateText:"Anda dapat membantu kami menjaga aplikasi yang kami buat tetap gratis dan terbuka.",donateBtn:"Donasi",site:"Situs web",repo:"Kode sumber",download:"Unduh",allNewsTitle:"Semua pengumuman",allProductsTitle:"Semua produk"},
  nl:{contactNav:"Contact",contactTitle:"Contact",contactText:"U kunt ons bereiken via e-mail of op GitHub.",emailLabel:"E-mail",githubLabel:"GitHub",products:"Producten",news:"Nieuws",settings:"Instellingen",theme:"Weergave",language:"Taal",system:"Systeem",light:"Licht",dark:"Donker",heroTitle:"Eenvoudige, nuttige software voor iedereen",heroLead:"Canomorph ontwikkelt tools voor diagrammen, taalleren, audio en het dagelijks leven.",heroCta:"Ontdek producten",productsTitle:"Onze producten",allProducts:"Alle producten bekijken",newsTitle:"Nieuws",allNews:"Al het nieuws bekijken",prev:"Vorige",next:"Volgende",donateTitle:"Steun ons",donateText:"Je kunt ons helpen de apps die we maken gratis en open te houden.",donateBtn:"Doneren",site:"Website",repo:"Broncode",download:"Downloaden",allNewsTitle:"Al het nieuws",allProductsTitle:"Alle producten"},
  pl:{contactNav:"Kontakt",contactTitle:"Kontakt",contactText:"Możesz skontaktować się z nami e-mailem lub przez GitHub.",emailLabel:"E-mail",githubLabel:"GitHub",products:"Produkty",news:"Ogłoszenia",settings:"Ustawienia",theme:"Wygląd",language:"Język",system:"Systemowy",light:"Jasny",dark:"Ciemny",heroTitle:"Proste i przydatne oprogramowanie dla każdego",heroLead:"Canomorph tworzy narzędzia do diagramów, nauki języków, audio i codziennego życia.",heroCta:"Odkryj produkty",productsTitle:"Nasze produkty",allProducts:"Zobacz wszystkie produkty",newsTitle:"Ogłoszenia",allNews:"Zobacz wszystkie ogłoszenia",prev:"Poprzednia",next:"Następna",donateTitle:"Wesprzyj nas",donateText:"Możesz pomóc nam utrzymać tworzone przez nas aplikacje za darmo i otwarte.",donateBtn:"Przekaż darowiznę",site:"Strona",repo:"Kod źródłowy",download:"Pobierz",allNewsTitle:"Wszystkie ogłoszenia",allProductsTitle:"Wszystkie produkty"}
};

/* ===== Ürünler (ikon: görsel yolu veya emoji) ===== */
const PRODUCTS = [
  { id:"canomind", icon:{img:"assets/canomind-icon.png"}, date:"2026-11-03", links:[["site","https://canomorph.github.io/canomind.github.io/"],["repo","https://github.com/canomorph/canomind"],["download","https://github.com/canomorph/canomind/releases"]] },
  { id:"canolang", icon:{img:"assets/canolang-icon.png"}, date:"2026-11-01", links:[["site","https://canomorph.github.io/canolang.github.io/"]] },
  { id:"canoaudio", icon:{emoji:"🎚️"}, date:"2026-10-01", links:[["repo","https://github.com/canomorph/canoaudio-script"],["download","https://github.com/canomorph/canoaudio-script/releases"]] },
  { id:"otoparcam", icon:{emoji:"☀️"}, date:"2026-09-01", links:[["repo","https://github.com/canomorph/Otoparcam"]] }
];

const PT = {
  tr:{canomind:{n:"CanoMind",tag:"Masaüstü · Windows, macOS, Linux",d:"Mind map, akış şeması, organizasyon şeması ve Gantt planları için hafif diyagram editörü."},canolang:{n:"CanoLang",tag:"Web · Eğitim",d:"İngilizce öğrenme ve YDS, YÖKDİL, YDT gibi sınavlara hazırlık uygulaması."},canoaudio:{n:"CanoAudio",tag:"Tarayıcı · Userscript",d:"Web ses ve videosuna 10 bantlı ekolayzır ile bas, orta ve tiz kontrolleri ekler."},otoparcam:{n:"Otoparcam",tag:"Windows 11 · Masaüstü",d:"Kamerayla ekran parlaklığını otomatik ayarlayan, çevrimdışı çalışan uygulama."}},
  en:{canomind:{n:"CanoMind",tag:"Desktop · Windows, macOS, Linux",d:"A lightweight diagram editor for mind maps, flowcharts, org charts and Gantt plans."},canolang:{n:"CanoLang",tag:"Web · Education",d:"An app for learning English and preparing for exams such as YDS, YÖKDİL and YDT."},canoaudio:{n:"CanoAudio",tag:"Browser · Userscript",d:"Adds a 10-band equalizer and bass, mid and treble controls to web audio and video."},otoparcam:{n:"Otoparcam",tag:"Windows 11 · Desktop",d:"An offline app that adjusts screen brightness automatically using the camera."}},
  es:{canomind:{n:"CanoMind",tag:"Escritorio · Windows, macOS, Linux",d:"Editor de diagramas ligero para mapas mentales, diagramas de flujo, organigramas y Gantt."},canolang:{n:"CanoLang",tag:"Web · Educación",d:"Aplicación para aprender inglés y prepararse para exámenes como YDS, YÖKDİL e YDT."},canoaudio:{n:"CanoAudio",tag:"Navegador · Userscript",d:"Añade un ecualizador de 10 bandas y controles de graves, medios y agudos al audio y vídeo web."},otoparcam:{n:"Otoparcam",tag:"Windows 11 · Escritorio",d:"App sin conexión que ajusta el brillo de la pantalla automáticamente con la cámara."}},
  de:{canomind:{n:"CanoMind",tag:"Desktop · Windows, macOS, Linux",d:"Ein schlanker Diagramm-Editor für Mindmaps, Flussdiagramme, Organigramme und Gantt-Pläne."},canolang:{n:"CanoLang",tag:"Web · Bildung",d:"App zum Englischlernen und zur Vorbereitung auf Prüfungen wie YDS, YÖKDİL und YDT."},canoaudio:{n:"CanoAudio",tag:"Browser · Userscript",d:"Fügt Web-Audio und -Video einen 10-Band-Equalizer sowie Bass-, Mitten- und Höhenregler hinzu."},otoparcam:{n:"Otoparcam",tag:"Windows 11 · Desktop",d:"Offline-App, die die Bildschirmhelligkeit mit der Kamera automatisch anpasst."}},
  fr:{canomind:{n:"CanoMind",tag:"Bureau · Windows, macOS, Linux",d:"Un éditeur de diagrammes léger pour cartes mentales, organigrammes, diagrammes de flux et Gantt."},canolang:{n:"CanoLang",tag:"Web · Éducation",d:"Application pour apprendre l'anglais et préparer des examens comme YDS, YÖKDİL et YDT."},canoaudio:{n:"CanoAudio",tag:"Navigateur · Userscript",d:"Ajoute un égaliseur 10 bandes et des commandes de basses, médiums et aigus à l'audio et à la vidéo."},otoparcam:{n:"Otoparcam",tag:"Windows 11 · Bureau",d:"Application hors ligne qui règle automatiquement la luminosité de l'écran grâce à la caméra."}},
  ru:{canomind:{n:"CanoMind",tag:"Десктоп · Windows, macOS, Linux",d:"Лёгкий редактор диаграмм для ментальных карт, блок-схем, оргсхем и диаграмм Ганта."},canolang:{n:"CanoLang",tag:"Веб · Образование",d:"Приложение для изучения английского и подготовки к экзаменам YDS, YÖKDİL и YDT."},canoaudio:{n:"CanoAudio",tag:"Браузер · Userscript",d:"Добавляет эквалайзер на 10 полос и регуляторы баса, середины и верхов к звуку и видео в браузере."},otoparcam:{n:"Otoparcam",tag:"Windows 11 · Десктоп",d:"Офлайн-приложение, которое автоматически регулирует яркость экрана с помощью камеры."}},
  it:{canomind:{n:"CanoMind",tag:"Desktop · Windows, macOS, Linux",d:"Editor di diagrammi leggero per mappe mentali, diagrammi di flusso, organigrammi e Gantt."},canolang:{n:"CanoLang",tag:"Web · Istruzione",d:"App per imparare l'inglese e prepararsi a esami come YDS, YÖKDİL e YDT."},canoaudio:{n:"CanoAudio",tag:"Browser · Userscript",d:"Aggiunge un equalizzatore a 10 bande e controlli di bassi, medi e acuti ad audio e video web."},otoparcam:{n:"Otoparcam",tag:"Windows 11 · Desktop",d:"App offline che regola automaticamente la luminosità dello schermo tramite la fotocamera."}},
  pt:{canomind:{n:"CanoMind",tag:"Desktop · Windows, macOS, Linux",d:"Editor de diagramas leve para mapas mentais, fluxogramas, organogramas e planos de Gantt."},canolang:{n:"CanoLang",tag:"Web · Educação",d:"Aplicativo para aprender inglês e se preparar para exames como YDS, YÖKDİL e YDT."},canoaudio:{n:"CanoAudio",tag:"Navegador · Userscript",d:"Adiciona um equalizador de 10 bandas e controles de graves, médios e agudos ao áudio e vídeo da web."},otoparcam:{n:"Otoparcam",tag:"Windows 11 · Desktop",d:"Aplicativo offline que ajusta o brilho da tela automaticamente usando a câmera."}},
  ar:{canomind:{n:"CanoMind",tag:"سطح المكتب · Windows وmacOS وLinux",d:"محرر رسوم بيانية خفيف للخرائط الذهنية والمخططات الانسيابية والهياكل التنظيمية وجداول غانت."},canolang:{n:"CanoLang",tag:"ويب · تعليم",d:"تطبيق لتعلم الإنجليزية والاستعداد لاختبارات مثل YDS وYÖKDİL وYDT."},canoaudio:{n:"CanoAudio",tag:"متصفح · Userscript",d:"يضيف معادلاً من 10 نطاقات وأدوات للجهير والمتوسط والحاد إلى الصوت والفيديو على الويب."},otoparcam:{n:"Otoparcam",tag:"Windows 11 · سطح المكتب",d:"تطبيق يعمل دون اتصال ويضبط سطوع الشاشة تلقائياً باستخدام الكاميرا."}},
  zh:{canomind:{n:"CanoMind",tag:"桌面端 · Windows、macOS、Linux",d:"轻量级图表编辑器，支持思维导图、流程图、组织结构图和甘特图。"},canolang:{n:"CanoLang",tag:"网页 · 教育",d:"用于学习英语及备考 YDS、YÖKDİL、YDT 等考试的应用。"},canoaudio:{n:"CanoAudio",tag:"浏览器 · 用户脚本",d:"为网页音频和视频添加10段均衡器及低音、中音、高音控制。"},otoparcam:{n:"Otoparcam",tag:"Windows 11 · 桌面端",d:"完全离线的应用，通过摄像头自动调节屏幕亮度。"}},
  ja:{canomind:{n:"CanoMind",tag:"デスクトップ · Windows、macOS、Linux",d:"マインドマップ、フローチャート、組織図、ガントチャートを作成できる軽量な図表エディタ。"},canolang:{n:"CanoLang",tag:"ウェブ · 教育",d:"英語学習と YDS、YÖKDİL、YDT などの試験対策のためのアプリ。"},canoaudio:{n:"CanoAudio",tag:"ブラウザ · ユーザースクリプト",d:"ウェブの音声や動画に10バンドのイコライザーと低・中・高音の調整を追加します。"},otoparcam:{n:"Otoparcam",tag:"Windows 11 · デスクトップ",d:"カメラを使って画面の明るさを自動調整する、オフラインで動作するアプリ。"}},
  ko:{canomind:{n:"CanoMind",tag:"데스크톱 · Windows, macOS, Linux",d:"마인드맵, 순서도, 조직도, 간트 차트를 만드는 가벼운 다이어그램 편집기입니다."},canolang:{n:"CanoLang",tag:"웹 · 교육",d:"영어 학습과 YDS, YÖKDİL, YDT 등 시험 준비를 위한 앱입니다."},canoaudio:{n:"CanoAudio",tag:"브라우저 · 유저스크립트",d:"웹 오디오와 비디오에 10밴드 이퀄라이저와 저음·중음·고음 조절 기능을 추가합니다."},otoparcam:{n:"Otoparcam",tag:"Windows 11 · 데스크톱",d:"카메라로 화면 밝기를 자동 조절하는 오프라인 앱입니다."}},
  hi:{canomind:{n:"CanoMind",tag:"डेस्कटॉप · Windows, macOS, Linux",d:"माइंड मैप, फ़्लोचार्ट, संगठन चार्ट और गैंट योजनाओं के लिए हल्का डायग्राम संपादक।"},canolang:{n:"CanoLang",tag:"वेब · शिक्षा",d:"अंग्रेज़ी सीखने और YDS, YÖKDİL, YDT जैसी परीक्षाओं की तैयारी का ऐप।"},canoaudio:{n:"CanoAudio",tag:"ब्राउज़र · Userscript",d:"वेब ऑडियो और वीडियो में 10-बैंड इक्वलाइज़र तथा बास, मिड और ट्रेबल नियंत्रण जोड़ता है।"},otoparcam:{n:"Otoparcam",tag:"Windows 11 · डेस्कटॉप",d:"कैमरे से स्क्रीन की चमक अपने-आप समायोजित करने वाला ऑफ़लाइन ऐप।"}},
  id:{canomind:{n:"CanoMind",tag:"Desktop · Windows, macOS, Linux",d:"Editor diagram ringan untuk mind map, bagan alur, bagan organisasi, dan rencana Gantt."},canolang:{n:"CanoLang",tag:"Web · Pendidikan",d:"Aplikasi belajar bahasa Inggris dan persiapan ujian seperti YDS, YÖKDİL, dan YDT."},canoaudio:{n:"CanoAudio",tag:"Browser · Userscript",d:"Menambahkan equalizer 10 pita serta kontrol bass, mid, dan treble pada audio dan video web."},otoparcam:{n:"Otoparcam",tag:"Windows 11 · Desktop",d:"Aplikasi offline yang menyesuaikan kecerahan layar otomatis menggunakan kamera."}},
  nl:{canomind:{n:"CanoMind",tag:"Desktop · Windows, macOS, Linux",d:"Een lichtgewicht diagrameditor voor mindmaps, stroomdiagrammen, organogrammen en Gantt-planningen."},canolang:{n:"CanoLang",tag:"Web · Onderwijs",d:"Een app om Engels te leren en je voor examens als YDS, YÖKDİL en YDT voor te bereiden."},canoaudio:{n:"CanoAudio",tag:"Browser · Userscript",d:"Voegt een 10-banden equalizer en bas-, midden- en hoogregeling toe aan web-audio en -video."},otoparcam:{n:"Otoparcam",tag:"Windows 11 · Desktop",d:"Een offline app die de schermhelheid automatisch aanpast met de camera."}},
  pl:{canomind:{n:"CanoMind",tag:"Komputer · Windows, macOS, Linux",d:"Lekki edytor diagramów do map myśli, schematów blokowych, schematów organizacyjnych i wykresów Gantta."},canolang:{n:"CanoLang",tag:"Web · Edukacja",d:"Aplikacja do nauki angielskiego i przygotowania do egzaminów YDS, YÖKDİL i YDT."},canoaudio:{n:"CanoAudio",tag:"Przeglądarka · Userscript",d:"Dodaje do dźwięku i wideo w sieci 10-pasmowy equalizer oraz regulację basów, średnich i wysokich tonów."},otoparcam:{n:"Otoparcam",tag:"Windows 11 · Komputer",d:"Działająca offline aplikacja, która automatycznie dostosowuje jasność ekranu za pomocą kamery."}}
};

/* ===== Duyurular (5'erli sayfalama) ===== */
const NEWS = [
  { date:"2026-11-29", t:{tr:"CanoMind 1.0.0 yayında",en:"CanoMind 1.0.0 is out",es:"CanoMind 1.0.0 ya está disponible",de:"CanoMind 1.0.0 ist erschienen",fr:"CanoMind 1.0.0 est disponible",ru:"Вышла CanoMind 1.0.0",it:"CanoMind 1.0.0 è disponibile",pt:"CanoMind 1.0.0 já está disponível",ar:"صدور CanoMind 1.0.0",zh:"CanoMind 1.0.0 已发布",ja:"CanoMind 1.0.0 をリリース",ko:"CanoMind 1.0.0 출시",hi:"CanoMind 1.0.0 जारी",id:"CanoMind 1.0.0 telah dirilis",nl:"CanoMind 1.0.0 is uit",pl:"CanoMind 1.0.0 już dostępny"},
    x:{tr:"Masaüstü diyagram editörünün ilk sürümü Windows, macOS ve Linux için kullanıma sunuldu.",en:"The first release of our desktop diagram editor is available for Windows, macOS and Linux.",es:"La primera versión del editor de diagramas está disponible para Windows, macOS y Linux.",de:"Die erste Version des Diagramm-Editors ist für Windows, macOS und Linux verfügbar.",fr:"La première version de l'éditeur de diagrammes est disponible pour Windows, macOS et Linux.",ru:"Первая версия редактора диаграмм доступна для Windows, macOS и Linux.",it:"La prima versione dell'editor di diagrammi è disponibile per Windows, macOS e Linux.",pt:"A primeira versão do editor de diagramas está disponível para Windows, macOS e Linux.",ar:"الإصدار الأول من محرر الرسوم البيانية متاح لنظامي Windows وmacOS وLinux.",zh:"桌面图表编辑器首个版本已支持 Windows、macOS 和 Linux。",ja:"図表エディタの最初のバージョンが Windows、macOS、Linux 向けに公開されました。",ko:"다이어그램 편집기의 첫 번째 버전이 Windows, macOS, Linux용으로 출시되었습니다.",hi:"डायग्राम संपादक का पहला संस्करण Windows, macOS और Linux के लिए उपलब्ध है।",id:"Rilis pertama editor diagram kami tersedia untuk Windows, macOS, dan Linux.",nl:"De eerste versie van onze diagrameditor is beschikbaar voor Windows, macOS en Linux.",pl:"Pierwsza wersja edytora diagramów jest dostępna dla Windows, macOS i Linux."} },
  { date:"2026-11-29", t:{tr:"CanoAudio userscript",en:"CanoAudio userscript",es:"Userscript CanoAudio",de:"CanoAudio-Userscript",fr:"Userscript CanoAudio",ru:"Userscript CanoAudio",it:"Userscript CanoAudio",pt:"Userscript CanoAudio",ar:"Userscript CanoAudio",zh:"CanoAudio 用户脚本",ja:"CanoAudio ユーザースクリプト",ko:"CanoAudio 유저스크립트",hi:"CanoAudio Userscript",id:"Userscript CanoAudio",nl:"CanoAudio-userscript",pl:"Userscript CanoAudio"},
    x:{tr:"Ekolayzır ve bas/orta/tiz kontrolleri GreasyFork üzerinden indirilebilir.",en:"The equalizer and bass/mid/treble controls can now be downloaded from GreasyFork.",es:"El ecualizador y los controles se pueden descargar desde GreasyFork.",de:"Equalizer und Bass-/Mitten-/Höhenregler sind jetzt über GreasyFork erhältlich.",fr:"L'égaliseur et les commandes sont désormais téléchargeables sur GreasyFork.",ru:"Эквалайзер и регуляторы доступны для скачивания на GreasyFork.",it:"L'equalizzatore e i controlli sono ora scaricabili da GreasyFork.",pt:"O equalizador e os controles agora podem ser baixados no GreasyFork.",ar:"أصبح المعادل وأدوات التحكم متاحة للتحميل من GreasyFork.",zh:"均衡器及高低音控制现可从 GreasyFork 下载。",ja:"イコライザーと低・中・高音の調整が GreasyFork からダウンロードできるようになりました。",ko:"이퀄라이저와 저·중·고음 조절 기능을 GreasyFork에서 다운로드할 수 있습니다.",hi:"इक्वलाइज़र और बास/मिड/ट्रेबल नियंत्रण अब GreasyFork से डाउनलोड किए जा सकते हैं।",id:"Equalizer dan kontrol bass/mid/treble kini dapat diunduh dari GreasyFork.",nl:"De equalizer en bas-/midden-/hoogregeling zijn nu te downloaden via GreasyFork.",pl:"Equalizer i regulacja basów, średnich oraz wysokich tonów są teraz dostępne na GreasyFork."} },
  { date:"2026-11-01", t:{tr:"CanoLang yayında",en:"CanoLang is live",es:"CanoLang ya está en línea",de:"CanoLang ist online",fr:"CanoLang est en ligne",ru:"CanoLang запущен",it:"CanoLang è online",pt:"CanoLang está no ar",ar:"CanoLang أصبح متاحاً",zh:"CanoLang 已上线",ja:"CanoLang を公開しました",ko:"CanoLang 출시",hi:"CanoLang लाइव है",id:"CanoLang sudah tersedia",nl:"CanoLang is live",pl:"CanoLang jest dostępny"},
    x:{tr:"İngilizce öğrenme ve sınav hazırlık uygulamamız web sitesinde yayında.",en:"Our English learning and exam preparation app is now live on its website.",es:"Nuestra aplicación de inglés y preparación de exámenes ya está en su sitio web.",de:"Unsere App zum Englischlernen und zur Prüfungsvorbereitung ist jetzt auf ihrer Webseite online.",fr:"Notre application d'anglais et de préparation aux examens est en ligne sur son site.",ru:"Наше приложение для изучения английского и подготовки к экзаменам доступно на сайте.",it:"La nostra app per l'inglese e la preparazione agli esami è online sul suo sito.",pt:"Nosso app de inglês e preparação para exames já está no site.",ar:"تطبيقنا لتعلم الإنجليزية والاستعداد للامتحانات متاح الآن على موقعه.",zh:"我们的英语学习与备考应用已在其网站上线。",ja:"英語学習と試験対策アプリがウェブサイトで公開されました。",ko:"영어 학습 및 시험 준비 앱이 웹사이트에서 공개되었습니다.",hi:"हमारा अंग्रेज़ी सीखने और परीक्षा तैयारी ऐप अब उसकी वेबसाइट पर उपलब्ध है।",id:"Aplikasi belajar bahasa Inggris dan persiapan ujian kami kini tersedia di situsnya.",nl:"Onze app voor Engels en examenvoorbereiding staat nu online op de website.",pl:"Nasza aplikacja do nauki angielskiego i przygotowania do egzaminów jest już dostępna na stronie."} },
  { date:"2026-10-01", t:{tr:"Otoparcam Windows 11 için",en:"Otoparcam for Windows 11",es:"Otoparcam para Windows 11",de:"Otoparcam für Windows 11",fr:"Otoparcam pour Windows 11",ru:"Otoparcam для Windows 11",it:"Otoparcam per Windows 11",pt:"Otoparcam para Windows 11",ar:"Otoparcam لنظام Windows 11",zh:"Otoparcam 适用于 Windows 11",ja:"Windows 11 向け Otoparcam",ko:"Windows 11용 Otoparcam",hi:"Windows 11 के लिए Otoparcam",id:"Otoparcam untuk Windows 11",nl:"Otoparcam voor Windows 11",pl:"Otoparcam dla Windows 11"},
    x:{tr:"Kamerayla parlaklığı otomatik ayarlayan uygulama çevrimdışı çalışıyor.",en:"The app that adjusts brightness automatically with the camera works fully offline.",es:"La app que ajusta el brillo con la cámara funciona sin conexión.",de:"Die App passt die Helligkeit per Kamera an und funktioniert offline.",fr:"L'application qui règle la luminosité avec la caméra fonctionne hors ligne.",ru:"Приложение, которое регулирует яркость с помощью камеры, работает офлайн.",it:"L'app che regola la luminosità con la fotocamera funziona offline.",pt:"O app que ajusta o brilho com a câmera funciona offline.",ar:"يعمل التطبيق الذي يضبط السطوع بالكاميرا دون اتصال.",zh:"通过摄像头自动调节亮度的应用可完全离线运行。",ja:"カメラで明るさを自動調整するアプリは完全オフラインで動作します。",ko:"카메라로 밝기를 자동 조절하는 앱은 완전히 오프라인에서 작동합니다.",hi:"कैमरे से चमक अपने-आप समायोजित करने वाला ऐप पूरी तरह ऑफ़लाइन चलता है।",id:"Aplikasi penyesuai kecerahan otomatis dengan kamera berjalan sepenuhnya offline.",nl:"De app die de helderheid automatisch met de camera aanpast werkt volledig offline.",pl:"Aplikacja automatycznie regulująca jasność kamerą działa w pełni offline."} },
  { date:"2026-09-01", t:{tr:"Canomorph web sitesi",en:"Canomorph website",es:"Sitio web de Canomorph",de:"Canomorph-Webseite",fr:"Site web de Canomorph",ru:"Сайт Canomorph",it:"Sito web di Canomorph",pt:"Site da Canomorph",ar:"موقع Canomorph",zh:"Canomorph 官网",ja:"Canomorph ウェブサイト",ko:"Canomorph 웹사이트",hi:"Canomorph वेबसाइट",id:"Situs web Canomorph",nl:"Canomorph-website",pl:"Strona Canomorph"},
    x:{tr:"Ürünlerimizi ve duyurularımızı tek yerden takip edebileceğiniz site yayında.",en:"Follow our products and announcements in one place on our new website.",es:"Sigue nuestros productos y anuncios en un solo lugar en nuestro nuevo sitio.",de:"Unsere Produkte und Neuigkeiten finden Sie jetzt auf einer Webseite.",fr:"Suivez nos produits et annonces au même endroit sur notre nouveau site.",ru:"Наши продукты и новости теперь на одном сайте.",it:"Segui prodotti e annunci in un unico posto sul nostro nuovo sito.",pt:"Acompanhe nossos produtos e anúncios em um só lugar no novo site.",ar:"تابع منتجاتنا وإعلاناتنا في مكان واحد على موقعنا الجديد.",zh:"在我们的新网站上一站式了解产品与动态。",ja:"新しいウェブサイトで製品とお知らせをまとめてご覧いただけます。",ko:"새 웹사이트에서 제품과 공지를 한곳에서 확인하세요.",hi:"हमारी नई वेबसाइट पर उत्पाद और घोषणाएँ एक ही जगह देखें।",id:"Ikuti produk dan pengumuman kami dalam satu tempat di situs baru kami.",nl:"Volg onze producten en nieuws op één plek op onze nieuwe website.",pl:"Śledź nasze produkty i ogłoszenia w jednym miejscu na nowej stronie."} },
  { date:"2026-08-01", t:{tr:"Yeni dil desteği",en:"New language support",es:"Nuevos idiomas",de:"Neue Sprachunterstützung",fr:"Nouvelles langues prises en charge",ru:"Поддержка новых языков",it:"Nuove lingue supportate",pt:"Novos idiomas suportados",ar:"دعم لغات جديدة",zh:"新增语言支持",ja:"新しい言語に対応",ko:"새 언어 지원",hi:"नई भाषाओं का समर्थन",id:"Dukungan bahasa baru",nl:"Nieuwe talen ondersteund",pl:"Nowe języki"},
    x:{tr:"Sitemiz 16 dilde kullanılabilir hale geldi.",en:"Our website is now available in 16 languages.",es:"Nuestro sitio ya está disponible en 16 idiomas.",de:"Unsere Webseite ist jetzt in 16 Sprachen verfügbar.",fr:"Notre site est désormais disponible en 16 langues.",ru:"Наш сайт теперь доступен на 16 языках.",it:"Il nostro sito è ora disponibile in 16 lingue.",pt:"Nosso site agora está disponível em 16 idiomas.",ar:"أصبح موقعنا متاحاً بـ16 لغة.",zh:"我们的网站现已支持 16 种语言。",ja:"ウェブサイトが16言語で利用できるようになりました。",ko:"웹사이트가 16개 언어로 제공됩니다.",hi:"हमारी वेबसाइट अब 16 भाषाओं में उपलब्ध है।",id:"Situs kami kini tersedia dalam 16 bahasa.",nl:"Onze website is nu beschikbaar in 16 talen.",pl:"Nasza strona jest teraz dostępna w 16 językach."} },
  { date:"2026-07-01", t:{tr:"Ekipte yeni üyeler",en:"New team members",es:"Nuevos miembros del equipo",de:"Neue Teammitglieder",fr:"Nouveaux membres de l'équipe",ru:"Новые участники команды",it:"Nuovi membri del team",pt:"Novos membros da equipe",ar:"أعضاء جدد في الفريق",zh:"团队新成员",ja:"チームに新メンバー",ko:"새 팀원",hi:"टीम में नए सदस्य",id:"Anggota tim baru",nl:"Nieuwe teamleden",pl:"Nowi członkowie zespołu"},
    x:{tr:"Canomorph ekibine yeni geliştiriciler katıldı.",en:"New developers have joined the Canomorph team.",es:"Nuevos desarrolladores se han unido al equipo de Canomorph.",de:"Neue Entwickler sind dem Canomorph-Team beigetreten.",fr:"De nouveaux développeurs ont rejoint l'équipe Canomorph.",ru:"В команду Canomorph пришли новые разработчики.",it:"Nuovi sviluppatori si sono uniti al team Canomorph.",pt:"Novos desenvolvedores entraram na equipe Canomorph.",ar:"انضم مطورون جدد إلى فريق Canomorph.",zh:"新的开发者加入了 Canomorph 团队。",ja:"新しい開発者が Canomorph チームに加わりました。",ko:"새로운 개발자가 Canomorph 팀에 합류했습니다.",hi:"Canomorph टीम में नए डेवलपर्स शामिल हुए हैं।",id:"Pengembang baru bergabung dengan tim Canomorph.",nl:"Nieuwe ontwikkelaars zijn toegetreden tot het Canomorph-team.",pl:"Nowi programiści dołączyli do zespołu Canomorph."} }
];

/* ===== Yardımcılar ===== */
const SUPPORTED = LANGS.map(l => l.code);
const detectLang = () => {
  for (const l of (navigator.languages || [navigator.language || "en"])) {
    const c = (l || "").slice(0, 2).toLowerCase();
    if (SUPPORTED.includes(c)) return c;
  }
  return "en";
};
let lang = localStorage.getItem("canomorph-lang") || detectLang();
let theme = localStorage.getItem("canomorph-theme") || "system";

const u = k => (UI[lang] && UI[lang][k]) || UI.en[k] || "";
const pt = (id, k) => ((PT[lang] && PT[lang][id]) || PT.en[id])[k];
const nt = (i, k) => { const f = NEWS[i][k === "t" ? "t" : "x"]; return f[lang] || f.en; };
const fmtDate = d => { try { return new Date(d).toLocaleDateString(lang, {year:"numeric",month:"long",day:"numeric"}); } catch(e){ return d; } };

const THEME_ORDER = ["system","light","dark"];
function applyTheme(v) {
  if (!THEME_ORDER.includes(v)) v = "system";
  theme = v;
  localStorage.setItem("canomorph-theme", v);
  document.documentElement.setAttribute("data-theme", v);
  document.querySelectorAll("#theme-btn .ti").forEach(i => i.style.display = i.dataset.t === v ? "block" : "none");
  const btn = document.getElementById("theme-btn");
  if (btn) btn.title = btn.getAttribute("aria-label");
}

function applyLang(l) {
  lang = SUPPORTED.includes(l) ? l : "en";
  localStorage.setItem("canomorph-lang", lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = RTL.includes(lang) ? "rtl" : "ltr";
  const ls = document.getElementById("lang-select");
  if (ls) ls.value = lang;
  renderPage();
}

const PRODUCTS_PER_PAGE = 9;
function productCard(p) {
  const icon = p.icon.img ? `<img src="${p.icon.img}" alt="">` : p.icon.emoji;
  return `<article class="card">
      <div class="ico">${icon}</div>
      <h3>${pt(p.id,"n")}</h3>
      <span class="tag">${pt(p.id,"tag")}</span>
      <p>${pt(p.id,"d")}</p>
      <div class="links">${p.links.map(([k,href]) =>
        `<a href="${href}" target="_blank" rel="noopener">${u(k)} →</a>`).join("")}</div></article>`;
}

function renderProducts(limit) {
  const grid = document.getElementById("product-grid");
  if (!grid) return;
  grid.innerHTML = PRODUCTS.slice(0, limit || PRODUCTS.length).map(productCard).join("");
}

function renderProductsPage() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;
  const pages = Math.max(1, Math.ceil(PRODUCTS.length / PRODUCTS_PER_PAGE));
  let page = parseInt(new URLSearchParams(location.search).get("page"), 10) || 1;
  page = Math.min(Math.max(1, page), pages);
  const start = (page - 1) * PRODUCTS_PER_PAGE;
  grid.innerHTML = PRODUCTS.slice(start, start + PRODUCTS_PER_PAGE).map(productCard).join("");
  renderPager("pager", pages, page, "products.html");
}

function renderPager(id, pages, page, base) {
  const pager = document.getElementById(id);
  if (!pager) return;
  if (pages <= 1) { pager.innerHTML = ""; return; }
  let html = page > 1 ? `<a href="${base}?page=${page-1}">‹ ${u("prev")}</a>` : `<span class="dis">‹ ${u("prev")}</span>`;
  for (let p = 1; p <= pages; p++)
    html += p === page ? `<span class="cur">${p}</span>` : `<a href="${base}?page=${p}">${p}</a>`;
  html += page < pages ? `<a href="${base}?page=${page+1}">${u("next")} ›</a>` : `<span class="dis">${u("next")} ›</span>`;
  pager.innerHTML = html;
}

function newsItem(i) {
  return `<li><time>${fmtDate(NEWS[i].date)}</time><h3>${nt(i,"t")}</h3><p>${nt(i,"x")}</p></li>`;
}

function renderHomeNews() {
  const list = document.getElementById("news-list");
  if (!list) return;
  list.innerHTML = NEWS.slice(0, HOME_NEWS).map((_, i) => newsItem(i)).join("");
  const more = document.getElementById("more-news");
  if (more) more.hidden = NEWS.length <= HOME_NEWS;
}

function renderNewsPage() {
  const list = document.getElementById("news-list");
  if (!list) return;
  const pages = Math.max(1, Math.ceil(NEWS.length / NEWS_PER_PAGE));
  let page = parseInt(new URLSearchParams(location.search).get("page"), 10) || 1;
  page = Math.min(Math.max(1, page), pages);
  const start = (page - 1) * NEWS_PER_PAGE;
  list.innerHTML = NEWS.slice(start, start + NEWS_PER_PAGE).map((_, j) => newsItem(start + j)).join("");
  renderPager("pager", pages, page, "news.html");
}

function renderDonate() {
  const sec = document.getElementById("donate");
  if (!sec) return;
  sec.hidden = !DONATION_URL;
  const btn = document.getElementById("donate-btn");
  if (btn) btn.href = DONATION_URL;
}

function translateStatic() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    if (!el.dataset.orig) el.dataset.orig = el.textContent.trim();
    el.textContent = u(el.dataset.i18n) || el.dataset.orig;
  });
}

function renderPage() {
  const page = document.body.dataset.page;
  translateStatic();
  if (page === "home") { renderProducts(HOME_PRODUCTS); renderHomeNews(); renderDonate(); }
  if (page === "products") renderProductsPage();
  if (page === "news") renderNewsPage();
}

document.addEventListener("DOMContentLoaded", () => {
  // Dil ve tema seçenekleri
  const ls = document.getElementById("lang-select");
  if (ls) {
    ls.innerHTML = LANGS.map(l => `<option value="${l.code}">${l.name}</option>`).join("");
    ls.addEventListener("change", e => applyLang(e.target.value));
  }
  const tbtn = document.getElementById("theme-btn");
  if (tbtn) tbtn.addEventListener("click", () => {
    applyTheme(THEME_ORDER[(THEME_ORDER.indexOf(theme) + 1) % THEME_ORDER.length]);
  });

  // Aktif menü bağlantısı
  document.querySelectorAll('[data-nav="' + document.body.dataset.page + '"]').forEach(a => a.classList.add("active"));

  applyTheme(theme);
  applyLang(lang);
});

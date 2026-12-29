import type { DemoLocale } from "./types";

export type ElectronicsView = "showcase" | "specs" | "catalog" | "buy";
export type CatalogCategory = "all" | "headphones" | "speakers" | "earbuds" | "accessories";
export type EditionId = "standard" | "studio";

export interface FinishOption {
  id: string;
  sku: string;
  shellHex: string;
  cushionHex: string;
  bandHex: string;
  accentHex: string;
  glowRgba: string;
  name: Record<DemoLocale, string>;
  finishType: Record<DemoLocale, string>;
  description: Record<DemoLocale, string>;
}

export interface ScrollChapter {
  id: string;
  index: string;
  eyebrow: Record<DemoLocale, string>;
  title: Record<DemoLocale, string>;
  body: Record<DemoLocale, string>;
  metrics: { label: Record<DemoLocale, string>; value: string }[];
}

export interface SpecRow {
  label: Record<DemoLocale, string>;
  value: Record<DemoLocale, string>;
}

export interface EditionOption {
  id: EditionId;
  price: number;
  name: Record<DemoLocale, string>;
  desc: Record<DemoLocale, string>;
  includes: Record<DemoLocale, string[]>;
}

export interface CatalogItem {
  id: string;
  category: Exclude<CatalogCategory, "all">;
  price: number;
  compareAt?: number;
  imageSrc: string;
  imageAlt: Record<DemoLocale, string>;
  name: Record<DemoLocale, string>;
  tagline: Record<DemoLocale, string>;
  spec: Record<DemoLocale, string>;
  badge?: Record<DemoLocale, string>;
  swatches: string[];
}

export const FLAGSHIP_FINISHES: FinishOption[] = [
  {
    id: "obsidian",
    sku: "VK-1-OBS",
    shellHex: "#444a54",
    cushionHex: "#26292f",
    bandHex: "#1c1f24",
    accentHex: "#b8c7dc",
    glowRgba: "rgba(148, 168, 198, 0.28)",
    name: { en: "Obsidian", ar: "أوبسيديان" },
    finishType: { en: "Anodised Graphite", ar: "غرافيت مؤكسد" },
    description: {
      en: "Bead-blasted graphite shells paired with deep charcoal acoustic knit.",
      ar: "أغطية غرافيت مصقولة بالرمل مع نسيج صوتي فحمي داكن.",
    },
  },
  {
    id: "titanium",
    sku: "VK-1-TIT",
    shellHex: "#adb3bd",
    cushionHex: "#6f747d",
    bandHex: "#8d929b",
    accentHex: "#dce3ee",
    glowRgba: "rgba(214, 222, 235, 0.3)",
    name: { en: "Raw Titanium", ar: "تيتانيوم خام" },
    finishType: { en: "Brushed Alloy", ar: "سبيكة مصقولة" },
    description: {
      en: "Precision machined silver-titanium with cool stone woven ear cushions.",
      ar: "تيتانيوم فضي دقيق الصنع مع وسائد أذن منسوجة بلون حجري بارد.",
    },
  },
  {
    id: "emerald",
    sku: "VK-1-EMR",
    shellHex: "#2d6a52",
    cushionHex: "#1e3c31",
    bandHex: "#1a2f26",
    accentHex: "#8bd9b3",
    glowRgba: "rgba(74, 173, 128, 0.28)",
    name: { en: "Alpine Green", ar: "أخضر ألبي" },
    finishType: { en: "Deep Forest Anodised", ar: "ألمنيوم غابي" },
    description: {
      en: "Rich dark emerald aluminium contrasted with matching forest mesh.",
      ar: "ألمنيوم زمردي داكن فاخر متناغم مع شبكة صوتية خضراء.",
    },
  },
  {
    id: "sand",
    sku: "VK-1-SND",
    shellHex: "#c2ab90",
    cushionHex: "#7b6c5c",
    bandHex: "#9b8a77",
    accentHex: "#e6cfa9",
    glowRgba: "rgba(212, 184, 146, 0.28)",
    name: { en: "Desert Sand", ar: "رمال دافئة" },
    finishType: { en: "Warm Champagne", ar: "شامبانيا دافئ" },
    description: {
      en: "Soft brushed champagne metal finished with warm linen-toned knit.",
      ar: "معدن شامبانيا ناعم مع نسيج وسائد بدرجات الكتان الدافئ.",
    },
  },
  {
    id: "cobalt",
    sku: "VK-1-CBL",
    shellHex: "#3a5a8c",
    cushionHex: "#233450",
    bandHex: "#1b283f",
    accentHex: "#8bb4f7",
    glowRgba: "rgba(92, 142, 224, 0.3)",
    name: { en: "Midnight Cobalt", ar: "كوبالت ليلي" },
    finishType: { en: "Satin Cobalt", ar: "كوبالت ساتيني" },
    description: {
      en: "Deep architectural slate-blue shells tuned for studio contrast.",
      ar: "أغطية زرقاء داكنة مصممة بتباين معماري هادئ.",
    },
  },
];

export const SCROLL_CHAPTERS: ScrollChapter[] = [
  {
    id: "hero",
    index: "01",
    eyebrow: { en: "Vektor One · Reference Wireless", ar: "فيكتور ون · لاسلكي مرجعي" },
    title: {
      en: "Sound sculpted in dark aluminium.",
      ar: "صوت منحوت في الألمنيوم الداكن",
    },
    body: {
      en: "Custom 40 mm planar-magnetic drivers, adaptive hybrid noise cancellation, and zero-fatigue acoustic knit engineered for hours of pure listening.",
      ar: "محركات صوت مغناطيسية مقاس 40 مم، وعزل ضوضاء هجين متكيف، ونسيج صوتي مريح لساعات استماع نقية.",
    },
    metrics: [
      { label: { en: "Drivers", ar: "المحركات" }, value: "40 mm" },
      { label: { en: "Battery", ar: "البطارية" }, value: "38 hrs" },
      { label: { en: "ANC Depth", ar: "العزل" }, value: "-48 dB" },
    ],
  },
  {
    id: "shell",
    index: "02",
    eyebrow: { en: "CNC Acoustic Shell", ar: "هيكل صوتي CNC" },
    title: {
      en: "Milled from one solid block.",
      ar: "منحوتة من كتلة واحدة صلبة.",
    },
    body: {
      en: "Bead-blasted anodised earcups eliminate internal resonance while the angled acoustic chamber widens the stereo soundstage.",
      ar: "تزيل أغطية الأذن المؤكسدة أي رنين داخلي بينما توسع الحجرة الصوتية المائلة مدى المشهد الصوتي.",
    },
    metrics: [
      { label: { en: "Response", ar: "الاستجابة" }, value: "5 Hz–42 kHz" },
      { label: { en: "Distortion", ar: "التشويه" }, value: "< 0.04%" },
      { label: { en: "Finish", ar: "التشطيب" }, value: "Type-III" },
    ],
  },
  {
    id: "cushion",
    index: "03",
    eyebrow: { en: "Breathable Knit Seal", ar: "وسائد نسيج متنفّس" },
    title: {
      en: "Weightless clamp, lasting seal.",
      ar: "توازن خفيف وعزل مريح.",
    },
    body: {
      en: "3D-woven memory cushions adapt smoothly around every jawline to lock in sub-bass precision without trapping heat.",
      ar: "وسائد ميموري منسوجة ثلاثية الأبعاد تتكيّف بسلاسة للحفاظ على عمق الجهير دون حبس الحرارة.",
    },
    metrics: [
      { label: { en: "Weight", ar: "الوزن" }, value: "312 g" },
      { label: { en: "Cushions", ar: "الوسائد" }, value: "Magnetic" },
      { label: { en: "Arms", ar: "الأذرع" }, value: "Steel" },
    ],
  },
  {
    id: "dial",
    index: "04",
    eyebrow: { en: "Precision Control & Spatial Audio", ar: "قرص دقيق وصوت مكاني" },
    title: {
      en: "Every nuance at your fingertips.",
      ar: "كل تفصيل تحت طرف أصبعك.",
    },
    body: {
      en: "A damped stainless rotary dial handles volume, track skipping, and transparency mode alongside lossless USB-C audio and Bluetooth 5.4.",
      ar: "قرص دوّار من الفولاذ للتحكم بالصوت والشفافية مع دعم صوت USB-C غير المضغوط وبلوتوث 5.4.",
    },
    metrics: [
      { label: { en: "Wired", ar: "السلكي" }, value: "24-bit/96k" },
      { label: { en: "Fast Charge", ar: "الشحن السريع" }, value: "10m = 5h" },
      { label: { en: "Codec", ar: "الترميز" }, value: "LDAC / AAC" },
    ],
  },
];

export const EDITIONS: EditionOption[] = [
  {
    id: "standard",
    price: 549,
    name: { en: "Vektor One", ar: "Vektor One" },
    desc: {
      en: "Flagship headphones with complete travel essentials.",
      ar: "السماعة الرئيسية مع جميع مستلزمات التنقل الأساسية.",
    },
    includes: {
      en: ["Vektor One Headphones", "Hardshell travel case", "Braided USB-C lossless cable", "3.5 mm studio cord"],
      ar: ["سماعات Vektor One", "حقيبة سفر صلبة", "كابل USB-C مجدول", "كابل استوديو 3.5 مم"],
    },
  },
  {
    id: "studio",
    price: 629,
    name: { en: "Studio Bundle", ar: "باقة الاستوديو" },
    desc: {
      en: "Adds machined desktop stand & balanced 4.4 mm cable.",
      ar: "تضيف حاملاً مكتبياً معدنياً وكابل 4.4 مم متوازن.",
    },
    includes: {
      en: ["Everything in Standard", "CNC aluminium desk stand", "Balanced 4.4 mm Pentaconn cable", "Spare knit cushion pair"],
      ar: ["كل ما في الباقة الأساسية", "حامل مكتبي ألمنيوم CNC", "كابل 4.4 مم متوازن", "زوج وسائد إضافي"],
    },
  },
];

export const SPEC_GROUPS: { title: Record<DemoLocale, string>; rows: SpecRow[] }[] = [
  {
    title: { en: "Acoustic Architecture", ar: "الهندسة الصوتية" },
    rows: [
      { label: { en: "Transducer", ar: "المحوّل" }, value: { en: "40 mm Planar-Magnetic", ar: "مغناطيسي مستوٍ 40 مم" } },
      { label: { en: "Frequency Response", ar: "الاستجابة الترددية" }, value: { en: "5 Hz – 42,000 Hz", ar: "5 هرتز – 42,000 هرتز" } },
      { label: { en: "Total Harmonic Distortion", ar: "التشويه التوافقي" }, value: { en: "< 0.04% @ 1 kHz", ar: "أقل من 0.04% عند 1 كيلوهرتز" } },
      { label: { en: "Noise Cancellation", ar: "عزل الضوضاء" }, value: { en: "8-mic Hybrid Adaptive (-48 dB)", ar: "هجين متكيف بـ 8 ميكروفونات (-48 ديسيبل)" } },
    ],
  },
  {
    title: { en: "Connectivity & Power", ar: "الاتصال والطاقة" },
    rows: [
      { label: { en: "Wireless", ar: "لاسلكي" }, value: { en: "Bluetooth 5.4 · Multipoint (3 devices)", ar: "بلوتوث 5.4 · اتصال بـ 3 أجهزة" } },
      { label: { en: "Hi-Res Wired", ar: "سلكي عالي الدقة" }, value: { en: "USB-C DAC (24-bit / 96 kHz) & 3.5 mm", ar: "USB-C DAC (24-bit/96kHz) و 3.5 مم" } },
      { label: { en: "Battery Life", ar: "عمر البطارية" }, value: { en: "38 hrs ANC On · 52 hrs Off", ar: "38 ساعة مع العزل · 52 بدون العزل" } },
      { label: { en: "Quick Charge", ar: "شحن سريع" }, value: { en: "10 min charge → 5 hrs playback", ar: "10 دقائق شحن ← 5 ساعات تشغيل" } },
    ],
  },
  {
    title: { en: "Materials & Dimensions", ar: "المواد والأبعاد" },
    rows: [
      { label: { en: "Chassis", ar: "الهيكل" }, value: { en: "Bead-blasted 6061 Aluminium & Steel", ar: "ألمنيوم 6061 وفولاذ مصقول" } },
      { label: { en: "Ear Cushions", ar: "الوسائد" }, value: { en: "Magnetic 3D-woven acoustic knit", ar: "نسيج صوتي ثلاثي الأبعاد مغناطيسي" } },
      { label: { en: "Weight", ar: "الوزن" }, value: { en: "312 g", ar: "312 غرام" } },
      { label: { en: "Warranty", ar: "الضمان" }, value: { en: "2 Years Global Coverage", ar: "سنتان تغطية دولية" } },
    ],
  },
];

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: "vektor-one",
    category: "headphones",
    price: 549,
    imageSrc: "https://storage.googleapis.com/webild/users/user_3O479PwAKCuEZNArBASw1gFojtp/uploaded-1798553951591-3e8gmw1r.png",
    imageAlt: { en: "Vektor One over-ear wireless headphones", ar: "سماعات Vektor One اللاسلكية" },
    name: { en: "Vektor One", ar: "Vektor One" },
    tagline: { en: "Flagship ANC planar-magnetic over-ears.", ar: "سماعات مغناطيسية رائدة بعزل ضوضاء متكيف." },
    spec: { en: "40 mm Planar · 38 hrs · USB-C DAC", ar: "40 مم · 38 ساعة · USB-C DAC" },
    badge: { en: "Flagship", ar: "الرائد" },
    swatches: ["#444a54", "#adb3bd", "#2d6a52", "#c2ab90", "#3a5a8c"],
  },
  {
    id: "vektor-pods-pro",
    category: "earbuds",
    price: 279,
    compareAt: 319,
    imageSrc: "https://img.b2bpic.net/free-photo/wireless-earbuds-with-neon-cyberpunk-style-lighting_23-2151074309.jpg",
    imageAlt: { en: "Vektor Buds Pro wireless earbuds and case", ar: "سماعات Vektor Buds Pro اللاسلكية مع العلبة" },
    name: { en: "Vektor Buds Pro", ar: "Vektor Buds Pro" },
    tagline: { en: "Compact dual-driver in-ear monitors.", ar: "سماعات أذن داخلية بمحركين مزدوجين." },
    spec: { en: "Dual Driver · IPX5 · 32 hrs total", ar: "محرك مزدوج · IPX5 · 32 ساعة" },
    badge: { en: "Bestseller", ar: "الأكثر مبيعاً" },
    swatches: ["#26292f", "#adb3bd", "#2d6a52"],
  },
  {
    id: "monolith-s1",
    category: "speakers",
    price: 699,
    imageSrc: "https://img.b2bpic.net/free-photo/managing-smart-speakers-concept_23-2150170102.jpg",
    imageAlt: { en: "Monolith S1 wireless architectural speaker", ar: "مكبر صوت Monolith S1 اللاسلكي" },
    name: { en: "Monolith S1", ar: "Monolith S1" },
    tagline: { en: "360° room-filling reference wireless speaker.", ar: "مكبر صوت لاسلكي بزاوية 360 درجة." },
    spec: { en: "180 W Class-D · AirPlay 2 · eARC", ar: "180 واط · AirPlay 2 · eARC" },
    badge: { en: "New", ar: "جديد" },
    swatches: ["#2d3138", "#8d929b", "#c2ab90"],
  },
  {
    id: "pulse-field",
    category: "speakers",
    price: 329,
    imageSrc: "https://img.b2bpic.net/free-photo/composition-smart-speaker-table_23-2149036845.jpg",
    imageAlt: { en: "Pulse Field portable wireless speaker", ar: "مكبر صوت Pulse Field المحمول" },
    name: { en: "Pulse Field", ar: "Pulse Field" },
    tagline: { en: "Weather-sealed aluminium sound for travel.", ar: "صوت ألمنيوم مقاوم للطقس للسفر." },
    spec: { en: "IP67 · 24 hrs · Stereo Pair", ar: "IP67 · 24 ساعة · اقتران ستيريو" },
    swatches: ["#2d3138", "#2d6a52", "#3a5a8c"],
  },
  {
    id: "arc-dac",
    category: "accessories",
    price: 189,
    imageSrc: "https://img.b2bpic.net/free-photo/view-equipment-musical-instruments-store_23-2150779974.jpg",
    imageAlt: { en: "Arc DAC desktop headphone amplifier", ar: "مضخم صوت Arc DAC المكتبي" },
    name: { en: "Arc DAC-1", ar: "Arc DAC-1" },
    tagline: { en: "Balanced desktop DAC & class-A amp.", ar: "محول صوت رقمي مكتبي ومضخم متوازن." },
    spec: { en: "32-bit/768 kHz · 4.4 mm Balanced", ar: "32-bit/768kHz · 4.4 مم متوازن" },
    swatches: ["#26292f", "#adb3bd"],
  },
  {
    id: "axis-stand",
    category: "accessories",
    price: 89,
    imageSrc: "https://img.b2bpic.net/free-photo/still-life-wireless-cyberpunk-headphones_23-2151072203.jpg",
    imageAlt: { en: "Machined aluminium headphone desk stand", ar: "حامل سماعات مكتبي من الألمنيوم" },
    name: { en: "Cantilever Stand", ar: "حامل الألمنيوم" },
    tagline: { en: "Solid weighted base with silicone cradle.", ar: "قاعدة ثقيلة مع مسند سيليكون ناعم." },
    spec: { en: "6061 Alloy · 680 g weighted base", ar: "سبيكة 6061 · قاعدة 680 غ" },
    swatches: ["#444a54", "#adb3bd", "#c2ab90"],
  },
];

export const ELECTRONICS_COPY = {
  en: {
    brand: "VEKTOR",
    brandSub: "AUDIO LAB",
    nav: {
      showcase: "Overview",
      specs: "Specs",
      catalog: "Store",
      buy: "Buy",
    },
    bag: "Bag",
    heroPriceLabel: "Starting at",
    buyFlagship: "Buy Vektor One",
    exploreSpecs: "Full Specs",
    scrollHint: "Scroll to turn product",
    colourHeading: "Choose your finish",
    colourSub: "Five bead-blasted anodised finishes that update the 3D headphones live.",
    swatchSelect: "Selected finish",
    buySection: {
      eyebrow: "Configure & Order",
      title: "Make Vektor One yours",
      sub: "Free express worldwide shipping and 30-day studio trial on every order.",
      finishLabel: "1. Finish",
      editionLabel: "2. Edition",
      careLabel: "3. Protection",
      careName: "VektorCare+ 3-Year Plan",
      careDesc: "Accidental damage coverage, priority replacements & fresh cushions once a year.",
      carePrice: 69,
      qtyLabel: "Quantity",
      inStock: "In stock — ships within 24 hours",
      skuLabel: "Model SKU",
      addToBag: "Add to Bag",
      buyNow: "Buy Now",
      addedToast: "Added to your bag",
      totalLabel: "Total",
      shippingFree: "Free express shipping",
      returnsNote: "30-day returns · 2-year warranty",
    },
    specs: {
      eyebrow: "Engineering Sheet",
      title: "Built to reference tolerances.",
      sub: "Measured in our anechoic chamber for balanced studio linearity and deep effortless bass.",
      chartTitle: "Frequency Response Target",
      chartSub: "Harman-inspired planar tuning (5 Hz – 42 kHz)",
      curveLabel: "Vektor One",
      flatLabel: "Flat Ref",
      isoTitle: "Noise Cancellation Across Spectrum",
      isoLow: "Low Rumble (60 Hz)",
      isoMid: "Cabin / Voices (400 Hz)",
      isoHigh: "Office Ambience (2 kHz)",
    },
    catalog: {
      eyebrow: "Vektor Store",
      title: "Audio gear engineered to pair.",
      sub: "Explore headphones, wireless speakers, earbuds, and desk electronics.",
      filters: {
        all: "All Gear",
        headphones: "Headphones",
        speakers: "Speakers",
        earbuds: "Earbuds",
        accessories: "Accessories",
      },
      addBtn: "Add",
      addedBtn: "Added",
    },
    drawer: {
      title: "Your Bag",
      emptyTitle: "Your bag is empty",
      emptySub: "Configure Vektor One or explore the audio store to add items.",
      promoPlaceholder: "Promo code (try VEKTOR10)",
      apply: "Apply",
      promoApplied: "10% discount applied",
      promoInvalid: "Try VEKTOR10",
      subtotal: "Subtotal",
      discount: "Discount",
      shipping: "Shipping",
      free: "Free",
      total: "Total",
      checkout: "Complete Demo Order",
      confirmedTitle: "Order Reserved",
      confirmedBody: "Sample checkout complete — no payment was charged. This previews the live store flow.",
      orderIdLabel: "Reference",
      continueShopping: "Back to Store",
      remove: "Remove",
    },
    sampleNote: "Sample demo store · pricing & checkout are interactive previews.",
  },
  ar: {
    brand: "فيكتور",
    brandSub: "أوديو لاب",
    nav: {
      showcase: "نظرة عامة",
      specs: "المواصفات",
      catalog: "المتجر",
      buy: "الشراء",
    },
    bag: "الحقيبة",
    heroPriceLabel: "يبدأ من",
    buyFlagship: "اشترِ Vektor One",
    exploreSpecs: "المواصفات الكاملة",
    scrollHint: "مرّر لتدوير المنتج",
    colourHeading: "اختر اللون واللمسة",
    colourSub: "خمسة ألوان ألمنيوم مؤكسد تغيّر السماعة ثلاثية الأبعاد مباشرة.",
    swatchSelect: "اللون المختار",
    buySection: {
      eyebrow: "التخصيص والطلب",
      title: "امتلك Vektor One باللمسة التي تناسبك",
      sub: "شحن سريع مجاني حول العالم وتجربة استماع لمدة 30 يوماً.",
      finishLabel: "1. اللون",
      editionLabel: "2. الباقة",
      careLabel: "3. الحماية",
      careName: "حماية VektorCare+ لـ 3 سنوات",
      careDesc: "تغطية الأضرار العرضية والاستبدال السريع ووسائد جديدة سنوياً.",
      carePrice: 69,
      qtyLabel: "الكمية",
      inStock: "متوفر — يشحن خلال 24 ساعة",
      skuLabel: "رمز الطراز",
      addToBag: "أضف إلى الحقيبة",
      buyNow: "اشترِ الآن",
      addedToast: "تمت الإضافة إلى الحقيبة",
      totalLabel: "الإجمالي",
      shippingFree: "شحن سريع مجاني",
      returnsNote: "إرجاع خلال 30 يوماً · ضمان سنتين",
    },
    specs: {
      eyebrow: "البيانات الهندسية",
      title: "مصممة بدقة استوديو مرجعية.",
      sub: "قياسات معتمدة داخل غرفة عازلة لتحقيق توازن صوتي دقيق وجهير عميق.",
      chartTitle: "منحنى الاستجابة الترددية",
      chartSub: "ضبط صوتي متوازن (5 هرتز – 42 كيلوهرتز)",
      curveLabel: "Vektor One",
      flatLabel: "مرجعي مستوٍ",
      isoTitle: "كفاءة عزل الضوضاء",
      isoLow: "الضوضاء المنخفضة (60 هرتز)",
      isoMid: "ضوضاء المقصورة والأصوات (400 هرتز)",
      isoHigh: "أجواء المكتب (2 كيلوهرتز)",
    },
    catalog: {
      eyebrow: "متجر فيكتور",
      title: "أجهزة صوتية مصممة للتكامل.",
      sub: "استعرض السماعات ومكبرات الصوت اللاسلكية وسماعات الأذن والملحقات.",
      filters: {
        all: "الكل",
        headphones: "سماعات الرأس",
        speakers: "مكبرات الصوت",
        earbuds: "سماعات الأذن",
        accessories: "الملحقات",
      },
      addBtn: "أضف",
      addedBtn: "تمت الإضافة",
    },
    drawer: {
      title: "حقيبة التسوق",
      emptyTitle: "حقيبتك فارغة",
      emptySub: "اختر سماعة Vektor One أو استعرض المتجر لإضافة منتجات.",
      promoPlaceholder: "رمز الخصم (جرّب VEKTOR10)",
      apply: "تطبيق",
      promoApplied: "تم تطبيق خصم 10%",
      promoInvalid: "جرّب VEKTOR10",
      subtotal: "المجموع الفرعي",
      discount: "الخصم",
      shipping: "الشحن",
      free: "مجاني",
      total: "الإجمالي",
      checkout: "إتمام الطلب التجريبي",
      confirmedTitle: "تم حجز الطلب التجريبي",
      confirmedBody: "اكتملت عملية الشراء التجريبية دون خصم أي مبلغ — هذا نموذج لمعاينة تدفق المتجر.",
      orderIdLabel: "الرقم المرجعي",
      continueShopping: "العودة للمتجر",
      remove: "حذف",
    },
    sampleNote: "متجر تجريبي · الأسعار وإتمام الطلب للمعاينة التفاعلية.",
  },
} as const;

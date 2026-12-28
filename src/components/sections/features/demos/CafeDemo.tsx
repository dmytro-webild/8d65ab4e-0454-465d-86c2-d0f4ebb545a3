import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Flame,
  Leaf,
  Minus,
  PackageCheck,
  Plus,
  ShoppingBag,
  Snowflake,
  Sparkles,
  Store,
  Trash2,
  X,
} from "lucide-react";
import Media from "@/components/kit/Media";
import { useKitMotion } from "@/components/kit/kitMotion";
import CafeCan3D, { type CafeCanFlavour } from "./CafeCan3D";
import type { DemoLocale } from "./types";

type DemoView = "showcase" | "menu" | "shop" | "story";
type MenuFilter = "all" | "cans" | "iced" | "hot";
type ShopFilter = "all" | "packs" | "bundles" | "gear";
type PackId = "single" | "six" | "twelve";

interface FlavourTheme extends CafeCanFlavour {
  displayName: Record<DemoLocale, string>;
  displayTag: Record<DemoLocale, string>;
  displayHeadline: Record<DemoLocale, string>;
  displayDesc: Record<DemoLocale, string>;
  notes: Record<DemoLocale, string[]>;
  surfaceBg: string;
  cardBg: string;
  inkColor: string;
  mutedColor: string;
  borderColor: string;
  unitPrice: number;
  sparklesLabel: Record<DemoLocale, string>;
  moodLabel: Record<DemoLocale, string>;
}

interface MenuItem {
  id: string;
  category: Exclude<MenuFilter, "all">;
  flavourId: string;
  price: number;
  tempDefault: "iced" | "hot";
  supportsTemp: boolean;
  calories: string;
  imageSrc: string;
  imageAlt: string;
  name: Record<DemoLocale, string>;
  desc: Record<DemoLocale, string>;
  badge: Record<DemoLocale, string>;
}

interface ShopProduct {
  id: string;
  category: Exclude<ShopFilter, "all">;
  flavourId: string;
  price: number;
  comparePrice?: number;
  imageSrc: string;
  imageAlt: string;
  name: Record<DemoLocale, string>;
  subtitle: Record<DemoLocale, string>;
  badge?: Record<DemoLocale, string>;
  swatches: string[];
}

interface CartEntry {
  key: string;
  name: string;
  variant: string;
  price: number;
  qty: number;
  color: string;
  accent: string;
}

const FLAVOURS: FlavourTheme[] = [
  {
    id: "matcha-yuzu",
    brand: "KORA",
    name: "MATCHA YUZU",
    subtitle: "Sparkling Tea & Citrus Mist",
    volume: "330 ML",
    badge: "Calm Energy",
    kcal: "55 KCAL",
    sugar: "3G SUGAR",
    motif: "matcha",
    baseHex: "#7bc79b",
    gradientTop: "#49a078",
    gradientMid: "#72c297",
    gradientBottom: "#9de0b6",
    accentHex: "#1d6346",
    popHex: "#d7f5e1",
    inkHex: "#ffffff",
    tabTint: "#d5e8dc",
    glowRgba: "rgba(114, 194, 151, 0.45)",
    surfaceBg: "#edf6ef",
    cardBg: "#ffffff",
    inkColor: "#143025",
    mutedColor: "#466859",
    borderColor: "rgba(29, 99, 70, 0.14)",
    unitPrice: 4.5,
    displayName: { en: "Matcha Yuzu", ar: "ماتشا يوزو" },
    displayTag: { en: "Calm Energy", ar: "طاقة هادئة" },
    displayHeadline: {
      en: "Bright matcha calm, gently fizzed.",
      ar: "ماتشا ناعمة مع انتعاش اليوزو الفوار.",
    },
    displayDesc: {
      en: "Stone-ground ceremonial green tea lifted with sparkling yuzu zest and garden mint.",
      ar: "شاي ماتشا فاخر مطحون بالحجر ممزوج بحمضيات اليوزو الفوارة ونعناع الحديقة.",
    },
    notes: {
      en: ["Yuzu Zest", "Ceremonial Matcha", "Garden Mint"],
      ar: ["قشر اليوزو", "ماتشا فاخرة", "نعناع طازج"],
    },
    sparklesLabel: { en: "Soft Fizz", ar: "فوران ناعم" },
    moodLabel: { en: "Zen Lift", ar: "تركيز هادئ" },
  },
  {
    id: "guava-blush",
    brand: "KORA",
    name: "GUAVA BLUSH",
    subtitle: "Pink Guava & Hibiscus Fizz",
    volume: "330 ML",
    badge: "Best Seller",
    kcal: "60 KCAL",
    sugar: "4G SUGAR",
    motif: "guava",
    baseHex: "#f49f94",
    gradientTop: "#df6e65",
    gradientMid: "#f29a8f",
    gradientBottom: "#ffc4b8",
    accentHex: "#a83834",
    popHex: "#ffe6e1",
    inkHex: "#ffffff",
    tabTint: "#f2dcd9",
    glowRgba: "rgba(242, 154, 143, 0.45)",
    surfaceBg: "#fdf1ed",
    cardBg: "#ffffff",
    inkColor: "#381b1a",
    mutedColor: "#754c49",
    borderColor: "rgba(168, 56, 52, 0.14)",
    unitPrice: 4.5,
    displayName: { en: "Guava Blush", ar: "جوافة بلاش" },
    displayTag: { en: "Best Seller", ar: "الأكثر طلباً" },
    displayHeadline: {
      en: "Juicy pink guava with a floral wink.",
      ar: "جوافة وردية منعشة بلمسة كركديه ناعمة.",
    },
    displayDesc: {
      en: "Ripe tropical guava paired with crisp white peach and delicate hibiscus blossoms.",
      ar: "جوافة استوائية ناضجة ممزوجة بالخوخ الأبيض وزهور الكركديه الرقيقة.",
    },
    notes: {
      en: ["Pink Guava", "White Peach", "Hibiscus"],
      ar: ["جوافة وردية", "خوخ أبيض", "كركديه"],
    },
    sparklesLabel: { en: "Crisp Pop", ar: "انتعاش فوار" },
    moodLabel: { en: "Sunny Joy", ar: "بهجة لطيفة" },
  },
  {
    id: "berry-lavender",
    brand: "KORA",
    name: "BERRY LAVENDER",
    subtitle: "Wild Berry & Calm Lavender",
    volume: "330 ML",
    badge: "Evening Sip",
    kcal: "48 KCAL",
    sugar: "2G SUGAR",
    motif: "berry",
    baseHex: "#b39be8",
    gradientTop: "#7559b8",
    gradientMid: "#9b82d6",
    gradientBottom: "#c9b8f5",
    accentHex: "#4d328f",
    popHex: "#ede6ff",
    inkHex: "#ffffff",
    tabTint: "#e3dcf5",
    glowRgba: "rgba(155, 130, 214, 0.45)",
    surfaceBg: "#f3effd",
    cardBg: "#ffffff",
    inkColor: "#24193d",
    mutedColor: "#584a78",
    borderColor: "rgba(77, 50, 143, 0.14)",
    unitPrice: 4.75,
    displayName: { en: "Berry Lavender", ar: "توت ولافندر" },
    displayTag: { en: "Evening Sip", ar: "رشفة المساء" },
    displayHeadline: {
      en: "Wild berry sparkle meets soft lavender.",
      ar: "توت بري منعش يعانق هدوء اللافندر.",
    },
    displayDesc: {
      en: "Crushed wild blueberries steeped slowly with culinary lavender and a twist of lemon.",
      ar: "توت أزرق بري منقوع ببطء مع زهور اللافندر ولمسة خفيفة من الليمون.",
    },
    notes: {
      en: ["Wild Berry", "Lavender Mist", "Lemon Twist"],
      ar: ["توت بري", "رذاذ اللافندر", "لمسة ليمون"],
    },
    sparklesLabel: { en: "Velvet Fizz", ar: "فوران مخملي" },
    moodLabel: { en: "Unwind", ar: "استرخاء" },
  },
  {
    id: "citrus-cloud",
    brand: "KORA",
    name: "CITRUS CLOUD",
    subtitle: "Meyer Lemon & Chamomile",
    volume: "330 ML",
    badge: "Fresh Drop",
    kcal: "50 KCAL",
    sugar: "3G SUGAR",
    motif: "citrus",
    baseHex: "#f2cb63",
    gradientTop: "#d49a1e",
    gradientMid: "#e8bb47",
    gradientBottom: "#fae08e",
    accentHex: "#8d6207",
    popHex: "#fff3c9",
    inkHex: "#ffffff",
    tabTint: "#f2e8cf",
    glowRgba: "rgba(232, 187, 71, 0.45)",
    surfaceBg: "#fdf7e6",
    cardBg: "#ffffff",
    inkColor: "#362709",
    mutedColor: "#755f2e",
    borderColor: "rgba(141, 98, 7, 0.14)",
    unitPrice: 4.5,
    displayName: { en: "Citrus Cloud", ar: "سحابة الحمضيات" },
    displayTag: { en: "Fresh Drop", ar: "إصدار جديد" },
    displayHeadline: {
      en: "Golden citrus fizz for slow mornings.",
      ar: "حمضيات ذهبية فوارة لصباحات هادئة.",
    },
    displayDesc: {
      en: "Sun-sweetened Meyer lemon layered over soothing chamomile tea and gentle mineral bubbles.",
      ar: "ليمون ماير الحلو مع شاي البابونج المهدئ وفقاعات معدنية لطيفة.",
    },
    notes: {
      en: ["Meyer Lemon", "Chamomile", "Sea Mineral"],
      ar: ["ليمون ماير", "بابونج", "معادن ناعمة"],
    },
    sparklesLabel: { en: "Airy Fizz", ar: "فقاعات خفيفة" },
    moodLabel: { en: "Bright Calm", ar: "إشراق هادئ" },
  },
];

const PACK_OPTIONS: { id: PackId; mult: number; discount: number; label: Record<DemoLocale, string>; sub: Record<DemoLocale, string> }[] = [
  {
    id: "single",
    mult: 1,
    discount: 1,
    label: { en: "1 Can", ar: "عبوة واحدة" },
    sub: { en: "Taste test", ar: "للتجربة" },
  },
  {
    id: "six",
    mult: 6,
    discount: 0.9,
    label: { en: "6-Pack", ar: "عبوة 6" },
    sub: { en: "Save 10%", ar: "وفّر 10%" },
  },
  {
    id: "twelve",
    mult: 12,
    discount: 0.82,
    label: { en: "12-Pack", ar: "عبوة 12" },
    sub: { en: "Save 18%", ar: "وفّر 18%" },
  },
];

const MENU_ITEMS: MenuItem[] = [
  {
    id: "m-matcha-fizz",
    category: "cans",
    flavourId: "matcha-yuzu",
    price: 4.5,
    tempDefault: "iced",
    supportsTemp: false,
    calories: "55 kcal",
    imageSrc: "https://img.b2bpic.net/free-photo/apple-melon-soda_1339-5590.jpg",
    imageAlt: "Chilled sparkling matcha yuzu drink glass",
    name: { en: "Matcha Yuzu Fizz", ar: "ماتشا يوزو فوار" },
    desc: {
      en: "Our signature chilled can poured over clear cube ice with a fresh mint leaf.",
      ar: "عبوتنا المميزة تقدم باردة فوق الثلج النقي مع ورقة نعناع طازجة.",
    },
    badge: { en: "Chilled Can", ar: "عبوة باردة" },
  },
  {
    id: "m-guava-pour",
    category: "cans",
    flavourId: "guava-blush",
    price: 4.5,
    tempDefault: "iced",
    supportsTemp: false,
    calories: "60 kcal",
    imageSrc: "https://img.b2bpic.net/free-photo/cold-brew-hibiscus-tea-with-ice-basil-leaves_114579-24560.jpg",
    imageAlt: "Pink hibiscus guava cold brew with ice",
    name: { en: "Guava Hibiscus Pour", ar: "جوافة كركديه باردة" },
    desc: {
      en: "Bright pink botanical sparkle served ice-cold with dried citrus wheel.",
      ar: "مشروب نباتي وردي فوار يقدم بارداً مع شريحة حمضيات مجففة.",
    },
    badge: { en: "Best Seller", ar: "الأكثر طلباً" },
  },
  {
    id: "m-espresso-tonic",
    category: "iced",
    flavourId: "citrus-cloud",
    price: 5.5,
    tempDefault: "iced",
    supportsTemp: true,
    calories: "65 kcal",
    imageSrc: "https://img.b2bpic.net/free-photo/delicious-alcoholic-drink-ready-be-served_23-2148617596.jpg",
    imageAlt: "Citrus espresso tonic drink",
    name: { en: "Citrus Espresso Tonic", ar: "إسبريسو تونيك بالحمضيات" },
    desc: {
      en: "Double-shot single-origin espresso layered slowly over botanical yuzu tonic.",
      ar: "شوت مضاعف من إسبريسو مختص فوق تونيك اليوزو النباتي الفوار.",
    },
    badge: { en: "Café Classic", ar: "كلاسيك المقهى" },
  },
  {
    id: "m-velvet-matcha",
    category: "iced",
    flavourId: "matcha-yuzu",
    price: 6.0,
    tempDefault: "iced",
    supportsTemp: true,
    calories: "110 kcal",
    imageSrc: "https://img.b2bpic.net/free-photo/close-up-green-smoothie-with-ingredients_23-2151836024.jpg",
    imageAlt: "Velvety iced matcha latte",
    name: { en: "Oat Matcha Cloud", ar: "ماتشا كلاود بالشوفان" },
    desc: {
      en: "Silky whisked matcha poured over creamy oat milk and soft sea-salt foam.",
      ar: "ماتشا مخفوقة بنعومة فوق حليب الشوفان الكريمي ورغوة ملح البحر الخفيفة.",
    },
    badge: { en: "Creamy", ar: "كريمي" },
  },
  {
    id: "m-lavender-latte",
    category: "hot",
    flavourId: "berry-lavender",
    price: 5.75,
    tempDefault: "hot",
    supportsTemp: true,
    calories: "125 kcal",
    imageSrc: "https://img.b2bpic.net/free-photo/front-view-barista-pours-milk-into-cup-coffee_141793-17486.jpg",
    imageAlt: "Front view barista pours milk into a cup of coffee",
    name: { en: "Honey Lavender Latte", ar: "لاتيه العسل واللافندر" },
    desc: {
      en: "Steamed oat microfoam infused with wildflower honey and gentle lavender.",
      ar: "حليب شوفان مبخر بعسل الزهور البرية ولمسة لطيفة من اللافندر.",
    },
    badge: { en: "Cozy Sip", ar: "دافئ وناعم" },
  },
  {
    id: "m-chamomile-gold",
    category: "hot",
    flavourId: "citrus-cloud",
    price: 4.9,
    tempDefault: "hot",
    supportsTemp: true,
    calories: "35 kcal",
    imageSrc: "https://img.b2bpic.net/free-photo/still-life-cocktail-tablecloth_23-2151318424.jpg",
    imageAlt: "Golden botanical citrus tea",
    name: { en: "Sunlit Chamomile Tea", ar: "شاي البابونج والحمضيات" },
    desc: {
      en: "Whole chamomile blossoms steeped with orange peel and sweet lemon balm.",
      ar: "زهور البابونج الكاملة منقوعة مع قشر البرتقال وبلسم الليمون العطري.",
    },
    badge: { en: "Caffeine Free", ar: "بدون كافيين" },
  },
];

const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: "s-variety-12",
    category: "bundles",
    flavourId: "guava-blush",
    price: 42,
    comparePrice: 54,
    imageSrc: "https://img.b2bpic.net/free-photo/3d-glasses-with-drink-cup_23-2149487688.jpg",
    imageAlt: "3d glasses with drink cup",
    name: { en: "The Calm Fizz Variety Box", ar: "صندوق التشكيلة الهادئة" },
    subtitle: { en: "12 cans · 3 of every flavour", ar: "12 عبوة · 3 من كل نكهة" },
    badge: { en: "Save 22%", ar: "وفّر 22%" },
    swatches: ["#72c297", "#f29a8f", "#9b82d6", "#e8bb47"],
  },
  {
    id: "s-matcha-6",
    category: "packs",
    flavourId: "matcha-yuzu",
    price: 24,
    imageSrc: "https://img.b2bpic.net/free-photo/top-view-fresh-cucumber-smoothie-jar-mug_181624-43797.jpg",
    imageAlt: "Top view of a fresh cucumber smoothie jar mug",
    name: { en: "Matcha Yuzu 6-Pack", ar: "عبوة ماتشا يوزو (6)" },
    subtitle: { en: "6 × 330 ml chilled cans", ar: "6 × 330 مل عبوات باردة" },
    badge: { en: "Fan Fave", ar: "مفضل العملاء" },
    swatches: ["#49a078", "#9de0b6"],
  },
  {
    id: "s-guava-6",
    category: "packs",
    flavourId: "guava-blush",
    price: 24,
    imageSrc: "https://img.b2bpic.net/free-photo/recycled-aluminium-can_23-2149436526.jpg",
    imageAlt: "Recycled aluminium can",
    name: { en: "Guava Blush 6-Pack", ar: "عبوة جوافة بلاش (6)" },
    subtitle: { en: "6 × 330 ml chilled cans", ar: "6 × 330 مل عبوات باردة" },
    swatches: ["#df6e65", "#ffc4b8"],
  },
  {
    id: "s-berry-6",
    category: "packs",
    flavourId: "berry-lavender",
    price: 25,
    imageSrc: "https://img.b2bpic.net/free-photo/blueberry-basil-seed-drink_114579-42591.jpg",
    imageAlt: "Blueberry basil seed drink.",
    name: { en: "Berry Lavender 6-Pack", ar: "عبوة توت ولافندر (6)" },
    subtitle: { en: "6 × 330 ml chilled cans", ar: "6 × 330 مل عبوات باردة" },
    swatches: ["#7559b8", "#c9b8f5"],
  },
  {
    id: "s-glass-tumbler",
    category: "gear",
    flavourId: "citrus-cloud",
    price: 18,
    imageSrc: "https://img.b2bpic.net/free-photo/high-angle-delicious-coffee-cup-sugar-cubes_23-2149600687.jpg",
    imageAlt: "High angle delicious coffee cup and sugar cubes",
    name: { en: "Ripple Sip Glass", ar: "كوب الزجاج المموج" },
    subtitle: { en: "450 ml ribbed glass + straw", ar: "450 مل زجاج مموج مع مصاصة" },
    badge: { en: "New", ar: "جديد" },
    swatches: ["#e8bb47", "#9de0b6", "#ffc4b8"],
  },
  {
    id: "s-matcha-kit",
    category: "gear",
    flavourId: "matcha-yuzu",
    price: 34,
    comparePrice: 40,
    imageSrc: "https://img.b2bpic.net/free-photo/matcha-tea-ceremony-japanese-setting_23-2152017356.jpg",
    imageAlt: "Matcha tea ceremony in japanese setting",
    name: { en: "Home Matcha Ritual Kit", ar: "طقم تحضير الماتشا المنزلي" },
    subtitle: { en: "Whisk, ceramic bowl & scoop", ar: "مخفقة ووعاء سيراميك وملعقة" },
    swatches: ["#49a078", "#f3effd"],
  },
];

const COPY = {
  en: {
    brand: "Kora Fizz",
    tagline: "Playful Botanical Drinks",
    nav: [
      { id: "showcase" as DemoView, label: "3D Cans" },
      { id: "menu" as DemoView, label: "Café Bar" },
      { id: "shop" as DemoView, label: "Online Shop" },
      { id: "story" as DemoView, label: "Our Craft" },
    ],
    cartBtn: "Cart",
    chooseFlavour: "Pick your flavour",
    packLabel: "Choose pack",
    addToCart: "Add to Cart",
    added: "Added!",
    exploreShop: "Visit Online Shop",
    prevFlavour: "Previous flavour",
    nextFlavour: "Next flavour",
    ticker: [
      "Small-batch brewed",
      "Real fruit & leaf tea",
      "Gentle sparkling fizz",
      "Recyclable slim cans",
      "Free shipping $35+",
    ],
    teaserTitle: "Build your fridge lineup.",
    teaserSub: "Mix chilled packs, variety boxes, and home bar glassware straight from our online shop.",
    menuHeader: {
      eyebrow: "All-Day Café Bar",
      title: "Poured chilled or steamed warm.",
      sub: "Tap any drink to customize and drop it right into your bag.",
      filters: [
        { key: "all" as MenuFilter, label: "All Drinks" },
        { key: "cans" as MenuFilter, label: "Sparkling Cans" },
        { key: "iced" as MenuFilter, label: "Iced Bar" },
        { key: "hot" as MenuFilter, label: "Hot Rituals" },
      ],
      iced: "Iced",
      hot: "Hot",
    },
    shopHeader: {
      eyebrow: "Online Storefront",
      title: "Sip Kora at home.",
      sub: "Fresh packs delivered chilled, plus tactile glass cups and home brewing kits.",
      filters: [
        { key: "all" as ShopFilter, label: "All Goods" },
        { key: "packs" as ShopFilter, label: "Can Packs" },
        { key: "bundles" as ShopFilter, label: "Variety Boxes" },
        { key: "gear" as ShopFilter, label: "Brew Gear" },
      ],
      bannerBadge: "Mix & Save",
      bannerTitle: "The 12-Can Discovery Box",
      bannerDesc: "All 4 botanical flavours tucked into one cheerful pastel crate — save 22% with free chilled delivery.",
      bannerCta: "Add Box · $42",
    },
    storyHeader: {
      eyebrow: "Inside Kora Fizz",
      title: "Vivid flavour. Calm energy.",
      sub: "Designed for sunlit cafés, slow afternoons, and playful digital ordering.",
      pillars: [
        {
          num: "01",
          title: "Real Botanicals",
          desc: "Whole tea leaves, cold-pressed citrus peel, and ripe fruit purees without artificial colours.",
        },
        {
          num: "02",
          title: "Gentle Bubbles",
          desc: "Fine mineral carbonation tuned soft so every sip refreshes without feeling sharp.",
        },
        {
          num: "03",
          title: "Chilled Design",
          desc: "Recyclable aluminium cans dressed in calm pastel colourways that brighten any shelf.",
        },
      ],
      swatchHeading: "Tap a mood to spin its 3D can",
    },
    cart: {
      title: "Your Sip Bag",
      emptyTitle: "Your bag is feeling light.",
      emptySub: "Pick a 3D flavour can or grab a chilled pack from the shop.",
      browseCta: "Shop Chilled Packs",
      freeShipRemaining: (amt: string) => `Add $${amt} more for free chilled shipping`,
      freeShipUnlocked: "Free chilled shipping unlocked!",
      subtotal: "Subtotal",
      shipping: "Shipping",
      free: "FREE",
      checkout: "Place Sample Order",
      sampleNote: "Interactive demo checkout — no payment is charged.",
      confirmedTitle: "Cheers! Order queued.",
      confirmedSub: "Sample order #KF-2026 is packed for pickup or chilled delivery.",
      keepShopping: "Keep Exploring",
    },
  },
  ar: {
    brand: "كورا فيز",
    tagline: "مشروبات نباتية مرحة",
    nav: [
      { id: "showcase" as DemoView, label: "العبوات 3D" },
      { id: "menu" as DemoView, label: "بار المقهى" },
      { id: "shop" as DemoView, label: "المتجر الإلكتروني" },
      { id: "story" as DemoView, label: "قصتنا" },
    ],
    cartBtn: "السلة",
    chooseFlavour: "اختر نكهتك",
    packLabel: "حجم العبوة",
    addToCart: "أضف للسلة",
    added: "تمت الإضافة!",
    exploreShop: "تصفّح المتجر",
    prevFlavour: "النكهة السابقة",
    nextFlavour: "النكهة التالية",
    ticker: [
      "تخمير بكميات صغيرة",
      "فواكه وأوراق شاي حقيقية",
      "فقاعات فوارة ناعمة",
      "عبوات قابلة للتدوير",
      "شحن مجاني فوق 35$",
    ],
    teaserTitle: "كوّن مجموعتك المفضلة.",
    teaserSub: "اختر عبوات باردة، صناديق تشكيلة، وأكواب زجاجية مباشرة من متجرنا الإلكتروني.",
    menuHeader: {
      eyebrow: "قائمة المقهى اليومية",
      title: "تُقدّم باردة أو دافئة حسب مزاجك.",
      sub: "اختر أي مشروب وأضفه مباشرة إلى سلتك التفاعلية.",
      filters: [
        { key: "all" as MenuFilter, label: "كل المشروبات" },
        { key: "cans" as MenuFilter, label: "عبوات فوارة" },
        { key: "iced" as MenuFilter, label: "مشروبات باردة" },
        { key: "hot" as MenuFilter, label: "مشروبات دافئة" },
      ],
      iced: "بارد",
      hot: "ساخن",
    },
    shopHeader: {
      eyebrow: "المتجر الإلكتروني",
      title: "استمتع بكورا في منزلك.",
      sub: "عبوات طازجة تصلك مبردة، مع أكواب أنيقة وأطقم تحضير الماتشا.",
      filters: [
        { key: "all" as ShopFilter, label: "كل المنتجات" },
        { key: "packs" as ShopFilter, label: "عبوات النكهات" },
        { key: "bundles" as ShopFilter, label: "صناديق التشكيلة" },
        { key: "gear" as ShopFilter, label: "أدوات التحضير" },
      ],
      bannerBadge: "تشكيلة موفّرة",
      bannerTitle: "صندوق الاستكشاف 12 عبوة",
      bannerDesc: "النكهات النباتية الأربع كاملة في صندوق باستيل مبهج — وفّر 22% مع توصيل مبرد مجاني.",
      bannerCta: "أضف الصندوق · $42",
    },
    storyHeader: {
      eyebrow: "داخل كورا فيز",
      title: "نكهات زاهية. طاقة هادئة.",
      sub: "تجربة مصممة للمقاهي العصرية، الصباحات الهادئة، والطلب الرقمي المرح.",
      pillars: [
        {
          num: "01",
          title: "مكونات طبيعية حقيقية",
          desc: "أوراق شاي كاملة وقشور حمضيات طازجة وهريس فواكه بدون أي ألوان صناعية.",
        },
        {
          num: "02",
          title: "فقاعات ناعمة",
          desc: "كربنة معدنية خفيفة مصممة لتمنحك انتعاشاً لطيفاً دون حدة.",
        },
        {
          num: "03",
          title: "تصميم مبهج",
          desc: "عبوات ألمنيوم قابلة للتدوير بألوان باستيل هادئة تزيّن كل رف.",
        },
      ],
      swatchHeading: "اضغط على أي مزاج لاستعراض عبوته ثلاثية الأبعاد",
    },
    cart: {
      title: "سلة مشروباتك",
      emptyTitle: "سلتك لا تزال خفيفة.",
      emptySub: "اختر نكهة من العبوات ثلاثية الأبعاد أو أضف عبوة من المتجر.",
      browseCta: "تصفّح العبوات",
      freeShipRemaining: (amt: string) => `أضف $${amt} للشحن المبرد المجاني`,
      freeShipUnlocked: "حصلت على شحن مبرد مجاني!",
      subtotal: "المجموع",
      shipping: "الشحن",
      free: "مجاني",
      checkout: "إتمام الطلب التجريبي",
      sampleNote: "طلب تجريبي تفاعلي — لا يتم خصم أي مبلغ.",
      confirmedTitle: "بالعافية! تم تسجيل الطلب.",
      confirmedSub: "الطلب التجريبي #KF-2026 جاهز للاستلام أو التوصيل المبرد.",
      keepShopping: "متابعة التصفّح",
    },
  },
} as const;

const FREE_SHIP_THRESHOLD = 35;

export default function CafeDemo({ locale }: { locale: DemoLocale }) {
  const c = COPY[locale];
  const reduce = useReducedMotion() ?? false;
  const { ease } = useKitMotion();

  const [view, setView] = useState<DemoView>("showcase");
  const [flavourIdx, setFlavourIdx] = useState(0);
  const [spinKey, setSpinKey] = useState(0);
  const [packId, setPackId] = useState<PackId>("six");
  const [menuFilter, setMenuFilter] = useState<MenuFilter>("all");
  const [shopFilter, setShopFilter] = useState<ShopFilter>("all");
  const [itemTemps, setItemTemps] = useState<Record<string, "iced" | "hot">>({});
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [orderDone, setOrderDone] = useState(false);
  const [flashId, setFlashId] = useState<string | null>(null);

  const active = FLAVOURS[flavourIdx];
  const activePack = PACK_OPTIONS.find((p) => p.id === packId) ?? PACK_OPTIONS[1];
  const packPrice = Number((active.unitPrice * activePack.mult * activePack.discount).toFixed(2));

  useEffect(() => {
    if (!cartOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCartOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [cartOpen]);

  const cartCount = useMemo(() => cart.reduce((sum, entry) => sum + entry.qty, 0), [cart]);
  const cartSubtotal = useMemo(() => cart.reduce((sum, entry) => sum + entry.price * entry.qty, 0), [cart]);
  const freeShipLeft = Math.max(0, FREE_SHIP_THRESHOLD - cartSubtotal);
  const freeShipPct = Math.min(100, (cartSubtotal / FREE_SHIP_THRESHOLD) * 100);

  const filteredMenu = useMemo(
    () => (menuFilter === "all" ? MENU_ITEMS : MENU_ITEMS.filter((i) => i.category === menuFilter)),
    [menuFilter],
  );
  const filteredShop = useMemo(
    () => (shopFilter === "all" ? SHOP_PRODUCTS : SHOP_PRODUCTS.filter((p) => p.category === shopFilter)),
    [shopFilter],
  );

  const switchFlavour = (idx: number) => {
    const wrapped = (idx + FLAVOURS.length) % FLAVOURS.length;
    setFlavourIdx(wrapped);
    setSpinKey((k) => k + 1);
  };

  const triggerFlash = (id: string) => {
    setFlashId(id);
    window.setTimeout(() => setFlashId((cur) => (cur === id ? null : cur)), 1100);
  };

  const addToCart = (entry: Omit<CartEntry, "qty">) => {
    setOrderDone(false);
    setCart((prev) => {
      const existing = prev.find((i) => i.key === entry.key);
      if (existing) {
        return prev.map((i) => (i.key === entry.key ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...entry, qty: 1 }];
    });
    triggerFlash(entry.key);
  };

  const updateQty = (key: string, delta: number) => {
    setOrderDone(false);
    setCart((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0),
    );
  };

  const removeEntry = (key: string) => {
    setCart((prev) => prev.filter((i) => i.key !== key));
  };

  const flavourById = (id: string) => FLAVOURS.find((f) => f.id === id) ?? FLAVOURS[0];

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setOrderDone(true);
    setCart([]);
  };

  return (
    <div
      className="relative overflow-hidden transition-colors duration-700"
      style={{
        backgroundColor: active.surfaceBg,
        color: active.inkColor,
      }}
    >
      {/* Subtle decorative pastel orbs drifting calmly behind */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-24 -top-24 size-[24rem] rounded-full blur-3xl transition-colors duration-700"
        style={{ backgroundColor: active.glowRgba }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -start-24 size-[20rem] rounded-full blur-3xl transition-colors duration-700"
        style={{ backgroundColor: active.popHex }}
      />

      {/* Playful Brand Navbar */}
      <header
        className="relative z-20 flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3.5 backdrop-blur-md transition-colors duration-500 sm:px-7"
        style={{
          borderColor: active.borderColor,
          backgroundColor: "rgba(255,255,255,0.72)",
        }}
      >
        <button
          type="button"
          onClick={() => setView("showcase")}
          className="inline-flex items-center gap-2.5 text-start"
        >
          <span
            className="grid size-9 place-items-center rounded-full text-white shadow-sm transition-colors duration-500"
            style={{ backgroundColor: active.accentHex }}
          >
            <Sparkles size={16} aria-hidden="true" />
          </span>
          <div>
            <p className="text-[15px] font-extrabold leading-none tracking-[-0.02em]" style={{ color: active.inkColor }}>
              {c.brand}
            </p>
            <p className="mt-0.5 text-[11px] font-semibold" style={{ color: active.mutedColor }}>
              {c.tagline}
            </p>
          </div>
        </button>

        {/* Multi-view Nav Pills */}
        <nav
          aria-label="Cafe demo navigation"
          className="order-3 flex w-full items-center gap-1 overflow-x-auto rounded-full p-1 sm:order-2 sm:w-auto"
          style={{ backgroundColor: active.popHex }}
        >
          {c.nav.map((item) => {
            const on = view === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setView(item.id)}
                className="relative shrink-0 rounded-full px-3.5 py-1.5 text-[12px] font-bold transition-colors"
                style={{ color: on ? "#ffffff" : active.inkColor }}
              >
                {on && (
                  <motion.span
                    layoutId="kora-demo-nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full shadow-sm"
                    style={{ backgroundColor: active.accentHex }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Cart Drawer Toggle */}
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="order-2 inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[12px] font-extrabold shadow-sm transition-transform hover:scale-[1.03] active:scale-[0.98] sm:order-3"
          style={{
            backgroundColor: "#ffffff",
            borderColor: active.borderColor,
            color: active.inkColor,
          }}
        >
          <ShoppingBag size={14} aria-hidden="true" style={{ color: active.accentHex }} />
          <span>{c.cartBtn}</span>
          <span
            className="grid min-w-5 place-items-center rounded-full px-1.5 py-0.5 text-[11px] font-extrabold tabular-nums text-white transition-colors duration-500"
            style={{ backgroundColor: active.accentHex }}
          >
            {cartCount}
          </span>
        </button>
      </header>

      {/* Main Views */}
      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {view === "showcase" && (
            <motion.div
              key="view-showcase"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease }}
            >
              {/* Hero Split: Playful Controls + Live 3D Flavour Can */}
              <div className="grid gap-8 px-5 pb-6 pt-7 sm:px-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-10 lg:pb-8 lg:pt-9">
                {/* Left Column */}
                <div className="min-w-0 text-start">
                  <div className="inline-flex flex-wrap items-center gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[12px] font-extrabold text-white shadow-sm transition-colors duration-500"
                      style={{ backgroundColor: active.accentHex }}
                    >
                      <Sparkles size={12} aria-hidden="true" />
                      {active.displayTag[locale]}
                    </span>
                    <span
                      className="inline-flex items-center rounded-full border px-3 py-1 text-[12px] font-bold"
                      style={{
                        backgroundColor: "rgba(255,255,255,0.72)",
                        borderColor: active.borderColor,
                        color: active.inkColor,
                      }}
                    >
                      {active.kcal} · {active.sparklesLabel[locale]}
                    </span>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={active.id}
                      initial={reduce ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? undefined : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.3, ease }}
                    >
                      <h3
                        className="mt-4 text-balance text-[length:var(--text-h1)] font-extrabold leading-[1.04] tracking-[-0.035em]"
                        style={{ color: active.inkColor }}
                      >
                        {active.displayHeadline[locale]}
                      </h3>
                      <p
                        className="mt-3 max-w-[46ch] text-[length:var(--text-body)] leading-[1.6]"
                        style={{ color: active.mutedColor }}
                      >
                        {active.displayDesc[locale]}
                      </p>
                    </motion.div>
                  </AnimatePresence>

                  {/* Flavour Switcher Pills */}
                  <div className="mt-6">
                    <p className="text-[11px] font-extrabold uppercase tracking-[0.08em]" style={{ color: active.mutedColor }}>
                      {c.chooseFlavour}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {FLAVOURS.map((fl, idx) => {
                        const isOn = idx === flavourIdx;
                        return (
                          <button
                            key={fl.id}
                            type="button"
                            onClick={() => switchFlavour(idx)}
                            className="inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[13px] font-bold transition-all duration-300 hover:scale-[1.03]"
                            style={{
                              backgroundColor: isOn ? fl.accentHex : "rgba(255,255,255,0.82)",
                              borderColor: isOn ? fl.accentHex : active.borderColor,
                              color: isOn ? "#ffffff" : active.inkColor,
                              boxShadow: isOn ? `0 12px 24px -10px ${fl.glowRgba}` : "none",
                            }}
                          >
                            <span
                              className="size-3 rounded-full ring-2 ring-white/80"
                              style={{ backgroundColor: fl.gradientMid }}
                              aria-hidden="true"
                            />
                            <span>{fl.displayName[locale]}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Tasting Notes */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {active.notes[locale].map((note) => (
                      <span
                        key={note}
                        className="rounded-full px-3 py-1 text-[12px] font-bold transition-colors duration-500"
                        style={{ backgroundColor: active.popHex, color: active.accentHex }}
                      >
                        {note}
                      </span>
                    ))}
                  </div>

                  {/* Pack Selector + Add to Cart */}
                  <div
                    className="mt-6 rounded-[1.5rem] border p-4 shadow-[0_18px_38px_-24px_rgba(20,40,32,0.22)]"
                    style={{ backgroundColor: "rgba(255,255,255,0.88)", borderColor: active.borderColor }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-[11px] font-extrabold uppercase tracking-[0.08em]" style={{ color: active.mutedColor }}>
                          {c.packLabel}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {PACK_OPTIONS.map((pk) => {
                            const selected = pk.id === packId;
                            return (
                              <button
                                key={pk.id}
                                type="button"
                                onClick={() => setPackId(pk.id)}
                                className="rounded-full border px-3 py-1.5 text-[12px] font-bold transition-all"
                                style={{
                                  backgroundColor: selected ? active.popHex : "#ffffff",
                                  borderColor: selected ? active.accentHex : active.borderColor,
                                  color: selected ? active.accentHex : active.inkColor,
                                }}
                              >
                                {pk.label[locale]}
                                {pk.discount < 1 && (
                                  <span className="ms-1 text-[10px] opacity-80">({pk.sub[locale]})</span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                      <p className="text-[length:var(--text-h2)] font-extrabold tabular-nums" style={{ color: active.inkColor }}>
                        ${packPrice.toFixed(2)}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          addToCart({
                            key: `can-${active.id}-${activePack.id}`,
                            name: `${active.displayName[locale]}`,
                            variant: `${activePack.label[locale]} · ${active.volume}`,
                            price: packPrice,
                            color: active.gradientMid,
                            accent: active.accentHex,
                          })
                        }
                        className="inline-flex min-h-[2.8rem] items-center gap-2 rounded-full px-5 text-[13px] font-extrabold text-white shadow-md transition-transform hover:scale-[1.03] active:scale-[0.98]"
                        style={{ backgroundColor: active.accentHex }}
                      >
                        {flashId === `can-${active.id}-${activePack.id}` ? (
                          <Check size={15} aria-hidden="true" />
                        ) : (
                          <Plus size={15} aria-hidden="true" />
                        )}
                        <span>{flashId === `can-${active.id}-${activePack.id}` ? c.added : c.addToCart}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setView("shop")}
                        className="inline-flex min-h-[2.8rem] items-center gap-1.5 rounded-full border px-4 text-[13px] font-bold transition-colors hover:bg-white"
                        style={{
                          backgroundColor: "rgba(255,255,255,0.6)",
                          borderColor: active.borderColor,
                          color: active.inkColor,
                        }}
                      >
                        <Store size={14} aria-hidden="true" />
                        <span>{c.exploreShop}</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Right Column: Interactive 3D Can Stage */}
                <div className="relative flex flex-col items-center">
                  <div
                    className="relative flex h-[24rem] w-full max-w-[26rem] items-center justify-center overflow-hidden rounded-[2.5rem] border-2 transition-all duration-700 sm:h-[26rem]"
                    style={{
                      background: `radial-gradient(circle at 50% 42%, #ffffff 0%, ${active.popHex} 56%, ${active.gradientBottom} 100%)`,
                      borderColor: "rgba(255,255,255,0.9)",
                      boxShadow: `0 30px 60px -24px ${active.glowRgba}`,
                    }}
                  >
                    {/* Playful floating decorative pills inside stage */}
                    <motion.span
                      animate={reduce ? undefined : { y: [-4, 5, -4] }}
                      transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
                      className="pointer-events-none absolute start-4 top-5 z-10 rounded-full bg-white/90 px-3 py-1 text-[11px] font-extrabold shadow-sm"
                      style={{ color: active.accentHex }}
                    >
                      {active.moodLabel[locale]}
                    </motion.span>
                    <motion.span
                      animate={reduce ? undefined : { y: [4, -5, 4] }}
                      transition={{ duration: 4.1, repeat: Infinity, ease: "easeInOut" }}
                      className="pointer-events-none absolute bottom-6 end-4 z-10 rounded-full px-3 py-1 text-[11px] font-extrabold text-white shadow-sm"
                      style={{ backgroundColor: active.accentHex }}
                    >
                      {active.sugar}
                    </motion.span>

                    {/* Soft contact shadow ellipse beneath the floating can */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-7 h-5 w-36 rounded-full blur-md transition-colors duration-700"
                      style={{ backgroundColor: active.accentHex, opacity: 0.22 }}
                    />

                    {/* Real 3D Can that swaps texture, colour & spins on every flavour change */}
                    <CafeCan3D
                      flavour={active}
                      spinKey={spinKey}
                      reduce={reduce}
                      className="relative z-[2] h-full w-full"
                    />
                  </div>

                  {/* Playful Carousel Arrows under the 3D Stage */}
                  <div className="mt-4 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => switchFlavour(flavourIdx - 1)}
                      aria-label={c.prevFlavour}
                      className="grid size-9 place-items-center rounded-full border bg-white shadow-sm transition-transform hover:scale-105"
                      style={{ borderColor: active.borderColor, color: active.accentHex }}
                    >
                      <ChevronLeft size={16} aria-hidden="true" className="rtl:rotate-180" />
                    </button>
                    <div className="flex items-center gap-1.5">
                      {FLAVOURS.map((fl, i) => (
                        <button
                          key={`dot-${fl.id}`}
                          type="button"
                          onClick={() => switchFlavour(i)}
                          aria-label={fl.displayName[locale]}
                          className="h-2.5 rounded-full transition-all duration-300"
                          style={{
                            width: i === flavourIdx ? "1.75rem" : "0.625rem",
                            backgroundColor: i === flavourIdx ? fl.accentHex : fl.baseHex,
                            opacity: i === flavourIdx ? 1 : 0.45,
                          }}
                        />
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => switchFlavour(flavourIdx + 1)}
                      aria-label={c.nextFlavour}
                      className="grid size-9 place-items-center rounded-full border bg-white shadow-sm transition-transform hover:scale-105"
                      style={{ borderColor: active.borderColor, color: active.accentHex }}
                    >
                      <ChevronRight size={16} aria-hidden="true" className="rtl:rotate-180" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Playful Ticker Ribbon */}
              <div
                className="overflow-hidden border-y py-3 transition-colors duration-700"
                style={{
                  backgroundColor: active.accentHex,
                  borderColor: "rgba(255,255,255,0.2)",
                  color: "#ffffff",
                }}
              >
                {reduce ? (
                  <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 px-4 text-[12px] font-extrabold uppercase tracking-[0.09em]">
                    {c.ticker.map((item) => (
                      <span key={item} className="inline-flex shrink-0 items-center gap-3">
                        <span>{item}</span>
                        <span className="size-1.5 rounded-full" style={{ backgroundColor: active.popHex }} aria-hidden="true" />
                      </span>
                    ))}
                  </div>
                ) : (
                  <div
                    dir="ltr"
                    className="flex w-max flex-nowrap animate-marquee-horizontal motion-reduce:animate-none text-[12px] font-extrabold uppercase tracking-[0.09em]"
                    style={{ animationDuration: "24s" }}
                  >
                    {[0, 1].map((loop) => (
                      <div
                        key={`ticker-group-${loop}`}
                        aria-hidden={loop === 1 ? "true" : undefined}
                        className="flex shrink-0 items-center gap-8 pe-8"
                      >
                        {c.ticker.map((item) => (
                          <span key={`t-${loop}-${item}`} className="inline-flex shrink-0 items-center gap-3">
                            <span>{item}</span>
                            <span className="size-1.5 rounded-full" style={{ backgroundColor: active.popHex }} aria-hidden="true" />
                          </span>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Mini Online Shop Teaser Strip */}
              <div className="px-5 py-7 sm:px-8">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div className="text-start">
                    <h4 className="text-[length:var(--text-h3)] font-extrabold" style={{ color: active.inkColor }}>
                      {c.teaserTitle}
                    </h4>
                    <p className="mt-1 text-[length:var(--text-small)]" style={{ color: active.mutedColor }}>
                      {c.teaserSub}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setView("shop")}
                    className="inline-flex items-center gap-1.5 rounded-full border bg-white px-4 py-2 text-[12px] font-extrabold shadow-sm transition-transform hover:scale-[1.03]"
                    style={{ borderColor: active.borderColor, color: active.accentHex }}
                  >
                    <span>{c.exploreShop}</span>
                    <ArrowRight size={13} aria-hidden="true" className="rtl:rotate-180" />
                  </button>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  {SHOP_PRODUCTS.slice(0, 3).map((prod) => {
                    const pf = flavourById(prod.flavourId);
                    const flash = flashId === prod.id;
                    return (
                      <div
                        key={`teaser-${prod.id}`}
                        className="group flex flex-col overflow-hidden rounded-[1.5rem] border bg-white p-3 shadow-[0_14px_30px_-20px_rgba(20,40,32,0.18)] transition-transform duration-300 hover:-translate-y-1"
                        style={{ borderColor: active.borderColor }}
                      >
                        <div
                          className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.1rem]"
                          style={{ backgroundColor: pf.popHex }}
                        >
                          <Media
                            src={prod.imageSrc}
                            alt={prod.imageAlt}
                            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          {prod.badge && (
                            <span
                              className="absolute start-2.5 top-2.5 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold text-white"
                              style={{ backgroundColor: pf.accentHex }}
                            >
                              {prod.badge[locale]}
                            </span>
                          )}
                        </div>
                        <div className="flex flex-1 flex-col px-1 pt-3 text-start">
                          <p className="text-[14px] font-extrabold" style={{ color: active.inkColor }}>
                            {prod.name[locale]}
                          </p>
                          <p className="text-[12px]" style={{ color: active.mutedColor }}>
                            {prod.subtitle[locale]}
                          </p>
                          <div className="mt-auto flex items-center justify-between pt-3">
                            <div className="flex items-baseline gap-1.5">
                              <span className="text-[15px] font-extrabold tabular-nums" style={{ color: active.inkColor }}>
                                ${prod.price}
                              </span>
                              {prod.comparePrice && (
                                <span className="text-[12px] line-through opacity-50">${prod.comparePrice}</span>
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                addToCart({
                                  key: prod.id,
                                  name: prod.name[locale],
                                  variant: prod.subtitle[locale],
                                  price: prod.price,
                                  color: pf.gradientMid,
                                  accent: pf.accentHex,
                                })
                              }
                              className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-extrabold text-white transition-transform hover:scale-105"
                              style={{ backgroundColor: pf.accentHex }}
                            >
                              {flash ? <Check size={12} aria-hidden="true" /> : <Plus size={12} aria-hidden="true" />}
                              <span>{flash ? c.added : c.addToCart}</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {view === "menu" && (
            <motion.div
              key="view-menu"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease }}
              className="px-5 py-7 sm:px-8"
            >
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="text-start">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-extrabold text-white"
                    style={{ backgroundColor: active.accentHex }}
                  >
                    <Coffee size={12} aria-hidden="true" />
                    {c.menuHeader.eyebrow}
                  </span>
                  <h3 className="mt-3 text-[length:var(--text-h2)] font-extrabold" style={{ color: active.inkColor }}>
                    {c.menuHeader.title}
                  </h3>
                  <p className="mt-1 text-[length:var(--text-small)]" style={{ color: active.mutedColor }}>
                    {c.menuHeader.sub}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {c.menuHeader.filters.map((f) => {
                    const on = menuFilter === f.key;
                    return (
                      <button
                        key={f.key}
                        type="button"
                        onClick={() => setMenuFilter(f.key)}
                        className="rounded-full border px-3.5 py-1.5 text-[12px] font-bold transition-colors"
                        style={{
                          backgroundColor: on ? active.accentHex : "rgba(255,255,255,0.85)",
                          borderColor: on ? active.accentHex : active.borderColor,
                          color: on ? "#ffffff" : active.inkColor,
                        }}
                      >
                        {f.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredMenu.map((item) => {
                  const mf = flavourById(item.flavourId);
                  const chosenTemp = itemTemps[item.id] ?? item.tempDefault;
                  const key = `menu-${item.id}-${chosenTemp}`;
                  const flash = flashId === key;
                  return (
                    <article
                      key={item.id}
                      className="flex flex-col overflow-hidden rounded-[1.5rem] border bg-white p-3 shadow-[0_14px_28px_-18px_rgba(20,40,32,0.16)]"
                      style={{ borderColor: active.borderColor }}
                    >
                      <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[1.1rem]" style={{ backgroundColor: mf.popHex }}>
                        <Media src={item.imageSrc} alt={item.imageAlt} className="size-full object-cover" />
                        <span
                          className="absolute start-2.5 top-2.5 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold text-white"
                          style={{ backgroundColor: mf.accentHex }}
                        >
                          {item.badge[locale]}
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col px-1 pt-3 text-start">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-[15px] font-extrabold" style={{ color: active.inkColor }}>
                            {item.name[locale]}
                          </h4>
                          <span className="text-[15px] font-extrabold tabular-nums" style={{ color: mf.accentHex }}>
                            ${item.price.toFixed(2)}
                          </span>
                        </div>
                        <p className="mt-1 text-[12px] leading-[1.5]" style={{ color: active.mutedColor }}>
                          {item.desc[locale]}
                        </p>

                        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
                          {item.supportsTemp ? (
                            <div className="inline-flex rounded-full p-0.5" style={{ backgroundColor: mf.popHex }}>
                              <button
                                type="button"
                                onClick={() => setItemTemps((p) => ({ ...p, [item.id]: "iced" }))}
                                className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors"
                                style={{
                                  backgroundColor: chosenTemp === "iced" ? mf.accentHex : "transparent",
                                  color: chosenTemp === "iced" ? "#ffffff" : mf.accentHex,
                                }}
                              >
                                <Snowflake size={11} aria-hidden="true" />
                                {c.menuHeader.iced}
                              </button>
                              <button
                                type="button"
                                onClick={() => setItemTemps((p) => ({ ...p, [item.id]: "hot" }))}
                                className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors"
                                style={{
                                  backgroundColor: chosenTemp === "hot" ? mf.accentHex : "transparent",
                                  color: chosenTemp === "hot" ? "#ffffff" : mf.accentHex,
                                }}
                              >
                                <Flame size={11} aria-hidden="true" />
                                {c.menuHeader.hot}
                              </button>
                            </div>
                          ) : (
                            <span className="text-[11px] font-bold" style={{ color: active.mutedColor }}>
                              {item.calories}
                            </span>
                          )}

                          <button
                            type="button"
                            onClick={() =>
                              addToCart({
                                key,
                                name: item.name[locale],
                                variant: chosenTemp === "iced" ? c.menuHeader.iced : c.menuHeader.hot,
                                price: item.price,
                                color: mf.gradientMid,
                                accent: mf.accentHex,
                              })
                            }
                            className="inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[11px] font-extrabold text-white transition-transform hover:scale-105"
                            style={{ backgroundColor: mf.accentHex }}
                          >
                            {flash ? <Check size={12} aria-hidden="true" /> : <Plus size={12} aria-hidden="true" />}
                            <span>{flash ? c.added : c.addToCart}</span>
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </motion.div>
          )}

          {view === "shop" && (
            <motion.div
              key="view-shop"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease }}
              className="px-5 py-7 sm:px-8"
            >
              {/* Promo Variety Crate Banner */}
              <div
                className="flex flex-wrap items-center justify-between gap-5 rounded-[2rem] border p-5 sm:p-7"
                style={{
                  background: `linear-gradient(125deg, #ffffff 0%, ${active.popHex} 60%, ${active.gradientBottom} 100%)`,
                  borderColor: "rgba(255,255,255,0.9)",
                }}
              >
                <div className="max-w-[34rem] text-start">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-extrabold text-white"
                    style={{ backgroundColor: active.accentHex }}
                  >
                    <PackageCheck size={12} aria-hidden="true" />
                    {c.shopHeader.bannerBadge}
                  </span>
                  <h3 className="mt-3 text-[length:var(--text-h2)] font-extrabold" style={{ color: active.inkColor }}>
                    {c.shopHeader.bannerTitle}
                  </h3>
                  <p className="mt-1.5 text-[length:var(--text-small)]" style={{ color: active.mutedColor }}>
                    {c.shopHeader.bannerDesc}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    addToCart({
                      key: "s-variety-12",
                      name: SHOP_PRODUCTS[0].name[locale],
                      variant: SHOP_PRODUCTS[0].subtitle[locale],
                      price: SHOP_PRODUCTS[0].price,
                      color: active.gradientMid,
                      accent: active.accentHex,
                    })
                  }
                  className="inline-flex min-h-[3rem] shrink-0 items-center gap-2 rounded-full px-6 text-[13px] font-extrabold text-white shadow-md transition-transform hover:scale-105"
                  style={{ backgroundColor: active.accentHex }}
                >
                  {flashId === "s-variety-12" ? (
                    <Check size={15} aria-hidden="true" />
                  ) : (
                    <ShoppingBag size={15} aria-hidden="true" />
                  )}
                  <span>{flashId === "s-variety-12" ? c.added : c.shopHeader.bannerCta}</span>
                </button>
              </div>

              {/* Filter Bar */}
              <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
                <div className="text-start">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.08em]" style={{ color: active.accentHex }}>
                    {c.shopHeader.eyebrow}
                  </p>
                  <h4 className="mt-1 text-[length:var(--text-h3)] font-extrabold" style={{ color: active.inkColor }}>
                    {c.shopHeader.title}
                  </h4>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {c.shopHeader.filters.map((f) => {
                    const on = shopFilter === f.key;
                    return (
                      <button
                        key={f.key}
                        type="button"
                        onClick={() => setShopFilter(f.key)}
                        className="rounded-full border px-3.5 py-1.5 text-[12px] font-bold transition-colors"
                        style={{
                          backgroundColor: on ? active.accentHex : "rgba(255,255,255,0.85)",
                          borderColor: on ? active.accentHex : active.borderColor,
                          color: on ? "#ffffff" : active.inkColor,
                        }}
                      >
                        {f.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Shop Grid */}
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredShop.map((prod) => {
                  const pf = flavourById(prod.flavourId);
                  const flash = flashId === prod.id;
                  return (
                    <article
                      key={prod.id}
                      className="group flex flex-col overflow-hidden rounded-[1.5rem] border bg-white p-3 shadow-[0_14px_30px_-20px_rgba(20,40,32,0.18)] transition-transform duration-300 hover:-translate-y-1"
                      style={{ borderColor: active.borderColor }}
                    >
                      <div
                        className="relative aspect-[16/11] w-full overflow-hidden rounded-[1.1rem]"
                        style={{ backgroundColor: pf.popHex }}
                      >
                        <Media
                          src={prod.imageSrc}
                          alt={prod.imageAlt}
                          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        {prod.badge && (
                          <span
                            className="absolute start-2.5 top-2.5 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold text-white"
                            style={{ backgroundColor: pf.accentHex }}
                          >
                            {prod.badge[locale]}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-1 flex-col px-1 pt-3 text-start">
                        <div className="flex items-center gap-1.5">
                          {prod.swatches.map((sw) => (
                            <span
                              key={sw}
                              className="size-3 rounded-full ring-1 ring-black/10"
                              style={{ backgroundColor: sw }}
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                        <h4 className="mt-2 text-[15px] font-extrabold" style={{ color: active.inkColor }}>
                          {prod.name[locale]}
                        </h4>
                        <p className="text-[12px]" style={{ color: active.mutedColor }}>
                          {prod.subtitle[locale]}
                        </p>
                        <div className="mt-auto flex items-center justify-between pt-4">
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-[16px] font-extrabold tabular-nums" style={{ color: active.inkColor }}>
                              ${prod.price}
                            </span>
                            {prod.comparePrice && (
                              <span className="text-[12px] line-through opacity-50">${prod.comparePrice}</span>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              addToCart({
                                key: prod.id,
                                name: prod.name[locale],
                                variant: prod.subtitle[locale],
                                price: prod.price,
                                color: pf.gradientMid,
                                accent: pf.accentHex,
                              })
                            }
                            className="inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[11px] font-extrabold text-white transition-transform hover:scale-105"
                            style={{ backgroundColor: pf.accentHex }}
                          >
                            {flash ? <Check size={12} aria-hidden="true" /> : <Plus size={12} aria-hidden="true" />}
                            <span>{flash ? c.added : c.addToCart}</span>
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </motion.div>
          )}

          {view === "story" && (
            <motion.div
              key="view-story"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease }}
              className="px-5 py-8 sm:px-8"
            >
              <div className="max-w-[40rem] text-start">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-extrabold text-white"
                  style={{ backgroundColor: active.accentHex }}
                >
                  <Leaf size={12} aria-hidden="true" />
                  {c.storyHeader.eyebrow}
                </span>
                <h3 className="mt-3 text-[length:var(--text-h1)] font-extrabold leading-[1.05]" style={{ color: active.inkColor }}>
                  {c.storyHeader.title}
                </h3>
                <p className="mt-2.5 text-[length:var(--text-body)]" style={{ color: active.mutedColor }}>
                  {c.storyHeader.sub}
                </p>
              </div>

              <div className="mt-7 grid gap-4 md:grid-cols-3">
                {c.storyHeader.pillars.map((pillar) => (
                  <div
                    key={pillar.num}
                    className="rounded-[1.75rem] border bg-white p-5 text-start shadow-[0_14px_30px_-22px_rgba(20,40,32,0.18)]"
                    style={{ borderColor: active.borderColor }}
                  >
                    <span
                      className="inline-grid size-9 place-items-center rounded-full text-[12px] font-extrabold text-white"
                      style={{ backgroundColor: active.accentHex }}
                    >
                      {pillar.num}
                    </span>
                    <h4 className="mt-4 text-[length:var(--text-h3)] font-extrabold" style={{ color: active.inkColor }}>
                      {pillar.title}
                    </h4>
                    <p className="mt-2 text-[length:var(--text-small)] leading-[1.55]" style={{ color: active.mutedColor }}>
                      {pillar.desc}
                    </p>
                  </div>
                ))}
              </div>

              {/* Interactive Mood Palette Strip */}
              <div className="mt-8">
                <p className="mb-3 text-start text-[12px] font-extrabold uppercase tracking-[0.08em]" style={{ color: active.mutedColor }}>
                  {c.storyHeader.swatchHeading}
                </p>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {FLAVOURS.map((fl, i) => (
                    <button
                      key={`story-fl-${fl.id}`}
                      type="button"
                      onClick={() => {
                        switchFlavour(i);
                        setView("showcase");
                      }}
                      className="group flex flex-col justify-between rounded-[1.5rem] border-2 border-white/80 p-5 text-start text-white shadow-md transition-transform duration-300 hover:-translate-y-1"
                      style={{
                        background: `linear-gradient(150deg, ${fl.gradientTop}, ${fl.gradientMid} 58%, ${fl.gradientBottom})`,
                      }}
                    >
                      <span className="self-start rounded-full bg-white/25 px-2.5 py-0.5 text-[10px] font-extrabold backdrop-blur-sm">
                        {fl.displayTag[locale]}
                      </span>
                      <div className="mt-8">
                        <p className="text-[18px] font-extrabold">{fl.displayName[locale]}</p>
                        <p className="mt-1 inline-flex items-center gap-1 text-[12px] font-bold opacity-90">
                          <span>{fl.moodLabel[locale]}</span>
                          <ArrowRight size={13} aria-hidden="true" className="transition-transform group-hover:translate-x-1 rtl:rotate-180" />
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Slide-Over Online Shop Cart Drawer */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {cartOpen && (
              <div
                dir={locale === "ar" ? "rtl" : "ltr"}
                className="fixed inset-0 z-50 flex justify-end"
                role="dialog"
                aria-modal="true"
                aria-label={c.cart.title}
              >
                <motion.button
                  type="button"
                  aria-label="Close cart"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setCartOpen(false)}
                  className="fixed inset-0 bg-black/35 backdrop-blur-[2px]"
                />
                <motion.aside
                  initial={reduce ? false : { x: locale === "ar" ? "-100%" : "100%" }}
                  animate={{ x: 0 }}
                  exit={reduce ? undefined : { x: locale === "ar" ? "-100%" : "100%" }}
                  transition={{ type: "spring", stiffness: 320, damping: 32 }}
                  className="relative z-10 flex h-full max-h-[100dvh] w-full max-w-[24rem] flex-col bg-white shadow-2xl"
                  style={{ color: active.inkColor }}
                >
              <div className="flex items-center justify-between border-b px-5 py-4" style={{ borderColor: active.borderColor }}>
                <div className="flex items-center gap-2">
                  <ShoppingBag size={17} aria-hidden="true" style={{ color: active.accentHex }} />
                  <h4 className="text-[16px] font-extrabold">{c.cart.title}</h4>
                  <span
                    className="grid min-w-5 place-items-center rounded-full px-1.5 py-0.5 text-[11px] font-extrabold text-white"
                    style={{ backgroundColor: active.accentHex }}
                  >
                    {cartCount}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  aria-label="Close cart drawer"
                  className="grid size-8 place-items-center rounded-full hover:bg-black/5"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>

              {/* Free Shipping Progress Bar */}
              {!orderDone && (
                <div className="border-b px-5 py-3 text-start" style={{ backgroundColor: active.surfaceBg, borderColor: active.borderColor }}>
                  <p className="text-[12px] font-bold" style={{ color: active.accentHex }}>
                    {freeShipLeft > 0 ? c.cart.freeShipRemaining(freeShipLeft.toFixed(2)) : c.cart.freeShipUnlocked}
                  </p>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white">
                    <motion.div
                      animate={{ width: `${freeShipPct}%` }}
                      transition={{ duration: 0.4, ease }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: active.accentHex }}
                    />
                  </div>
                </div>
              )}

              {/* Cart Body */}
              <div className="flex-1 overflow-y-auto px-5 py-4">
                {orderDone ? (
                  <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                    <span
                      className="grid size-16 place-items-center rounded-full text-white shadow-lg"
                      style={{ backgroundColor: active.accentHex }}
                    >
                      <Check size={28} aria-hidden="true" />
                    </span>
                    <h5 className="mt-4 text-[18px] font-extrabold">{c.cart.confirmedTitle}</h5>
                    <p className="mt-1.5 max-w-[26ch] text-[13px]" style={{ color: active.mutedColor }}>
                      {c.cart.confirmedSub}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setOrderDone(false);
                        setCartOpen(false);
                      }}
                      className="mt-6 rounded-full px-5 py-2.5 text-[13px] font-extrabold text-white"
                      style={{ backgroundColor: active.accentHex }}
                    >
                      {c.cart.keepShopping}
                    </button>
                  </div>
                ) : cart.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                    <span
                      className="grid size-14 place-items-center rounded-full"
                      style={{ backgroundColor: active.popHex, color: active.accentHex }}
                    >
                      <Sparkles size={22} aria-hidden="true" />
                    </span>
                    <h5 className="mt-4 text-[15px] font-extrabold">{c.cart.emptyTitle}</h5>
                    <p className="mt-1 max-w-[24ch] text-[12px]" style={{ color: active.mutedColor }}>
                      {c.cart.emptySub}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setCartOpen(false);
                        setView("shop");
                      }}
                      className="mt-5 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12px] font-extrabold text-white"
                      style={{ backgroundColor: active.accentHex }}
                    >
                      <ArrowLeft size={13} aria-hidden="true" className="hidden rtl:block" />
                      <span>{c.cart.browseCta}</span>
                      <ArrowRight size={13} aria-hidden="true" className="rtl:hidden" />
                    </button>
                  </div>
                ) : (
                  <ul className="flex flex-col gap-3">
                    {cart.map((item) => (
                      <li
                        key={item.key}
                        className="flex items-center gap-3 rounded-[1.1rem] border p-3 text-start"
                        style={{ borderColor: active.borderColor }}
                      >
                        <div
                          className="grid size-12 shrink-0 place-items-center rounded-xl text-[10px] font-extrabold text-white shadow-inner"
                          style={{ background: `linear-gradient(155deg, ${item.accent}, ${item.color})` }}
                        >
                          KORA
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[13px] font-extrabold">{item.name}</p>
                          <p className="truncate text-[11px]" style={{ color: active.mutedColor }}>
                            {item.variant}
                          </p>
                          <div className="mt-2 flex items-center justify-between gap-2">
                            <div className="inline-flex items-center gap-1 rounded-full border px-1.5 py-0.5" style={{ borderColor: active.borderColor }}>
                              <button
                                type="button"
                                onClick={() => updateQty(item.key, -1)}
                                aria-label="Decrease quantity"
                                className="grid size-5 place-items-center rounded-full hover:bg-black/5"
                              >
                                <Minus size={11} aria-hidden="true" />
                              </button>
                              <span className="min-w-4 text-center text-[11px] font-extrabold tabular-nums">
                                {item.qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQty(item.key, 1)}
                                aria-label="Increase quantity"
                                className="grid size-5 place-items-center rounded-full hover:bg-black/5"
                              >
                                <Plus size={11} aria-hidden="true" />
                              </button>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[13px] font-extrabold tabular-nums">
                                ${(item.price * item.qty).toFixed(2)}
                              </span>
                              <button
                                type="button"
                                onClick={() => removeEntry(item.key)}
                                aria-label="Remove item"
                                className="text-black/35 hover:text-black/70"
                              >
                                <Trash2 size={13} aria-hidden="true" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Cart Footer */}
              {cart.length > 0 && !orderDone && (
                <div className="border-t px-5 py-4" style={{ borderColor: active.borderColor, backgroundColor: active.surfaceBg }}>
                  <div className="flex items-center justify-between text-[12px]" style={{ color: active.mutedColor }}>
                    <span>{c.cart.shipping}</span>
                    <span className="font-bold">{freeShipLeft === 0 ? c.cart.free : "$4.50"}</span>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between text-[16px] font-extrabold">
                    <span>{c.cart.subtotal}</span>
                    <span className="tabular-nums">
                      ${(cartSubtotal + (freeShipLeft === 0 ? 0 : 4.5)).toFixed(2)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCheckout}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full py-3 text-[13px] font-extrabold text-white shadow-md transition-transform hover:scale-[1.01]"
                    style={{ backgroundColor: active.accentHex }}
                  >
                    <span>{c.cart.checkout}</span>
                    <ArrowRight size={14} aria-hidden="true" className="rtl:rotate-180" />
                  </button>
                  <p className="mt-2 text-center text-[10px] font-medium" style={{ color: active.mutedColor }}>
                    {c.cart.sampleNote}
                  </p>
                </div>
              )}
                </motion.aside>
              </div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </div>
  );
}

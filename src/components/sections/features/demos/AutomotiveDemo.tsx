import { useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeftRight,
  ArrowUpRight,
  Calendar,
  Check,
  Compass,
  Disc,
  Flame,
  Gauge,
  Palette,
  Sparkles,
  Timer,
  Wind,
  X,
  Zap,
} from "lucide-react";
import { useKitMotion } from "@/components/kit/kitMotion";
import AutomotiveCar3D, {
  type Car3DSpec,
  type CarCameraPoseId,
  type CarPaintOption,
} from "./AutomotiveCar3D";
import type { DemoLocale } from "./types";

type ViewId = "studio" | "aero" | "configure" | "compare";
type AeroStage = "aero1" | "aero2" | "aero3";
type DetailId = "hero" | "stats" | "part0" | "part1" | "part2";

interface SwatchDef extends CarPaintOption {
  name: Record<DemoLocale, string>;
  finishLabel: Record<DemoLocale, string>;
  swatchHex: string;
}

interface ModelProfile extends Car3DSpec {
  tagline: Record<DemoLocale, string>;
  roleLabel: Record<DemoLocale, string>;
  power: string;
  powerVal: number;
  torque: string;
  torqueVal: number;
  sprint100: string;
  sprint100Val: number;
  sprint200: string;
  weight: string;
  weightVal: number;
  engineLabel: Record<DemoLocale, string>;
  drivetrain: Record<DemoLocale, string>;
  gearbox: Record<DemoLocale, string>;
  aeroSystem: Record<DemoLocale, string>;
  allocationPrice: string;
  summary: Record<DemoLocale, string>;
}

const SWATCHES: SwatchDef[] = [
  {
    id: "silver",
    color: "rgb(172, 177, 182)",
    swatchHex: "#aeb3b8",
    metalness: 0.85,
    roughness: 0.24,
    name: { en: "GT Silver", ar: "فضي GT" },
    finishLabel: { en: "Metallic", ar: "معدني" },
  },
  {
    id: "chalk",
    color: "rgb(212, 210, 204)",
    swatchHex: "#d4d2cc",
    metalness: 0.12,
    roughness: 0.28,
    name: { en: "Chalk", ar: "طباشيري" },
    finishLabel: { en: "Solid Gloss", ar: "لامع نقي" },
  },
  {
    id: "crimson",
    color: "rgb(172, 22, 34)",
    swatchHex: "#ac1622",
    metalness: 0.42,
    roughness: 0.22,
    name: { en: "Guards Red", ar: "أحمر سباق" },
    finishLabel: { en: "Clearcoat", ar: "طلاء مزدوج" },
  },
  {
    id: "forest",
    color: "rgb(22, 58, 44)",
    swatchHex: "#163a2c",
    metalness: 0.62,
    roughness: 0.26,
    name: { en: "Racing Green", ar: "أخضر سباقات" },
    finishLabel: { en: "Metallic", ar: "معدني" },
  },
  {
    id: "acid",
    color: "rgb(142, 188, 36)",
    swatchHex: "#8ebc24",
    metalness: 0.35,
    roughness: 0.24,
    name: { en: "Acid Lime", ar: "ليموني هجين" },
    finishLabel: { en: "Signature", ar: "حصري" },
  },
  {
    id: "carbon",
    color: "rgb(36, 38, 42)",
    swatchHex: "#24262a",
    metalness: 0.3,
    roughness: 0.34,
    carbon: true,
    name: { en: "Exposed Carbon", ar: "كربون مكشوف" },
    finishLabel: { en: "2×2 Weave", ar: "نسيج كربوني" },
  },
];

const MODELS: ModelProfile[] = [
  {
    id: "901",
    name: "901 Turbo S",
    code: "901",
    src: "https://storage.googleapis.com/webild/default/templates/sports-car-brand/911.glb",
    fallbackSrc: "https://storage.googleapis.com/webild/default/models/sports-car/model.fd149a09dc4d.glb",
    length: 4.535,
    paintMaterial: "body_main",
    wheels: "wheel_rim|tire_main|discs_Discs",
    tail: "^red_light_main$",
    defaultPaint: SWATCHES[0],
    accentHex: "#c8102e",
    topSpeed: 330,
    downforce: 170,
    engine: [-1.7, 0.8, 0],
    cockpit: [0.1, 1.0, 0.2],
    fallbackImage: "https://img.b2bpic.net/free-photo/silver-sport-coupe-driving-highway_114579-4002.jpg",
    fallbackAlt: "Silver sports coupe in profile",
    tagline: { en: "Twin-Turbo Flat-Six Flagship", ar: "كوبيه توربو مزدوج الرائدة" },
    roleLabel: { en: "Grand Touring Coupe", ar: "كوبيه رياضية يومية" },
    power: "650 hp",
    powerVal: 650,
    torque: "800 Nm",
    torqueVal: 800,
    sprint100: "2.7 s",
    sprint100Val: 2.7,
    sprint200: "8.9 s",
    weight: "1,640 kg",
    weightVal: 1640,
    engineLabel: { en: "3.7L Twin-Turbo Flat-6", ar: "3.7 لتر 6 سلندر توربو مزدوج" },
    drivetrain: { en: "Active AWD", ar: "دفع رباعي نشط" },
    gearbox: { en: "8-Speed Dual-Clutch", ar: "قير ثنائي القابض 8 سرعات" },
    aeroSystem: { en: "Adaptive Rear Wing & Splitter", ar: "جناح ومشتت هواء متكيف" },
    allocationPrice: "$230,400",
    summary: {
      en: "Rear-engine precision engineered for effortless road composure and brutal track exits.",
      ar: "دقة المحرك الخلفي المصممة لثبات مذهل على الطرقات وانطلاقة شرسة على الحلبات.",
    },
  },
  {
    id: "908",
    name: "908 Spyder",
    code: "908",
    src: "https://storage.googleapis.com/webild/default/templates/sports-car-brand/918.glb",
    fallbackSrc: "https://storage.googleapis.com/webild/default/models/supercar/model.a5a995cd30bf.glb",
    length: 4.643,
    turn: Math.PI / 2,
    paintMaterial: "Body_Paint_-_GT_Silver_Metalic",
    wheels: "DEF-?Wheel(?!Brake)",
    defaultPaint: SWATCHES[0],
    accentHex: "#8ebc24",
    topSpeed: 345,
    downforce: 240,
    engine: [-0.7, 0.9, 0],
    cockpit: [0.3, 0.95, 0.2],
    fallbackImage: "https://img.b2bpic.net/free-photo/exterior-modern-white-luxury-car-with-white-background_181624-25460.jpg",
    fallbackAlt: "Studio view of hybrid supercar",
    tagline: { en: "V8 Plug-in Hybrid Hypercar", ar: "هايبركار هجين V8" },
    roleLabel: { en: "Carbon Monocoque Spyder", ar: "سبايدر بهيكل كربوني" },
    power: "887 hp",
    powerVal: 887,
    torque: "1,280 Nm",
    torqueVal: 1280,
    sprint100: "2.6 s",
    sprint100Val: 2.6,
    sprint200: "7.2 s",
    weight: "1,634 kg",
    weightVal: 1634,
    engineLabel: { en: "4.6L V8 + Dual E-Motors", ar: "4.6 لتر V8 + محركان كهربائيان" },
    drivetrain: { en: "e-AWD Hybrid", ar: "دفع رباعي هجين" },
    gearbox: { en: "7-Speed Dual-Clutch", ar: "قير ثنائي القابض 7 سرعات" },
    aeroSystem: { en: "Full Active Venturi & Flap", ar: "ديناميكا هوائية نشطة بالكامل" },
    allocationPrice: "$845,000",
    summary: {
      en: "Naturally aspirated motorsport V8 paired with instant electric torque across all four wheels.",
      ar: "محرك V8 طبيعي التنفس مستوحى من السباقات مقترن بعزم كهربائي فوري للعجلات الأربع.",
    },
  },
];

const COPY: Record<
  DemoLocale,
  {
    brand: string;
    editionTag: string;
    nav: { id: ViewId; label: string }[];
    bookBtn: string;
    studioLabel: string;
    studioControls: { id: DetailId; label: string; hotspot: string }[];
    aeroLabel: string;
    aeroStages: { id: AeroStage; step: string; title: string; desc: string; speedPct: number }[];
    speedUnit: string;
    downforceLabel: string;
    configureLabel: string;
    configureHint: string;
    reserveSpec: string;
    perfHeading: string;
    perfSub: string;
    kpiLabels: {
      power: string;
      sprint: string;
      topSpeed: string;
      downforce: string;
    };
    compareHeading: string;
    compareSub: string;
    highlightLeader: string;
    loadIn3D: string;
    activeOnStage: string;
    sampleTag: string;
    specRows: {
      engine: string;
      power: string;
      torque: string;
      sprint100: string;
      sprint200: string;
      topSpeed: string;
      downforce: string;
      weight: string;
      drivetrain: string;
      gearbox: string;
      aero: string;
      allocation: string;
    };
    modal: {
      title: string;
      sub: string;
      modelLabel: string;
      finishLabel: string;
      experienceLabel: string;
      expOptions: { id: string; label: string }[];
      dateLabel: string;
      nameLabel: string;
      namePlaceholder: string;
      contactLabel: string;
      contactPlaceholder: string;
      submit: string;
      confirmedTitle: string;
      confirmedDesc: string;
      close: string;
      sampleNote: string;
    };
    chooseModelAria: string;
    paintActiveLabel: string;
  }
> = {
  en: {
    brand: "VELOCE",
    editionTag: "Motorsport Studio",
    nav: [
      { id: "studio", label: "Studio" },
      { id: "aero", label: "Aero" },
      { id: "configure", label: "Configure" },
      { id: "compare", label: "Compare" },
    ],
    bookBtn: "Book Drive",
    studioLabel: "Camera Angles",
    studioControls: [
      { id: "hero", label: "Hero 3/4", hotspot: "" },
      { id: "stats", label: "Side Profile", hotspot: "" },
      { id: "part0", label: "Ceramic Brakes", hotspot: "420 mm carbon-ceramic discs" },
      { id: "part1", label: "Rear & Wing", hotspot: "Active aero & full-width lightbar" },
      { id: "part2", label: "Cockpit", hotspot: "Driver-focused carbon cabin" },
    ],
    aeroLabel: "Wind Tunnel",
    aeroStages: [
      {
        id: "aero1",
        step: "01",
        title: "Front Splitter",
        desc: "Guides clean laminar air over the nose and channels cooling flow into the ceramic brakes.",
        speedPct: 48,
      },
      {
        id: "aero2",
        step: "02",
        title: "Underbody Venturi",
        desc: "Accelerates underfloor airflow to seal the chassis tightly to the tarmac at high speed.",
        speedPct: 76,
      },
      {
        id: "aero3",
        step: "03",
        title: "Active Rear Wing",
        desc: "Deploys peak pitch angle under load for maximum rear-axle grip and braking stability.",
        speedPct: 100,
      },
    ],
    speedUnit: "km/h",
    downforceLabel: "Downforce",
    configureLabel: "Paint & Carbon Atelier",
    configureHint: "Select a finish to re-coat the 3D bodywork live on the turntable.",
    reserveSpec: "Reserve This Build",
    perfHeading: "Performance Numbers",
    perfSub: "Measured figures update immediately as you switch between models on stage.",
    kpiLabels: {
      power: "Peak Output",
      sprint: "0–100 km/h",
      topSpeed: "Top Speed",
      downforce: "Peak Downforce",
    },
    compareHeading: "Head-to-Head Model Comparison",
    compareSub: "Side-by-side specifications for both flagship chassis. Sample data shown for demo purposes.",
    highlightLeader: "Highlight Leader",
    loadIn3D: "Load in 3D Studio",
    activeOnStage: "On Stage",
    sampleTag: "Sample Specs",
    specRows: {
      engine: "Powertrain",
      power: "Peak Output",
      torque: "Max Torque",
      sprint100: "0–100 km/h",
      sprint200: "0–200 km/h",
      topSpeed: "Top Speed",
      downforce: "Max Downforce",
      weight: "Curb Weight",
      drivetrain: "Drivetrain",
      gearbox: "Transmission",
      aero: "Active Aero",
      allocation: "Est. Starting Price",
    },
    modal: {
      title: "Private Showroom & Drive",
      sub: "Reserve a dedicated session with your selected model and paint finish.",
      modelLabel: "Model",
      finishLabel: "Selected Finish",
      experienceLabel: "Session Type",
      expOptions: [
        { id: "showroom", label: "Private Studio Viewing" },
        { id: "track", label: "Track Driving Briefing" },
      ],
      dateLabel: "Preferred Date",
      nameLabel: "Full Name",
      namePlaceholder: "e.g. Tariq Al-Mansoor",
      contactLabel: "Phone or Email",
      contactPlaceholder: "",
      submit: "Request Appointment",
      confirmedTitle: "Sample Request Saved",
      confirmedDesc: "Your private viewing summary is ready. In a live dealer site, this sends straight to your sales team.",
      close: "Back to Showroom",
      sampleNote: "Demo preview — no booking is sent.",
    },
    chooseModelAria: "Choose a sports car model",
    paintActiveLabel: "Finish",
  },
  ar: {
    brand: "فيلوتشي",
    editionTag: "استوديو السيارات الرياضية",
    nav: [
      { id: "studio", label: "الاستوديو" },
      { id: "aero", label: "الانسيابية" },
      { id: "configure", label: "التخصيص" },
      { id: "compare", label: "المقارنة" },
    ],
    bookBtn: "احجز قيادة",
    studioLabel: "زوايا الكاميرا",
    studioControls: [
      { id: "hero", label: "عرض رئيسي", hotspot: "" },
      { id: "stats", label: "منظور جانبي", hotspot: "" },
      { id: "part0", label: "الفرامل", hotspot: "أقراص سيراميك كربون 420 مم" },
      { id: "part1", label: "المحرك والجناح", hotspot: "جناح نشط وشريط إضاءة خلفي كامل" },
      { id: "part2", label: "المقصورة", hotspot: "مقصورة كربون موجهة للسائق" },
    ],
    aeroLabel: "نفق الهواء",
    aeroStages: [
      {
        id: "aero1",
        step: "01",
        title: "المشتت الأمامي",
        desc: "يوجه الهواء بانسيابية فوق المقدمة ويمرر التبريد نحو المكابح السيراميكية.",
        speedPct: 48,
      },
      {
        id: "aero2",
        step: "02",
        title: "قناة الأرضية",
        desc: "يسرّع تدفق الهواء أسفل الهيكل لتثبيت السيارة بإحكام على الإسفلت عند السرعات العالية.",
        speedPct: 76,
      },
      {
        id: "aero3",
        step: "03",
        title: "الجناح الخلفي النشط",
        desc: "يتخذ زاوية الارتكاز القصوى لتعزيز الثبات الخلفي وكفاءة الكبح عند المناورة.",
        speedPct: 100,
      },
    ],
    speedUnit: "كم/س",
    downforceLabel: "قوة الارتكاز",
    configureLabel: "أتيليه الطلاء والكربون",
    configureHint: "اختر اللون لإعادة طلاء الهيكل ثلاثي الأبعاد مباشرة على المنصة الدوارة.",
    reserveSpec: "احجز هذه المواصفة",
    perfHeading: "أرقام الأداء",
    perfSub: "تتحدث الأرقام مباشرة عند التبديل بين الطرازين داخل الاستوديو.",
    kpiLabels: {
      power: "القوة القصوى",
      sprint: "0–100 كم/س",
      topSpeed: "السرعة القصوى",
      downforce: "قوة الارتكاز",
    },
    compareHeading: "مقارنة شاملة بين الطرازين",
    compareSub: "مواصفات جنباً إلى جنب لكلا الهيكلين الرياضيين. بيانات تجريبية قابلة للاستبدال.",
    highlightLeader: "إبراز الأعلى أداءً",
    loadIn3D: "عرض في الاستوديو 3D",
    activeOnStage: "معروض الآن",
    sampleTag: "بيانات تجريبية",
    specRows: {
      engine: "منظومة الحركة",
      power: "القوة القصوى",
      torque: "أقصى عزم",
      sprint100: "0–100 كم/س",
      sprint200: "0–200 كم/س",
      topSpeed: "السرعة القصوى",
      downforce: "قوة الارتكاز",
      weight: "الوزن",
      drivetrain: "نظام الدفع",
      gearbox: "ناقل الحركة",
      aero: "الديناميكا الهوائية",
      allocation: "السعر التقديري",
    },
    modal: {
      title: "معاينة خاصة وتجربة قيادة",
      sub: "احجز جلسة مخصصة للطراز ولون الطلاء الذي اخترته.",
      modelLabel: "الطراز",
      finishLabel: "اللون المختار",
      experienceLabel: "نوع الجلسة",
      expOptions: [
        { id: "showroom", label: "معاينة خاصة في الصالة" },
        { id: "track", label: "تجربة قيادة على الحلبة" },
      ],
      dateLabel: "التاريخ المفضل",
      nameLabel: "الاسم الكامل",
      namePlaceholder: "مثال: طارق المنصور",
      contactLabel: "الجوال أو البريد الإلكتروني",
      contactPlaceholder: "",
      submit: "تأكيد الطلب التجريبي",
      confirmedTitle: "تم حفظ الطلب التجريبي",
      confirmedDesc: "ملخص الموعد جاهز. عند نشر الموقع الفعلي تصل الطلبات مباشرة إلى فريق المبيعات.",
      close: "العودة إلى الصالة",
      sampleNote: "معاينة تجريبية — لا يتم إرسال حجز فعلي.",
    },
    chooseModelAria: "اختر طراز السيارة الرياضية",
    paintActiveLabel: "الطلاء",
  },
};

export default function AutomotiveDemo({ locale }: { locale: DemoLocale }) {
  const c = COPY[locale];
  const reduce = useReducedMotion() ?? false;
  const { ease } = useKitMotion();
  const compareRef = useRef<HTMLDivElement>(null);

  const [view, setView] = useState<ViewId>("studio");
  const [carIndex, setCarIndex] = useState(0);
  const [detailPose, setDetailPose] = useState<DetailId>("hero");
  const [aeroStage, setAeroStage] = useState<AeroStage>("aero1");
  const [paintId, setPaintId] = useState<string>(SWATCHES[0].id);
  const [thumbs, setThumbs] = useState<string[]>([]);
  const [aeroLive, setAeroLive] = useState({ speed: 0, downforce: 0 });
  const [highlightLeader, setHighlightLeader] = useState(true);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingSubmitted, setBookingSubmitted] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    experience: "showroom",
    date: "2027-01-18",
    name: "",
    contact: "",
  });

  const activeCar = MODELS[carIndex];
  const activeSwatch = useMemo(
    () => SWATCHES.find((s) => s.id === paintId) ?? SWATCHES[0],
    [paintId],
  );

  const cameraPose: CarCameraPoseId = useMemo(() => {
    if (view === "aero") return aeroStage;
    if (view === "configure") return "paint";
    if (view === "compare") return "versus";
    return detailPose;
  }, [view, aeroStage, detailPose]);

  const hotspotLabel = useMemo(() => {
    if (view !== "studio") return "";
    return c.studioControls.find((item) => item.id === detailPose)?.hotspot ?? "";
  }, [view, detailPose, c.studioControls]);

  const handleCarSwitch = (idx: number) => {
    setCarIndex(idx);
    if (view === "aero") {
      const pct = c.aeroStages.find((s) => s.id === aeroStage)?.speedPct ?? 48;
      const spd = Math.round((pct / 100) * MODELS[idx].topSpeed);
      setAeroLive({
        speed: spd,
        downforce: Math.round(MODELS[idx].downforce * Math.pow(spd / MODELS[idx].topSpeed, 2)),
      });
    }
  };

  const kpiRows = [
    {
      key: "power",
      icon: Zap,
      label: c.kpiLabels.power,
      value: activeCar.power,
      pct: Math.round((activeCar.powerVal / 950) * 100),
      sub: activeCar.torque,
    },
    {
      key: "sprint",
      icon: Timer,
      label: c.kpiLabels.sprint,
      value: activeCar.sprint100,
      pct: Math.round((2.5 / activeCar.sprint100Val) * 100),
      sub: `0–200: ${activeCar.sprint200}`,
    },
    {
      key: "speed",
      icon: Gauge,
      label: c.kpiLabels.topSpeed,
      value: `${activeCar.topSpeed} ${c.speedUnit}`,
      pct: Math.round((activeCar.topSpeed / 360) * 100),
      sub: activeCar.drivetrain[locale],
    },
    {
      key: "downforce",
      icon: Wind,
      label: c.kpiLabels.downforce,
      value: `${activeCar.downforce} kg`,
      pct: Math.round((activeCar.downforce / 260) * 100),
      sub: activeCar.weight,
    },
  ];

  const comparisonRows = [
    { key: "engine", label: c.specRows.engine, a: MODELS[0].engineLabel[locale], b: MODELS[1].engineLabel[locale], winner: -1 },
    { key: "power", label: c.specRows.power, a: MODELS[0].power, b: MODELS[1].power, winner: 1 },
    { key: "torque", label: c.specRows.torque, a: MODELS[0].torque, b: MODELS[1].torque, winner: 1 },
    { key: "sprint100", label: c.specRows.sprint100, a: MODELS[0].sprint100, b: MODELS[1].sprint100, winner: 1 },
    { key: "sprint200", label: c.specRows.sprint200, a: MODELS[0].sprint200, b: MODELS[1].sprint200, winner: 1 },
    { key: "topSpeed", label: c.specRows.topSpeed, a: `${MODELS[0].topSpeed} ${c.speedUnit}`, b: `${MODELS[1].topSpeed} ${c.speedUnit}`, winner: 1 },
    { key: "downforce", label: c.specRows.downforce, a: `${MODELS[0].downforce} kg`, b: `${MODELS[1].downforce} kg`, winner: 1 },
    { key: "weight", label: c.specRows.weight, a: MODELS[0].weight, b: MODELS[1].weight, winner: 1 },
    { key: "drivetrain", label: c.specRows.drivetrain, a: MODELS[0].drivetrain[locale], b: MODELS[1].drivetrain[locale], winner: -1 },
    { key: "gearbox", label: c.specRows.gearbox, a: MODELS[0].gearbox[locale], b: MODELS[1].gearbox[locale], winner: -1 },
    { key: "aero", label: c.specRows.aero, a: MODELS[0].aeroSystem[locale], b: MODELS[1].aeroSystem[locale], winner: -1 },
    { key: "allocation", label: c.specRows.allocation, a: MODELS[0].allocationPrice, b: MODELS[1].allocationPrice, winner: 0 },
  ];

  const raceBars = [
    {
      key: "power",
      label: c.specRows.power,
      aText: MODELS[0].power,
      bText: MODELS[1].power,
      aPct: Math.round((MODELS[0].powerVal / 920) * 100),
      bPct: Math.round((MODELS[1].powerVal / 920) * 100),
    },
    {
      key: "torque",
      label: c.specRows.torque,
      aText: MODELS[0].torque,
      bText: MODELS[1].torque,
      aPct: Math.round((MODELS[0].torqueVal / 1320) * 100),
      bPct: Math.round((MODELS[1].torqueVal / 1320) * 100),
    },
    {
      key: "downforce",
      label: c.specRows.downforce,
      aText: `${MODELS[0].downforce} kg`,
      bText: `${MODELS[1].downforce} kg`,
      aPct: Math.round((MODELS[0].downforce / 260) * 100),
      bPct: Math.round((MODELS[1].downforce / 260) * 100),
    },
    {
      key: "topSpeed",
      label: c.specRows.topSpeed,
      aText: `${MODELS[0].topSpeed} ${c.speedUnit}`,
      bText: `${MODELS[1].topSpeed} ${c.speedUnit}`,
      aPct: Math.round((MODELS[0].topSpeed / 360) * 100),
      bPct: Math.round((MODELS[1].topSpeed / 360) * 100),
    },
  ];

  return (
    <div
      className="relative bg-[#f4f5f7] text-[#111317]"
      style={{ ["--car-accent" as string]: activeCar.accentHex }}
    >
      {/* Architectural Showroom Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.08] bg-white/90 px-4 py-3 backdrop-blur-md sm:px-7">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span
              className="grid size-7 place-items-center rounded-md text-[11px] font-black tracking-tight text-white transition-colors duration-300"
              style={{ backgroundColor: "#111317" }}
            >
              V
            </span>
            <span className="text-[13px] font-extrabold uppercase tracking-[0.22em] text-[#111317]">
              {c.brand}
            </span>
          </div>
          <span className="hidden h-4 w-px bg-black/15 sm:block" aria-hidden="true" />
          <span className="hidden items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5c636d] sm:inline-flex">
            <span
              className="size-2 rounded-full transition-colors duration-300"
              style={{ backgroundColor: activeCar.accentHex }}
              aria-hidden="true"
            />
            {activeCar.name}
          </span>
        </div>

        {/* Center Navigation Tabs */}
        <nav
          aria-label={c.editionTag}
          className="order-3 flex w-full items-center justify-center gap-1 rounded-full border border-black/[0.09] bg-[#f1f3f5] p-1 sm:order-none sm:w-auto"
        >
          {c.nav.map((item) => {
            const active = view === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setView(item.id);
                  if (item.id === "compare") {
                    requestAnimationFrame(() => {
                      compareRef.current?.scrollIntoView({
                        behavior: reduce ? "auto" : "smooth",
                        block: "start",
                      });
                    });
                  }
                }}
                className={`relative rounded-full px-3 py-1.5 text-[12px] font-semibold transition-colors sm:px-3.5 ${
                  active ? "text-white" : "text-[#4a515a] hover:text-[#111317]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="porsche-demo-nav-pill"
                    className="absolute inset-0 rounded-full bg-[#111317]"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => {
            setBookingSubmitted(false);
            setBookingOpen(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#111317] px-3.5 py-2 text-[12px] font-semibold text-white transition-transform hover:scale-[1.02] active:scale-[0.98]"
        >
          <Calendar size={13} aria-hidden="true" />
          <span>{c.bookBtn}</span>
        </button>
      </div>

      {/* Studio-Lit 3D Car Hero Stage */}
      <div className="relative">
        <AutomotiveCar3D
          cars={MODELS}
          activeCarIndex={carIndex}
          pose={cameraPose}
          paint={activeSwatch}
          hotspotLabel={hotspotLabel}
          reduce={reduce}
          onAeroReadout={setAeroLive}
          onThumbsReady={setThumbs}
          className="h-[23rem] w-full sm:h-[28rem] lg:h-[32rem]"
        />

        {/* Top-Left Model Title Overlay */}
        <div className="pointer-events-none absolute start-4 top-4 z-[4] max-w-[19rem] sm:start-7 sm:top-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#454b54] backdrop-blur-md">
            <span
              className="size-1.5 rounded-full transition-colors duration-300"
              style={{ backgroundColor: activeCar.accentHex }}
              aria-hidden="true"
            />
            {activeCar.roleLabel[locale]}
          </div>
          <h3 className="mt-2.5 text-[clamp(1.6rem,3vw,2.35rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#111317]">
            {activeCar.name}
          </h3>
          <p className="mt-1 hidden text-[13px] font-medium text-[#4f5660] sm:block">
            {activeCar.tagline[locale]}
          </p>
        </div>

        {/* Top-Right Dynamic Telemetry / Finish Pill */}
        <div className="pointer-events-none absolute end-4 top-4 z-[4] sm:end-7 sm:top-6">
          <AnimatePresence mode="wait">
            {view === "aero" ? (
              <motion.div
                key="aero-hud"
                initial={reduce ? false : { opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="flex items-center gap-4 rounded-2xl border border-black/[0.1] bg-white/88 px-4 py-2.5 shadow-lg backdrop-blur-md"
              >
                <div className="text-end">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#636a73]">
                    {c.speedUnit}
                  </p>
                  <p className="text-[22px] font-extrabold leading-none tabular-nums text-[#111317]">
                    {aeroLive.speed}
                  </p>
                </div>
                <span className="h-7 w-px bg-black/12" aria-hidden="true" />
                <div className="text-end">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#636a73]">
                    {c.downforceLabel}
                  </p>
                  <p
                    className="text-[22px] font-extrabold leading-none tabular-nums"
                    style={{ color: activeCar.accentHex }}
                  >
                    {aeroLive.downforce} <span className="text-[11px] font-bold">kg</span>
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="finish-hud"
                initial={reduce ? false : { opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="flex items-center gap-2.5 rounded-full border border-black/[0.08] bg-white/82 px-3 py-1.5 shadow-sm backdrop-blur-md"
              >
                <span
                  className="size-3.5 rounded-full border border-black/15"
                  style={{ backgroundColor: activeSwatch.swatchHex }}
                  aria-hidden="true"
                />
                <span className="text-[11px] font-bold text-[#111317]">
                  {activeSwatch.name[locale]}
                </span>
                <span className="hidden text-[10px] font-semibold uppercase tracking-wider text-[#68707a] sm:inline">
                  {activeSwatch.finishLabel[locale]}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Iconic Webild Floating Car-Switcher Capsule Pill */}
        <div
          role="group"
          aria-label={c.chooseModelAria}
          className="absolute bottom-4 left-1/2 z-[5] flex -translate-x-1/2 items-center gap-1 rounded-full border border-black/[0.1] bg-white/88 p-1 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.22)] backdrop-blur-xl sm:bottom-5"
        >
          {MODELS.map((model, idx) => {
            const active = idx === carIndex;
            return (
              <button
                key={model.id}
                type="button"
                aria-pressed={active}
                onClick={() => handleCarSwitch(idx)}
                className={`flex items-center gap-2 rounded-full py-1 pe-3.5 ps-1 text-[12px] font-bold transition-all duration-300 sm:gap-2.5 sm:pe-4 sm:text-[13px] ${
                  active
                    ? "bg-[#111317] text-white shadow-sm"
                    : "text-[#4a515a] hover:bg-black/[0.04] hover:text-[#111317]"
                }`}
              >
                {thumbs[idx] ? (
                  <img
                    src={thumbs[idx]}
                    alt=""
                    className="h-[26px] w-[50px] shrink-0 rounded-full bg-white object-contain sm:h-[32px] sm:w-[62px]"
                  />
                ) : (
                  <span className="grid h-[26px] w-[46px] shrink-0 place-items-center rounded-full bg-[#e9ecef] text-[10px] font-extrabold text-[#111317] sm:h-[32px] sm:w-[54px]">
                    {model.code}
                  </span>
                )}
                <span className="whitespace-nowrap">{model.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Contextual View Controls Bar */}
      <div className="border-y border-black/[0.08] bg-white px-4 py-4 sm:px-7">
        <AnimatePresence mode="wait">
          {view === "studio" && (
            <motion.div
              key="ctrl-studio"
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.25, ease }}
              className="flex flex-wrap items-center justify-between gap-3"
            >
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#636a73]">
                <Compass size={14} aria-hidden="true" style={{ color: activeCar.accentHex }} />
                <span>{c.studioLabel}</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {c.studioControls.map((ctrl) => {
                  const on = detailPose === ctrl.id;
                  return (
                    <button
                      key={ctrl.id}
                      type="button"
                      onClick={() => setDetailPose(ctrl.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-all ${
                        on
                          ? "border-[#111317] bg-[#111317] text-white"
                          : "border-black/[0.1] bg-[#f5f6f8] text-[#3f4650] hover:border-black/25 hover:text-[#111317]"
                      }`}
                    >
                      {ctrl.id === "part0" && <Disc size={12} aria-hidden="true" />}
                      {ctrl.id === "part1" && <Flame size={12} aria-hidden="true" />}
                      <span>{ctrl.label}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {view === "aero" && (
            <motion.div
              key="ctrl-aero"
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.25, ease }}
              className="grid gap-3 md:grid-cols-3"
            >
              {c.aeroStages.map((stage) => {
                const on = aeroStage === stage.id;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setAeroStage(stage.id)}
                    className={`rounded-2xl border p-3.5 text-start transition-all ${
                      on
                        ? "border-[#111317] bg-[#111317] text-white shadow-md"
                        : "border-black/[0.08] bg-[#f7f8fa] text-[#111317] hover:border-black/25"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="text-[11px] font-bold tabular-nums tracking-[0.14em]"
                        style={{ color: on ? activeCar.accentHex : "#6b727d" }}
                      >
                        {stage.step} · {Math.round((stage.speedPct / 100) * activeCar.topSpeed)} {c.speedUnit}
                      </span>
                      <Wind size={14} aria-hidden="true" style={{ color: on ? activeCar.accentHex : "#6b727d" }} />
                    </div>
                    <p className="mt-1.5 text-[14px] font-bold">{stage.title}</p>
                    <p className={`mt-1 text-[12px] leading-[1.45] ${on ? "text-white/75" : "text-[#58606a]"}`}>
                      {stage.desc}
                    </p>
                  </button>
                );
              })}
            </motion.div>
          )}

          {view === "configure" && (
            <motion.div
              key="ctrl-configure"
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.25, ease }}
              className="flex flex-wrap items-center justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#636a73]">
                  <Palette size={14} aria-hidden="true" style={{ color: activeCar.accentHex }} />
                  <span>{c.configureLabel}</span>
                </div>
                <p className="mt-0.5 text-[12px] text-[#5c636d]">{c.configureHint}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {SWATCHES.map((sw) => {
                  const on = sw.id === paintId;
                  return (
                    <button
                      key={sw.id}
                      type="button"
                      onClick={() => setPaintId(sw.id)}
                      className={`inline-flex items-center gap-2 rounded-full border py-1.5 pe-3 ps-1.5 text-[12px] font-semibold transition-all ${
                        on
                          ? "border-[#111317] bg-[#111317] text-white"
                          : "border-black/[0.1] bg-[#f5f6f8] text-[#353b44] hover:border-black/30"
                      }`}
                    >
                      <span
                        className="size-5 rounded-full border border-black/15"
                        style={{
                          background: sw.carbon
                            ? "repeating-linear-gradient(45deg,#1e2024 0 3px,#3a3e46 3px 6px)"
                            : sw.swatchHex,
                        }}
                        aria-hidden="true"
                      />
                      <span>{sw.name[locale]}</span>
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => {
                    setBookingSubmitted(false);
                    setBookingOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12px] font-bold text-white transition-opacity hover:opacity-90"
                  style={{ backgroundColor: activeCar.accentHex }}
                >
                  <span>{c.reserveSpec}</span>
                  <ArrowUpRight size={13} aria-hidden="true" className="rtl:-scale-x-100" />
                </button>
              </div>
            </motion.div>
          )}

          {view === "compare" && (
            <motion.div
              key="ctrl-compare"
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.25, ease }}
              className="flex flex-wrap items-center justify-between gap-3"
            >
              <div className="flex items-center gap-2 text-[12px] font-bold text-[#111317]">
                <ArrowLeftRight size={15} aria-hidden="true" style={{ color: activeCar.accentHex }} />
                <span>{c.compareHeading}</span>
                <span className="rounded-full bg-[#eef0f3] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#5c636d]">
                  {c.sampleTag}
                </span>
              </div>
              <p className="text-[12px] text-[#5e6670]">{c.compareSub}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Performance Numbers Band */}
      <div className="px-4 py-6 sm:px-7 sm:py-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="text-start">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#636a73]">
              {activeCar.code} · {c.perfHeading}
            </p>
            <p className="mt-1 text-[13px] text-[#555d67]">{c.perfSub}</p>
          </div>
          <span className="rounded-full border border-black/[0.08] bg-white px-3 py-1 text-[11px] font-semibold text-[#555d67]">
            {activeCar.engineLabel[locale]}
          </span>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {kpiRows.map((kpi) => {
            const Icon = kpi.icon;
            return (
              <div
                key={kpi.key}
                className="rounded-2xl border border-black/[0.08] bg-white p-4 text-start shadow-[0_6px_24px_-18px_rgba(0,0,0,0.2)]"
              >
                <div className="flex items-center justify-between gap-2 text-[#636a73]">
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em]">
                    {kpi.label}
                  </span>
                  <Icon size={15} aria-hidden="true" style={{ color: activeCar.accentHex }} />
                </div>
                <p className="mt-2.5 text-[28px] font-extrabold leading-none tracking-[-0.03em] tabular-nums text-[#111317]">
                  {kpi.value}
                </p>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#eceff2]">
                  <motion.div
                    animate={{ width: `${kpi.pct}%` }}
                    transition={{ duration: reduce ? 0 : 0.45, ease }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: activeCar.accentHex }}
                  />
                </div>
                <p className="mt-2 text-[11px] font-semibold text-[#6a727c]">{kpi.sub}</p>
              </div>
            );
          })}
        </div>

        {/* Head-to-Head Model Comparison Section */}
        <div
          ref={compareRef}
          className="mt-7 scroll-mt-6 overflow-hidden rounded-[1.35rem] border border-black/[0.09] bg-white shadow-[0_14px_40px_-28px_rgba(0,0,0,0.2)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.07] px-5 py-4">
            <div className="text-start">
              <h4 className="text-[17px] font-extrabold tracking-[-0.02em] text-[#111317]">
                {c.compareHeading}
              </h4>
              <p className="mt-0.5 text-[12px] text-[#5e6670]">{c.compareSub}</p>
            </div>
            <button
              type="button"
              onClick={() => setHighlightLeader((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold transition-colors ${
                highlightLeader
                  ? "border-[#111317] bg-[#111317] text-white"
                  : "border-black/15 bg-[#f5f6f8] text-[#454b54]"
              }`}
            >
              <Sparkles size={12} aria-hidden="true" />
              <span>{c.highlightLeader}</span>
            </button>
          </div>

          {/* Visual Dual-Car Header + Race Bars */}
          <div className="grid gap-6 border-b border-black/[0.07] p-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-center">
            <div className="grid grid-cols-2 gap-3">
              {MODELS.map((model, idx) => {
                const onStage = idx === carIndex;
                return (
                  <div
                    key={`cmp-card-${model.id}`}
                    className={`flex flex-col rounded-2xl border p-3.5 text-start transition-all ${
                      onStage
                        ? "border-[#111317] bg-[#f7f8fa]"
                        : "border-black/[0.08] bg-white hover:border-black/20"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="text-[11px] font-black tracking-[0.14em]"
                        style={{ color: model.accentHex }}
                      >
                        {model.code}
                      </span>
                      <span className="text-[11px] font-bold tabular-nums text-[#58606a]">
                        {model.allocationPrice}
                      </span>
                    </div>
                    <div className="my-2.5 flex aspect-[16/9] items-center justify-center overflow-hidden rounded-xl bg-[#eef0f3]">
                      {thumbs[idx] ? (
                        <img
                          src={thumbs[idx]}
                          alt={model.name}
                          className="h-full w-full object-contain p-1"
                        />
                      ) : (
                        <img
                          src={model.fallbackImage}
                          alt={model.fallbackAlt}
                          className="h-full w-full object-cover"
                        />
                      )}
                    </div>
                    <p className="text-[14px] font-extrabold text-[#111317]">{model.name}</p>
                    <p className="mt-0.5 line-clamp-2 text-[11px] leading-[1.4] text-[#5e6670]">
                      {model.tagline[locale]}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        handleCarSwitch(idx);
                        setView("studio");
                        setDetailPose("hero");
                      }}
                      className={`mt-3 w-full rounded-full py-1.5 text-[11px] font-bold transition-colors ${
                        onStage
                          ? "bg-[#111317] text-white"
                          : "border border-black/15 bg-white text-[#111317] hover:bg-[#111317] hover:text-white"
                      }`}
                    >
                      {onStage ? c.activeOnStage : c.loadIn3D}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Dual Performance Comparison Bars */}
            <div className="space-y-3.5">
              {raceBars.map((bar) => (
                <div key={bar.key} className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] font-bold text-[#4a515a]">
                    <span>{bar.label}</span>
                    <div className="flex items-center gap-3 tabular-nums">
                      <span className="inline-flex items-center gap-1 text-[#111317]">
                        <span className="size-2 rounded-full" style={{ backgroundColor: MODELS[0].accentHex }} />
                        {bar.aText}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#111317]">
                        <span className="size-2 rounded-full" style={{ backgroundColor: MODELS[1].accentHex }} />
                        {bar.bText}
                      </span>
                    </div>
                  </div>
                  <div className="grid gap-1">
                    <div className="h-1.5 overflow-hidden rounded-full bg-[#eceff2]">
                      <motion.div
                        initial={reduce ? false : { width: 0 }}
                        whileInView={{ width: `${bar.aPct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.65, ease }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: MODELS[0].accentHex }}
                      />
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-[#eceff2]">
                      <motion.div
                        initial={reduce ? false : { width: 0 }}
                        whileInView={{ width: `${bar.bPct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.65, delay: 0.08, ease }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: MODELS[1].accentHex }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Crisp Specification Matrix Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[32rem] border-collapse text-start text-[12px]">
              <thead>
                <tr className="border-b border-black/[0.07] bg-[#f8f9fb] text-[11px] font-bold uppercase tracking-[0.12em] text-[#636a73]">
                  <th className="px-5 py-3 text-start">{c.perfHeading}</th>
                  <th className="px-4 py-3 text-start text-[#111317]">{MODELS[0].name}</th>
                  <th className="px-4 py-3 text-start text-[#111317]">{MODELS[1].name}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.06]">
                {comparisonRows.map((row) => {
                  const aLeads = highlightLeader && row.winner === 0;
                  const bLeads = highlightLeader && row.winner === 1;
                  return (
                    <tr key={row.key} className="transition-colors hover:bg-[#f9fafb]">
                      <td className="px-5 py-2.5 font-semibold text-[#555d67]">{row.label}</td>
                      <td className="px-4 py-2.5 font-bold tabular-nums text-[#111317]">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 ${
                            aLeads ? "bg-[#c8102e]/10 text-[#9c0c24]" : ""
                          }`}
                        >
                          {aLeads && <Check size={12} aria-hidden="true" />}
                          {row.a}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 font-bold tabular-nums text-[#111317]">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 ${
                            bLeads ? "bg-[#8ebc24]/18 text-[#4c690b]" : ""
                          }`}
                        >
                          {bLeads && <Check size={12} aria-hidden="true" />}
                          {row.b}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* In-Demo Private Viewing & Test Drive Modal */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {bookingOpen && (
              <motion.div
                dir={locale === "ar" ? "rtl" : "ltr"}
                role="dialog"
                aria-modal="true"
                aria-label={c.modal.title}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center bg-[#0c0e11]/65 p-4 backdrop-blur-sm"
                onClick={() => setBookingOpen(false)}
              >
                <motion.div
                  initial={reduce ? false : { opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, scale: 0.97, y: 8 }}
                  transition={{ duration: 0.25, ease }}
                  className="relative max-h-[90vh] w-full max-w-[30rem] overflow-y-auto rounded-[1.5rem] border border-black/[0.08] bg-white p-6 text-start text-[#111317] shadow-2xl"
                  onClick={(e) => e.stopPropagation()}
                >
              <button
                type="button"
                onClick={() => setBookingOpen(false)}
                aria-label={c.modal.close}
                className="absolute end-4 top-4 grid size-8 place-items-center rounded-full border border-black/10 text-[#555d67] hover:bg-black/[0.04] hover:text-[#111317]"
              >
                <X size={15} aria-hidden="true" />
              </button>

              {bookingSubmitted ? (
                <div className="py-4 text-center">
                  <span
                    className="mx-auto grid size-12 place-items-center rounded-full text-white"
                    style={{ backgroundColor: activeCar.accentHex }}
                  >
                    <Check size={22} aria-hidden="true" />
                  </span>
                  <h4 className="mt-4 text-[20px] font-extrabold text-[#111317]">
                    {c.modal.confirmedTitle}
                  </h4>
                  <p className="mt-2 text-[13px] leading-[1.55] text-[#5c636d]">
                    {c.modal.confirmedDesc}
                  </p>
                  <div className="mt-4 rounded-xl border border-black/[0.08] bg-[#f6f7f9] p-3 text-[12px] font-semibold text-[#111317]">
                    {activeCar.name} · {activeSwatch.name[locale]} · {bookingForm.date}
                  </div>
                  <button
                    type="button"
                    onClick={() => setBookingOpen(false)}
                    className="mt-5 w-full rounded-full bg-[#111317] py-2.5 text-[13px] font-bold text-white"
                  >
                    {c.modal.close}
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setBookingSubmitted(true);
                  }}
                  className="space-y-4"
                >
                  <div>
                    <h4 className="text-[20px] font-extrabold tracking-[-0.02em] text-[#111317]">
                      {c.modal.title}
                    </h4>
                    <p className="mt-1 text-[13px] text-[#5c636d]">{c.modal.sub}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 rounded-xl border border-black/[0.08] bg-[#f6f7f9] p-3 text-[12px]">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#68707a]">
                        {c.modal.modelLabel}
                      </p>
                      <p className="mt-0.5 font-extrabold text-[#111317]">{activeCar.name}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#68707a]">
                        {c.modal.finishLabel}
                      </p>
                      <p className="mt-0.5 flex items-center gap-1.5 font-bold text-[#111317]">
                        <span
                          className="size-3 rounded-full border border-black/15"
                          style={{ backgroundColor: activeSwatch.swatchHex }}
                        />
                        {activeSwatch.name[locale]}
                      </p>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-[#5c636d]">
                      {c.modal.experienceLabel}
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {c.modal.expOptions.map((opt) => {
                        const on = bookingForm.experience === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setBookingForm((f) => ({ ...f, experience: opt.id }))}
                            className={`rounded-xl border px-3 py-2 text-[12px] font-semibold transition-colors ${
                              on
                                ? "border-[#111317] bg-[#111317] text-white"
                                : "border-black/12 bg-white text-[#454b54] hover:border-black/30"
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#5c636d]">
                        {c.modal.nameLabel}
                      </span>
                      <input
                        type="text"
                        required
                        value={bookingForm.name}
                        onChange={(e) => setBookingForm((f) => ({ ...f, name: e.target.value }))}
                        placeholder={c.modal.namePlaceholder}
                        className="w-full rounded-xl border border-black/12 bg-[#f8f9fb] px-3 py-2 text-[13px] outline-none focus:border-[#111317]"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#5c636d]">
                        {c.modal.dateLabel}
                      </span>
                      <input
                        type="date"
                        required
                        value={bookingForm.date}
                        onChange={(e) => setBookingForm((f) => ({ ...f, date: e.target.value }))}
                        className="w-full rounded-xl border border-black/12 bg-[#f8f9fb] px-3 py-2 text-[13px] outline-none focus:border-[#111317]"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#5c636d]">
                      {c.modal.contactLabel}
                    </span>
                    <input
                      type="text"
                      required
                      value={bookingForm.contact}
                      onChange={(e) => setBookingForm((f) => ({ ...f, contact: e.target.value }))}
                      placeholder={c.modal.contactPlaceholder}
                      className="w-full rounded-xl border border-black/12 bg-[#f8f9fb] px-3 py-2 text-[13px] outline-none focus:border-[#111317]"
                    />
                  </label>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#111317] py-2.5 text-[13px] font-bold text-white transition-opacity hover:opacity-90"
                  >
                    {c.modal.submit}
                  </button>
                  <p className="text-center text-[11px] text-[#6d7580]">{c.modal.sampleNote}</p>
                </form>
              )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </div>
  );
}

import Hero3DWall from "@/components/sections/hero/Hero3DWall";
import WorkReelSection from "@/components/sections/features/WorkReelSection";
import TestimonialsQuoteSection from "@/components/sections/testimonials/TestimonialsQuoteSection";
import InteractiveDemosSection from "@/components/sections/features/InteractiveDemosSection";
import LiquidGlassCarousel, { type LiquidGlassItem } from "@/components/library/osmo/sliders/LiquidGlassCarousel";
import LaptopScroll, { type LaptopDashboardData } from "@/components/showcase/LaptopScroll";
import FeaturesFluidUseCases from "@/components/sections/features/FeaturesFluidUseCases";
import ServicesBeforeAfterSection, { type ServiceComparisonItem } from "@/components/sections/features/ServicesBeforeAfterSection";
import PricingFluidPlans from "@/components/sections/pricing/PricingFluidPlans";
import ProcessFluidSteps from "@/components/sections/features/ProcessFluidSteps";
import FaqStickyAccordion from "@/components/sections/faq/FaqStickyAccordion";
import ContactFluidForm from "@/components/sections/contact/ContactFluidForm";
import { R_BUSINESS_LOGO_MARK } from "@/constants/brand";
import { useLocale } from "@/contexts/locale";

const INDUSTRY_CAROUSEL_COPY = {
  en: {
    label: "Industry Showcase",
    title: "Whether you lead in any sector.",
    mutedTitle: "any sector.",
    description:
      "Explore how custom digital experiences look across every industry we serve — crafted to elevate trust, bookings, and growth.",
    prevLabel: "Previous industry",
    nextLabel: "Next industry",
    items: [
      {
        image: "https://img.b2bpic.net/free-photo/still-life-wireless-cyberpunk-headphones_23-2151072195.jpg",
        title: "Real Estate",
        subtitle: "Property showcases & booking portals",
        alt: "Still life of wireless cyberpunk headphones",
      },
      {
        image: "https://img.b2bpic.net/free-photo/customer-office-shopping-urban-abstract_1203-6481.jpg",
        title: "Architecture & Engineering",
        subtitle: "Portfolio platforms & client reviews",
        alt: "customer office shopping urban abstract",
      },
      {
        image: "https://img.b2bpic.net/free-photo/composition-tablet-starfish-cocktail-headphones-plant-leaves_23-2148182531.jpg",
        title: "Corporate Businesses",
        subtitle: "Enterprise portals & digital systems",
        alt: "Composition of tablet starfish cocktail headphones and plant leaves",
      },
      {
        image: "https://img.b2bpic.net/free-photo/team-technicians-working-server-farm-using-laptops-analyze-data_482257-125909.jpg",
        title: "Consulting",
        subtitle: "Credible presence & client scheduling",
        alt: "Team of technicians working in server farm using laptops to analyze data",
      },
      {
        image: "https://img.b2bpic.net/free-photo/rendering-smart-home-device_23-2151039368.jpg",
        title: "Law Firms",
        subtitle: "Authoritative design & inquiry flows",
        alt: "Rendering of smart home device",
      },
      {
        image: "https://storage.googleapis.com/webild/users/user_3O479PwAKCuEZNArBASw1gFojtp/uploaded-1798459999535-wvgued6z.png",
        title: "Restaurants",
        subtitle: "Smart QR menus & direct ordering",
        alt: "Grilled spiced chicken and rice platter with hummus, flatbread, and warm lantern lighting on a dark wooden table",
      },
      {
        image: "https://img.b2bpic.net/free-photo/border-from-retro-cameras-film-cassettes_23-2147852434.jpg",
        title: "Cafés & Bakeries",
        subtitle: "Interactive menus & pickup orders",
        alt: "Border from retro cameras and film cassettes",
      },
      {
        image: "https://img.b2bpic.net/free-photo/blur-hospital-clinic-interior_1203-8631.jpg",
        title: "Fashion & Retail",
        subtitle: "Bilingual e-commerce & inventory sync",
        alt: "Blur hospital and clinic interior",
      },
    ] as LiquidGlassItem[],
  },
  ar: {
    label: "نماذج القطاعات",
    title: "سواء كان مجالك أي قطاع.",
    mutedTitle: "أي قطاع.",
    description:
      "استعرض كيف تبدو التجارب الرقمية المصممة حسب الطلب لمختلف القطاعات التي نخدمها لتعزيز الثقة والحجوزات والنمو.",
    prevLabel: "القطاع السابق",
    nextLabel: "القطاع التالي",
    items: [
      {
        image: "https://img.b2bpic.net/free-photo/modern-led-headlight-white-automobile_23-2147963070.jpg",
        title: "العقارات",
        subtitle: "واجهات عرض العقارات وبوابات الحجز",
        alt: "Modern led headlight of white automobile",
      },
      {
        image: "https://img.b2bpic.net/free-photo/two-beautiful-women-using-laptop-online-video-call-online-toasting-with-their-friends-online-party-friends_657921-178.jpg",
        title: "العمارة والهندسة",
        subtitle: "منصات الأعمال ومراجعة المشاريع",
        alt: "Two beautiful women using laptop for an online video call and online toasting with their friends Online party for friend",
      },
      {
        image: "https://img.b2bpic.net/free-photo/still-life-tech-device_23-2150722623.jpg",
        title: "الشركات والمؤسسات",
        subtitle: "بوابات المؤسسات والأنظمة الرقمية",
        alt: "Still life of tech device",
      },
      {
        image: "https://img.b2bpic.net/free-photo/empty-wooden-table-space-platform-with-blurred-shopping-mall-shopping-center-background-product-display-montage-wooden-desk-with-copy-space_1418-96.jpg",
        title: "الاستشارات",
        subtitle: "حضور رقمي موثوق وحجز الجلسات",
        alt: "Empty wooden table space platform with blurred shopping mall or shopping center background for product display montage. ",
      },
      {
        image: "https://img.b2bpic.net/free-photo/view-3d-car-interior_23-2151138892.jpg",
        title: "مكاتب المحاماة",
        subtitle: "تصميم رصين وتدفق استشارات منظم",
        alt: "View of 3d car interior",
      },
      {
        image: "https://storage.googleapis.com/webild/users/user_3O479PwAKCuEZNArBASw1gFojtp/uploaded-1798459999535-wvgued6z.png",
        title: "المطاعم",
        subtitle: "قوائم QR ذكية وطلب مباشر",
        alt: "طبق دجاج مشوي متبل مع أرز وحمص وخبز طازج وإضاءة فانوس دافئة على طاولة خشبية داكنة",
      },
      {
        image: "https://img.b2bpic.net/free-photo/happy-couple-choosing-wine-grocery-store_23-2148216095.jpg",
        title: "المقاهي والمخابز",
        subtitle: "قوائم تفاعلية وطلبات استلام سريعة",
        alt: "Happy couple choosing wine in grocery store",
      },
      {
        image: "https://img.b2bpic.net/free-photo/bright-colorful-neon-background_23-2150689414.jpg",
        title: "الأزياء والتجزئة",
        subtitle: "متاجر إلكترونية ثنائية اللغة ومزامنة مخزون",
        alt: "Bright colorful neon background",
      },
    ] as LiquidGlassItem[],
  },
};

const STUDIO_DASHBOARD_EN: LaptopDashboardData = {
  appName: "R Business",
  menuLabel: "Menu",
  navItems: [
    { label: "Overview", icon: "overview" },
    { label: "Projects", icon: "folder" },
    { label: "Solutions", icon: "globe" },
    { label: "Analytics", icon: "chart" },
    { label: "Clients", icon: "users" },
  ],
  activeIndex: 0,
  generalLabel: "Support",
  generalItems: [
    { label: "Settings", icon: "settings" },
    { label: "Help Center", icon: "help" },
  ],
  pageTitle: "Studio Hub",
  greeting: "Welcome to R Business",
  subline: "Live client portals and deployment metrics.",
  stats: [
    { label: "Live Projects", value: "48 Active", delta: "+12%", points: [4, 6, 5, 8, 9, 11, 14] },
    { label: "System Uptime", value: "99.9%", delta: "+0.2%", points: [9, 9, 10, 10, 10, 10] },
  ],
  chart: {
    title: "Deployment Rate",
    legend: ["Launches", "Target"],
    bars: [
      { label: "Q1", value: 14, target: 15 },
      { label: "Q2", value: 18, target: 20 },
      { label: "Q3", value: 22, target: 20 },
      { label: "Q4", value: 25, target: 25 },
    ],
  },
  table: {
    title: "Recent Work",
    columns: ["Client", "Status"],
    rows: [
      { title: "Global Trade Portal", meta: "E-Commerce", value: "Deployed" },
      { title: "Horizon Hospitality", meta: "Web App", value: "In Review" },
      { title: "Apex Retail Group", meta: "Smart System", value: "Live" },
    ],
  },
  promo: {
    title: "Custom Solutions",
    text: "Request a tailored proposal.",
    progress: 0.95,
    button: { text: "Contact Us", href: "#contact" },
  },
};

const STUDIO_DASHBOARD_AR: LaptopDashboardData = {
  appName: "R Business",
  menuLabel: "القائمة",
  navItems: [
    { label: "نظرة عامة", icon: "overview" },
    { label: "المشاريع", icon: "folder" },
    { label: "الحلول", icon: "globe" },
    { label: "التحليلات", icon: "chart" },
    { label: "العملاء", icon: "users" },
  ],
  activeIndex: 0,
  generalLabel: "الدعم",
  generalItems: [
    { label: "الإعدادات", icon: "settings" },
    { label: "مركز المساعدة", icon: "help" },
  ],
  pageTitle: "بوابة الاستوديو",
  greeting: "مرحباً بك في R Business",
  subline: "بوابات العملاء ومؤشرات الإطلاق المباشرة.",
  stats: [
    { label: "المشاريع النشطة", value: "48 مشروعاً", delta: "+12%", points: [4, 6, 5, 8, 9, 11, 14] },
    { label: "استقرار الأنظمة", value: "99.9%", delta: "+0.2%", points: [9, 9, 10, 10, 10, 10] },
  ],
  chart: {
    title: "معدل الإطلاقات",
    legend: ["الإطلاقات", "المستهدف"],
    bars: [
      { label: "ر1", value: 14, target: 15 },
      { label: "ر2", value: 18, target: 20 },
      { label: "ر3", value: 22, target: 20 },
      { label: "ر4", value: 25, target: 25 },
    ],
  },
  table: {
    title: "أحدث الأعمال",
    columns: ["العميل", "الحالة"],
    rows: [
      { title: "بوابة التجارة العالمية", meta: "تجارة إلكترونية", value: "تم الإطلاق" },
      { title: "ضيافة هورايزون", meta: "تطبيق ويب", value: "قيد المراجعة" },
      { title: "مجموعة أبيكس للتجزئة", meta: "نظام ذكي", value: "مباشر" },
    ],
  },
  promo: {
    title: "حلول مخصصة",
    text: "اطلب عرضاً مخصصاً لأعمالك.",
    progress: 0.95,
    button: { text: "تواصل معنا", href: "#contact" },
  },
};

const SERVICE_ITEMS_EN: ServiceComparisonItem[] = [
  {
    title: "E-Commerce",
    heading: "High-converting online stores.",
    description: "Custom storefronts with multi-currency checkout and seamless bilingual flows worldwide.",
    points: ["Global payment support", "Bilingual Arabic flow", "Inventory sync"],
    panel: {
      variant: "status",
      icon: "shop",
      title: "Store Orders",
      meta: "Live Activity",
      rows: [
        { name: "Al Noor Craft", status: "Completed", tone: "done" },
        { name: "Nova Luxury Shop", status: "Processing", tone: "pending" },
        { name: "Artisan Collective", status: "Shipped", tone: "done" },
      ],
      note: "Real-time bilingual ordering active worldwide.",
      action: "View store engine",
    },
  },
  {
    title: "Smart Ordering",
    heading: "Digital ordering for dining.",
    description: "QR menus, instant kitchen alerts, and digital receipts for modern hospitality.",
    points: ["Instant QR menus", "Direct kitchen alerts", "Seamless checkout"],
    panel: {
      variant: "metrics",
      icon: "tasks",
      title: "Order Volume",
      meta: "Today",
      stats: [
        { label: "Daily orders", value: "1,420", delta: "+14%" },
        { label: "Prep speed", value: "4.2 min", delta: "-1.1 min" },
      ],
      chart: [45, 62, 88, 95, 110, 134, 150],
      chartType: "bars",
      action: "Explore system",
    },
  },
  {
    title: "Booking Systems",
    heading: "Automated service reservations.",
    description: "Calendar sync, booking rules, and automated reminders built to reduce no-shows.",
    points: ["Automated reminders", "Bilingual flow", "Calendar sync"],
    panel: {
      variant: "timeline",
      icon: "calendar",
      title: "Booking Flow",
      meta: "Schedule Sync",
      steps: [
        { name: "Slot selected", time: "10:00 AM", done: true },
        { name: "Details verified", time: "10:01 AM", done: true },
        { name: "Reminder sent", time: "10:02 AM", done: true },
        { name: "Session ready", time: "11:00 AM" },
      ],
      action: "Check workflow",
    },
  },
  {
    title: "Web Portals",
    heading: "Tailored enterprise portals.",
    description: "Fast, secure corporate portals engineered with refined design and precision.",
    points: ["Fluid visual identity", "Ultra-fast rendering", "Enterprise security"],
    panel: {
      variant: "metrics",
      icon: "rocket",
      title: "Performance",
      meta: "Audit score",
      stats: [
        { label: "Speed score", value: "99/100", delta: "+12 pts" },
        { label: "Uptime", value: "99.9%", delta: "100%" },
      ],
      chart: [92, 94, 96, 98, 99, 99, 100],
      chartType: "line",
      action: "Review metrics",
    },
  },
];

const SERVICE_ITEMS_AR: ServiceComparisonItem[] = [
  {
    title: "التجارة الإلكترونية",
    heading: "متاجر إلكترونية عالية التحويل.",
    description: "واجهات مخصصة بدعم متعدد العملات وتجربة دفع سلسة للعلامات التجارية حول العالم.",
    points: ["بوابات دفع عالمية", "واجهة عربية كاملة", "مزامنة المخزون"],
    panel: {
      variant: "status",
      icon: "shop",
      title: "طلبات المتجر",
      meta: "نشاط مباشر",
      rows: [
        { name: "حرف النور", status: "مكتمل", tone: "done" },
        { name: "متجر نوفا الفاخر", status: "قيد التجهيز", tone: "pending" },
        { name: "مجمع الحرفيين", status: "تم الشحن", tone: "done" },
      ],
      note: "نظام طلبات ثنائي اللغة يعمل لحظياً حول العالم.",
      action: "استكشف المتجر",
    },
  },
  {
    title: "الطلب الذكي",
    heading: "طلب رقمي سلس للمطاعم والمقاهي.",
    description: "قوائم QR وتنبيهات فورية للمطبخ وإيصالات رقمية سريعة.",
    points: ["قوائم QR فورية", "تنبيهات مباشرة للمطبخ", "دفع إلكتروني سهل"],
    panel: {
      variant: "metrics",
      icon: "tasks",
      title: "حجم الطلبات",
      meta: "اليوم",
      stats: [
        { label: "الطلبات اليومية", value: "1,420", delta: "+14%" },
        { label: "سرعة التحضير", value: "4.2 د", delta: "-1.1 د" },
      ],
      chart: [45, 62, 88, 95, 110, 134, 150],
      chartType: "bars",
      action: "استعرض النظام",
    },
  },
  {
    title: "أنظمة الحجوزات",
    heading: "حجوزات آلية متكاملة.",
    description: "مزامنة التقويم وقواعد الحجز والتذكيرات التلقائية للمواعيد.",
    points: ["تذكيرات تلقائية", "تجربة ثنائية اللغة", "مزامنة التقويم"],
    panel: {
      variant: "timeline",
      icon: "calendar",
      title: "مسار الحجز",
      meta: "مزامنة المواعيد",
      steps: [
        { name: "تم اختيار الموعد", time: "10:00 ص", done: true },
        { name: "تأكيد البيانات", time: "10:01 ص", done: true },
        { name: "إرسال التذكير", time: "10:02 ص", done: true },
        { name: "الجلسة جاهزة", time: "11:00 ص" },
      ],
      action: "عرض المسار",
    },
  },
  {
    title: "بوابات الويب",
    heading: "بوابات رقمية للمؤسسات.",
    description: "بوابات مؤسسية أنيقة تجمع بين السرعة والأمان والهوية الراقية.",
    points: ["هوية بصرية سلسة", "سرعة تحميل فائقة", "أمان مؤسسي"],
    panel: {
      variant: "metrics",
      icon: "rocket",
      title: "الأداء",
      meta: "نتيجة الفحص",
      stats: [
        { label: "مؤشر السرعة", value: "99/100", delta: "+12 نقطة" },
        { label: "الاستقرار", value: "99.9%", delta: "100%" },
      ],
      chart: [92, 94, 96, 98, 99, 99, 100],
      chartType: "line",
      action: "مراجعة المؤشرات",
    },
  },
];

const HOME_COPY = {
  en: {
    hero: {
      tag: "Premier Digital Studio",
      title: "Digital Excellence",
      mutedTitle: "Excellence",
      description: "Bespoke websites and smart systems for ambitious brands worldwide.",
      primaryButton: { text: "View Solutions", href: "#services" },
      secondaryButton: { text: "Start Project", href: "#contact" },
    },
    integrations: {
      label: "Interactive Demos",
      title: "Custom Digital Experiences",
      mutedTitle: "Digital Experiences",
      description: "Tailored platforms and business systems built for modern industries worldwide.",
      button: { text: "Request Custom Demo", href: "#contact" },
      items: [
        { name: "Luxury Dining", category: "F&B Systems", icon: "Coffee" },
        { name: "Fashion Retail", category: "E-Commerce", icon: "cart" },
        { name: "Health Studio", category: "Appointments", icon: "calendar" },
        { name: "Real Estate", category: "Property Hubs", icon: "Building" },
        { name: "Financial Hub", category: "Client Portals", icon: "bank" },
        { name: "Hospitality", category: "Guest Management", icon: "Globe" },
        { name: "Corporate Systems", category: "Enterprise Tools", icon: "Briefcase" },
        { name: "Automotive Hub", category: "Showroom Booking", icon: "Car" },
        { name: "Logistics Portal", category: "Fleet Tracking", icon: "Package" },
        { name: "Education Hub", category: "Learning Portals", icon: "Book" },
        { name: "Energy Dashboards", category: "Smart Analytics", icon: "Zap" },
        { name: "Creative Media", category: "Digital Content", icon: "Camera" },
      ],
    },
    laptop: {
      label: "Studio Hub",
      title: "Active portals and live metrics.",
      mutedTitle: "live metrics.",
      description: "Scroll to explore deployment rates, uptime, and global launches.",
    },
    services: {
      label: "Our Expertise",
      title: "Comprehensive Solutions",
      mutedTitle: "Solutions",
      description: "E-commerce, smart ordering, and web portals built for scale.",
    },
    comparison: {
      label: "Before & After",
      title: "Legacy workflows vs. tailored platforms.",
      mutedTitle: "tailored platforms.",
      description: "Drag to compare standard templates with tailored digital platforms.",
      beforeLabel: "Before",
      afterLabel: "After",
    },
    pricing: {
      label: "Website Packages",
      title: "Website Packages",
      mutedTitle: "Packages",
      description: "Three tailored solutions for every stage of growth.",
      items: [
        {
          number: "01",
          name: "ESSENTIAL",
          subtitle: "Professional Business Website",
          tagline: "Establish your digital presence.",
          description: "A refined online presence for companies, offices, and consultants.",
          features: [
            "1–3 custom-designed pages.",
            "Premium UI/UX design.",
            "Smooth animations & transitions.",
            "Arabic & English support.",
            "Fully responsive layout.",
            "Services & portfolio showcase.",
            "Contact & enquiry forms.",
            "WhatsApp, Maps & social links.",
            "Core SEO & speed optimization.",
          ],
          featured: false,
          button: { text: "Build Your Presence", href: "#contact" },
        },
        {
          number: "02",
          name: "BUSINESS",
          subtitle: "Interactive Website & Smart Ordering",
          tagline: "Simplify your customer experience.",
          description: "Showcase products and streamline customer orders with ease.",
          features: [
            "3–5 custom-designed pages.",
            "All Essential features.",
            "Interactive product catalogue.",
            "Categories, filters & variants.",
            "Advanced product animations.",
            "Customer information collection.",
            "Shopping cart & auto totals.",
            "Delivery & pickup options.",
            "Smart order submission.",
            "WhatsApp order integration.",
            "Custom order confirmation.",
          ],
          featured: true,
          button: { text: "Simplify Your Business", href: "#contact" },
        },
        {
          number: "03",
          name: "SIGNATURE",
          subtitle: "Complete E-Commerce & Digital Business Solution",
          tagline: "Transform the way you do business.",
          description: "A complete ecosystem connecting experience, sales, and operations.",
          features: [
            "Flexible page count.",
            "All Business features.",
            "Advanced custom UI/UX.",
            "Premium interactive animations.",
            "Complete e-commerce engine.",
            "Secure online payments.",
            "Inventory, order & client management.",
            "Sales analytics & reporting.",
            "Shipping & delivery control.",
            "Automated notifications & promos.",
            "Admin dashboard & handover training.",
          ],
          featured: false,
          button: { text: "Transform Your Business", href: "#contact" },
        },
      ],
      comparison: {
        title: "Package Comparison",
        featureLabel: "Features",
        columns: ["Essential", "Business", "Signature"],
        rows: [
          { feature: "Custom website design", values: [true, true, true] },
          { feature: "Premium animations", values: [true, true, true] },
          { feature: "Arabic & English", values: [true, true, true] },
          { feature: "Responsive design", values: [true, true, true] },
          { feature: "SEO optimization", values: [true, true, true] },
          { feature: "Contact & enquiries", values: [true, true, true] },
          { feature: "Interactive catalogue", values: [false, true, true] },
          { feature: "Shopping cart", values: [false, true, true] },
          { feature: "Smart ordering system", values: [false, true, true] },
          { feature: "Online payments", values: [false, false, true] },
          { feature: "Inventory management", values: [false, false, true] },
          { feature: "Sales analytics", values: [false, false, true] },
          { feature: "Business dashboard", values: [false, false, true] },
        ],
      },
      closingCta: {
        title: "Every business is different. Your website should be too.",
        description: "Share your goals. We'll craft the right digital solution.",
        button: { text: "Let's Build Together", href: "#contact" },
      },
    },
    process: {
      tag: "The Process",
      title: "How We Work",
      mutedTitle: "We Work",
      description: "Clear execution from discovery to launch.",
      items: [
        {
          title: "Discovery & Strategy",
          description: "Align goals, audience, and roadmap before we build.",
          ui: {
            kind: "connect" as const,
            variant: "stack" as const,
            title: "Inputs",
            sources: [
              { label: "Goals", icon: "chart" },
              { label: "Scope", icon: "file" },
              { label: "Users", icon: "users" },
            ],
          },
        },
        {
          title: "UX & UI Design",
          description: "Sleek prototypes and fluid bilingual interfaces.",
          ui: {
            kind: "ranked" as const,
            variant: "bars" as const,
            title: "Design Stages",
            badge: "Phase 2",
            rows: [
              { label: "Wireframes", value: 0.9 },
              { label: "Prototypes", value: 0.75 },
              { label: "Visual Polish", value: 0.6 },
            ],
          },
        },
        {
          title: "Frontend Build",
          description: "Fast, responsive interfaces with refined typography.",
          ui: {
            kind: "approve" as const,
            variant: "card" as const,
            title: "Build Review",
            badge: "Phase 3",
            tasks: ["Frontend UI", "Bilingual Setup", "Design Polish"],
            primary: "Approve Build",
            secondary: "Review",
          },
        },
        {
          title: "Smart Solutions",
          description: "Ordering flows, interactive demos, and client tools.",
          ui: {
            kind: "connect" as const,
            variant: "flow" as const,
            sources: [
              { label: "Catalog", icon: "folder" },
              { label: "Inquiry", icon: "mail" },
              { label: "Schedule", icon: "calendar" },
            ],
          },
        },
        {
          title: "Performance Audit",
          description: "Speed, mobile, and bilingual QA before release.",
          ui: {
            kind: "ranked" as const,
            variant: "list" as const,
            title: "Audit Checks",
            badge: "Phase 5",
            rows: [
              { label: "Speed Test", value: 0.95 },
              { label: "Mobile UX", value: 0.85 },
              { label: "Bilingual QA", value: 0.7 },
            ],
          },
        },
        {
          title: "Launch & Support",
          description: "Seamless deployment with ongoing optimization worldwide.",
          ui: {
            kind: "approve" as const,
            variant: "checklist" as const,
            title: "Go Live",
            badge: "Phase 6",
            tasks: ["Domain Setup", "Final Check", "Launch Site"],
            primary: "Deploy Site",
            secondary: "Inspect",
          },
        },
      ],
    },
    faq: {
      label: "Questions?",
      title: "Clear answers before you launch.",
      mutedTitle: "before you launch.",
      description: "Key details about our process, platforms, and timelines.",
      items: [
        { question: "Where do you work with clients?", answer: "We partner with brands worldwide." },
        { question: "Do you support bilingual sites?", answer: "Yes, every platform supports Arabic and English." },
        {
          question: "What solutions do you build?",
          answer: "Custom websites, e-commerce, smart ordering, and payment integrations.",
        },
        {
          question: "How long does a project take?",
          answer: "Typically 4 to 8 weeks, depending on scope.",
        },
        {
          question: "Can we integrate online payments?",
          answer: "Yes, we integrate secure global and regional payment gateways.",
        },
        {
          question: "How do we start?",
          answer: "Send an inquiry to book a brief strategy call.",
        },
      ],
      contactCard: {
        title: "Need help?",
        description: "Speak directly with our studio.",
        button: { text: "Contact Support", href: "#contact" },
        imageSrc: "https://img.b2bpic.net/free-photo/woman-with-headset-using-laptop_23-2148860621.jpg",
        imageAlt: "Woman with headset using laptop",
      },
    },
    contact: {
      tag: "Start Today",
      title: "Connect with R Business",
      mutedTitle: "R Business",
      companyLabel: "Company / Business Name",
      emailLabel: "Work email",
      whatsappLabel: "WhatsApp Number",
      countryCodeLabel: "Country code",
      instagramLabel: "Instagram page",
      websiteLabel: "Website URL",
      optionalText: "Optional",
      messageLabel: "Project scope",
      submitText: "Start Project",
      note: "Replies within 2 hours",
      successText: "Inquiry sent successfully",
      sendingText: "Sending inquiry...",
      errorText: "Failed to send, please try again",
      placeholders: {
        company: "Your company or business name",
        email: "you@email.com",
        whatsapp: "Phone number",
        instagram: "@yourbrand",
        website: "https://yourwebsite.com",
        message: "Tell us about your project",
      },
      info: {
        phone: "+968 96569962",
        phoneHref: "tel:+96896569962",
        phoneLabel: "Phone & WhatsApp",
        whatsappHref: "https://wa.link/x2sov8",
        whatsappLabel: "WhatsApp",
        email: "Contact@rbusiness.digital",
        emailHref: "mailto:Contact@rbusiness.digital",
        emailLabel: "Email",
        instagramHref: "https://www.instagram.com/rbusiness.digital?avpt=MWJoaW1vOWE5ZDR4ZA%3D%3D&utm_source=qr",
        instagramLabel: "Instagram",
      },
    },
  },
  ar: {
    hero: {
      tag: "استوديو رقمي متميز",
      title: "التميّز الرقمي",
      mutedTitle: "الرقمي",
      description: "مواقع مخصصة وأنظمة ذكية لعلامات تجارية طموحة حول العالم.",
      primaryButton: { text: "استعرض الحلول", href: "#services" },
      secondaryButton: { text: "ابدأ مشروعك", href: "#contact" },
    },
    integrations: {
      label: "نماذج تفاعلية",
      title: "تجارب رقمية مخصصة",
      mutedTitle: "مخصصة",
      description: "منصات وأنظمة أعمال ذكية مصممة لمختلف القطاعات حول العالم.",
      button: { text: "اطلب نموذجاً مخصصاً", href: "#contact" },
      items: [
        { name: "المطاعم الفاخرة", category: "أنظمة الضيافة", icon: "Coffee" },
        { name: "أزياء وتجزئة", category: "تجارة إلكترونية", icon: "cart" },
        { name: "العيادات الصحية", category: "إدارة المواعيد", icon: "calendar" },
        { name: "العقارات", category: "منصات عقارية", icon: "Building" },
        { name: "القطاع المالي", category: "بوابات العملاء", icon: "bank" },
        { name: "الضيافة والفنادق", category: "إدارة الضيوف", icon: "Globe" },
        { name: "أنظمة الشركات", category: "أدوات المؤسسات", icon: "Briefcase" },
        { name: "قطاع السيارات", category: "حجز المعارض", icon: "Car" },
        { name: "اللوجستيات", category: "تتبع الأساطيل", icon: "Package" },
        { name: "التعليم", category: "منصات تعليمية", icon: "Book" },
        { name: "لوحات الطاقة", category: "تحليلات ذكية", icon: "Zap" },
        { name: "الإعلام الإبداعي", category: "محتوى رقمي", icon: "Camera" },
      ],
    },
    laptop: {
      label: "بوابة الاستوديو",
      title: "بوابات نشطة ومؤشرات مباشرة.",
      mutedTitle: "مؤشرات مباشرة.",
      description: "مرّر لاستعراض معدلات الإطلاق والاستقرار وأحدث المشاريع العالمية.",
    },
    services: {
      label: "خبراتنا",
      title: "حلول رقمية متكاملة",
      mutedTitle: "متكاملة",
      description: "تجارة إلكترونية، وطلب ذكي، وبوابات ويب مصممة للنمو.",
    },
    comparison: {
      label: "قبل وبعد",
      title: "الأنظمة التقليدية مقابل المنصات المخصصة.",
      mutedTitle: "المنصات المخصصة.",
      description: "اسحب للمقارنة بين القوالب التقليدية والمنصات المخصصة.",
      beforeLabel: "قبل",
      afterLabel: "بعد",
    },
    pricing: {
      label: "باقات المواقع",
      title: "باقات المواقع الإلكترونية",
      mutedTitle: "المواقع الإلكترونية",
      description: "ثلاثة حلول مصممة لكل مرحلة من مراحل نمو أعمالك.",
      items: [
        {
          number: "01",
          name: "ESSENTIAL",
          subtitle: "موقع أعمال احترافي",
          tagline: "رسّخ حضورك الرقمي.",
          description: "حضور رقمي راقٍ للشركات والمكاتب والمستشارين.",
          features: [
            "1 إلى 3 صفحات مصممة خصيصاً.",
            "تصميم UI/UX فاخر.",
            "حركات وانتقالات سلسة.",
            "دعم العربية والإنجليزية.",
            "متجاوب على جميع الأجهزة.",
            "عرض الخدمات والأعمال.",
            "نماذج تواصل واستفسار.",
            "ربط واتساب والخرائط والتواصل.",
            "تحسين SEO والسرعة الأساسية.",
          ],
          featured: false,
          button: { text: "ابنِ حضورك الرقمي", href: "#contact" },
        },
        {
          number: "02",
          name: "BUSINESS",
          subtitle: "موقع تفاعلي ونظام طلب ذكي",
          tagline: "بسّط تجربة عملائك.",
          description: "اعرض منتجاتك ونظّم طلبات عملائك بكل سهولة.",
          features: [
            "3 إلى 5 صفحات مصممة خصيصاً.",
            "جميع مزايا باقة Essential.",
            "كتالوج تفاعلي للمنتجات.",
            "تصنيفات وفلاتر وخيارات.",
            "حركات متقدمة للمنتجات.",
            "سلة تسوق وحساب تلقائي.",
            "جمع بيانات العملاء بشكل منظم.",
            "خيارات التوصيل والاستلام.",
            "نظام طلب ذكي.",
            "ربط الطلبات عبر واتساب.",
            "تأكيد طلب مخصص.",
          ],
          featured: true,
          button: { text: "بسّط أعمالك", href: "#contact" },
        },
        {
          number: "03",
          name: "SIGNATURE",
          subtitle: "حل متكامل للتجارة الإلكترونية والأعمال الرقمية",
          tagline: "ارتقِ بطريقة إدارة أعمالك.",
          description: "منظومة رقمية شاملة تربط التجربة والمبيعات والتشغيل.",
          features: [
            "عدد مرن من الصفحات.",
            "جميع مزايا باقة Business.",
            "تصميم UI/UX متقدم.",
            "متجر إلكتروني متكامل.",
            "بوابات دفع إلكتروني آمنة.",
            "إدارة المخزون والطلبات والعملاء.",
            "تقارير وتحليلات المبيعات.",
            "إدارة الشحن والتوصيل.",
            "إشعارات تلقائية وأكواد خصم.",
            "لوحة تحكم وتدريب وتسليم.",
          ],
          featured: false,
          button: { text: "حوّل أعمالك رقمياً", href: "#contact" },
        },
      ],
      comparison: {
        title: "مقارنة الباقات",
        featureLabel: "المزايا",
        columns: ["Essential", "Business", "Signature"],
        rows: [
          { feature: "تصميم موقع مخصص", values: [true, true, true] },
          { feature: "حركات وانتقالات فاخرة", values: [true, true, true] },
          { feature: "العربية والإنجليزية", values: [true, true, true] },
          { feature: "تصميم متجاوب", values: [true, true, true] },
          { feature: "تحسين محركات البحث (SEO)", values: [true, true, true] },
          { feature: "التواصل والاستفسارات", values: [true, true, true] },
          { feature: "كتالوج تفاعلي", values: [false, true, true] },
          { feature: "سلة تسوق", values: [false, true, true] },
          { feature: "نظام طلب ذكي", values: [false, true, true] },
          { feature: "الدفع الإلكتروني", values: [false, false, true] },
          { feature: "إدارة المخزون", values: [false, false, true] },
          { feature: "تحليلات المبيعات", values: [false, false, true] },
          { feature: "لوحة تحكم الأعمال", values: [false, false, true] },
        ],
      },
      closingCta: {
        title: "كل مشروع مختلف. وموقعك الإلكتروني يجب أن يكون كذلك.",
        description: "شاركنا أهدافك لنصمّم لك الحل الرقمي الأنسب.",
        button: { text: "لنبنِ مشروعك معاً", href: "#contact" },
      },
    },
    process: {
      tag: "آلية العمل",
      title: "كيف نعمل",
      mutedTitle: "نعمل",
      description: "تنفيذ واضح ومنظّم من الفكرة حتى الإطلاق.",
      items: [
        {
          title: "الاكتشاف والاستراتيجية",
          description: "تحديد الأهداف والجمهور وخارطة الطريق قبل التنفيذ.",
          ui: {
            kind: "connect" as const,
            variant: "stack" as const,
            title: "المدخلات",
            sources: [
              { label: "الأهداف", icon: "chart" },
              { label: "النطاق", icon: "file" },
              { label: "المستخدمون", icon: "users" },
            ],
          },
        },
        {
          title: "تصميم الواجهات وتجربة المستخدم",
          description: "نماذج أنيقة وواجهات ثنائية اللغة سلسة.",
          ui: {
            kind: "ranked" as const,
            variant: "bars" as const,
            title: "مراحل التصميم",
            badge: "المرحلة 2",
            rows: [
              { label: "الهياكل الأولية", value: 0.9 },
              { label: "النماذج التفاعلية", value: 0.75 },
              { label: "اللمسات البصرية", value: 0.6 },
            ],
          },
        },
        {
          title: "التطوير والبرمجة",
          description: "واجهات سريعة ومتجاوبة بخطوط وتصميم دقيق.",
          ui: {
            kind: "approve" as const,
            variant: "card" as const,
            title: "مراجعة البناء",
            badge: "المرحلة 3",
            tasks: ["الواجهة الأمامية", "الإعداد ثنائي اللغة", "جودة التصميم"],
            primary: "اعتماد البناء",
            secondary: "مراجعة",
          },
        },
        {
          title: "الحلول الذكية",
          description: "أنظمة طلب ونماذج تفاعلية وأدوات عرض متقدمة.",
          ui: {
            kind: "connect" as const,
            variant: "flow" as const,
            sources: [
              { label: "الكتالوج", icon: "folder" },
              { label: "الاستفسارات", icon: "mail" },
              { label: "الجدولة", icon: "calendar" },
            ],
          },
        },
        {
          title: "فحص الأداء والجودة",
          description: "اختبار السرعة والجوال ودقة اللغتين قبل الإطلاق.",
          ui: {
            kind: "ranked" as const,
            variant: "list" as const,
            title: "اختبارات الجودة",
            badge: "المرحلة 5",
            rows: [
              { label: "اختبار السرعة", value: 0.95 },
              { label: "تجربة الجوال", value: 0.85 },
              { label: "فحص ثنائي اللغة", value: 0.7 },
            ],
          },
        },
        {
          title: "الإطلاق والدعم",
          description: "إطلاق سلس وتحسين مستمر لأعمالك حول العالم.",
          ui: {
            kind: "approve" as const,
            variant: "checklist" as const,
            title: "جاهزية الإطلاق",
            badge: "المرحلة 6",
            tasks: ["ربط النطاق", "الفحص النهائي", "إطلاق الموقع"],
            primary: "إطلاق الموقع",
            secondary: "معاينة",
          },
        },
      ],
    },
    faq: {
      label: "لديك سؤال؟",
      title: "إجابات واضحة قبل الإطلاق.",
      mutedTitle: "قبل الإطلاق.",
      description: "أبرز المعلومات حول آلية العمل والمنصات ومدة التنفيذ.",
      items: [
        { question: "أين تقدمون خدماتكم؟", answer: "نتعاون مع العلامات التجارية حول العالم." },
        { question: "هل تدعمون المواقع ثنائية اللغة؟", answer: "نعم، جميع المنصات تدعم العربية والإنجليزية." },
        {
          question: "ما الحلول التي تقدمونها؟",
          answer: "مواقع مخصصة، متاجر إلكترونية، أنظمة طلب ذكية، وحلول دفع.",
        },
        {
          question: "كم يستغرق تنفيذ المشروع؟",
          answer: "عادةً من 4 إلى 8 أسابيع حسب نطاق العمل.",
        },
        {
          question: "هل تدعمون بوابات الدفع الإلكتروني؟",
          answer: "نعم، نربط بوابات دفع عالمية وإقليمية آمنة.",
        },
        {
          question: "كيف نبدأ؟",
          answer: "أرسل استفسارك لحجز مكالمة استراتيجية سريعة.",
        },
      ],
      contactCard: {
        title: "تحتاج مساعدة؟",
        description: "تحدث مباشرة مع فريقنا.",
        button: { text: "تواصل مع الدعم", href: "#contact" },
        imageSrc: "https://img.b2bpic.net/free-photo/customer-service-representative_23-2151933144.jpg",
        imageAlt: "Customer service representative",
      },
    },
    contact: {
      tag: "ابدأ اليوم",
      title: "تواصل مع R Business",
      mutedTitle: "R Business",
      companyLabel: "اسم الشركة / النشاط التجاري",
      emailLabel: "البريد الإلكتروني للعمل",
      whatsappLabel: "رقم الواتساب",
      countryCodeLabel: "رمز الدولة",
      instagramLabel: "صفحة إنستغرام",
      websiteLabel: "رابط الموقع الإلكتروني",
      optionalText: "اختياري",
      messageLabel: "نطاق المشروع",
      submitText: "ابدأ المشروع",
      note: "نرد خلال ساعتين",
      successText: "تم إرسال الاستفسار بنجاح",
      sendingText: "جارٍ إرسال الاستفسار...",
      errorText: "تعذر الإرسال، يرجى المحاولة مرة أخرى",
      placeholders: {
        company: "اسم شركتك أو نشاطك التجاري",
        email: "you@email.com",
        whatsapp: "رقم الهاتف",
        instagram: "@yourbrand",
        website: "https://yourwebsite.com",
        message: "أخبرنا عن مشروعك",
      },
      info: {
        phone: "+968 96569962",
        phoneHref: "tel:+96896569962",
        phoneLabel: "الهاتف وواتساب",
        whatsappHref: "https://wa.link/x2sov8",
        whatsappLabel: "واتساب",
        email: "Contact@rbusiness.digital",
        emailHref: "mailto:Contact@rbusiness.digital",
        emailLabel: "البريد الإلكتروني",
        instagramHref: "https://www.instagram.com/rbusiness.digital?avpt=MWJoaW1vOWE5ZDR4ZA%3D%3D&utm_source=qr",
        instagramLabel: "إنستغرام",
      },
    },
  },
} as const;

const HERO_WALL_ITEMS = [
  {
    imageSrc: "https://img.b2bpic.net/free-photo/ebook-reader-isolated-white-background-being-held-by-male-hand_58702-6385.jpg",
    imageAlt: "Ebook reader over isolated white background being held by a male hand",
  },
  {
    imageSrc: "https://img.b2bpic.net/free-photo/still-life-wireless-cyberpunk-headphones_23-2151072195.jpg",
    imageAlt: "Still life of wireless cyberpunk headphones",
  },
  {
    imageSrc: "https://img.b2bpic.net/free-photo/smiling-young-woman-with-headphones-outdoor_624325-1848.jpg",
    imageAlt: "smiling young woman with headphones outdoor",
  },
  {
    imageSrc: "https://img.b2bpic.net/free-photo/customer-office-shopping-urban-abstract_1203-6481.jpg",
    imageAlt: "customer office shopping urban abstract",
  },
  {
    imageSrc: "https://img.b2bpic.net/free-photo/glass-cup-coffee-latte-piece-fabric-pampas-grass-blue-background_114579-74480.jpg",
    imageAlt: "Glass cup of coffee latte on piece of fabric next to pampas grass , on the blue background.",
  },
  {
    imageSrc: "https://img.b2bpic.net/free-photo/emotional-portrait-man-with-beard-wearing-virtual-reality-glasses-studio-pink-orange-background_343596-4656.jpg",
    imageAlt: "Emotional portrait of a man with a beard wearing virtual reality glasses in the studio on a pink orange background",
  },
  {
    imageSrc: "https://storage.googleapis.com/webild/users/user_3O479PwAKCuEZNArBASw1gFojtp/uploaded-1798459999535-wvgued6z.png",
    imageAlt: "Hospitality and restaurant smart ordering preview",
  },
  {
    imageSrc: "https://img.b2bpic.net/free-photo/composition-tablet-starfish-cocktail-headphones-plant-leaves_23-2148182531.jpg",
    imageAlt: "Composition of tablet starfish cocktail headphones and plant leaves",
  },
  {
    imageSrc: "https://img.b2bpic.net/free-photo/team-technicians-working-server-farm-using-laptops-analyze-data_482257-125909.jpg",
    imageAlt: "Team of technicians working in server farm using laptops to analyze data",
  },
  {
    imageSrc: "https://img.b2bpic.net/free-photo/colorful-light-prisms-reflection_23-2148898145.jpg",
    imageAlt: "Colorful light prisms reflection",
  },
  {
    imageSrc: "https://img.b2bpic.net/free-photo/female-holding-smartphone-with-lighting-control-application_482257-8728.jpg",
    imageAlt: "Female holding smartphone with lighting control application",
  },
  {
    imageSrc: "https://img.b2bpic.net/free-photo/teleworker-home-office-editing-documents-mockup-laptop_482257-121888.jpg",
    imageAlt: "Teleworker in home office editing documents on mockup laptop",
  },
];

const WORK_REEL_COPY = {
  en: {
    tag: "Work Reel",
    title: "Craft in motion across every screen.",
    mutedTitle: "every screen.",
    description:
      "A closer look at how R Business turns brand ambition into bespoke web experiences, e-commerce storefronts, and connected digital systems.",
    reelBadge: "2026 Studio Reel",
    playLabel: "Play",
    pauseLabel: "Pause",
    muteLabel: "Mute",
    unmuteLabel: "Unmute",
    ctaButton: { text: "Explore live demos", href: "#integrations" },
    chapters: [
      {
        index: "01",
        label: "Brand & Direction",
        title: "Strategic identity built for digital trust",
        caption: "From positioning and typography to luminous visual systems that stand out in crowded markets.",
        duration: "0:18",
        posterSrc: "https://img.b2bpic.net/free-photo/low-angle-photography-grey-concrete-building_250224-362.jpg",
        posterAlt: "Architecture and brand direction showcase",
      },
      {
        index: "02",
        label: "Web Experiences",
        title: "Bespoke sites engineered to convert",
        caption: "High-speed responsive websites pairing editorial craft with intuitive user journeys.",
        duration: "0:34",
        posterSrc: "https://img.b2bpic.net/free-photo/luxurious-modern-villa-nestled-mountain-gorge_23-2152008244.jpg",
        posterAlt: "Luxury villa web experience preview",
      },
      {
        index: "03",
        label: "Smart Systems",
        title: "Ordering, booking, and client portals",
        caption: "Custom workflows that streamline operations across hospitality, retail, and enterprise teams.",
        duration: "0:52",
        posterSrc: "https://img.b2bpic.net/free-photo/modern-minimalist-office_23-2151958901.jpg",
        posterAlt: "Smart business portal system preview",
      },
      {
        index: "04",
        label: "Launch & Scale",
        title: "Continuous polish after day one",
        caption: "Performance tuning, bilingual localization, and ongoing support as your business grows.",
        duration: "1:08",
        posterSrc: "https://img.b2bpic.net/free-photo/abstract-store-with-futuristic-concept_23-2150861874.jpg",
        posterAlt: "Futuristic digital storefront preview",
      },
    ],
  },
  ar: {
    tag: "عرض الأعمال",
    title: "الإبداع في حركة على كل شاشة.",
    mutedTitle: "على كل شاشة.",
    description:
      "نظرة عن قرب على كيفية تحويل R Business لطموح العلامات التجارية إلى تجارب رقمية غامرة ومتاجر إلكترونية وأنظمة متكاملة.",
    reelBadge: "عرض استوديو 2026",
    playLabel: "تشغيل",
    pauseLabel: "إيقاف",
    muteLabel: "كتم",
    unmuteLabel: "تفعيل الصوت",
    ctaButton: { text: "استكشف النماذج الحية", href: "#integrations" },
    chapters: [
      {
        index: "01",
        label: "الهوية والتوجيه",
        title: "هوية استراتيجية تبني الثقة الرقمية",
        caption: "من التموضع والخطوط إلى أنظمة بصرية متماسكة تمنح علامتك حضوراً استثنائياً.",
        duration: "0:18",
        posterSrc: "https://img.b2bpic.net/free-photo/low-angle-photography-grey-concrete-building_250224-362.jpg",
        posterAlt: "معاينة الهوية والتوجه الإبداعي",
      },
      {
        index: "02",
        label: "تجارب الويب",
        title: "مواقع مخصصة مصممة للتحويل",
        caption: "مواقع فائقة السرعة ومتجاوبة تجمع بين الجمال التحريري وسهولة الاستخدام.",
        duration: "0:34",
        posterSrc: "https://img.b2bpic.net/free-photo/luxurious-modern-villa-nestled-mountain-gorge_23-2152008244.jpg",
        posterAlt: "معاينة منصة عقارية فاخرة",
      },
      {
        index: "03",
        label: "الأنظمة الذكية",
        title: "أنظمة طلب وحجز وبوابات عملاء",
        caption: "مسارات عمل رقمية تبسّط العمليات في الضيافة والتجزئة والشركات.",
        duration: "0:52",
        posterSrc: "https://img.b2bpic.net/free-photo/modern-minimalist-office_23-2151958901.jpg",
        posterAlt: "معاينة نظام أعمال ذكي",
      },
      {
        index: "04",
        label: "الإطلاق والنمو",
        title: "تطوير مستمر بعد اليوم الأول",
        caption: "تحسين الأداء ودعم اللغتين العربية والإنجليزية ومرافقة نمو مشروعك باستمرار.",
        duration: "1:08",
        posterSrc: "https://img.b2bpic.net/free-photo/abstract-store-with-futuristic-concept_23-2150861874.jpg",
        posterAlt: "معاينة متجر رقمي متطور",
      },
    ],
  },
} as const;

const TESTIMONIALS_COPY = {
  en: {
    tag: "Client Quotes",
    title: "Trusted by ambitious founders & teams.",
    mutedTitle: "founders & teams.",
    description:
      "Words from partners we collaborate with across real estate, hospitality, automotive, and digital commerce.",
    summary: "Ready to elevate your digital presence?",
    summaryHighlight: "Start your project with R Business.",
    linkLabel: "Book a consultation →",
    linkHref: "#contact",
    prevLabel: "Previous quote",
    nextLabel: "Next quote",
    items: [
      {
        quote:
          "R Business reshaped how clients experience our brand online. The new site feels sharper, faster, and turned casual visitors into qualified inquiries from the first week.",
        name: "Tariq Al-Harthi",
      },
      {
        quote:
          "Their attention to both bilingual typography and real business workflows made the entire launch effortless.",
        name: "Layla Mansour",
      },
      {
        quote:
          "We asked for a digital showroom that matched the precision of our vehicles. They delivered an interactive experience that exceeded every expectation across desktop and mobile.",
        name: "Omar Haddad",
      },
      {
        quote:
          "Clear communication, thoughtful design decisions, and zero clutter — our customers immediately noticed the upgrade.",
        name: "Noura Al-Kindi",
      },
    ],
  },
  ar: {
    tag: "آراء العملاء",
    title: "شراكات يثق بها المؤسسون والفرق الطموحة.",
    mutedTitle: "المؤسسون والفرق الطموحة.",
    description:
      "كلمات من شركائنا في قطاعات العقارات والضيافة والسيارات والتجارة الرقمية.",
    summary: "هل أنت مستعد للارتقاء بحضورك الرقمي؟",
    summaryHighlight: "ابدأ مشروعك مع R Business.",
    linkLabel: "احجز استشارة ←",
    linkHref: "#contact",
    prevLabel: "الاقتباس السابق",
    nextLabel: "الاقتباس التالي",
    items: [
      {
        quote:
          "أعادت R Business صياغة طريقة تفاعل عملائنا مع علامتنا عبر الإنترنت. أصبح الموقع أسرع وأكثر فخامة، وحوّل الزيارات إلى استفسارات فعلية منذ الأسبوع الأول.",
        name: "طارق الحارثي",
      },
      {
        quote:
          "اهتمامهم بالتصميم ثنائي اللغة وبساطة تدفق العمل جعل إطلاق المتجر تجربة سلسة للغاية.",
        name: "ليلى منصور",
      },
      {
        quote:
          "طلبنا صالة عرض رقمية تعكس دقة سياراتنا، فقدموا لنا تجربة تفاعلية تجاوزت كل التوقعات على الحاسوب والهاتف.",
        name: "عمر حداد",
      },
      {
        quote:
          "تواصل واضح وقرارات تصميم مدروسة دون أي تعقيد — لاحظ عملاؤنا الفرق فور الإطلاق.",
        name: "نورة الكندي",
      },
    ],
  },
} as const;

export default function HomePage() {
  const { locale } = useLocale();
  const c = HOME_COPY[locale];
  const reel = WORK_REEL_COPY[locale];
  const testimonials = TESTIMONIALS_COPY[locale];
  const dashboard = locale === "ar" ? STUDIO_DASHBOARD_AR : STUDIO_DASHBOARD_EN;
  const serviceItems = locale === "ar" ? SERVICE_ITEMS_AR : SERVICE_ITEMS_EN;

  return (
    <>
      <div id="hero" data-webild-section="Hero3DWall" data-webild-section-id="Hero3DWall-1" data-section="hero">
        <Hero3DWall
          key={`hero-${locale}`}
          brand="R Business"
          logoMarkSrc={R_BUSINESS_LOGO_MARK}
          tag={c.hero.tag}
          title={c.hero.title}
          mutedTitle={c.hero.mutedTitle}
          description={c.hero.description}
          primaryButton={c.hero.primaryButton}
          secondaryButton={c.hero.secondaryButton}
          scrollHint={locale === "ar" ? "شاهد عرض الأعمال" : "Watch our work reel"}
          wallItems={HERO_WALL_ITEMS}
        />
      </div>

      <div id="reel" data-webild-section="WorkReelSection" data-webild-section-id="WorkReelSection-1" data-section="reel">
        <WorkReelSection
          tag={reel.tag}
          title={reel.title}
          mutedTitle={reel.mutedTitle}
          description={reel.description}
          reelBadge={reel.reelBadge}
          playLabel={reel.playLabel}
          pauseLabel={reel.pauseLabel}
          muteLabel={reel.muteLabel}
          unmuteLabel={reel.unmuteLabel}
          ctaButton={reel.ctaButton}
          chapters={reel.chapters.map((chapter) => ({ ...chapter }))}
        />
      </div>

      <div id="integrations" data-webild-section="InteractiveDemosSection" data-webild-section-id="InteractiveDemosSection-1" data-section="integrations">
        <InteractiveDemosSection
          locale={locale}
          label={c.integrations.label}
          title={c.integrations.title}
          mutedTitle={c.integrations.mutedTitle}
          description={c.integrations.description}
          button={c.integrations.button}
        />
      </div>

      <div id="industries-carousel" data-webild-section="LiquidGlassCarousel" data-webild-section-id="LiquidGlassCarousel-1" data-section="industries-carousel">
        <LiquidGlassCarousel
          label={INDUSTRY_CAROUSEL_COPY[locale].label}
          title={INDUSTRY_CAROUSEL_COPY[locale].title}
          mutedTitle={INDUSTRY_CAROUSEL_COPY[locale].mutedTitle}
          description={INDUSTRY_CAROUSEL_COPY[locale].description}
          prevLabel={INDUSTRY_CAROUSEL_COPY[locale].prevLabel}
          nextLabel={INDUSTRY_CAROUSEL_COPY[locale].nextLabel}
          items={INDUSTRY_CAROUSEL_COPY[locale].items}
        />
      </div>

      <div id="features" data-webild-section="LaptopScroll" data-webild-section-id="LaptopScroll-1" data-section="features">
        <LaptopScroll
          label={c.laptop.label}
          title={c.laptop.title}
          mutedTitle={c.laptop.mutedTitle}
          description={c.laptop.description}
          dashboard={dashboard}
        />
      </div>

      <div id="services" data-webild-section="FeaturesFluidUseCases" data-webild-section-id="FeaturesFluidUseCases-1" data-section="services">
        <FeaturesFluidUseCases
          label={c.services.label}
          variant="metrics"
          title={c.services.title}
          mutedTitle={c.services.mutedTitle}
          description={c.services.description}
          items={serviceItems}
        />
      </div>

      <div id="services-comparison" data-webild-section="BeforeAfterSplitSlider" data-webild-section-id="BeforeAfterSplitSlider-1" data-section="services-comparison">
        <ServicesBeforeAfterSection
          label={c.comparison.label}
          title={c.comparison.title}
          mutedTitle={c.comparison.mutedTitle}
          description={c.comparison.description}
          beforeLabel={c.comparison.beforeLabel}
          afterLabel={c.comparison.afterLabel}
          items={serviceItems}
        />
      </div>

      <div id="pricing" data-webild-section="PricingFluidPlans" data-webild-section-id="PricingFluidPlans-1" data-section="pricing">
        <PricingFluidPlans
          label={c.pricing.label}
          title={c.pricing.title}
          mutedTitle={c.pricing.mutedTitle}
          description={c.pricing.description}
          items={c.pricing.items.map((item) => ({
            number: item.number,
            name: item.name,
            subtitle: item.subtitle,
            tagline: item.tagline,
            description: item.description,
            features: [...item.features],
            featured: item.featured,
            button: item.button,
          }))}
          comparison={{
            title: c.pricing.comparison.title,
            featureLabel: c.pricing.comparison.featureLabel,
            columns: [...c.pricing.comparison.columns],
            rows: c.pricing.comparison.rows.map((row) => ({
              feature: row.feature,
              values: [...row.values],
            })),
          }}
          closingCta={c.pricing.closingCta}
        />
      </div>

      <div id="process" data-webild-section="ProcessFluidSteps" data-webild-section-id="ProcessFluidSteps-1" data-section="process">
        <ProcessFluidSteps
          tag={c.process.tag}
          title={c.process.title}
          mutedTitle={c.process.mutedTitle}
          description={c.process.description}
          items={c.process.items.map((step) => ({
            ...step,
            ui:
              step.ui.kind === "connect"
                ? { ...step.ui, sources: [...step.ui.sources] }
                : step.ui.kind === "ranked"
                  ? { ...step.ui, rows: [...step.ui.rows] }
                  : { ...step.ui, tasks: [...step.ui.tasks] },
          }))}
        />
      </div>

      <div id="testimonials" data-webild-section="TestimonialsQuoteSection" data-webild-section-id="TestimonialsQuoteSection-1" data-section="testimonials">
        <TestimonialsQuoteSection
          key={`testimonials-${locale}`}
          tag={testimonials.tag}
          title={testimonials.title}
          mutedTitle={testimonials.mutedTitle}
          description={testimonials.description}
          summary={testimonials.summary}
          summaryHighlight={testimonials.summaryHighlight}
          linkLabel={testimonials.linkLabel}
          linkHref={testimonials.linkHref}
          prevLabel={testimonials.prevLabel}
          nextLabel={testimonials.nextLabel}
          items={testimonials.items.map((item) => ({ ...item }))}
        />
      </div>

      <div id="faq" data-webild-section="FaqStickyAccordion" data-webild-section-id="FaqStickyAccordion-1" data-section="faq">
        <FaqStickyAccordion
          label={c.faq.label}
          title={c.faq.title}
          mutedTitle={c.faq.mutedTitle}
          description={c.faq.description}
          items={[...c.faq.items]}
          contactCard={c.faq.contactCard}
        />
      </div>

      <div id="contact" data-webild-section="ContactFluidForm" data-webild-section-id="ContactFluidForm-1" data-section="contact">
        <ContactFluidForm
          tag={c.contact.tag}
          title={c.contact.title}
          mutedTitle={c.contact.mutedTitle}
          companyLabel={c.contact.companyLabel}
          emailLabel={c.contact.emailLabel}
          whatsappLabel={c.contact.whatsappLabel}
          countryCodeLabel={c.contact.countryCodeLabel}
          instagramLabel={c.contact.instagramLabel}
          websiteLabel={c.contact.websiteLabel}
          optionalText={c.contact.optionalText}
          messageLabel={c.contact.messageLabel}
          submitText={c.contact.submitText}
          variant="reply"
          avatars={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/young-business-typing-netbook-keyboard-listening-music_8353-5973.jpg",
              imageAlt: "Young business typing on the netbook keyboard and listening the music.",
              initials: "JH",
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/couple-watching-movie-streaming-service_23-2149026153.jpg",
              imageAlt: "Couple watching a movie on streaming service",
              initials: "MP",
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/office-desk-with-computer-screen_23-2148821885.jpg",
              imageAlt: "Office desk with computer screen",
              initials: "PK",
            },
          ]}
          note={c.contact.note}
          contactInfo={c.contact.info}
          successText={c.contact.successText}
          sendingText={c.contact.sendingText}
          errorText={c.contact.errorText}
          placeholders={c.contact.placeholders}
        />
      </div>
    </>
  );
}

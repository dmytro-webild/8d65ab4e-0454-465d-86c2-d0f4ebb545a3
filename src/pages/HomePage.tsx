import HeroFluidDashboard from "@/components/sections/hero/HeroFluidDashboard";
import IntegrationsTileGrid from "@/components/sections/features/IntegrationsTileGrid";
import LaptopScroll, { type LaptopDashboardData } from "@/components/showcase/LaptopScroll";
import FeaturesFluidUseCases from "@/components/sections/features/FeaturesFluidUseCases";
import ServicesBeforeAfterSection, { type ServiceComparisonItem } from "@/components/sections/features/ServicesBeforeAfterSection";
import PricingFluidPlans from "@/components/sections/pricing/PricingFluidPlans";
import ProcessFluidSteps from "@/components/sections/features/ProcessFluidSteps";
import FaqStickyAccordion from "@/components/sections/faq/FaqStickyAccordion";
import ContactFluidForm from "@/components/sections/contact/ContactFluidForm";
import { R_BUSINESS_LOGO_MARK } from "@/constants/brand";
import { useLocale } from "@/contexts/locale";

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
  subline: "Active client portals and live web deployment metrics.",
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
      { title: "Oman Trade Portal", meta: "E-Commerce", value: "Deployed" },
      { title: "Muscat Hospitality", meta: "Web App", value: "In Review" },
      { title: "Salalah Retail Group", meta: "Smart System", value: "Live" },
    ],
  },
  promo: {
    title: "Custom Solutions",
    text: "Request a tailored proposal for your business.",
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
  subline: "بوابات العملاء النشطة ومؤشرات إطلاق المنصات الرقمية.",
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
      { title: "بوابة عُمان للتجارة", meta: "تجارة إلكترونية", value: "تم الإطلاق" },
      { title: "ضيافة مسقط", meta: "تطبيق ويب", value: "قيد المراجعة" },
      { title: "مجموعة صلالة للتجزئة", meta: "نظام ذكي", value: "مباشر" },
    ],
  },
  promo: {
    title: "حلول مخصصة",
    text: "اطلب عرضاً مصمماً خصيصاً لأعمالك.",
    progress: 0.95,
    button: { text: "تواصل معنا", href: "#contact" },
  },
};

const SERVICE_ITEMS_EN: ServiceComparisonItem[] = [
  {
    title: "E-Commerce",
    heading: "High-converting online store platforms.",
    description: "Custom storefronts with localized payment support, multi-currency display, and smooth checkout flows for Omani brands.",
    points: ["Localized payment support", "Bilingual Arabic flow", "Inventory sync system"],
    panel: {
      variant: "status",
      icon: "shop",
      title: "Store Orders",
      meta: "Live Activity",
      rows: [
        { name: "Al Muscat Craft", status: "Completed", tone: "done" },
        { name: "Oman Luxury Shop", status: "Processing", tone: "pending" },
        { name: "Sohar Artisans", status: "Shipped", tone: "done" },
      ],
      note: "Real-time bilingual ordering active across Muscat and GCC region.",
      action: "View store engine",
    },
  },
  {
    title: "Smart Ordering",
    heading: "Streamlined digital ordering for dining.",
    description: "QR-based dining menus, real-time kitchen alerts, and instant receipt generation for modern cafes and restaurants.",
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
    heading: "Automated reservations for services.",
    description: "Calendar synchronization, client booking rules, and automated SMS reminders for appointments and reservations.",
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
    heading: "Tailored digital portals for enterprise.",
    description: "Sleek corporate portals engineered with minimalist aesthetics, fluid glass visual identity, and high security.",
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
    heading: "منصات متاجر إلكترونية عالية التحويل.",
    description: "واجهات متاجر مخصصة مع دعم بوابات الدفع المحلية وتعدد العملات وتجربة دفع سلسة للعلامات التجارية العُمانية.",
    points: ["دعم الدفع المحلي", "واجهة عربية كاملة", "مزامنة المخزون"],
    panel: {
      variant: "status",
      icon: "shop",
      title: "طلبات المتجر",
      meta: "نشاط مباشر",
      rows: [
        { name: "حرف مسقط", status: "مكتمل", tone: "done" },
        { name: "متجر عُمان الفاخر", status: "قيد التجهيز", tone: "pending" },
        { name: "حرفيو صحار", status: "تم الشحن", tone: "done" },
      ],
      note: "نظام طلبات ثنائي اللغة يعمل لحظياً في مسقط ودول الخليج.",
      action: "استكشف المتجر",
    },
  },
  {
    title: "الطلب الذكي",
    heading: "تجربة طلب رقمية سلسة للمطاعم والمقاهي.",
    description: "قوائم طعام عبر رمز QR، وتنبيهات فورية للمطبخ، وإصدار إيصالات رقمية للمقاهي والمطاعم الحديثة.",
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
    heading: "حجوزات آلية متكاملة للخدمات.",
    description: "مزامنة التقويم وقواعد حجز العملاء وتذكيرات تلقائية عبر الرسائل النصية للمواعيد والحجوزات.",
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
    heading: "بوابات رقمية مصممة للشركات والمؤسسات.",
    description: "بوابات مؤسسية أنيقة تجمع بين التصميم التحريري البسيط والهوية الزجاجية السلسة وأعلى معايير الأمان.",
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
      tag: "Premier Oman Digital Studio",
      title: "Digital Excellence in Oman",
      mutedTitle: "for growing modern brands.",
      description:
        "Transforming your business vision into professional, high-impact digital experiences. We craft bespoke websites and smart systems.",
      primaryButton: { text: "View Solutions", href: "#services" },
      secondaryButton: { text: "Start Project", href: "#contact" },
    },
    integrations: {
      label: "Interactive Demos",
      title: "Custom Digital Experiences",
      mutedTitle: "for Oman Industries",
      description:
        "See how we build tailored platforms, interactive showcases, and bespoke business systems for leading sectors across Oman.",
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
      title: "Active client portals and live metrics.",
      mutedTitle: "live metrics.",
      description:
        "Scroll to open the live R Business hub displaying deployment rates, uptime, and recent client launches across Oman.",
    },
    services: {
      label: "Our Expertise",
      title: "Comprehensive Solutions",
      mutedTitle: "Solutions",
      description:
        "From custom e-commerce to smart booking experiences, we handle the technical heavy lifting for ambitious Omani brands.",
    },
    comparison: {
      label: "Before & After",
      title: "Legacy workflows vs. tailored platforms.",
      mutedTitle: "tailored platforms.",
      description:
        "Drag the handle to compare standard layouts with our custom digital experiences built for Omani brands.",
      beforeLabel: "Before",
      afterLabel: "After",
    },
    pricing: {
      label: "Website Packages",
      title: "R Business — Website Packages",
      mutedTitle: "Website Packages",
      description: "Three tailored solutions designed to support businesses at different stages of their digital growth.",
      items: [
        {
          number: "01",
          name: "ESSENTIAL",
          subtitle: "Professional Business Website",
          tagline: "Establish your digital presence.",
          description: "Designed for companies, professional offices, consultants and service providers seeking a premium online presence.",
          features: [
            "1–3 custom-designed pages.",
            "Premium UI/UX design.",
            "Smooth animations and page transitions.",
            "Arabic and English language support.",
            "Responsive design across all devices.",
            "Company and services presentation.",
            "Portfolio and project showcase.",
            "Contact and enquiry forms.",
            "WhatsApp integration.",
            "Google Maps and social media integration.",
            "Basic SEO and performance optimization.",
          ],
          featured: false,
          button: { text: "Build Your Presence", href: "#contact" },
        },
        {
          number: "02",
          name: "BUSINESS",
          subtitle: "Interactive Website & Smart Ordering",
          tagline: "Simplify your customer experience.",
          description: "Designed for businesses looking to showcase their products or services and streamline customer orders and enquiries.",
          features: [
            "3–5 custom-designed pages.",
            "All Essential package features.",
            "Interactive product or service catalogue.",
            "Product categories, filters and variations.",
            "Advanced product animations.",
            "Shopping cart and automatic order calculations.",
            "Customer information collection.",
            "Delivery and pickup options.",
            "Smart order submission system.",
            "WhatsApp order integration.",
            "Customized order confirmation experience.",
          ],
          featured: true,
          button: { text: "Simplify Your Business", href: "#contact" },
        },
        {
          number: "03",
          name: "SIGNATURE",
          subtitle: "Complete E-Commerce & Digital Business Solution",
          tagline: "Transform the way you do business.",
          description: "Designed for businesses looking for a comprehensive digital ecosystem that connects customer experience, sales and business operations.",
          features: [
            "Flexible number of pages.",
            "All Business package features.",
            "Advanced custom UI/UX design.",
            "Premium interactive animations.",
            "Complete e-commerce functionality.",
            "Secure online payment integration.",
            "Inventory management.",
            "Order management.",
            "Customer management.",
            "Sales analytics and reporting.",
            "Shipping and delivery management.",
            "Automated order notifications.",
            "Promotional offers and discount codes.",
            "Business management dashboard.",
            "System training and handover.",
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
        description: "Tell us about your business, your goals and your challenges. We'll help you discover the right digital solution for your needs.",
        button: { text: "Let's Build Together", href: "#contact" },
      },
    },
    process: {
      tag: "The Process",
      title: "How We Work",
      mutedTitle: "in Oman.",
      description: "Transparent execution from discovery to deployment for Oman businesses.",
      items: [
        {
          title: "Discovery & Strategy",
          description: "We align on your business goals, target audience, and project roadmap before building.",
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
          description: "Crafting sleek visual prototypes and fluid bilingual interfaces tailored for local brands.",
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
          description: "Engineers construct fast, responsive web interfaces styled with custom typography and fluid layout.",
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
          description: "Structuring digital ordering layouts, interactive demos, and clear client presentation features.",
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
          description: "Testing speed, device responsiveness, and bilingual display to guarantee smooth operation.",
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
          description: "Deploying your site seamlessly with ongoing optimization to support long-term growth in Oman.",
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
      description:
        "Common inquiries about our digital studio process, bilingual platforms, and custom website engineering.",
      items: [
        { question: "Where are you based?", answer: "We are based in Oman, serving clients across the region." },
        { question: "Do you support bilingual sites?", answer: "Yes, all our platforms fully support Arabic and English functionality." },
        {
          question: "What digital solutions do you build?",
          answer: "We design and develop custom websites, e-commerce solutions, smart ordering experiences, and payment integrations tailored for Omani businesses.",
        },
        {
          question: "How long does a digital studio project take?",
          answer: "Most projects are completed within 4 to 8 weeks, depending on the custom design requirements, features, and platform scope.",
        },
        {
          question: "Can we integrate regional payment options?",
          answer: "Yes, we implement regional payment gateways to ensure smooth, secure online transactions for your customers in Oman and the GCC.",
        },
        {
          question: "How do we start a project with R Business?",
          answer: "Send us an inquiry or call directly to arrange an initial strategy call where we review your project requirements and goals.",
        },
      ],
      contactCard: {
        title: "Need help?",
        description: "Speak directly with our studio expert today.",
        button: { text: "Contact Support", href: "#contact" },
        imageSrc: "https://img.b2bpic.net/free-photo/smiley-woman-office-holding-tablet_23-2148356266.jpg?_wi=1",
        imageAlt: "Smiley woman at office holding tablet",
      },
    },
    contact: {
      tag: "Start Today",
      title: "Connect with R Business",
      mutedTitle: "R Business",
      nameLabel: "Full name",
      emailLabel: "Work email",
      companyLabel: "Company name",
      messageLabel: "Project scope",
      submitText: "Start Project",
      note: "Replies within 2 hours",
      successText: "Inquiry sent successfully",
      sendingText: "Sending inquiry...",
      errorText: "Failed to send, please try again",
      placeholders: {
        name: "Your name",
        company: "Your company name",
        message: "Tell us about your digital goals",
      },
    },
  },
  ar: {
    hero: {
      tag: "استوديو رقمي متميز في عُمان",
      title: "التميّز الرقمي في عُمان",
      mutedTitle: "للعلامات التجارية الطموحة.",
      description:
        "نحوّل رؤية أعمالك إلى تجارب رقمية احترافية عالية التأثير. نصمّم مواقع إلكترونية مخصصة وأنظمة ذكية متكاملة.",
      primaryButton: { text: "استعرض الحلول", href: "#services" },
      secondaryButton: { text: "ابدأ مشروعك", href: "#contact" },
    },
    integrations: {
      label: "نماذج تفاعلية",
      title: "تجارب رقمية مخصصة",
      mutedTitle: "لقطاعات الأعمال في عُمان",
      description:
        "اكتشف كيف نصمم منصات متخصصة ونماذج تفاعلية وأنظمة أعمال ذكية لأبرز القطاعات في سلطنة عُمان.",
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
      title: "بوابات العملاء ومؤشرات الأداء المباشرة.",
      mutedTitle: "المباشرة.",
      description:
        "مرّر لفتح بوابة R Business التفاعلية التي تعرض معدلات الإطلاق والاستقرار وأحدث المشاريع في عُمان.",
    },
    services: {
      label: "خبراتنا",
      title: "حلول رقمية متكاملة",
      mutedTitle: "متكاملة",
      description:
        "من التجارة الإلكترونية المخصصة إلى أنظمة الحجز والطلب الذكية، نتولى جميع الجوانب التقنية لعلامتك التجارية.",
    },
    comparison: {
      label: "قبل وبعد",
      title: "الأنظمة التقليدية مقابل المنصات المخصصة.",
      mutedTitle: "المنصات المخصصة.",
      description:
        "اسحب المؤشر للمقارنة بين الواجهات التقليدية وتجاربنا الرقمية المصممة خصيصاً للعلامات التجارية العُمانية.",
      beforeLabel: "قبل",
      afterLabel: "بعد",
    },
    pricing: {
      label: "باقات المواقع",
      title: "R Business — باقات المواقع الإلكترونية",
      mutedTitle: "باقات المواقع الإلكترونية",
      description: "ثلاثة حلول مصممة بعناية لدعم الشركات في مختلف مراحل نموها الرقمي.",
      items: [
        {
          number: "01",
          name: "ESSENTIAL",
          subtitle: "موقع أعمال احترافي",
          tagline: "رسّخ حضورك الرقمي.",
          description: "مصممة للشركات والمكاتب المهنية والمستشارين ومقدمي الخدمات الباحثين عن حضور رقمي متميز.",
          features: [
            "من 1 إلى 3 صفحات مصممة خصيصاً.",
            "تصميم واجهات وتجربة مستخدم فاخرة (UI/UX).",
            "حركات سلسة وانتقالات أنيقة بين الصفحات.",
            "دعم كامل للغتين العربية والإنجليزية.",
            "تصميم متجاوب على جميع الأجهزة.",
            "عرض احترافي للشركة والخدمات.",
            "معرض أعمال ومشاريع متكامل.",
            "نماذج تواصل واستفسار ذكية.",
            "ربط مباشر مع واتساب.",
            "ربط خرائط جوجل ومنصات التواصل الاجتماعي.",
            "تحسين أساسي لمحركات البحث (SEO) والأداء.",
          ],
          featured: false,
          button: { text: "ابنِ حضورك الرقمي", href: "#contact" },
        },
        {
          number: "02",
          name: "BUSINESS",
          subtitle: "موقع تفاعلي ونظام طلب ذكي",
          tagline: "بسّط تجربة عملائك.",
          description: "مصممة للشركات التي تسعى لعرض منتجاتها أو خدماتها وتنظيم طلبات العملاء واستفساراتهم بسهولة.",
          features: [
            "من 3 إلى 5 صفحات مصممة خصيصاً.",
            "جميع مزايا باقة Essential.",
            "كتالوج تفاعلي للمنتجات أو الخدمات.",
            "تصنيفات المنتجات والفلاتر والخيارات المتعددة.",
            "حركات متقدمة لعرض المنتجات.",
            "سلة تسوق وحساب تلقائي للطلبات.",
            "جمع بيانات العملاء بشكل منظم.",
            "خيارات التوصيل والاستلام.",
            "نظام ذكي لإرسال الطلبات.",
            "ربط الطلبات عبر واتساب.",
            "تجربة مخصصة لتأكيد الطلب.",
          ],
          featured: true,
          button: { text: "بسّط أعمالك", href: "#contact" },
        },
        {
          number: "03",
          name: "SIGNATURE",
          subtitle: "حل متكامل للتجارة الإلكترونية والأعمال الرقمية",
          tagline: "ارتقِ بطريقة إدارة أعمالك.",
          description: "مصممة للشركات الباحثة عن منظومة رقمية شاملة تربط بين تجربة العملاء والمبيعات وعمليات التشغيل.",
          features: [
            "عدد مرن من الصفحات.",
            "جميع مزايا باقة Business.",
            "تصميم UI/UX مخصص ومتقدم.",
            "حركات تفاعلية فاخرة.",
            "وظائف تجارة إلكترونية متكاملة.",
            "ربط آمن لبوابات الدفع الإلكتروني.",
            "إدارة المخزون.",
            "إدارة الطلبات.",
            "إدارة العملاء.",
            "تحليلات وتقارير المبيعات.",
            "إدارة الشحن والتوصيل.",
            "إشعارات تلقائية للطلبات.",
            "عروض ترويجية وأكواد خصم.",
            "لوحة تحكم متكاملة لإدارة الأعمال.",
            "تدريب على النظام وتسليم كامل.",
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
        description: "أخبرنا عن عملك وأهدافك والتحديات التي تواجهها، وسنساعدك في اكتشاف الحل الرقمي الأنسب لاحتياجاتك.",
        button: { text: "لنبنِ مشروعك معاً", href: "#contact" },
      },
    },
    process: {
      tag: "آلية العمل",
      title: "كيف نعمل معك",
      mutedTitle: "في عُمان.",
      description: "تنفيذ شفاف ومتكامل من مرحلة التخطيط حتى الإطلاق والدعم المستمر.",
      items: [
        {
          title: "الاكتشاف والاستراتيجية",
          description: "نتوافق على أهداف عملك والجمهور المستهدف وخارطة طريق المشروع قبل بدء التنفيذ.",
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
          description: "ابتكار نماذج بصرية أنيقة وواجهات ثنائية اللغة مصممة بعناية للعلامات المحلية.",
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
          description: "بناء واجهات ويب سريعة ومتجاوبة بخطوط معتمدة وتصميم انسيابي عالي الجودة.",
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
          description: "تنظيم أنظمة الطلب الرقمية والنماذج التفاعلية وميزات العرض المتقدمة للعملاء.",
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
          description: "اختبار السرعة والتوافق مع جميع الأجهزة ودقة العرض باللغتين العربية والإنجليزية.",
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
          description: "إطلاق موقعك بسلاسة مع تحسين ودعم مستمر لضمان نمو أعمالك على المدى الطويل.",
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
      title: "إجابات واضحة قبل إطلاق مشروعك.",
      mutedTitle: "قبل إطلاق مشروعك.",
      description: "أبرز الاستفسارات حول آلية عمل الاستوديو والمنصات ثنائية اللغة وتطوير المواقع المخصصة.",
      items: [
        { question: "أين يقع مقركم؟", answer: "نحن في سلطنة عُمان ونخدم العملاء في مختلف أنحاء السلطنة والمنطقة." },
        { question: "هل تدعمون المواقع ثنائية اللغة؟", answer: "نعم، جميع منصاتنا تدعم اللغتين العربية (RTL) والإنجليزية (LTR) بشكل كامل." },
        {
          question: "ما الحلول الرقمية التي تقدمونها؟",
          answer: "نصمم ونطور مواقع مخصصة، ومتاجر إلكترونية، وتجارب طلب ذكية، وحلول دفع إلكتروني تناسب الشركات العُمانية.",
        },
        {
          question: "كم يستغرق تنفيذ المشروع؟",
          answer: "يتم إنجاز معظم المشاريع خلال 4 إلى 8 أسابيع، بحسب متطلبات التصميم والميزات ونطاق المنصة.",
        },
        {
          question: "هل يمكن ربط بوابات الدفع الإقليمية؟",
          answer: "نعم، ندمج بوابات الدفع المحلية والإقليمية لضمان معاملات آمنة وسلسة لعملائك في عُمان والخليج.",
        },
        {
          question: "كيف نبدأ العمل مع R Business؟",
          answer: "أرسل لنا استفساراً أو تواصل معنا مباشرة لترتيب مكالمة استراتيجية نستعرض فيها أهداف مشروعك ومتطلباته.",
        },
      ],
      contactCard: {
        title: "تحتاج مساعدة؟",
        description: "تحدث مباشرة مع خبراء الاستوديو اليوم.",
        button: { text: "تواصل مع الدعم", href: "#contact" },
        imageSrc: "https://img.b2bpic.net/free-photo/smiley-woman-office-holding-tablet_23-2148356266.jpg?_wi=2",
        imageAlt: "خبيرة استوديو تحمل جهازاً لوحياً",
      },
    },
    contact: {
      tag: "ابدأ اليوم",
      title: "تواصل مع R Business",
      mutedTitle: "R Business",
      nameLabel: "الاسم الكامل",
      emailLabel: "البريد الإلكتروني للعمل",
      companyLabel: "اسم الشركة",
      messageLabel: "نطاق المشروع",
      submitText: "ابدأ المشروع",
      note: "نرد خلال ساعتين",
      successText: "تم إرسال الاستفسار بنجاح",
      sendingText: "جارٍ إرسال الاستفسار...",
      errorText: "تعذر الإرسال، يرجى المحاولة مرة أخرى",
      placeholders: {
        name: "اسمك الكريم",
        company: "اسم شركتك",
        message: "أخبرنا عن أهدافك الرقمية",
      },
    },
  },
} as const;

export default function HomePage() {
  const { locale } = useLocale();
  const c = HOME_COPY[locale];
  const dashboard = locale === "ar" ? STUDIO_DASHBOARD_AR : STUDIO_DASHBOARD_EN;
  const serviceItems = locale === "ar" ? SERVICE_ITEMS_AR : SERVICE_ITEMS_EN;

  return (
    <>
      <div id="hero" data-webild-section="HeroFluidDashboard" data-webild-section-id="HeroFluidDashboard-1" data-section="hero">
        <HeroFluidDashboard
          key={`hero-${locale}`}
          tag={c.hero.tag}
          title={c.hero.title}
          mutedTitle={c.hero.mutedTitle}
          description={c.hero.description}
          primaryButton={c.hero.primaryButton}
          secondaryButton={c.hero.secondaryButton}
          variant="overview"
          dashboard={dashboard}
          logoMarkSrc={R_BUSINESS_LOGO_MARK}
          introDelay={0.15}
        />
      </div>

      <div id="integrations" data-webild-section="IntegrationsTileGrid" data-webild-section-id="IntegrationsTileGrid-1" data-section="integrations">
        <IntegrationsTileGrid
          label={c.integrations.label}
          title={c.integrations.title}
          mutedTitle={c.integrations.mutedTitle}
          description={c.integrations.description}
          button={c.integrations.button}
          items={[...c.integrations.items]}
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
          nameLabel={c.contact.nameLabel}
          emailLabel={c.contact.emailLabel}
          companyLabel={c.contact.companyLabel}
          messageLabel={c.contact.messageLabel}
          submitText={c.contact.submitText}
          variant="reply"
          avatars={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/young-successful-businessman-smiling-posing-with-crossed-arms-office_176420-913.jpg",
              imageAlt: "Young successful businessman smiling, posing with crossed arms, over office",
              initials: "JH",
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-businesswoman-manager-talking-coworker-office-sitting-with-laptop_1258-194648.jpg",
              imageAlt: "Portrait of businesswoman manager talking to a coworker in an office sitting with laptop",
              initials: "MP",
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/businesswoman-working-with-laptop-touchpad_1262-5986.jpg",
              imageAlt: "Businesswoman working with laptop and touchpad",
              initials: "PK",
            },
          ]}
          note={c.contact.note}
          successText={c.contact.successText}
          sendingText={c.contact.sendingText}
          errorText={c.contact.errorText}
          placeholders={c.contact.placeholders}
        />
      </div>
    </>
  );
}

import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import EditorialHero from "@/components/sections/hero/EditorialHero";
import AboutStudioSection from "@/components/sections/about/AboutStudioSection";
import IndustryLiquidGallery, { type IndustryGalleryItem } from "@/components/sections/features/IndustryLiquidGallery";
import SelectedWorkSection, { type SelectedWorkItem } from "@/components/sections/features/SelectedWorkSection";
import SolutionsEditorialSection, { type SolutionItem } from "@/components/sections/features/SolutionsEditorialSection";
import PackagesEditorialSection, { type PackagePlan } from "@/components/sections/pricing/PackagesEditorialSection";
import ProcessEditorialSection, { type ProcessStep } from "@/components/sections/features/ProcessEditorialSection";
import FaqStickyAccordion from "@/components/sections/faq/FaqStickyAccordion";
import ContactFluidForm from "@/components/sections/contact/ContactFluidForm";
import { R_BUSINESS_LOGO_MARK } from "@/constants/brand";
import { useLocale } from "@/contexts/locale";

const RESTAURANTS_UPLOADED_PHOTO =
  "https://storage.googleapis.com/webild/users/user_3O479PwAKCuEZNArBASw1gFojtp/uploaded-1798459999535-wvgued6z.png";

const REAL_ESTATE_COVER =
  "https://img.b2bpic.net/free-photo/luxurious-modern-villa-nestled-mountain-gorge_23-2152008244.jpg";

const CAFE_COVER =
  "https://img.b2bpic.net/free-photo/ice-coffee_1339-3420.jpg";

const AUTOMOTIVE_COVER =
  "https://img.b2bpic.net/free-photo/silver-sport-coupe-driving-highway_114579-4002.jpg";

const ELECTRONICS_COVER =
  "https://img.b2bpic.net/free-photo/levitating-product-display-with-headphones_23-2149670637.jpg";

const HOME_COPY = {
  en: {
    hero: {
      studioCaption: "R Business — Digital Design Studio",
      title: "Exceptional websites.",
      titleSecondLine: "Smarter businesses.",
      description:
        "We design and build bespoke websites, e-commerce storefronts, and intelligent digital systems for ambitious brands worldwide.",
      primaryButton: { text: "Explore Selected Work", href: "#work" },
      secondaryButton: { text: "Start a Project", href: "#contact" },
      mockups: [
        {
          id: "real-estate",
          label: "Real Estate",
          brand: "Verdant Estates",
          imageSrc: REAL_ESTATE_COVER,
          imageAlt: "Luxury modern architectural villa website preview",
          href: "/demos/real-estate",
          surface: "#1f2a24",
          ink: "#f5f4ef",
          accent: "#c5f4a4",
        },
        {
          id: "cafe",
          label: "Café & Drinks",
          brand: "Kora Fizz",
          imageSrc: CAFE_COVER,
          imageAlt: "Chilled artisanal iced coffee website preview",
          href: "/demos/cafe",
          surface: "#1e3028",
          ink: "#f5f4ef",
          accent: "#c5f4a4",
        },
        {
          id: "electronics",
          label: "Audio & Tech",
          brand: "Vektor Audio",
          imageSrc: ELECTRONICS_COVER,
          imageAlt: "Studio-lit wireless over-ear headphones website preview",
          href: "/demos/electronics",
          surface: "#0d1012",
          ink: "#f5f4ef",
          accent: "#c5f4a4",
        },
      ],
    },
    about: {
      label: "About the Studio",
      title: "Clarity, craft, and digital systems built to last.",
      statement:
        "R Business partners with founders, hospitality groups, retailers, and modern enterprises to replace cluttered templates with purposeful digital platforms — designed with editorial discipline in both English and Arabic.",
      principles: [
        {
          number: "01",
          title: "Art-Directed Design",
          description:
            "Every interface is composed from first principles with balanced typography, calm whitespace, and intentional hierarchy.",
        },
        {
          number: "02",
          title: "Native Bilingual Craft",
          description:
            "Full English LTR and Arabic RTL experiences engineered side by side so neither language feels like an afterthought.",
        },
        {
          number: "03",
          title: "Smart Business Utility",
          description:
            "Ordering flows, interactive catalogues, bookings, and portals that remove friction for both customers and teams.",
        },
      ],
    },
    industries: {
      label: "Industry Showcase",
      title: "Tailored digital presence across sectors.",
      description:
        "Hover any panel on desktop or swipe on mobile to see how we adapt structure, imagery, and digital tools for each industry.",
      prevLabel: "Previous industry",
      nextLabel: "Next industry",
      items: [
        {
          id: "real-estate",
          number: "01",
          title: "Real Estate",
          subtitle: "Property Showcases",
          description:
            "Architectural listing platforms with curated dossiers, interactive filtering, and private viewing inquiries.",
          capabilities: ["Listing Dossiers", "Private Viewings", "Bilingual Search"],
          image: "https://img.b2bpic.net/free-photo/relax-area-resort_1150-10728.jpg",
          alt: "relax area at resort",
        },
        {
          id: "architecture",
          number: "02",
          title: "Architecture & Engineering",
          subtitle: "Portfolio Platforms",
          description:
            "Minimal monograph websites that let spatial photography, drawings, and project stories take center stage.",
          capabilities: ["Project Monographs", "Client Briefs", "Press Archives"],
          image: "https://img.b2bpic.net/free-photo/abstract-city-building-shadows_23-2149283218.jpg",
          alt: "Abstract city building shadows",
        },
        {
          id: "corporate",
          number: "03",
          title: "Corporate Businesses",
          subtitle: "Enterprise Presence",
          description:
            "Composed corporate websites and client portals designed to project institutional credibility across markets.",
          capabilities: ["Company Portals", "Investor Pages", "Multi-Language"],
          image: "https://img.b2bpic.net/free-photo/empty-office-room_1098-21839.jpg",
          alt: "Empty office room",
        },
        {
          id: "consulting",
          number: "04",
          title: "Consulting",
          subtitle: "Advisory & Scheduling",
          description:
            "Focused digital homes for advisory practices with structured service explanations and seamless call booking.",
          capabilities: ["Session Booking", "Service Scope", "Lead Intake"],
          image: "https://img.b2bpic.net/free-photo/empty-company-meeting-room-with-papers-business-office-workstation-filled-with-important-annual-documents-used-corporate-job-startup-workspace-with-executive-projects_482257-61665.jpg",
          alt: "Empty company meeting room with papers in business office, workstation filled with important annual documents used for c",
        },
        {
          id: "law",
          number: "05",
          title: "Law Firms",
          subtitle: "Authoritative Design",
          description:
            "Quiet, restrained websites structured for practice areas, partner profiles, and confidential client inquiries.",
          capabilities: ["Practice Areas", "Partner Profiles", "Secure Inquiries"],
          image: "https://img.b2bpic.net/free-photo/front-view-desk-concept-with-copy-space_23-2148459686.jpg",
          alt: "Front view of desk concept with copy space",
        },
        {
          id: "restaurants",
          number: "06",
          title: "Restaurants",
          subtitle: "Smart QR Menus",
          description:
            "Editorial dining websites with rich dish photography, smart QR menus, table reservations, and direct ordering.",
          capabilities: ["Smart QR Menus", "Direct Ordering", "Reservations"],
          image: RESTAURANTS_UPLOADED_PHOTO,
          alt: "Grilled spiced chicken and rice platter with hummus, flatbread, and warm lantern lighting on a dark wooden table",
        },
        {
          id: "cafes",
          number: "07",
          title: "Cafés & Bakeries",
          subtitle: "Menus & Pickup",
          description:
            "Warm, tactile storefronts pairing seasonal menus with pickup ordering and effortless product discovery.",
          capabilities: ["Interactive Menu", "Pickup Orders", "Brand Storytelling"],
          image: "https://img.b2bpic.net/free-photo/coffee-maker-machine-table_23-2148937234.jpg",
          alt: "Coffee maker machine on table",
        },
        {
          id: "retail",
          number: "08",
          title: "Fashion & Retail",
          subtitle: "Curated E-Commerce",
          description:
            "Lookbook-driven online stores with fluid product browsing, variant selection, and smooth bilingual checkout.",
          capabilities: ["Variant Catalog", "Cart & Checkout", "Inventory Ready"],
          image: "https://img.b2bpic.net/free-photo/artist-props-photography-studio_23-2148885628.jpg",
          alt: "Artist props for photography in studio",
        },
      ] as IndustryGalleryItem[],
    },
    work: {
      label: "Selected Work",
      title: "Interactive demos, each with its own identity.",
      description:
        "Every demo opens as a dedicated full-screen website tailored to the visual language and customer flow of its industry.",
      items: [
        {
          id: "real-estate",
          number: "01",
          brandName: "Verdant Estates",
          industry: "Real Estate",
          tagline: "Luxury property showcase",
          description:
            "An editorial architectural showcase with residence filters, detailed property dossiers, shortlist saving, and private viewing scheduling.",
          href: "/demos/real-estate",
          imageSrc: REAL_ESTATE_COVER,
          imageAlt: "Verdant Estates luxury villa showcase preview",
          surface: "#1f2a24",
          accent: "#c5f4a4",
          highlights: ["Multi-view navigation", "Property dossier", "Viewing booking"],
          ctaLabel: "Open full demo",
        },
        {
          id: "cafe",
          number: "02",
          brandName: "Kora Fizz",
          industry: "Café & Drinks",
          tagline: "Botanical beverage storefront",
          description:
            "A vivid yet calm drinks experience featuring an interactive 3D flavour can, café bar menu, and complete online shopping cart.",
          href: "/demos/cafe",
          imageSrc: CAFE_COVER,
          imageAlt: "Kora Fizz iced beverage storefront preview",
          surface: "#23362e",
          accent: "#b5f0c8",
          highlights: ["3D flavour stage", "Bar menu", "Online cart"],
          ctaLabel: "Open full demo",
        },
        {
          id: "automotive",
          number: "03",
          brandName: "Veloce Atelier",
          industry: "Automotive",
          tagline: "Studio-lit 3D showroom",
          description:
            "A dark performance showroom with studio-lit 3D sports cars, aerodynamic airflow mode, paint finishes, and model comparisons.",
          href: "/demos/automotive",
          imageSrc: AUTOMOTIVE_COVER,
          imageAlt: "Veloce Atelier sports coupe showroom preview",
          surface: "#101216",
          accent: "#f5f5f7",
          highlights: ["3D car studio", "Paint finishes", "Model comparison"],
          ctaLabel: "Open full demo",
        },
        {
          id: "electronics",
          number: "04",
          brandName: "Vektor Audio",
          industry: "Electronics Store",
          tagline: "Dark audio product flagship",
          description:
            "A precision hardware storefront featuring scroll-turning 3D headphones, five synced anodised finishes, specifications, and bag checkout.",
          href: "/demos/electronics",
          imageSrc: ELECTRONICS_COVER,
          imageAlt: "Vektor Audio wireless headphones storefront preview",
          surface: "#0c0e11",
          accent: "#c5f4a4",
          highlights: ["Scroll 3D turn", "Synced finishes", "Buy configurator"],
          ctaLabel: "Open full demo",
        },
      ] as SelectedWorkItem[],
    },
    solutions: {
      label: "Solutions",
      title: "Focused capabilities built around real outcomes.",
      description:
        "From refined brand websites to full ordering ecosystems, every build is tailored to how your business actually operates.",
      ctaText: "Discuss your scope",
      ctaHref: "#contact",
      items: [
        {
          number: "01",
          title: "E-Commerce Platforms",
          headline: "Bilingual stores designed to convert calmly.",
          description:
            "Custom product catalogues, smooth variant selection, intuitive carts, and secure checkout experiences crafted to match your brand aesthetic.",
          deliverables: ["Custom Catalogues", "Product Variants", "Online Payments", "Order Management"],
        },
        {
          number: "02",
          title: "Smart Ordering Systems",
          headline: "Effortless ordering for dining, cafés, and retail.",
          description:
            "Interactive QR menus, delivery and pickup options, automatic totals, and WhatsApp order confirmation built to speed up everyday service.",
          deliverables: ["Smart QR Menus", "Pickup & Delivery", "WhatsApp Integration", "Instant Totals"],
        },
        {
          number: "03",
          title: "Booking & Inquiries",
          headline: "Structured scheduling without back-and-forth.",
          description:
            "Clear service scoping, private viewing requests, consultation forms, and automated confirmation flows tailored to high-trust businesses.",
          deliverables: ["Appointment Flows", "Inquiry Capture", "Calendar Sync", "Bilingual Forms"],
        },
        {
          number: "04",
          title: "Web Portals & Brand Sites",
          headline: "Fast, editorial websites that elevate authority.",
          description:
            "Responsive multi-page websites and client portals built with refined typography, smooth motion, clean SEO structure, and lasting maintainability.",
          deliverables: ["UI/UX Direction", "Responsive Build", "Core SEO", "Motion Polish"],
        },
      ] as SolutionItem[],
    },
    packages: {
      label: "Packages",
      title: "Three tailored tiers. Built around your scope.",
      description:
        "Transparent deliverables without rigid templates. Expand any package to review what is included.",
      expandLabel: "View included features",
      collapseLabel: "Hide features",
      items: [
        {
          number: "01",
          name: "ESSENTIAL",
          subtitle: "Professional Business Website",
          tagline: "Establish your digital presence.",
          description: "A refined online presence for companies, offices, and consultants.",
          features: [
            "1–3 custom-designed pages",
            "Bespoke UI/UX direction",
            "Smooth animations & transitions",
            "Arabic & English support",
            "Fully responsive layout",
            "Services & portfolio showcase",
            "Contact & inquiry forms",
            "WhatsApp, maps & social links",
            "Core SEO & speed optimization",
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
            "3–5 custom-designed pages",
            "All Essential features included",
            "Interactive product catalogue",
            "Categories, filters & variants",
            "Refined product interactions",
            "Customer details collection",
            "Shopping cart & automatic totals",
            "Delivery & pickup options",
            "Smart order submission",
            "WhatsApp order integration",
            "Custom order confirmation",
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
            "Flexible page architecture",
            "All Business features included",
            "Advanced custom UI/UX system",
            "Bespoke interactive motion",
            "Complete e-commerce engine",
            "Secure online payments",
            "Inventory, order & client management",
            "Sales overview & reporting",
            "Shipping & delivery control",
            "Automated notifications & promos",
            "Admin handover & team training",
          ],
          featured: false,
          button: { text: "Transform Your Business", href: "#contact" },
        },
      ] as PackagePlan[],
      closingCta: {
        title: "Every business is different. Your website should be too.",
        description: "Share your goals and we'll shape the right digital scope together.",
        button: { text: "Let's Build Together", href: "#contact" },
      },
    },
    process: {
      label: "Process",
      title: "Clear steps from brief to launch.",
      description: "A calm, structured collaboration designed to keep decisions sharp and launches smooth.",
      steps: [
        {
          number: "01",
          title: "Discovery & Strategy",
          description: "We align on your audience, positioning, and core site structure before design begins.",
        },
        {
          number: "02",
          title: "UX & UI Design",
          description: "Clean editorial layouts, typography pairing, and fluid bilingual prototypes.",
        },
        {
          number: "03",
          title: "Frontend Craft",
          description: "Fast, responsive interfaces built with precision motion and accessible markup.",
        },
        {
          number: "04",
          title: "Smart Systems",
          description: "Ordering flows, catalogues, booking tools, and inquiry integrations tailored to your team.",
        },
        {
          number: "05",
          title: "Quality & Bilingual QA",
          description: "Careful testing across mobile screens, English LTR, and Arabic RTL layouts.",
        },
        {
          number: "06",
          title: "Launch & Support",
          description: "Smooth release, handover guidance, and ongoing refinement as your brand grows.",
        },
      ] as ProcessStep[],
    },
    faq: {
      label: "FAQ",
      title: "Clear answers before you launch.",
      description: "Key details about our process, platforms, and timelines.",
      items: [
        { question: "Where do you work with clients?", answer: "We partner with brands and businesses worldwide." },
        { question: "Do you support bilingual sites?", answer: "Yes. Every platform is built to support both Arabic and English seamlessly." },
        {
          question: "What solutions do you build?",
          answer: "Custom websites, e-commerce storefronts, smart ordering systems, and payment integrations.",
        },
        {
          question: "How long does a project take?",
          answer: "Typically 4 to 8 weeks, depending on scope and features.",
        },
        {
          question: "Can we integrate online payments?",
          answer: "Yes. We connect secure global and regional payment gateways suited to your market.",
        },
        {
          question: "How do we start?",
          answer: "Send an inquiry below to arrange a brief strategy call.",
        },
      ],
      contactCard: {
        title: "Need a direct answer?",
        description: "Speak with our studio about your project.",
        button: { text: "Contact R Business", href: "#contact" },
      },
    },
    contact: {
      tag: "Contact",
      title: "Start a conversation with R Business.",
      description: "Share a brief outline of your project and we will respond promptly with clear next steps.",
      companyLabel: "Company / Business Name",
      emailLabel: "Business Email",
      whatsappLabel: "WhatsApp Number",
      countryCodeLabel: "Country code",
      instagramLabel: "Instagram Page",
      websiteLabel: "Website URL",
      optionalText: "Optional",
      messageLabel: "Project Scope",
      submitText: "Send Inquiry",
      note: "Worldwide studio collaboration",
      successText: "Inquiry sent successfully",
      sendingText: "Sending inquiry...",
      errorText: "Unable to send, please try again",
      placeholders: {
        company: "Your company or brand name",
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
      studioCaption: "R Business — استوديو تصميم رقمي",
      title: "مواقع استثنائية.",
      titleSecondLine: "أعمال أذكى.",
      description:
        "نصمم ونبني مواقع مخصصة، ومتاجر إلكترونية، وأنظمة رقمية ذكية للعلامات التجارية الطموحة حول العالم.",
      primaryButton: { text: "استعرض الأعمال المختارة", href: "#work" },
      secondaryButton: { text: "ابدأ مشروعك", href: "#contact" },
      mockups: [
        {
          id: "real-estate",
          label: "العقارات",
          brand: "فيردانت العقارية",
          imageSrc: REAL_ESTATE_COVER,
          imageAlt: "معاينة موقع فيلا معمارية فاخرة",
          href: "/demos/real-estate",
          surface: "#1f2a24",
          ink: "#f5f4ef",
          accent: "#c5f4a4",
        },
        {
          id: "cafe",
          label: "المقاهي والمشروبات",
          brand: "كورا فيز",
          imageSrc: CAFE_COVER,
          imageAlt: "معاينة متجر مشروبات مثلجة",
          href: "/demos/cafe",
          surface: "#1e3028",
          ink: "#f5f4ef",
          accent: "#c5f4a4",
        },
        {
          id: "electronics",
          label: "الصوتيات والتقنية",
          brand: "فيكتور أوديو",
          imageSrc: ELECTRONICS_COVER,
          imageAlt: "معاينة متجر سماعات لاسلكية فاخرة",
          href: "/demos/electronics",
          surface: "#0d1012",
          ink: "#f5f4ef",
          accent: "#c5f4a4",
        },
      ],
    },
    about: {
      label: "عن الاستوديو",
      title: "وضوح، وحرفية، وأنظمة رقمية مصممة لتدوم.",
      statement:
        "نتعاون في R Business مع المؤسسين ومجموعات الضيافة وتجار التجزئة والشركات الحديثة لاستبدال القوالب المزدحمة بمنصات رقمية هادفة بتصميم تحريري متقن باللغتين العربية والإنجليزية.",
      principles: [
        {
          number: "01",
          title: "تصميم بإخراج فني",
          description:
            "نكوّن كل واجهة بعناية مع توازن طباعي، ومساحات بيضاء مريحة، وتسلسل بصري واضح.",
        },
        {
          number: "02",
          title: "إتقان ثنائي اللغة",
          description:
            "تجربة عربية RTL وإنجليزية LTR متكاملة تُصمم جنباً إلى جنب بجودة متساوية.",
        },
        {
          number: "03",
          title: "فائدة عملية ذكية",
          description:
            "مسارات طلب وكتالوجات تفاعلية وحجوزات وبوابات تسهل التجربة على عملائك وفريقك.",
        },
      ],
    },
    industries: {
      label: "معرض القطاعات",
      title: "حضور رقمي مخصص لمختلف القطاعات.",
      description:
        "مرّر المؤشر فوق أي بطاقة أو اسحب على الجوال لاستكشاف كيف نكيّف التصميم والصور والأدوات الرقمية لكل قطاع.",
      prevLabel: "القطاع السابق",
      nextLabel: "القطاع التالي",
      items: [
        {
          id: "real-estate",
          number: "01",
          title: "العقارات",
          subtitle: "عرض المشاريع والعقارات",
          description:
            "منصات معمارية لعرض العقارات مع ملفات تفصيلية وفلاتر ذكية وحجز معاينات خاصة.",
          capabilities: ["ملفات العقارات", "حجز معاينة", "بحث ثنائي اللغة"],
          image: "https://img.b2bpic.net/free-photo/large-house-with-garden-front_1203-2106.jpg",
          alt: "Large house with garden in front",
        },
        {
          id: "architecture",
          number: "02",
          title: "العمارة والهندسة",
          subtitle: "منصات الأعمال",
          description:
            "مواقع هادئة تبرز جمال التصوير المعماري والمخططات وقصص المشاريع بوضوح.",
          capabilities: ["ملفات المشاريع", "طلبات العملاء", "أرشيف الأعمال"],
          image: "https://img.b2bpic.net/free-photo/modern-white-villa-with-sculpture-palm-trees_23-2152016399.jpg",
          alt: "Modern white villa with sculpture and palm trees",
        },
        {
          id: "corporate",
          number: "03",
          title: "الشركات والمؤسسات",
          subtitle: "حضور مؤسسي",
          description:
            "مواقع وبوابات مؤسسية رصينة تعكس المصداقية والاحترافية في مختلف الأسواق.",
          capabilities: ["بوابات الشركات", "صفحات التعريف", "متعدد اللغات"],
          image: "https://img.b2bpic.net/free-photo/modern-kitchen-interior-with-leather-chair-minimalist-dining-area-with-ribbed-cabinet_169016-72047.jpg",
          alt: "Modern kitchen interior with leather chair minimalist dining area with ribbed cabinet",
        },
        {
          id: "consulting",
          number: "04",
          title: "الاستشارات",
          subtitle: "جدولة الجلسات",
          description:
            "منصات رقمية واضحة للمكاتب الاستشارية مع شرح منظم للخدمات وحجز سلس للمكالمات.",
          capabilities: ["حجز الجلسات", "نطاق الخدمات", "استقبال الطلبات"],
          image: "https://img.b2bpic.net/free-photo/young-entrepreneurs-working-together_23-2148499825.jpg",
          alt: "Young entrepreneurs working together",
        },
        {
          id: "law",
          number: "05",
          title: "مكاتب المحاماة",
          subtitle: "تصميم رصين",
          description:
            "مواقع متزنة وواضحة تضم مجالات الممارسة وملفات الشركاء وقنوات تواصل سرية.",
          capabilities: ["مجالات الممارسة", "ملفات الشركاء", "استفسارات آمنة"],
          image: "https://img.b2bpic.net/free-photo/classic-old-fashioned-library-space-with-elegant-wooden-interiors_482257-125296.jpg",
          alt: "Classic and old fashioned library space with elegant wooden interiors",
        },
        {
          id: "restaurants",
          number: "06",
          title: "المطاعم",
          subtitle: "قوائم QR ذكية",
          description:
            "مواقع ضيافة غنية بالصور مع قوائم QR ذكية وحجز طاولات وطلب مباشر سلس.",
          capabilities: ["قوائم QR ذكية", "طلب مباشر", "حجز طاولات"],
          image: RESTAURANTS_UPLOADED_PHOTO,
          alt: "طبق دجاج مشوي متبل مع أرز وحمص وخبز طازج وإضاءة فانوس دافئة على طاولة خشبية داكنة",
        },
        {
          id: "cafes",
          number: "07",
          title: "المقاهي والمخابز",
          subtitle: "القوائم والاستلام",
          description:
            "واجهات دافئة تجمع بين القوائم الموسمية وطلبات الاستلام وتصفح المنتجات بسهولة.",
          capabilities: ["قائمة تفاعلية", "طلبات الاستلام", "قصة العلامة"],
          image: "https://img.b2bpic.net/free-photo/coffee-maker-machine-table_23-2148937232.jpg",
          alt: "Coffee maker machine on table",
        },
        {
          id: "retail",
          number: "08",
          title: "الأزياء والتجزئة",
          subtitle: "تجارة إلكترونية راقية",
          description:
            "متاجر إلكترونية أنيقة مع تصفح سلس للمجموعات وخيارات المقاسات وسلة دفع ثنائية اللغة.",
          capabilities: ["كتالوج بالخيارات", "سلة ودفع", "إدارة المخزون"],
          image: "https://img.b2bpic.net/free-photo/close-up-young-woman-buttoning-her-shirt_23-2148161314.jpg",
          alt: "Close-up of young woman buttoning her shirt",
        },
      ] as IndustryGalleryItem[],
    },
    work: {
      label: "أعمال مختارة",
      title: "نماذج تفاعلية، لكل منها هويته الخاصة.",
      description:
        "يفتح كل نموذج كصفحة كاملة مستقلة بتصميم ولغة بصرية مخصصة لطبيعة القطاع ورحلة العميل.",
      items: [
        {
          id: "real-estate",
          number: "01",
          brandName: "فيردانت العقارية",
          industry: "العقارات",
          tagline: "واجهة عقارات فاخرة",
          description:
            "تجربة معمارية راقية تضم فلاتر للعقارات وملفات تفصيلية وحفظ المفضلة وحجز معاينة خاصة.",
          href: "/demos/real-estate",
          imageSrc: REAL_ESTATE_COVER,
          imageAlt: "معاينة نموذج فيردانت العقارية",
          surface: "#1f2a24",
          accent: "#c5f4a4",
          highlights: ["تصفح متعدد", "ملف العقار", "حجز معاينة"],
          ctaLabel: "افتح النموذج الكامل",
        },
        {
          id: "cafe",
          number: "02",
          brandName: "كورا فيز",
          industry: "المقاهي والمشروبات",
          tagline: "متجر مشروبات نباتية",
          description:
            "متجر مشروبات هادئ وزاهٍ يضم عبوة ثلاثية الأبعاد تفاعلية وقائمة مقهى وسلة تسوق كاملة.",
          href: "/demos/cafe",
          imageSrc: CAFE_COVER,
          imageAlt: "معاينة نموذج كورا فيز للمشروبات",
          surface: "#23362e",
          accent: "#b5f0c8",
          highlights: ["عبوة 3D متغيرة", "قائمة المقهى", "متجر إلكتروني"],
          ctaLabel: "افتح النموذج الكامل",
        },
        {
          id: "automotive",
          number: "03",
          brandName: "فيلوتشي أتيليه",
          industry: "السيارات",
          tagline: "صالة عرض ثلاثية الأبعاد",
          description:
            "معرض داكن للسيارات الرياضية بإضاءة استوديو مع نفق هواء حي وتغيير الألوان ومقارنة الطرازات.",
          href: "/demos/automotive",
          imageSrc: AUTOMOTIVE_COVER,
          imageAlt: "معاينة نموذج فيلوتشي أتيليه للسيارات",
          surface: "#101216",
          accent: "#f5f5f7",
          highlights: ["استوديو 3D", "خيارات الطلاء", "مقارنة الطرازات"],
          ctaLabel: "افتح النموذج الكامل",
        },
        {
          id: "electronics",
          number: "04",
          brandName: "فيكتور أوديو",
          industry: "متجر الإلكترونيات",
          tagline: "متجر صوتيات وتقنية فاخر",
          description:
            "متجر دقيق يضم سماعة ثلاثية الأبعاد تدور مع التمرير وخمسة ألوان مؤكسدة متزامنة وقسم شراء متكامل.",
          href: "/demos/electronics",
          imageSrc: ELECTRONICS_COVER,
          imageAlt: "معاينة نموذج فيكتور أوديو للصوتيات",
          surface: "#0c0e11",
          accent: "#c5f4a4",
          highlights: ["دوران 3D بالتمرير", "ألوان متزامنة", "تهيئة وشراء"],
          ctaLabel: "افتح النموذج الكامل",
        },
      ] as SelectedWorkItem[],
    },
    solutions: {
      label: "الحلول",
      title: "قدرات مركزة مصممة لنتائج حقيقية.",
      description:
        "من المواقع التعريفية الراقية إلى أنظمة الطلب المتكاملة، نبني كل مشروع وفق أسلوب عملك الفعلي.",
      ctaText: "ناقش نطاق مشروعك",
      ctaHref: "#contact",
      items: [
        {
          number: "01",
          title: "منصات التجارة الإلكترونية",
          headline: "متاجر ثنائية اللغة مصممة للتحويل الهادئ.",
          description:
            "كتالوجات مخصصة وخيارات منتجات واضحة وسلة تسوق سلسة وتجربة دفع آمنة تنسجم مع هوية علامتك.",
          deliverables: ["كتالوجات مخصصة", "خيارات المنتجات", "دفع إلكتروني", "إدارة الطلبات"],
        },
        {
          number: "02",
          title: "أنظمة الطلب الذكية",
          headline: "طلب سهل للمطاعم والمقاهي والتجزئة.",
          description:
            "قوائم QR تفاعلية وخيارات التوصيل والاستلام وحساب تلقائي وتأكيد فوري عبر واتساب.",
          deliverables: ["قوائم QR ذكية", "توصيل واستلام", "ربط واتساب", "حساب تلقائي"],
        },
        {
          number: "03",
          title: "الحجوزات والاستفسارات",
          headline: "جدولة منظمة دون تعقيد.",
          description:
            "نماذج استشارة واضحة وطلبات معاينة خاصة وتدفقات تأكيد تلقائية تناسب الأعمال عالية الثقة.",
          deliverables: ["مسار المواعيد", "نماذج الاستفسار", "مزامنة التقويم", "نماذج ثنائية اللغة"],
        },
        {
          number: "04",
          title: "مواقع العلامات والبوابات",
          headline: "مواقع سريعة وتحريرية تعزز الحضور.",
          description:
            "مواقع متعددة الصفحات وبوابات عملاء متجاوبة بخطوط دقيقة وحركة سلسة وبنية SEO واضحة.",
          deliverables: ["توجيه UI/UX", "بناء متجاوب", "أساسيات SEO", "حركة متقنة"],
        },
      ] as SolutionItem[],
    },
    packages: {
      label: "الباقات",
      title: "ثلاث باقات مصممة حسب نطاق عملك.",
      description:
        "مخرجات واضحة بعيداً عن القوالب الجاهزة. افتح أي باقة للاطلاع على التفاصيل الكاملة.",
      expandLabel: "عرض التفاصيل والمميزات",
      collapseLabel: "إخفاء التفاصيل",
      items: [
        {
          number: "01",
          name: "ESSENTIAL",
          subtitle: "موقع أعمال احترافي",
          tagline: "أسّس حضورك الرقمي.",
          description: "حضور إلكتروني راقٍ للشركات والمكاتب والمستشارين.",
          features: [
            "1–3 صفحات مصممة حسب الطلب",
            "توجيه UI/UX مخصص",
            "حركات وانتقالات سلسة",
            "دعم العربية والإنجليزية",
            "تصميم متجاوب بالكامل",
            "عرض الخدمات والأعمال",
            "نماذج التواصل والاستفسار",
            "روابط واتساب والخرائط والحسابات",
            "تحسين أساسي للسرعة ومحركات البحث",
          ],
          featured: false,
          button: { text: "ابدأ حضورك الرقمي", href: "#contact" },
        },
        {
          number: "02",
          name: "BUSINESS",
          subtitle: "موقع تفاعلي ونظام طلب ذكي",
          tagline: "بسّط تجربة عملائك.",
          description: "اعرض منتجاتك ونظّم طلبات العملاء بسهولة تامة.",
          features: [
            "3–5 صفحات مصممة حسب الطلب",
            "تشمل جميع مميزات باقة Essential",
            "كتالوج منتجات تفاعلي",
            "تصنيفات وفلاتر وخيارات",
            "تفاعلات أنيقة للمنتجات",
            "جمع بيانات العملاء",
            "سلة تسوق وحساب تلقائي",
            "خيارات التوصيل والاستلام",
            "إرسال ذكي للطلبات",
            "ربط الطلبات عبر واتساب",
            "صفحة تأكيد طلب مخصصة",
          ],
          featured: true,
          button: { text: "بسّط أعمالك", href: "#contact" },
        },
        {
          number: "03",
          name: "SIGNATURE",
          subtitle: "حل متجر إلكتروني ورقمي متكامل",
          tagline: "ارتقِ بطريقة إدارة أعمالك.",
          description: "منظومة متكاملة تربط بين التجربة والمبيعات والعمليات.",
          features: [
            "هيكلة صفحات مرنة",
            "تشمل جميع مميزات باقة Business",
            "نظام UI/UX مخصص متقدم",
            "حركات تفاعلية مخصصة",
            "محرك تجارة إلكترونية متكامل",
            "بوابات دفع إلكتروني آمنة",
            "إدارة المخزون والطلبات والعملاء",
            "نظرة عامة وتقارير المبيعات",
            "إدارة الشحن والتوصيل",
            "إشعارات تلقائية وعروض ترويجية",
            "تسليم لوحة الإدارة وتدريب الفريق",
          ],
          featured: false,
          button: { text: "حوّل أعمالك رقمياً", href: "#contact" },
        },
      ] as PackagePlan[],
      closingCta: {
        title: "كل عمل فريد بطبيعته. وموقعك يجب أن يكون كذلك.",
        description: "شاركنا أهدافك لنصوغ معاً الحل الرقمي الأنسب لك.",
        button: { text: "لنبني مشروعك معاً", href: "#contact" },
      },
    },
    process: {
      label: "آلية العمل",
      title: "خطوات واضحة من الفكرة إلى الإطلاق.",
      description: "تعاون منظم وهادئ يضمن وضوح القرارات وسلاسة التسليم.",
      steps: [
        {
          number: "01",
          title: "الاستكشاف والاستراتيجية",
          description: "نحدد الجمهور والتموضع والهيكل الأساسي للموقع قبل بدء التصميم.",
        },
        {
          number: "02",
          title: "تصميم UX & UI",
          description: "تصاميم تحريرية نظيفة وتناغم طباعي ونماذج تفاعلية ثنائية اللغة.",
        },
        {
          number: "03",
          title: "تطوير الواجهة",
          description: "واجهات سريعة ومتجاوبة بحركة دقيقة وكود منظم سهل الوصول.",
        },
        {
          number: "04",
          title: "الأنظمة الذكية",
          description: "مسارات طلب وكتالوجات وأدوات حجز واستفسار مصممة لفريقك.",
        },
        {
          number: "05",
          title: "فحص الجودة واللغتين",
          description: "اختبار دقيق على شاشات الجوال وفي وضعي العربية RTL والإنجليزية LTR.",
        },
        {
          number: "06",
          title: "الإطلاق والدعم",
          description: "إطلاق سلس مع إرشادات التسليم وتحسين مستمر مع نمو علامتك.",
        },
      ] as ProcessStep[],
    },
    faq: {
      label: "الأسئلة الشائعة",
      title: "إجابات واضحة قبل الإطلاق.",
      description: "أهم التفاصيل حول آلية العمل والمنصات ومدة التنفيذ.",
      items: [
        { question: "أين تقدمون خدماتكم؟", answer: "نتعاون مع العلامات التجارية والشركات حول العالم." },
        { question: "هل تدعمون المواقع ثنائية اللغة؟", answer: "نعم، تُبنى جميع المنصات لدعم العربية والإنجليزية بسلاسة." },
        {
          question: "ما الحلول التي تقدمونها؟",
          answer: "مواقع مخصصة، متاجر إلكترونية، أنظمة طلب ذكية، وربط بوابات الدفع.",
        },
        {
          question: "كم يستغرق تنفيذ المشروع؟",
          answer: "عادةً من 4 إلى 8 أسابيع حسب نطاق العمل والمميزات.",
        },
        {
          question: "هل تدعمون بوابات الدفع الإلكتروني؟",
          answer: "نعم، نربط بوابات دفع عالمية وإقليمية آمنة تناسب سوقك.",
        },
        {
          question: "كيف نبدأ؟",
          answer: "أرسل استفسارك أدناه لحجز مكالمة استراتيجية سريعة.",
        },
      ],
      contactCard: {
        title: "تحتاج إلى إجابة مباشرة؟",
        description: "تحدث مع فريق الاستوديو حول مشروعك.",
        button: { text: "تواصل مع R Business", href: "#contact" },
      },
    },
    contact: {
      tag: "تواصل معنا",
      title: "ابدأ محادثة مع R Business.",
      description: "شاركنا لمحة موجزة عن مشروعك وسنرد عليك سريعاً بخطوات واضحة.",
      companyLabel: "اسم الشركة / النشاط التجاري",
      emailLabel: "البريد الإلكتروني للعمل",
      whatsappLabel: "رقم الواتساب",
      countryCodeLabel: "رمز الدولة",
      instagramLabel: "صفحة إنستغرام",
      websiteLabel: "رابط الموقع الإلكتروني",
      optionalText: "اختياري",
      messageLabel: "نطاق المشروع",
      submitText: "إرسال الاستفسار",
      note: "تعاون عالمي مع عملائنا",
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

export default function HomePage() {
  const { locale } = useLocale();
  const { hash } = useLocation();
  const c = HOME_COPY[locale];

  useEffect(() => {
    if (!hash) return;
    const target = document.getElementById(hash.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [hash]);

  return (
    <>
      <div id="hero" data-webild-section="EditorialHero" data-section="hero">
        <EditorialHero
          studioCaption={c.hero.studioCaption}
          title={c.hero.title}
          titleSecondLine={c.hero.titleSecondLine}
          description={c.hero.description}
          primaryButton={c.hero.primaryButton}
          secondaryButton={c.hero.secondaryButton}
          mockups={[...c.hero.mockups]}
        />
      </div>

      <div id="about" data-webild-section="AboutStudioSection" data-section="about">
        <AboutStudioSection
          label={c.about.label}
          title={c.about.title}
          statement={c.about.statement}
          logoMarkSrc={R_BUSINESS_LOGO_MARK}
          principles={[...c.about.principles]}
        />
      </div>

      <div id="industries" data-webild-section="IndustryLiquidGallery" data-section="industries">
        <IndustryLiquidGallery
          label={c.industries.label}
          title={c.industries.title}
          description={c.industries.description}
          prevLabel={c.industries.prevLabel}
          nextLabel={c.industries.nextLabel}
          items={c.industries.items}
        />
      </div>

      <div id="work" data-webild-section="SelectedWorkSection" data-section="work">
        <SelectedWorkSection
          label={c.work.label}
          title={c.work.title}
          description={c.work.description}
          items={c.work.items}
        />
      </div>

      <div id="services" data-webild-section="SolutionsEditorialSection" data-section="services">
        <SolutionsEditorialSection
          label={c.solutions.label}
          title={c.solutions.title}
          description={c.solutions.description}
          ctaText={c.solutions.ctaText}
          ctaHref={c.solutions.ctaHref}
          items={c.solutions.items}
        />
      </div>

      <div id="pricing" data-webild-section="PackagesEditorialSection" data-section="pricing">
        <PackagesEditorialSection
          label={c.packages.label}
          title={c.packages.title}
          description={c.packages.description}
          expandLabel={c.packages.expandLabel}
          collapseLabel={c.packages.collapseLabel}
          items={c.packages.items}
          closingCta={c.packages.closingCta}
        />
      </div>

      <div id="process" data-webild-section="ProcessEditorialSection" data-section="process">
        <ProcessEditorialSection
          label={c.process.label}
          title={c.process.title}
          description={c.process.description}
          steps={c.process.steps}
        />
      </div>

      <div id="faq" data-webild-section="FaqStickyAccordion" data-section="faq">
        <FaqStickyAccordion
          label={c.faq.label}
          title={c.faq.title}
          description={c.faq.description}
          items={[...c.faq.items]}
          contactCard={c.faq.contactCard}
        />
      </div>

      <div id="contact" data-webild-section="ContactFluidForm" data-section="contact">
        <ContactFluidForm
          tag={c.contact.tag}
          title={c.contact.title}
          description={c.contact.description}
          companyLabel={c.contact.companyLabel}
          emailLabel={c.contact.emailLabel}
          whatsappLabel={c.contact.whatsappLabel}
          countryCodeLabel={c.contact.countryCodeLabel}
          instagramLabel={c.contact.instagramLabel}
          websiteLabel={c.contact.websiteLabel}
          optionalText={c.contact.optionalText}
          messageLabel={c.contact.messageLabel}
          submitText={c.contact.submitText}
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

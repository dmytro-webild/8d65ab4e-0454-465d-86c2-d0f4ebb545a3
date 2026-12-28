import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bath,
  BedDouble,
  Building2,
  Calendar,
  Check,
  Clock,
  Compass,
  Heart,
  MapPin,
  Maximize2,
  ShieldCheck,
  Sparkles,
  Video,
} from "lucide-react";
import Media from "@/components/kit/Media";
import { useKitMotion } from "@/components/kit/kitMotion";
import type { DemoLocale } from "./types";

type ViewKey = "overview" | "residences" | "dossier" | "office";
type CategoryKey = "all" | "villa" | "penthouse" | "coastal" | "saved";
type SortKey = "featured" | "price-desc" | "price-asc" | "area-desc";
type FloorKey = "ground" | "upper" | "terrace";
type TourMode = "in-person" | "video";

interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

interface FloorLevel {
  key: FloorKey;
  label: string;
  area: string;
  summary: string;
  spaces: string[];
}

interface PropertyItem {
  id: string;
  category: Exclude<CategoryKey, "all" | "saved">;
  title: string;
  location: string;
  price: string;
  priceValue: number;
  beds: number;
  baths: number;
  area: string;
  areaValue: number;
  plot: string;
  year: string;
  badge: string;
  excerpt: string;
  description: string;
  amenities: string[];
  gallery: GalleryImage[];
  floors: FloorLevel[];
}

interface RealEstateCopy {
  brand: string;
  tagline: string;
  eyebrow: string;
  headline: string;
  subline: string;
  nav: { id: ViewKey; label: string }[];
  bookViewingCta: string;
  exploreCollectionCta: string;
  inspectEstateCta: string;
  backToResidences: string;
  saveLabel: string;
  savedLabel: string;
  savedNavLabel: string;
  showingLabel: (count: number) => string;
  filters: { key: CategoryKey; label: string }[];
  sortLabel: string;
  sorts: { key: SortKey; label: string }[];
  emptySavedTitle: string;
  emptySavedDesc: string;
  browseAllLabel: string;
  featuredLabel: string;
  viewAllLabel: string;
  metrics: { label: string; value: string }[];
  pillarsTitle: string;
  pillars: { num: string; title: string; desc: string }[];
  specLabels: { beds: string; baths: string; area: string; plot: string; year: string };
  amenitiesTitle: string;
  floorplanTitle: string;
  office: {
    eyebrow: string;
    title: string;
    desc: string;
    address: string;
    hours: string;
    perks: { id: string; title: string; desc: string }[];
    formTitle: string;
    residenceLabel: string;
    tourTypeLabel: string;
    inPersonLabel: string;
    videoLabel: string;
    dateLabel: string;
    timeLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    submitLabel: string;
    sampleNote: string;
    validationMsg: string;
    confirmedBadge: string;
    confirmedTitle: string;
    confirmedBody: string;
    modifyLabel: string;
    dates: string[];
    times: string[];
  };
  footerNote: string;
  properties: PropertyItem[];
}

const VERIFIED_PHOTOS = {
  canyonHero:
    "https://img.b2bpic.net/free-photo/luxurious-modern-villa-nestled-mountain-gorge_23-2152008244.jpg",
  canyonPool:
    "https://img.b2bpic.net/free-photo/luxurious-villa-mountain-landscape-tranquil-poolside-relaxation-generated-by-ai_188544-30912.jpg",
  lakeVilla:
    "https://img.b2bpic.net/free-photo/luxury-villa-with-lake-view_23-2151961762.jpg",
  modernExterior:
    "https://img.b2bpic.net/free-photo/luxury-architecture-exterior-design_23-2151920926.jpg",
  coastalResort:
    "https://img.b2bpic.net/free-photo/beautiful-tropical-beach-front-hotel-resort-with-swimming-pool-paradise-destination-vacations-ge_1258-150769.jpg?_wi=1",
  minimalInterior:
    "https://img.b2bpic.net/free-photo/minimalist-architecture-space_23-2151912512.jpg",
  sereneLandscape:
    "https://img.b2bpic.net/free-photo/beautiful-dreamy-aesthetic-landscape_23-2151445736.jpg",
  warmOffice:
    "https://img.b2bpic.net/free-photo/modern-minimalist-office_23-2151958901.jpg",
};

const COPY: Record<DemoLocale, RealEstateCopy> = {
  en: {
    brand: "Verdant Estates",
    tagline: "Private Architectural Brokerage",
    eyebrow: "Curated Residence Collection",
    headline: "Timeless residences sculpted for quiet luxury.",
    subline:
      "Explore private villas, sky penthouses, and coastal sanctuaries in a calm, editorial browsing experience.",
    nav: [
      { id: "overview", label: "Overview" },
      { id: "residences", label: "Residences" },
      { id: "dossier", label: "Dossier" },
      { id: "office", label: "Private Office" },
    ],
    bookViewingCta: "Private Viewing",
    exploreCollectionCta: "Explore Collection",
    inspectEstateCta: "Inspect Dossier",
    backToResidences: "Back to residences",
    saveLabel: "Save",
    savedLabel: "Saved",
    savedNavLabel: "Saved",
    showingLabel: (count) => `Showing ${count} ${count === 1 ? "residence" : "residences"}`,
    filters: [
      { key: "all", label: "All" },
      { key: "villa", label: "Villas" },
      { key: "penthouse", label: "Penthouses" },
      { key: "coastal", label: "Coastal" },
      { key: "saved", label: "Saved" },
    ],
    sortLabel: "Sort",
    sorts: [
      { key: "featured", label: "Featured" },
      { key: "price-desc", label: "Price: High" },
      { key: "price-asc", label: "Price: Low" },
      { key: "area-desc", label: "Largest Area" },
    ],
    emptySavedTitle: "No saved residences yet",
    emptySavedDesc: "Tap the heart icon on any estate to build your private shortlist.",
    browseAllLabel: "Browse all estates",
    featuredLabel: "Featured Collection",
    viewAllLabel: "View all residences",
    metrics: [
      { label: "Portfolio Value", value: "$420M+" },
      { label: "Private Listings", value: "18" },
      { label: "Advisory Reply", value: "24h" },
    ],
    pillarsTitle: "The Verdant Standard",
    pillars: [
      {
        num: "01",
        title: "Architectural Provenance",
        desc: "Every property is selected for lasting stone, daylight orientation, and spatial calm.",
      },
      {
        num: "02",
        title: "Bespoke Dossiers",
        desc: "Floor-level breakdowns, material notes, and curated photography ready for review.",
      },
      {
        num: "03",
        title: "Discreet Representation",
        desc: "Private in-person appointments and live walkthroughs arranged around your schedule.",
      },
    ],
    specLabels: {
      beds: "Bedrooms",
      baths: "Bathrooms",
      area: "Interior Area",
      plot: "Plot / Floor",
      year: "Completed",
    },
    amenitiesTitle: "Signature Amenities",
    floorplanTitle: "Spatial Breakdown",
    office: {
      eyebrow: "Private Advisory Desk",
      title: "Arrange a private residence tour.",
      desc: "Select a preferred residence, choose an in-person visit or live video walkthrough, and reserve your preferred time window.",
      address: "Villa 14, Promenade District · By Appointment",
      hours: "Daily · 09:00 – 20:00",
      perks: [
        {
          id: "chauffeur",
          title: "Private Arrival",
          desc: "Door-to-door chauffeur transfers for multi-estate viewing days.",
        },
        {
          id: "video",
          title: "Live Video Tour",
          desc: "Real-time architectural walkthroughs for international buyers.",
        },
        {
          id: "offmarket",
          title: "Off-Market Briefs",
          desc: "Direct access to unlisted residences before public release.",
        },
      ],
      formTitle: "Reserve Appointment",
      residenceLabel: "Selected Residence",
      tourTypeLabel: "Tour Format",
      inPersonLabel: "In-Person Visit",
      videoLabel: "Live Video Tour",
      dateLabel: "Preferred Day",
      timeLabel: "Time Slot",
      nameLabel: "Full Name",
      namePlaceholder: "Layla Al-Mansoor",
      contactLabel: "Email or Phone",
      contactPlaceholder: "",
      submitLabel: "Request Private Viewing",
      sampleNote: "Interactive sample booking — no message is sent in this preview.",
      validationMsg: "Please enter your name and contact details to preview the confirmation.",
      confirmedBadge: "Sample Request Recorded",
      confirmedTitle: "Your private viewing is queued.",
      confirmedBody: "Our senior advisor will follow up with gate access and the full property dossier.",
      modifyLabel: "Modify Request",
      dates: ["Tomorrow", "Thursday", "Saturday", "Monday"],
      times: ["10:00 AM", "01:30 PM", "04:30 PM", "06:00 PM"],
    },
    footerNote: "Interactive sample template · Sample listings, pricing, and specifications",
    properties: [
      {
        id: "canyon-villa",
        category: "villa",
        title: "The Canyon Villa",
        location: "Al-Ula Ridge",
        price: "$4,850,000",
        priceValue: 4850000,
        beds: 5,
        baths: 6,
        area: "680 m²",
        areaValue: 680,
        plot: "1,420 m² plot",
        year: "2026",
        badge: "Exclusive",
        excerpt: "Monolithic limestone residence carved into a quiet mountain ridge with a cantilevered pool.",
        description:
          "Framed by sweeping cliffside silhouettes, The Canyon Villa pairs hand-dressed limestone with floor-to-ceiling bronze glazing. Every living pavilion opens directly onto shaded travertine terraces and a heated horizon pool.",
        amenities: [
          "Cantilevered Infinity Pool",
          "Private Courtyard",
          "Wine & Tea Gallery",
          "Smart Climate Zoning",
          "Guest Pavilion",
          "3-Car Vault Garage",
        ],
        gallery: [
          {
            id: "cv-1",
            src: VERIFIED_PHOTOS.canyonHero,
            alt: "Modern luxury villa nestled in a dramatic mountain gorge",
            caption: "Mountain Gorge Facade",
          },
          {
            id: "cv-2",
            src: VERIFIED_PHOTOS.canyonPool,
            alt: "Tranquil infinity poolside terrace overlooking mountain landscape",
            caption: "Horizon Pool Terrace",
          },
          {
            id: "cv-3",
            src: VERIFIED_PHOTOS.minimalInterior,
            alt: "Minimalist architectural stone interior space bathed in soft light",
            caption: "Sculptural Atrium",
          },
        ],
        floors: [
          {
            key: "ground",
            label: "Ground",
            area: "340 m²",
            summary: "Flowing double-height reception opening directly to the horizon pool.",
            spaces: ["Formal Salon", "Show Kitchen", "Dining Pavilion", "Sunken Majlis"],
          },
          {
            key: "upper",
            label: "Upper",
            area: "225 m²",
            summary: "Private sleeping wing oriented for morning valley light.",
            spaces: ["Primary Suite", "3 En-Suite Rooms", "Private Study", "Sky Gallery"],
          },
          {
            key: "terrace",
            label: "Grounds",
            area: "115 m²",
            summary: "Landscaped outdoor living built for twilight entertaining.",
            spaces: ["Infinity Pool", "Fire Lounge", "Outdoor Kitchen", "Garden Path"],
          },
        ],
      },
      {
        id: "horizon-penthouse",
        category: "penthouse",
        title: "Horizon Sky Penthouse",
        location: "West Marina",
        price: "$6,200,000",
        priceValue: 6200000,
        beds: 4,
        baths: 5,
        area: "540 m²",
        areaValue: 540,
        plot: "Level 42 · Full Floor",
        year: "2025",
        badge: "New Release",
        excerpt: "Full-floor glass sanctuary above the marina with wrap-around sunset terraces.",
        description:
          "Commanding uninterrupted 360-degree skyline and waterfront views, Horizon Sky Penthouse offers museum-grade finishes, acoustic serenity, and a direct private elevator lobby opening into a dramatic gallery hall.",
        amenities: [
          "Private Elevator Lobby",
          "Wrap-Around Terrace",
          "Automated Shading",
          "Private Wellness Suite",
          "Chef's Prep Kitchen",
          "24/7 Concierge",
        ],
        gallery: [
          {
            id: "hp-1",
            src: VERIFIED_PHOTOS.modernExterior,
            alt: "Contemporary luxury architectural exterior design",
            caption: "Architectural Crown",
          },
          {
            id: "hp-2",
            src: VERIFIED_PHOTOS.minimalInterior,
            alt: "Minimalist architectural gallery living room",
            caption: "Gallery Reception",
          },
          {
            id: "hp-3",
            src: VERIFIED_PHOTOS.sereneLandscape,
            alt: "Serene sunset horizon vista from elevated terrace",
            caption: "Twilight Horizon View",
          },
        ],
        floors: [
          {
            key: "ground",
            label: "Main",
            area: "360 m²",
            summary: "Expansive perimeter living space wrapped in acoustic low-iron glass.",
            spaces: ["Elevator Foyer", "Panorama Lounge", "Formal Dining", "Bar & Library"],
          },
          {
            key: "upper",
            label: "Suites",
            area: "110 m²",
            summary: "Corner primary retreat separated from guest quarters.",
            spaces: ["Corner Master", "Walk-In Atelier", "Steam Bath", "Media Suite"],
          },
          {
            key: "terrace",
            label: "Terrace",
            area: "70 m²",
            summary: "Sheltered loggia oriented toward golden-hour coastal breezes.",
            spaces: ["Plunge Pool", "Sunset Seating", "Herb Planters", "Outdoor Shower"],
          },
        ],
      },
      {
        id: "sands-retreat",
        category: "coastal",
        title: "Sands Retreat Residence",
        location: "Corniche Cove",
        price: "$3,900,000",
        priceValue: 3900000,
        beds: 6,
        baths: 7,
        area: "810 m²",
        areaValue: 810,
        plot: "1,850 m² beachfront",
        year: "2026",
        badge: "Waterfront",
        excerpt: "Direct private shoreline access framed by swaying palms and tranquil lagoon pools.",
        description:
          "Designed for seamless indoor-outdoor coastal living, Sands Retreat pairs pale coral limestone with natural teak soffits. Step straight from the shaded verandah onto your private stretch of quiet cove shoreline.",
        amenities: [
          "Private Beach Access",
          "Lagoon Swimming Pool",
          "Palm Garden Courtyard",
          "Beachfront Pergola",
          "Staff Quarters",
          "Boat Mooring Option",
        ],
        gallery: [
          {
            id: "sr-1",
            src: VERIFIED_PHOTOS.coastalResort,
            alt: "Tropical beachfront luxury estate with swimming pool",
            caption: "Private Cove Frontage",
          },
          {
            id: "sr-2",
            src: VERIFIED_PHOTOS.lakeVilla,
            alt: "Waterfront villa overlooking calm reflective water",
            caption: "Water Reflection Deck",
          },
          {
            id: "sr-3",
            src: VERIFIED_PHOTOS.canyonPool,
            alt: "Peaceful poolside lounge at sunset",
            caption: "Evening Poolside",
          },
        ],
        floors: [
          {
            key: "ground",
            label: "Garden",
            area: "430 m²",
            summary: "Breezy open-plan pavilions linking courtyard gardens to the sea.",
            spaces: ["Beach Verandah", "Living Hall", "Family Kitchen", "Cabana Suite"],
          },
          {
            key: "upper",
            label: "Upper",
            area: "260 m²",
            summary: "Ocean-facing bedroom suites with wide shaded balconies.",
            spaces: ["Sea Primary Suite", "4 Guest Suites", "Reading Lounge", "Yoga Deck"],
          },
          {
            key: "terrace",
            label: "Shore",
            area: "120 m²",
            summary: "Private sand lounge and shaded pergola steps from the water.",
            spaces: ["Lagoon Pool", "Sunken Firepit", "Sun Loungers", "Pier Walk"],
          },
        ],
      },
      {
        id: "mirage-pavilion",
        category: "villa",
        title: "Mirage Lake Pavilion",
        location: "Emerald Reserve",
        price: "$5,400,000",
        priceValue: 5400000,
        beds: 5,
        baths: 6,
        area: "720 m²",
        areaValue: 720,
        plot: "1,600 m² lakefront",
        year: "2025",
        badge: "Signature",
        excerpt: "Reflective waterside pavilion uniting minimalist concrete cantilevers with warm timber.",
        description:
          "Positioned along a sheltered freshwater reserve, Mirage Lake Pavilion balances architectural restraint with tactile warmth. Deep eaves frame calm water reflections across every main living space.",
        amenities: [
          "Private Lake Deck",
          "Heated Lap Pool",
          "Acoustic Home Cinema",
          "Spa & Cold Plunge",
          "Solar Energy Array",
          "Private Entry Gate",
        ],
        gallery: [
          {
            id: "mp-1",
            src: VERIFIED_PHOTOS.lakeVilla,
            alt: "Luxury modern villa overlooking a serene lake view",
            caption: "Waterside Elevation",
          },
          {
            id: "mp-2",
            src: VERIFIED_PHOTOS.warmOffice,
            alt: "Minimalist warm wood and stone interior study",
            caption: "Private Study",
          },
          {
            id: "mp-3",
            src: VERIFIED_PHOTOS.modernExterior,
            alt: "Modern concrete and glass exterior architecture",
            caption: "Garden Courtyard",
          },
        ],
        floors: [
          {
            key: "ground",
            label: "Main",
            area: "390 m²",
            summary: "Glass-cornered lakeside salon and serene double-height dining room.",
            spaces: ["Lakeside Salon", "Sculpted Kitchen", "Wine Room", "Private Study"],
          },
          {
            key: "upper",
            label: "Upper",
            area: "230 m²",
            summary: "Cantilevered suites floating over the private reflecting pool.",
            spaces: ["Lake Primary", "3 Guest Suites", "Wellness Studio", "Balcony Walk"],
          },
          {
            key: "terrace",
            label: "Deck",
            area: "100 m²",
            summary: "Boardwalk terrace descending gently to the tranquil water edge.",
            spaces: ["Lap Pool", "Timber Pier", "Outdoor Dining", "Lantern Court"],
          },
        ],
      },
    ],
  },
  ar: {
    brand: "فيردانت العقارية",
    tagline: "وساطة معمارية خاصة",
    eyebrow: "مجموعة المساكن المنتقاة",
    headline: "مساكن خالدة صُمّمت لرفاهية هادئة.",
    subline: "استكشف فللاً خاصة وبنتهاوس بإطلالات بانورامية وملاذات ساحلية ضمن تجربة تصفح تحريرية هادئة.",
    nav: [
      { id: "overview", label: "نظرة عامة" },
      { id: "residences", label: "المساكن" },
      { id: "dossier", label: "ملف العقار" },
      { id: "office", label: "المكتب الخاص" },
    ],
    bookViewingCta: "معاينة خاصة",
    exploreCollectionCta: "تصفّح المجموعة",
    inspectEstateCta: "استعرض الملف",
    backToResidences: "العودة للمساكن",
    saveLabel: "حفظ",
    savedLabel: "محفوظ",
    savedNavLabel: "المحفوظة",
    showingLabel: (count) => `عرض ${count} ${count === 1 ? "عقار" : "عقارات"}`,
    filters: [
      { key: "all", label: "الكل" },
      { key: "villa", label: "فلل" },
      { key: "penthouse", label: "بنتهاوس" },
      { key: "coastal", label: "ساحلي" },
      { key: "saved", label: "المحفوظة" },
    ],
    sortLabel: "الترتيب",
    sorts: [
      { key: "featured", label: "المميزة" },
      { key: "price-desc", label: "الأعلى سعراً" },
      { key: "price-asc", label: "الأقل سعراً" },
      { key: "area-desc", label: "الأكبر مساحة" },
    ],
    emptySavedTitle: "لا توجد عقارات محفوظة بعد",
    emptySavedDesc: "اضغط على أيقونة القلب في أي مسكن لإضافته إلى قائمتك الخاصة.",
    browseAllLabel: "استعرض جميع العقارات",
    featuredLabel: "المجموعة المختارة",
    viewAllLabel: "عرض كل المساكن",
    metrics: [
      { label: "قيمة المحفظة", value: "$420M+" },
      { label: "عقارات خاصة", value: "18" },
      { label: "رد الاستشارة", value: "24h" },
    ],
    pillarsTitle: "معيار فيردانت",
    pillars: [
      {
        num: "01",
        title: "هوية معمارية أصيلة",
        desc: "كل عقار مُختار بعناية من حيث جودة الحجر وتوجيه الإضاءة الطبيعية والهدوء المكاني.",
      },
      {
        num: "02",
        title: "ملفات عقارية متكاملة",
        desc: "تفاصيل الأدوار والمواد وتصوير معماري منتقى جاهز للمراجعة الفورية.",
      },
      {
        num: "03",
        title: "تمثيل يتسم بالخصوصية",
        desc: "مواعيد معاينة حضورية أو جولات فيديو مباشرة تُنسّق وفق جدولك الخاص.",
      },
    ],
    specLabels: {
      beds: "الغرف",
      baths: "الحمامات",
      area: "المساحة الداخلية",
      plot: "الأرض / الدور",
      year: "سنة الإنجاز",
    },
    amenitiesTitle: "المزايا والمرافق",
    floorplanTitle: "توزيع المساحات",
    office: {
      eyebrow: "مكتب الاستشارات الخاص",
      title: "نسّق جولة معاينة خاصة.",
      desc: "اختر العقار المفضل وحدد بين زيارة حضورية أو جولة فيديو مباشرة، ثم اختر الموعد الأنسب لك.",
      address: "فيلا 14، حي البروميناد · بموعد مسبق",
      hours: "يومياً · 09:00 – 20:00",
      perks: [
        {
          id: "chauffeur",
          title: "وصول خاص",
          desc: "خدمة تنقّل خاصة لأيام معاينة عدة عقارات.",
        },
        {
          id: "video",
          title: "جولة فيديو مباشرة",
          desc: "استعراض معماري مباشر للمشترين من خارج المدينة.",
        },
        {
          id: "offmarket",
          title: "ملفات خارج السوق",
          desc: "أولوية الاطلاع على عقارات خاصة قبل طرحها للعامة.",
        },
      ],
      formTitle: "حجز موعد",
      residenceLabel: "العقار المختار",
      tourTypeLabel: "نوع الجولة",
      inPersonLabel: "زيارة حضورية",
      videoLabel: "جولة فيديو",
      dateLabel: "اليوم المفضل",
      timeLabel: "الوقت",
      nameLabel: "الاسم الكامل",
      namePlaceholder: "ليلى المنصور",
      contactLabel: "البريد أو الهاتف",
      contactPlaceholder: "",
      submitLabel: "تأكيد طلب المعاينة",
      sampleNote: "نموذج حجز تفاعلي تجريبي — لا يتم إرسال رسائل في هذه المعاينة.",
      validationMsg: "يرجى إدخال الاسم وبيانات التواصل لمعاينة شاشة التأكيد.",
      confirmedBadge: "تم تسجيل الطلب التجريبي",
      confirmedTitle: "طلب المعاينة الخاصة جاهز.",
      confirmedBody: "سيتواصل معك مستشارنا الخاص لتنسيق تفاصيل الدخول وإرسال الملف الكامل للعقار.",
      modifyLabel: "تعديل الطلب",
      dates: ["غداً", "الخميس", "السبت", "الإثنين"],
      times: ["10:00 ص", "01:30 م", "04:30 م", "06:00 م"],
    },
    footerNote: "قالب تجريبي تفاعلي · العقارات والأسعار والمواصفات نماذج توضيحية",
    properties: [
      {
        id: "canyon-villa",
        category: "villa",
        title: "فيلا الوادي المعمارية",
        location: "مرتفعات العلا",
        price: "$4,850,000",
        priceValue: 4850000,
        beds: 5,
        baths: 6,
        area: "680 م²",
        areaValue: 680,
        plot: "أرض 1,420 م²",
        year: "2026",
        badge: "حصري",
        excerpt: "مسكن منحوت من الحجر الجيري على حافة جبلية هادئة مع مسبح بانورامي معلّق.",
        description:
          "تجمع فيلا الوادي بين الحجر الطبيعي المصقول وواجهات الزجاج الممتدة من الأرض حتى السقف، لتفتح كل صالة مباشرة على تراسات رخامية ومسبح دافئ يطل على الجبال.",
        amenities: [
          "مسبح إنفينيتي معلّق",
          "فناء داخلي خاص",
          "صالون ضيافة مستقل",
          "تحكم ذكي بالتكييف",
          "جناح للضيوف",
          "مرآب لثلاث سيارات",
        ],
        gallery: [
          {
            id: "cv-1",
            src: VERIFIED_PHOTOS.canyonHero,
            alt: "فيلا فاخرة حديثة وسط وادٍ جبلي",
            caption: "الواجهة الجبلية",
          },
          {
            id: "cv-2",
            src: VERIFIED_PHOTOS.canyonPool,
            alt: "تراس مسبح بانورامي بإطلالة جبلية هادئة",
            caption: "تراس المسبح",
          },
          {
            id: "cv-3",
            src: VERIFIED_PHOTOS.minimalInterior,
            alt: "مساحة داخلية معمارية بسيطة بإضاءة طبيعية ناعمة",
            caption: "البهو المعماري",
          },
        ],
        floors: [
          {
            key: "ground",
            label: "الأرضي",
            area: "340 م²",
            summary: "بهو استقبال مزدوج الارتفاع يفتح مباشرة نحو المسبح.",
            spaces: ["الصالون الرسمي", "المطبخ المفتوح", "جناح الطعام", "المجلس الغائر"],
          },
          {
            key: "upper",
            label: "العلوي",
            area: "225 م²",
            summary: "جناح نوم هادئ موجّه لضوء الصباح في الوادي.",
            spaces: ["الجناح الرئيسي", "3 أجنحة نوم", "مكتب خاص", "شرفة علوية"],
          },
          {
            key: "terrace",
            label: "الحدائق",
            area: "115 م²",
            summary: "جلسات خارجية مصمّمة للأمسيات الهادئة.",
            spaces: ["مسبح الإنفينيتي", "ركن النار", "مطبخ خارجي", "ممشى حديقة"],
          },
        ],
      },
      {
        id: "horizon-penthouse",
        category: "penthouse",
        title: "بنتهاوس أفق المارينا",
        location: "غرب المارينا",
        price: "$6,200,000",
        priceValue: 6200000,
        beds: 4,
        baths: 5,
        area: "540 م²",
        areaValue: 540,
        plot: "الدور 42 · طابق كامل",
        year: "2025",
        badge: "إصدار جديد",
        excerpt: "طابق كامل من الزجاج فوق المارينا مع تراسات بانورامية للغروب.",
        description:
          "يتمتع بنتهاوس أفق المارينا بإطلالات 360 درجة على المدينة والواجهة البحرية مع تشطيبات فاخرة ومصعد خاص يفتح مباشرة على صالة العرض الرئيسية.",
        amenities: [
          "مصعد خاص للطابق",
          "تراس محيطي واسع",
          "تظليل آلي ذكي",
          "جناح عافية وسبا",
          "مطبخ تحضير منفصل",
          "خدمة كونسيرج 24/7",
        ],
        gallery: [
          {
            id: "hp-1",
            src: VERIFIED_PHOTOS.modernExterior,
            alt: "تصميم معماري خارجي حديث وفاخر",
            caption: "الواجهة المعمارية",
          },
          {
            id: "hp-2",
            src: VERIFIED_PHOTOS.minimalInterior,
            alt: "صالة عرض معمارية حديثة",
            caption: "صالة الاستقبال",
          },
          {
            id: "hp-3",
            src: VERIFIED_PHOTOS.sereneLandscape,
            alt: "إطلالة أفق هادئة عند الغروب",
            caption: "إطلالة الغروب",
          },
        ],
        floors: [
          {
            key: "ground",
            label: "الرئيسي",
            area: "360 م²",
            summary: "مساحة معيشة واسعة محاطة بزجاج عازل للصوت.",
            spaces: ["بهو المصعد", "صالة البانوراما", "قاعة الطعام", "المكتبة"],
          },
          {
            key: "upper",
            label: "الأجنحة",
            area: "110 م²",
            summary: "جناح رئيسي مستقل بالكامل عن أجنحة الضيوف.",
            spaces: ["الجناح الرئيسي", "غرفة ملابس", "حمام بخار", "صالة سينما"],
          },
          {
            key: "terrace",
            label: "التراس",
            area: "70 م²",
            summary: "شرفة مظللة تواجه نسيم البحر عند الغروب.",
            spaces: ["مسبح غطس", "جلسة غروب", "أحواض نباتية", "دش خارجي"],
          },
        ],
      },
      {
        id: "sands-retreat",
        category: "coastal",
        title: "ملاذ رمال الساحل",
        location: "خليج الكورنيش",
        price: "$3,900,000",
        priceValue: 3900000,
        beds: 6,
        baths: 7,
        area: "810 م²",
        areaValue: 810,
        plot: "واجهة بحرية 1,850 م²",
        year: "2026",
        badge: "واجهة بحرية",
        excerpt: "وصول مباشر لشاطئ خاص تحيط به أشجار النخيل ومسبح لاجون هادئ.",
        description:
          "صُمّم ملاذ رمال الساحل ليدمج بين المساحات الداخلية والشاطئ عبر حجر مرجاني فاتح وأخشاب طبيعية، مع إطلالة مفتوحة على الخليج الهادئ.",
        amenities: [
          "شاطئ خاص مباشر",
          "مسبح لاجون واسع",
          "فناء نخيل طبيعي",
          "برجولا شاطئية",
          "أجنحة طاقم خدمة",
          "خيار مرسى قوارب",
        ],
        gallery: [
          {
            id: "sr-1",
            src: VERIFIED_PHOTOS.coastalResort,
            alt: "منتجع وفيلا شاطئية فاخرة مع مسبح",
            caption: "الواجهة البحرية",
          },
          {
            id: "sr-2",
            src: VERIFIED_PHOTOS.lakeVilla,
            alt: "فيلا فاخرة بإطلالة مائية هادئة",
            caption: "منصة الماء",
          },
          {
            id: "sr-3",
            src: VERIFIED_PHOTOS.canyonPool,
            alt: "جلسة مسبح هادئة عند المساء",
            caption: "المسبح المسائي",
          },
        ],
        floors: [
          {
            key: "ground",
            label: "الحديقة",
            area: "430 م²",
            summary: "أجنحة مفتوحة تربط الحدائق الداخلية بالشاطئ مباشرة.",
            spaces: ["شرفة الشاطئ", "صالة المعيشة", "مطبخ العائلة", "جناح المسبح"],
          },
          {
            key: "upper",
            label: "العلوي",
            area: "260 م²",
            summary: "أجنحة نوم بإطلالات بحرية وشرفات مظللة واسعة.",
            spaces: ["الجناح البحري", "4 أجنحة ضيوف", "ركن القراءة", "تراس علوي"],
          },
          {
            key: "terrace",
            label: "الشاطئ",
            area: "120 م²",
            summary: "منطقة استرخاء رملية خاصة على بعد خطوات من المياه.",
            spaces: ["مسبح لاجون", "جلسة نار", "كراسي شاطئ", "ممشى خشبي"],
          },
        ],
      },
      {
        id: "mirage-pavilion",
        category: "villa",
        title: "جناح بحيرة ميراج",
        location: "المحمية الخضراء",
        price: "$5,400,000",
        priceValue: 5400000,
        beds: 5,
        baths: 6,
        area: "720 م²",
        areaValue: 720,
        plot: "واجهة بحيرة 1,600 م²",
        year: "2025",
        badge: "توقيع خاص",
        excerpt: "فيلا عاكسة على ضفاف البحيرة تجمع بين بساطة الخرسانة ودفء الخشب.",
        description:
          "يمتد جناح بحيرة ميراج بمحاذاة بحيرة طبيعية هادئة، حيث تعكس الواجهات الزجاجية صفاء المياه وتضفي المظلات العميقة هدوءاً بصرياً فريداً.",
        amenities: [
          "منصة بحيرة خاصة",
          "مسبح سباحة دافئ",
          "سينما منزلية معزولة",
          "سبا ومغطس بارد",
          "طاقة شمسية مدمجة",
          "بوابة دخول خاصة",
        ],
        gallery: [
          {
            id: "mp-1",
            src: VERIFIED_PHOTOS.lakeVilla,
            alt: "فيلا عصرية فاخرة بإطلالة على البحيرة",
            caption: "إطلالة البحيرة",
          },
          {
            id: "mp-2",
            src: VERIFIED_PHOTOS.warmOffice,
            alt: "مكتب داخلي هادئ بالخشب والحجر الطبيعي",
            caption: "المكتب الخاص",
          },
          {
            id: "mp-3",
            src: VERIFIED_PHOTOS.modernExterior,
            alt: "واجهة معمارية حديثة بالخرسانة والزجاج",
            caption: "فناء الحديقة",
          },
        ],
        floors: [
          {
            key: "ground",
            label: "الرئيسي",
            area: "390 م²",
            summary: "صالون زجاجي مطل على البحيرة وقاعة طعام رحبة.",
            spaces: ["صالون البحيرة", "مطبخ معماري", "غرفة ضيافة", "مكتب خاص"],
          },
          {
            key: "upper",
            label: "العلوي",
            area: "230 م²",
            summary: "أجنحة نوم معلّقة تطل على المسطحات المائية.",
            spaces: ["الجناح الرئيسي", "3 أجنحة ضيوف", "استوديو رياضة", "ممر بانورامي"],
          },
          {
            key: "terrace",
            label: "المنصة",
            area: "100 م²",
            summary: "منصة خشبية تنحدر بلطف نحو حافة المياه.",
            spaces: ["مسبح طويل", "رصيف خشبي", "طعام خارجي", "فناء فوانيس"],
          },
        ],
      },
    ],
  },
};

export default function RealEstateDemo({ locale }: { locale: DemoLocale }) {
  const c = COPY[locale];
  const reduce = useReducedMotion() ?? false;
  const { ease } = useKitMotion();

  const [view, setView] = useState<ViewKey>("overview");
  const [heroIndex, setHeroIndex] = useState(0);
  const [filter, setFilter] = useState<CategoryKey>("all");
  const [sort, setSort] = useState<SortKey>("featured");
  const [activePropertyId, setActivePropertyId] = useState<string>(c.properties[0].id);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [floorKey, setFloorKey] = useState<FloorKey>("ground");
  const [savedIds, setSavedIds] = useState<string[]>([]);

  // Private office booking state
  const [bookingPropertyId, setBookingPropertyId] = useState<string>(c.properties[0].id);
  const [tourMode, setTourMode] = useState<TourMode>("in-person");
  const [selectedDateIdx, setSelectedDateIdx] = useState(0);
  const [selectedTimeIdx, setSelectedTimeIdx] = useState(1);
  const [guestName, setGuestName] = useState("");
  const [guestContact, setGuestContact] = useState("");
  const [formError, setFormError] = useState(false);
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  const heroProperty = c.properties[heroIndex % c.properties.length];
  const activeProperty =
    c.properties.find((item) => item.id === activePropertyId) ?? c.properties[0];
  const bookingProperty =
    c.properties.find((item) => item.id === bookingPropertyId) ?? c.properties[0];
  const activeFloor =
    activeProperty.floors.find((fl) => fl.key === floorKey) ?? activeProperty.floors[0];

  const toggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const openDossier = (id: string) => {
    setActivePropertyId(id);
    setGalleryIndex(0);
    setFloorKey("ground");
    setView("dossier");
  };

  const openPrivateOffice = (id?: string) => {
    if (id) setBookingPropertyId(id);
    setBookingSubmitted(false);
    setFormError(false);
    setView("office");
  };

  const stepHero = (dir: -1 | 1) => {
    setHeroIndex((prev) => (prev + dir + c.properties.length) % c.properties.length);
  };

  const filteredProperties = useMemo(() => {
    const base = c.properties.filter((item) => {
      if (filter === "all") return true;
      if (filter === "saved") return savedIds.includes(item.id);
      return item.category === filter;
    });
    if (sort === "price-desc") return [...base].sort((a, b) => b.priceValue - a.priceValue);
    if (sort === "price-asc") return [...base].sort((a, b) => a.priceValue - b.priceValue);
    if (sort === "area-desc") return [...base].sort((a, b) => b.areaValue - a.areaValue);
    return base;
  }, [c.properties, filter, savedIds, sort]);

  const countForFilter = (key: CategoryKey) => {
    if (key === "all") return c.properties.length;
    if (key === "saved") return savedIds.length;
    return c.properties.filter((p) => p.category === key).length;
  };

  const handleBookingSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!guestName.trim() || !guestContact.trim()) {
      setFormError(true);
      return;
    }
    setFormError(false);
    setBookingSubmitted(true);
  };

  const viewTransition = {
    initial: reduce ? false : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    exit: reduce ? undefined : { opacity: 0, y: -8 },
    transition: { duration: 0.34, ease },
  };

  return (
    <div className="bg-background text-foreground">
      {/* Editorial Template Navigation Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-card/85 px-5 py-3.5 backdrop-blur-md sm:px-8">
        <button
          type="button"
          onClick={() => setView("overview")}
          className="flex items-center gap-2.5 text-start transition-opacity hover:opacity-85"
        >
          <span className="grid size-8 place-items-center rounded-full border border-secondary/45 bg-deep text-[11px] font-bold tracking-[0.12em] text-secondary">
            V
          </span>
          <div className="leading-tight">
            <span className="block text-[length:var(--text-small)] font-bold uppercase tracking-[0.14em] text-foreground">
              {c.brand}
            </span>
            <span className="hidden text-[11px] text-muted-foreground sm:block">
              {c.tagline}
            </span>
          </div>
        </button>

        {/* Multi-page Template Tabs */}
        <nav aria-label={c.brand} className="order-3 flex w-full items-center gap-1 overflow-x-auto border-t border-border/70 pt-2.5 lg:order-2 lg:w-auto lg:border-t-0 lg:pt-0">
          {c.nav.map((item) => {
            const active = view === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setView(item.id)}
                className={`relative whitespace-nowrap rounded-full px-3.5 py-1.5 text-[length:var(--text-label)] font-semibold transition-colors ${
                  active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={`re-template-nav-${locale}`}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full border border-secondary/40 bg-secondary/15"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Saved shortlist + Private Viewing trigger */}
        <div className="order-2 flex items-center gap-2 lg:order-3">
          <button
            type="button"
            onClick={() => {
              setFilter("saved");
              setView("residences");
            }}
            aria-label={`${c.savedNavLabel} (${savedIds.length})`}
            className={`inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-[length:var(--text-label)] font-semibold transition-colors ${
              savedIds.length > 0
                ? "border-secondary/50 bg-secondary/15 text-secondary"
                : "border-border bg-muted/50 text-muted-foreground hover:text-foreground"
            }`}
          >
            <Heart
              size={13}
              className={savedIds.length > 0 ? "fill-secondary text-secondary" : ""}
              aria-hidden="true"
            />
            <span className="tabular-nums">{savedIds.length}</span>
          </button>

          <button
            type="button"
            onClick={() => openPrivateOffice(activeProperty.id)}
            aria-label={c.bookViewingCta}
            className="btn-primary !min-h-8 !px-3.5 !text-[length:var(--text-label)]"
          >
            <Calendar size={13} aria-hidden="true" />
            <span className="hidden sm:inline">{c.bookViewingCta}</span>
          </button>
        </div>
      </div>

      {/* Live Multi-View Template Body */}
      <div className="relative px-5 py-6 sm:px-8 sm:py-8">
        <AnimatePresence mode="wait">
          {/* ─── VIEW 1: OVERVIEW (HOME) ─── */}
          {view === "overview" && (
            <motion.div key="overview" {...viewTransition} className="space-y-8">
              {/* Split Editorial Hero with Arched Window */}
              <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-9">
                <div className="flex flex-col text-start lg:col-span-6">
                  <span className="inline-flex w-fit items-center gap-2 rounded-full border border-secondary/35 bg-secondary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-secondary">
                    <Sparkles size={11} aria-hidden="true" />
                    {c.eyebrow}
                  </span>

                  <h3 className="mt-4 text-balance text-[length:var(--text-h1)] font-bold leading-[1.06] tracking-[-0.03em] text-foreground">
                    {c.headline}
                  </h3>

                  <p className="mt-3.5 max-w-[46ch] text-[length:var(--text-body)] leading-[1.6] text-muted-foreground">
                    {c.subline}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setFilter("all");
                        setView("residences");
                      }}
                      className="btn-primary"
                    >
                      {c.exploreCollectionCta}
                      <ArrowRight size={15} aria-hidden="true" className="rtl:rotate-180" />
                    </button>
                    <button
                      type="button"
                      onClick={() => openPrivateOffice(heroProperty.id)}
                      className="btn-secondary"
                    >
                      {c.bookViewingCta}
                    </button>
                  </div>

                  {/* Editorial Metric Strip */}
                  <div className="mt-7 grid grid-cols-3 gap-3 border-t border-border pt-5">
                    {c.metrics.map((metric) => (
                      <div key={metric.label}>
                        <p className="text-[length:var(--text-h3)] font-bold tabular-nums text-foreground">
                          {metric.value}
                        </p>
                        <p className="mt-0.5 text-[11px] text-muted-foreground">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Arched Architectural Spotlight Window */}
                <div className="lg:col-span-6">
                  <div className="relative overflow-hidden rounded-t-[999px] rounded-b-[var(--radius-card)] border border-border bg-deep shadow-[0_28px_60px_-28px_rgba(0,0,0,0.85)]">
                    <div className="relative aspect-[4/3] w-full sm:aspect-[16/13]">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={heroProperty.id}
                          initial={reduce ? false : { opacity: 0, scale: 1.05 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={reduce ? undefined : { opacity: 0, scale: 0.98 }}
                          transition={{ duration: 0.55, ease }}
                          className="h-full w-full"
                        >
                          <Media
                            src={heroProperty.gallery[0].src}
                            alt={heroProperty.gallery[0].alt}
                            className="h-full w-full object-cover"
                          />
                        </motion.div>
                      </AnimatePresence>

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 hidden bg-gradient-to-t from-deep/95 via-deep/25 to-transparent sm:block"
                      />
                    </div>

                    {/* Caption + Controls: stacked below image on mobile, overlaid inside arch on sm+ */}
                    <div className="relative border-t border-white/10 bg-deep p-4 text-white sm:absolute sm:inset-x-0 sm:bottom-0 sm:border-t-0 sm:bg-transparent sm:p-5">
                      <div className="flex flex-wrap items-end justify-between gap-3">
                        <div className="min-w-0">
                          <span className="inline-flex rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-bold text-deep">
                            {heroProperty.badge}
                          </span>
                          <h4 className="mt-2 truncate text-[length:var(--text-h3)] font-bold text-white">
                            {heroProperty.title}
                          </h4>
                          <p className="mt-0.5 flex flex-wrap items-center gap-2 text-[length:var(--text-label)] text-white/80">
                            <span className="inline-flex items-center gap-1">
                              <MapPin size={12} aria-hidden="true" />
                              {heroProperty.location}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-semibold tabular-nums text-secondary">
                              {heroProperty.price}
                            </span>
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openDossier(heroProperty.id)}
                            className="inline-flex h-8 items-center gap-1.5 rounded-full bg-white/15 px-3 text-[11px] font-semibold text-white backdrop-blur-md transition-colors hover:bg-secondary hover:text-deep"
                          >
                            {c.inspectEstateCta}
                            <ArrowUpRight size={12} aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleSave(heroProperty.id)}
                            aria-label={savedIds.includes(heroProperty.id) ? c.savedLabel : c.saveLabel}
                            className="grid size-8 place-items-center rounded-full border border-white/25 bg-deep/60 text-white backdrop-blur-md transition-colors hover:border-secondary hover:text-secondary"
                          >
                            <Heart
                              size={13}
                              className={
                                savedIds.includes(heroProperty.id)
                                  ? "fill-secondary text-secondary"
                                  : ""
                              }
                              aria-hidden="true"
                            />
                          </button>
                          <button
                            type="button"
                            onClick={() => stepHero(-1)}
                            aria-label="Previous residence"
                            className="grid size-8 place-items-center rounded-full border border-white/25 bg-deep/60 text-white backdrop-blur-md transition-colors hover:border-secondary hover:bg-secondary hover:text-deep"
                          >
                            <ArrowLeft size={13} aria-hidden="true" className="rtl:rotate-180" />
                          </button>
                          <button
                            type="button"
                            onClick={() => stepHero(1)}
                            aria-label="Next residence"
                            className="grid size-8 place-items-center rounded-full border border-white/25 bg-deep/60 text-white backdrop-blur-md transition-colors hover:border-secondary hover:bg-secondary hover:text-deep"
                          >
                            <ArrowRight size={13} aria-hidden="true" className="rtl:rotate-180" />
                          </button>
                        </div>
                      </div>

                      {/* Index progress pills */}
                      <div className="mt-3 flex items-center gap-1.5">
                        {c.properties.map((item, idx) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setHeroIndex(idx)}
                            aria-label={item.title}
                            className={`h-1 rounded-full transition-all ${
                              idx === heroIndex
                                ? "w-8 bg-secondary"
                                : "w-3 bg-white/30 hover:bg-white/60"
                            }`}
                          />
                        ))}
                        <span className="ms-auto text-[11px] font-semibold tabular-nums text-white/70">
                          0{heroIndex + 1} / 0{c.properties.length}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Featured Portfolio Strip */}
              <div className="space-y-4 border-t border-border pt-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="text-start">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-secondary">
                      {c.featuredLabel}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setFilter("all");
                      setView("residences");
                    }}
                    className="inline-flex items-center gap-1.5 text-[length:var(--text-label)] font-semibold text-foreground transition-colors hover:text-secondary"
                  >
                    {c.viewAllLabel}
                    <ArrowRight size={13} aria-hidden="true" className="rtl:rotate-180" />
                  </button>
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                  {c.properties.map((item) => {
                    const isSaved = savedIds.includes(item.id);
                    return (
                      <article
                        key={item.id}
                        className="group flex flex-col overflow-hidden rounded-[var(--radius-image)] border border-border bg-card transition-all hover:border-secondary/45"
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                          <button
                            type="button"
                            onClick={() => openDossier(item.id)}
                            className="block h-full w-full text-start"
                          >
                            <Media
                              src={item.gallery[0].src}
                              alt={item.gallery[0].alt}
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          </button>
                          <span className="pointer-events-none absolute start-2.5 top-2.5 rounded-full bg-deep/80 px-2 py-0.5 text-[10px] font-semibold text-secondary backdrop-blur-sm">
                            {item.badge}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleSave(item.id)}
                            aria-label={isSaved ? c.savedLabel : c.saveLabel}
                            className="absolute end-2.5 top-2.5 grid size-7 place-items-center rounded-full border border-white/20 bg-deep/70 text-white backdrop-blur-sm transition-colors hover:border-secondary"
                          >
                            <Heart
                              size={12}
                              className={isSaved ? "fill-secondary text-secondary" : ""}
                              aria-hidden="true"
                            />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => openDossier(item.id)}
                          className="flex flex-1 flex-col p-3.5 text-start"
                        >
                          <p className="truncate text-[length:var(--text-small)] font-bold text-foreground group-hover:text-secondary transition-colors">
                            {item.title}
                          </p>
                          <p className="mt-0.5 flex items-center gap-1 text-[11px] text-muted-foreground">
                            <MapPin size={11} aria-hidden="true" />
                            <span className="truncate">{item.location}</span>
                          </p>
                          <div className="mt-3 flex items-center justify-between gap-2 border-t border-border/70 pt-2.5">
                            <span className="text-[length:var(--text-label)] font-bold tabular-nums text-secondary">
                              {item.price}
                            </span>
                            <span className="text-[11px] tabular-nums text-muted-foreground">
                              {item.beds} · {item.area}
                            </span>
                          </div>
                        </button>
                      </article>
                    );
                  })}
                </div>
              </div>

              {/* Architectural Pillars */}
              <div className="rounded-[var(--radius-card)] border border-border bg-muted/35 p-5 sm:p-6">
                <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-secondary">
                  {c.pillarsTitle}
                </p>
                <div className="grid gap-5 md:grid-cols-3">
                  {c.pillars.map((pillar) => (
                    <div key={pillar.num} className="text-start">
                      <span className="text-[11px] font-bold tabular-nums text-secondary">
                        {pillar.num}
                      </span>
                      <h4 className="mt-1 text-[length:var(--text-small)] font-bold text-foreground">
                        {pillar.title}
                      </h4>
                      <p className="mt-1 text-[length:var(--text-label)] leading-[1.55] text-muted-foreground">
                        {pillar.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* ─── VIEW 2: RESIDENCES (COLLECTION) ─── */}
          {view === "residences" && (
            <motion.div key="residences" {...viewTransition} className="space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
                <div className="text-start">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-secondary">
                    {c.featuredLabel}
                  </p>
                  <h3 className="mt-1.5 text-[length:var(--text-h2)] font-bold text-foreground">
                    {c.showingLabel(filteredProperties.length)}
                  </h3>
                </div>

                {/* Sort Control */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                    {c.sortLabel}
                  </span>
                  <div className="inline-flex flex-wrap items-center gap-1 rounded-full border border-border bg-muted/45 p-1">
                    {c.sorts.map((option) => (
                      <button
                        key={option.key}
                        type="button"
                        onClick={() => setSort(option.key)}
                        className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                          sort === option.key
                            ? "bg-secondary text-deep"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Filter Pills */}
              <div className="flex flex-wrap items-center gap-2">
                {c.filters.map((item) => {
                  const active = filter === item.key;
                  const count = countForFilter(item.key);
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setFilter(item.key)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[length:var(--text-label)] font-semibold transition-colors ${
                        active
                          ? "border-secondary bg-secondary text-deep"
                          : "border-border bg-card text-foreground hover:border-secondary/50"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${
                          active ? "bg-deep/15 text-deep" : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {filteredProperties.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-[var(--radius-card)] border border-dashed border-border bg-muted/25 px-6 py-14 text-center">
                  <Heart size={24} className="text-muted-foreground" aria-hidden="true" />
                  <h4 className="mt-3 text-[length:var(--text-h3)] font-bold text-foreground">
                    {c.emptySavedTitle}
                  </h4>
                  <p className="mt-1.5 max-w-[38ch] text-[length:var(--text-small)] text-muted-foreground">
                    {c.emptySavedDesc}
                  </p>
                  <button
                    type="button"
                    onClick={() => setFilter("all")}
                    className="btn-primary mt-5"
                  >
                    {c.browseAllLabel}
                  </button>
                </div>
              ) : (
                <div className="grid gap-5 md:grid-cols-2">
                  {filteredProperties.map((item) => {
                    const isSaved = savedIds.includes(item.id);
                    return (
                      <article
                        key={item.id}
                        className="group overflow-hidden rounded-[var(--radius-card)] border border-border bg-card transition-all hover:border-secondary/45"
                      >
                        <div className="relative aspect-[16/9.5] w-full overflow-hidden bg-muted">
                          <button
                            type="button"
                            onClick={() => openDossier(item.id)}
                            className="block h-full w-full"
                          >
                            <Media
                              src={item.gallery[0].src}
                              alt={item.gallery[0].alt}
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          </button>
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deep/75 via-transparent to-transparent" />
                          <span className="pointer-events-none absolute start-3.5 top-3.5 rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-bold text-deep">
                            {item.badge}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleSave(item.id)}
                            aria-label={isSaved ? c.savedLabel : c.saveLabel}
                            className="absolute end-3.5 top-3.5 grid size-8 place-items-center rounded-full border border-white/25 bg-deep/70 text-white backdrop-blur-sm transition-colors hover:border-secondary"
                          >
                            <Heart
                              size={14}
                              className={isSaved ? "fill-secondary text-secondary" : ""}
                              aria-hidden="true"
                            />
                          </button>
                          <div className="pointer-events-none absolute inset-x-4 bottom-3 flex items-center justify-between text-white">
                            <span className="inline-flex items-center gap-1 text-[length:var(--text-label)] font-medium text-white/90">
                              <MapPin size={12} aria-hidden="true" />
                              {item.location}
                            </span>
                            <span className="text-[length:var(--text-small)] font-bold tabular-nums text-secondary">
                              {item.price}
                            </span>
                          </div>
                        </div>

                        <div className="p-5 text-start">
                          <h4 className="text-[length:var(--text-h3)] font-bold text-foreground">
                            {item.title}
                          </h4>
                          <p className="mt-1.5 text-[length:var(--text-small)] leading-[1.55] text-muted-foreground">
                            {item.excerpt}
                          </p>

                          <div className="mt-4 flex flex-wrap items-center gap-4 border-y border-border/70 py-3 text-[length:var(--text-label)] text-foreground/85">
                            <span className="inline-flex items-center gap-1.5 tabular-nums">
                              <BedDouble size={14} className="text-secondary" aria-hidden="true" />
                              {item.beds}
                            </span>
                            <span className="inline-flex items-center gap-1.5 tabular-nums">
                              <Bath size={14} className="text-secondary" aria-hidden="true" />
                              {item.baths}
                            </span>
                            <span className="inline-flex items-center gap-1.5 tabular-nums">
                              <Maximize2 size={13} className="text-secondary" aria-hidden="true" />
                              {item.area}
                            </span>
                            <span className="ms-auto text-[11px] text-muted-foreground">
                              {item.year}
                            </span>
                          </div>

                          <div className="mt-4 flex flex-wrap items-center gap-2.5">
                            <button
                              type="button"
                              onClick={() => openDossier(item.id)}
                              className="btn-primary !min-h-9 !px-4 !text-[length:var(--text-label)]"
                            >
                              {c.inspectEstateCta}
                              <ArrowUpRight size={14} aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              onClick={() => openPrivateOffice(item.id)}
                              className="btn-secondary !min-h-9 !px-4 !text-[length:var(--text-label)]"
                            >
                              {c.bookViewingCta}
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </motion.div>
          )}

          {/* ─── VIEW 3: DOSSIER (PROPERTY DETAIL) ─── */}
          {view === "dossier" && (
            <motion.div key="dossier" {...viewTransition} className="space-y-6">
              {/* Top Dossier Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                <button
                  type="button"
                  onClick={() => setView("residences")}
                  className="inline-flex items-center gap-1.5 text-[length:var(--text-label)] font-semibold text-muted-foreground transition-colors hover:text-foreground"
                >
                  <ArrowLeft size={14} aria-hidden="true" className="rtl:rotate-180" />
                  {c.backToResidences}
                </button>

                <div className="flex flex-wrap items-center gap-1.5">
                  {c.properties.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActivePropertyId(item.id);
                        setGalleryIndex(0);
                        setFloorKey("ground");
                      }}
                      className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                        item.id === activeProperty.id
                          ? "bg-secondary text-deep"
                          : "border border-border bg-muted/40 text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {item.title}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-7 lg:grid-cols-12">
                {/* Left: Interactive Photo Gallery */}
                <div className="space-y-3 lg:col-span-7">
                  <div className="relative overflow-hidden rounded-[var(--radius-card)] border border-border bg-deep">
                    <div className="relative aspect-[16/10.5] w-full">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeProperty.gallery[galleryIndex]?.id ?? activeProperty.id}
                          initial={reduce ? false : { opacity: 0, scale: 1.03 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={reduce ? undefined : { opacity: 0 }}
                          transition={{ duration: 0.4, ease }}
                          className="h-full w-full"
                        >
                          <Media
                            src={
                              activeProperty.gallery[galleryIndex]?.src ??
                              activeProperty.gallery[0].src
                            }
                            alt={
                              activeProperty.gallery[galleryIndex]?.alt ??
                              activeProperty.gallery[0].alt
                            }
                            className="h-full w-full object-cover"
                          />
                        </motion.div>
                      </AnimatePresence>

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-deep/85 to-transparent"
                      />

                      <div className="absolute inset-x-4 bottom-3.5 flex items-center justify-between gap-2 text-white">
                        <span className="rounded-full bg-deep/75 px-3 py-1 text-[11px] font-semibold text-white/90 backdrop-blur-md">
                          {activeProperty.gallery[galleryIndex]?.caption}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              setGalleryIndex(
                                (prev) =>
                                  (prev - 1 + activeProperty.gallery.length) %
                                  activeProperty.gallery.length,
                              )
                            }
                            aria-label="Previous photo"
                            className="grid size-8 place-items-center rounded-full border border-white/25 bg-deep/70 text-white backdrop-blur-md transition-colors hover:border-secondary hover:bg-secondary hover:text-deep"
                          >
                            <ArrowLeft size={13} aria-hidden="true" className="rtl:rotate-180" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setGalleryIndex(
                                (prev) => (prev + 1) % activeProperty.gallery.length,
                              )
                            }
                            aria-label="Next photo"
                            className="grid size-8 place-items-center rounded-full border border-white/25 bg-deep/70 text-white backdrop-blur-md transition-colors hover:border-secondary hover:bg-secondary hover:text-deep"
                          >
                            <ArrowRight size={13} aria-hidden="true" className="rtl:rotate-180" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Clickable Thumbnails */}
                  <div className="grid grid-cols-3 gap-2.5">
                    {activeProperty.gallery.map((photo, idx) => {
                      const active = idx === galleryIndex;
                      return (
                        <button
                          key={photo.id}
                          type="button"
                          onClick={() => setGalleryIndex(idx)}
                          className={`group relative overflow-hidden rounded-[var(--radius-image)] border text-start transition-all ${
                            active
                              ? "border-secondary ring-1 ring-secondary"
                              : "border-border opacity-75 hover:opacity-100"
                          }`}
                        >
                          <div className="aspect-[16/9] w-full overflow-hidden">
                            <Media
                              src={photo.src}
                              alt={photo.alt}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <span className="block truncate bg-card px-2.5 py-1.5 text-[11px] font-medium text-foreground">
                            {photo.caption}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Right: Specs, Floor Breakdown & Actions */}
                <div className="flex flex-col text-start lg:col-span-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-flex rounded-full bg-secondary/15 px-2.5 py-0.5 text-[11px] font-bold text-secondary">
                        {activeProperty.badge}
                      </span>
                      <h3 className="mt-2.5 text-[length:var(--text-h2)] font-bold text-foreground">
                        {activeProperty.title}
                      </h3>
                      <p className="mt-1 inline-flex items-center gap-1.5 text-[length:var(--text-small)] text-muted-foreground">
                        <MapPin size={14} aria-hidden="true" />
                        {activeProperty.location} · {activeProperty.plot}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleSave(activeProperty.id)}
                      aria-label={
                        savedIds.includes(activeProperty.id) ? c.savedLabel : c.saveLabel
                      }
                      className={`grid size-9 shrink-0 place-items-center rounded-full border transition-colors ${
                        savedIds.includes(activeProperty.id)
                          ? "border-secondary bg-secondary/15 text-secondary"
                          : "border-border bg-card text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <Heart
                        size={15}
                        className={
                          savedIds.includes(activeProperty.id)
                            ? "fill-secondary text-secondary"
                            : ""
                        }
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <p className="mt-4 text-[length:var(--text-h2)] font-bold tabular-nums text-secondary">
                    {activeProperty.price}
                  </p>

                  <p className="mt-3 text-[length:var(--text-small)] leading-[1.6] text-muted-foreground">
                    {activeProperty.description}
                  </p>

                  {/* 4-cell Specs Grid */}
                  <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-2">
                    <div className="rounded-[var(--radius-image)] border border-border bg-muted/35 p-3">
                      <p className="text-[11px] text-muted-foreground">{c.specLabels.beds}</p>
                      <p className="mt-0.5 flex items-center gap-1.5 text-[length:var(--text-small)] font-bold tabular-nums text-foreground">
                        <BedDouble size={14} className="text-secondary" aria-hidden="true" />
                        {activeProperty.beds}
                      </p>
                    </div>
                    <div className="rounded-[var(--radius-image)] border border-border bg-muted/35 p-3">
                      <p className="text-[11px] text-muted-foreground">{c.specLabels.baths}</p>
                      <p className="mt-0.5 flex items-center gap-1.5 text-[length:var(--text-small)] font-bold tabular-nums text-foreground">
                        <Bath size={14} className="text-secondary" aria-hidden="true" />
                        {activeProperty.baths}
                      </p>
                    </div>
                    <div className="rounded-[var(--radius-image)] border border-border bg-muted/35 p-3">
                      <p className="text-[11px] text-muted-foreground">{c.specLabels.area}</p>
                      <p className="mt-0.5 flex items-center gap-1.5 text-[length:var(--text-small)] font-bold tabular-nums text-foreground">
                        <Maximize2 size={13} className="text-secondary" aria-hidden="true" />
                        {activeProperty.area}
                      </p>
                    </div>
                    <div className="rounded-[var(--radius-image)] border border-border bg-muted/35 p-3">
                      <p className="text-[11px] text-muted-foreground">{c.specLabels.year}</p>
                      <p className="mt-0.5 flex items-center gap-1.5 text-[length:var(--text-small)] font-bold tabular-nums text-foreground">
                        <Building2 size={14} className="text-secondary" aria-hidden="true" />
                        {activeProperty.year}
                      </p>
                    </div>
                  </div>

                  {/* Interactive Floor Breakdown Tabs */}
                  <div className="mt-5 rounded-[var(--radius-image)] border border-border bg-card p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-secondary">
                        <Compass size={12} aria-hidden="true" />
                        {c.floorplanTitle}
                      </p>
                      <div className="inline-flex items-center gap-1 rounded-full bg-muted/60 p-0.5">
                        {activeProperty.floors.map((fl) => (
                          <button
                            key={fl.key}
                            type="button"
                            onClick={() => setFloorKey(fl.key)}
                            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                              fl.key === activeFloor.key
                                ? "bg-secondary text-deep"
                                : "text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            {fl.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`${activeProperty.id}-${activeFloor.key}`}
                        initial={reduce ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduce ? undefined : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.25, ease }}
                        className="mt-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-[length:var(--text-label)] font-semibold text-foreground">
                            {activeFloor.summary}
                          </p>
                          <span className="shrink-0 rounded-full bg-secondary/15 px-2 py-0.5 text-[11px] font-bold tabular-nums text-secondary">
                            {activeFloor.area}
                          </span>
                        </div>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {activeFloor.spaces.map((space) => (
                            <span
                              key={space}
                              className="rounded-full border border-border bg-muted/40 px-2.5 py-1 text-[11px] font-medium text-foreground/90"
                            >
                              {space}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Primary Action */}
                  <div className="mt-5 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => openPrivateOffice(activeProperty.id)}
                      className="btn-primary flex-1 justify-center"
                    >
                      <Calendar size={15} aria-hidden="true" />
                      {c.bookViewingCta}
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleSave(activeProperty.id)}
                      className="btn-secondary"
                    >
                      <Heart
                        size={14}
                        className={
                          savedIds.includes(activeProperty.id)
                            ? "fill-secondary text-secondary"
                            : ""
                        }
                        aria-hidden="true"
                      />
                      {savedIds.includes(activeProperty.id) ? c.savedLabel : c.saveLabel}
                    </button>
                  </div>
                </div>
              </div>

              {/* Amenities Strip */}
              <div className="border-t border-border pt-5">
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-secondary">
                  {c.amenitiesTitle}
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeProperty.amenities.map((amenity) => (
                    <span
                      key={amenity}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-[length:var(--text-label)] font-medium text-foreground"
                    >
                      <Check size={12} className="text-secondary" aria-hidden="true" />
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* ─── VIEW 4: PRIVATE OFFICE (BOOKING CONCIERGE) ─── */}
          {view === "office" && (
            <motion.div key="office" {...viewTransition} className="grid gap-7 lg:grid-cols-12">
              {/* Left Advisory Column */}
              <div className="space-y-5 text-start lg:col-span-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-secondary/35 bg-secondary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-secondary">
                    <ShieldCheck size={12} aria-hidden="true" />
                    {c.office.eyebrow}
                  </span>
                  <h3 className="mt-3 text-[length:var(--text-h2)] font-bold leading-[1.12] text-foreground">
                    {c.office.title}
                  </h3>
                  <p className="mt-2.5 text-[length:var(--text-small)] leading-[1.6] text-muted-foreground">
                    {c.office.desc}
                  </p>
                </div>

                {/* Selected Estate Summary Card */}
                <div className="overflow-hidden rounded-[var(--radius-card)] border border-border bg-card">
                  <div className="flex items-center gap-3.5 p-3">
                    <div className="size-16 shrink-0 overflow-hidden rounded-[var(--radius-image)] bg-muted">
                      <Media
                        src={bookingProperty.gallery[0].src}
                        alt={bookingProperty.gallery[0].alt}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[length:var(--text-small)] font-bold text-foreground">
                        {bookingProperty.title}
                      </p>
                      <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
                        {bookingProperty.location} · {bookingProperty.area}
                      </p>
                      <p className="mt-1 text-[length:var(--text-label)] font-bold tabular-nums text-secondary">
                        {bookingProperty.price}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Advisory Highlights */}
                <div className="space-y-3 border-t border-border pt-4">
                  {c.office.perks.map((perk) => (
                    <div key={perk.id} className="flex items-start gap-3">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-secondary/15 text-secondary">
                        <Check size={11} strokeWidth={3} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[length:var(--text-small)] font-semibold text-foreground">
                          {perk.title}
                        </p>
                        <p className="text-[11px] leading-[1.5] text-muted-foreground">
                          {perk.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-[var(--radius-image)] border border-border bg-muted/35 p-3.5 text-[11px] text-muted-foreground">
                  <p className="flex items-center gap-1.5 font-medium text-foreground">
                    <MapPin size={12} className="text-secondary" aria-hidden="true" />
                    {c.office.address}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5">
                    <Clock size={12} className="text-secondary" aria-hidden="true" />
                    {c.office.hours}
                  </p>
                </div>
              </div>

              {/* Right Booking Form / Confirmation */}
              <div className="lg:col-span-7">
                <div className="rounded-[var(--radius-card)] border border-border bg-card p-5 sm:p-6">
                  <AnimatePresence mode="wait">
                    {bookingSubmitted ? (
                      <motion.div
                        key="confirmed"
                        initial={reduce ? false : { opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={reduce ? undefined : { opacity: 0 }}
                        transition={{ duration: 0.3, ease }}
                        className="flex flex-col items-start py-4 text-start"
                      >
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary/15 px-3 py-1 text-[11px] font-bold text-secondary">
                          <Check size={12} strokeWidth={3} aria-hidden="true" />
                          {c.office.confirmedBadge}
                        </span>
                        <h4 className="mt-4 text-[length:var(--text-h2)] font-bold text-foreground">
                          {c.office.confirmedTitle}
                        </h4>
                        <p className="mt-2 max-w-[48ch] text-[length:var(--text-small)] leading-[1.6] text-muted-foreground">
                          {c.office.confirmedBody}
                        </p>

                        <div className="mt-5 grid w-full gap-3 rounded-[var(--radius-image)] border border-border bg-muted/40 p-4 sm:grid-cols-2">
                          <div>
                            <p className="text-[11px] text-muted-foreground">
                              {c.office.residenceLabel}
                            </p>
                            <p className="mt-0.5 text-[length:var(--text-small)] font-bold text-foreground">
                              {bookingProperty.title}
                            </p>
                          </div>
                          <div>
                            <p className="text-[11px] text-muted-foreground">
                              {c.office.tourTypeLabel}
                            </p>
                            <p className="mt-0.5 text-[length:var(--text-small)] font-bold text-foreground">
                              {tourMode === "in-person"
                                ? c.office.inPersonLabel
                                : c.office.videoLabel}
                            </p>
                          </div>
                          <div>
                            <p className="text-[11px] text-muted-foreground">
                              {c.office.dateLabel} · {c.office.timeLabel}
                            </p>
                            <p className="mt-0.5 text-[length:var(--text-small)] font-bold text-secondary">
                              {c.office.dates[selectedDateIdx]} · {c.office.times[selectedTimeIdx]}
                            </p>
                          </div>
                          <div>
                            <p className="text-[11px] text-muted-foreground">
                              {c.office.nameLabel}
                            </p>
                            <p className="mt-0.5 text-[length:var(--text-small)] font-bold text-foreground">
                              {guestName}
                            </p>
                          </div>
                        </div>

                        <div className="mt-5 flex flex-wrap gap-2.5">
                          <button
                            type="button"
                            onClick={() => setBookingSubmitted(false)}
                            className="btn-secondary"
                          >
                            {c.office.modifyLabel}
                          </button>
                          <button
                            type="button"
                            onClick={() => setView("residences")}
                            className="btn-primary"
                          >
                            {c.exploreCollectionCta}
                          </button>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.form
                        key="form"
                        onSubmit={handleBookingSubmit}
                        initial={reduce ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={reduce ? undefined : { opacity: 0 }}
                        transition={{ duration: 0.25, ease }}
                        className="space-y-4 text-start"
                      >
                        <h4 className="text-[length:var(--text-h3)] font-bold text-foreground">
                          {c.office.formTitle}
                        </h4>

                        {/* Residence Picker Pills */}
                        <div>
                          <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                            {c.office.residenceLabel}
                          </label>
                          <div className="grid gap-1.5 sm:grid-cols-2">
                            {c.properties.map((item) => {
                              const active = item.id === bookingPropertyId;
                              return (
                                <button
                                  key={item.id}
                                  type="button"
                                  onClick={() => setBookingPropertyId(item.id)}
                                  className={`flex items-center justify-between gap-2 rounded-[var(--radius-image)] border px-3 py-2 text-start text-[length:var(--text-label)] font-semibold transition-colors ${
                                    active
                                      ? "border-secondary bg-secondary/15 text-foreground"
                                      : "border-border bg-muted/30 text-muted-foreground hover:text-foreground"
                                  }`}
                                >
                                  <span className="truncate">{item.title}</span>
                                  {active && (
                                    <Check
                                      size={13}
                                      className="shrink-0 text-secondary"
                                      aria-hidden="true"
                                    />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Tour Format Toggle */}
                        <div>
                          <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                            {c.office.tourTypeLabel}
                          </label>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={() => setTourMode("in-person")}
                              className={`inline-flex items-center justify-center gap-2 rounded-[var(--radius-image)] border px-3 py-2 text-[length:var(--text-label)] font-semibold transition-colors ${
                                tourMode === "in-person"
                                  ? "border-secondary bg-secondary text-deep"
                                  : "border-border bg-muted/30 text-foreground hover:border-secondary/45"
                              }`}
                            >
                              <MapPin size={14} aria-hidden="true" />
                              {c.office.inPersonLabel}
                            </button>
                            <button
                              type="button"
                              onClick={() => setTourMode("video")}
                              className={`inline-flex items-center justify-center gap-2 rounded-[var(--radius-image)] border px-3 py-2 text-[length:var(--text-label)] font-semibold transition-colors ${
                                tourMode === "video"
                                  ? "border-secondary bg-secondary text-deep"
                                  : "border-border bg-muted/30 text-foreground hover:border-secondary/45"
                              }`}
                            >
                              <Video size={14} aria-hidden="true" />
                              {c.office.videoLabel}
                            </button>
                          </div>
                        </div>

                        {/* Date & Time Slots */}
                        <div className="grid gap-3 sm:grid-cols-2">
                          <div>
                            <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                              {c.office.dateLabel}
                            </label>
                            <div className="grid grid-cols-2 gap-1.5">
                              {c.office.dates.map((dateLabel, idx) => (
                                <button
                                  key={dateLabel}
                                  type="button"
                                  onClick={() => setSelectedDateIdx(idx)}
                                  className={`rounded-full border px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                                    selectedDateIdx === idx
                                      ? "border-secondary bg-secondary/15 text-secondary"
                                      : "border-border bg-muted/25 text-muted-foreground hover:text-foreground"
                                  }`}
                                >
                                  {dateLabel}
                                </button>
                              ))}
                            </div>
                          </div>
                          <div>
                            <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                              {c.office.timeLabel}
                            </label>
                            <div className="grid grid-cols-2 gap-1.5">
                              {c.office.times.map((timeLabel, idx) => (
                                <button
                                  key={timeLabel}
                                  type="button"
                                  onClick={() => setSelectedTimeIdx(idx)}
                                  className={`rounded-full border px-2.5 py-1.5 text-[11px] font-semibold tabular-nums transition-colors ${
                                    selectedTimeIdx === idx
                                      ? "border-secondary bg-secondary/15 text-secondary"
                                      : "border-border bg-muted/25 text-muted-foreground hover:text-foreground"
                                  }`}
                                >
                                  {timeLabel}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Guest Inputs */}
                        <div className="grid gap-3 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="re-demo-name"
                              className="mb-1 block text-[11px] font-semibold text-muted-foreground"
                            >
                              {c.office.nameLabel}
                            </label>
                            <input
                              id="re-demo-name"
                              type="text"
                              value={guestName}
                              onChange={(e) => {
                                setGuestName(e.target.value);
                                if (formError) setFormError(false);
                              }}
                              placeholder={c.office.namePlaceholder}
                              className="w-full rounded-[var(--radius-image)] border border-input bg-background px-3.5 py-2.5 text-[length:var(--text-small)] text-foreground placeholder:text-muted-foreground/70 focus:border-secondary focus:outline-none"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="re-demo-contact"
                              className="mb-1 block text-[11px] font-semibold text-muted-foreground"
                            >
                              {c.office.contactLabel}
                            </label>
                            <input
                              id="re-demo-contact"
                              type="text"
                              value={guestContact}
                              onChange={(e) => {
                                setGuestContact(e.target.value);
                                if (formError) setFormError(false);
                              }}
                              placeholder={c.office.contactPlaceholder}
                              className="w-full rounded-[var(--radius-image)] border border-input bg-background px-3.5 py-2.5 text-[length:var(--text-small)] text-foreground placeholder:text-muted-foreground/70 focus:border-secondary focus:outline-none"
                            />
                          </div>
                        </div>

                        {formError && (
                          <p className="text-[length:var(--text-label)] font-medium text-destructive">
                            {c.office.validationMsg}
                          </p>
                        )}

                        <button type="submit" className="btn-primary w-full justify-center">
                          <Calendar size={15} aria-hidden="true" />
                          {c.office.submitLabel}
                        </button>

                        <p className="text-center text-[11px] text-muted-foreground">
                          {c.office.sampleNote}
                        </p>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Editorial Footer Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-muted/30 px-5 py-3.5 text-[11px] text-muted-foreground sm:px-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-bold uppercase tracking-[0.12em] text-foreground">
            {c.brand}
          </span>
          <span aria-hidden="true">·</span>
          <span>{c.footerNote}</span>
        </div>
        <div className="flex items-center gap-3">
          {c.nav.slice(0, 3).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setView(item.id)}
              className={`font-semibold transition-colors ${
                view === item.id ? "text-secondary" : "hover:text-foreground"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

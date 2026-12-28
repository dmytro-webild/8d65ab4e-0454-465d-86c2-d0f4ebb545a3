import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, BedDouble, Bath, Calendar, Check, MapPin, Maximize2 } from "lucide-react";
import Media from "@/components/kit/Media";
import ButtonMagnetic from "@/components/buttons/ButtonMagnetic";
import { useKitMotion } from "@/components/kit/kitMotion";
import type { DemoLocale } from "./types";

type PropertyCategory = "all" | "villa" | "penthouse" | "coastal";

interface PropertyItem {
  id: string;
  category: Exclude<PropertyCategory, "all">;
  title: string;
  location: string;
  price: string;
  area: string;
  beds: number;
  baths: number;
  badge: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

const COPY: Record<
  DemoLocale,
  {
    brand: string;
    eyebrow: string;
    headline: string;
    subline: string;
    filters: { id: PropertyCategory; label: string }[];
    labels: {
      beds: string;
      baths: string;
      area: string;
      schedule: string;
      scheduled: string;
      viewAll: string;
      inquire: string;
      featuredLabel: string;
      stats: { value: string; label: string }[];
    };
    properties: PropertyItem[];
  }
> = {
  en: {
    brand: "Verdant Estates",
    eyebrow: "Private Residence Collection",
    headline: "Timeless residences sculpted for quiet luxury.",
    subline: "Curated villas, sky penthouses, and coastal retreats with private viewing concierge.",
    filters: [
      { id: "all", label: "All Residences" },
      { id: "villa", label: "Villas" },
      { id: "penthouse", label: "Penthouses" },
      { id: "coastal", label: "Coastal" },
    ],
    labels: {
      beds: "Beds",
      baths: "Baths",
      area: "Area",
      schedule: "Book Private Viewing",
      scheduled: "Viewing Request Saved",
      viewAll: "Explore Residences",
      inquire: "Request Dossier",
      featuredLabel: "Featured Estate",
      stats: [
        { value: "$420M+", label: "Private Portfolio" },
        { value: "18", label: "Signature Estates" },
        { value: "24h", label: "Concierge Response" },
      ],
    },
    properties: [
      {
        id: "cliff-villa",
        category: "villa",
        title: "The Canyon Villa",
        location: "Al Mouj Heights",
        price: "$3.4M",
        area: "680 m²",
        beds: 5,
        baths: 6,
        badge: "Exclusive",
        description: "Cantilevered limestone pavilion with infinity terrace and private courtyard pool.",
        imageSrc: "https://img.b2bpic.net/free-photo/luxurious-modern-villa-nestled-mountain-gorge_23-2152008244.jpg",
        imageAlt: "Modern luxury limestone villa nestled along a scenic mountain ridge",
      },
      {
        id: "sky-penthouse",
        category: "penthouse",
        title: "Horizon Sky Penthouse",
        location: "Marina Crown",
        price: "$2.85M",
        area: "440 m²",
        beds: 4,
        baths: 5,
        badge: "New Release",
        description: "Double-height glazing, private elevator foyer, and panoramic sunset wraparound terrace.",
        imageSrc: "photo://luxury modern penthouse living room panoramic windows sunset architecture",
        imageAlt: "Luxury penthouse living room with floor-to-ceiling windows at golden hour",
      },
      {
        id: "palm-retreat",
        category: "coastal",
        title: "Sands Retreat Residence",
        location: "Coral Cove",
        price: "$4.1M",
        area: "790 m²",
        beds: 6,
        baths: 7,
        badge: "Waterfront",
        description: "Direct shoreline access with serene shaded cabanas, palm gardens, and guest pavilion.",
        imageSrc: "https://img.b2bpic.net/free-photo/beautiful-tropical-beach-front-hotel-resort-with-swimming-pool-paradise-destination-vacations-ge_1258-150769.jpg",
        imageAlt: "Beachfront coastal residence with swimming pool and lush palm trees",
      },
    ],
  },
  ar: {
    brand: "فيردانت العقارية",
    eyebrow: "مجموعة المساكن الخاصة",
    headline: "مساكن خالدة صُممت للفخامة الهادئة.",
    subline: "فلل منتقاة وبنتهاوس بإطلالات بانورامية وملاذات ساحلية مع خدمة معاينة خاصة.",
    filters: [
      { id: "all", label: "الكل" },
      { id: "villa", label: "فلل" },
      { id: "penthouse", label: "بنتهاوس" },
      { id: "coastal", label: "ساحلية" },
    ],
    labels: {
      beds: "غرف",
      baths: "حمامات",
      area: "المساحة",
      schedule: "احجز معاينة خاصة",
      scheduled: "تم تسجيل طلب المعاينة",
      viewAll: "استعرض المساكن",
      inquire: "اطلب الملف الكامل",
      featuredLabel: "عقار مميز",
      stats: [
        { value: "$420M+", label: "محفظة خاصة" },
        { value: "18", label: "مسكن حصري" },
        { value: "24 س", label: "استجابة الكونسيرج" },
      ],
    },
    properties: [
      {
        id: "cliff-villa",
        category: "villa",
        title: "فيلا كانيون",
        location: "مرتفعات الموج",
        price: "$3.4M",
        area: "680 م²",
        beds: 5,
        baths: 6,
        badge: "حصري",
        description: "تصميم معماري من الحجر الجيري مع مسبح إنفينيتي وفناء داخلي خاص.",
        imageSrc: "https://img.b2bpic.net/free-photo/luxurious-modern-villa-nestled-mountain-gorge_23-2152008244.jpg",
        imageAlt: "فيلا حديثة فاخرة بين الجبال بتصميم معماري راقٍ",
      },
      {
        id: "sky-penthouse",
        category: "penthouse",
        title: "بنتهاوس هورايزون",
        location: "برج المارينا",
        price: "$2.85M",
        area: "440 م²",
        beds: 4,
        baths: 5,
        badge: "إصدار جديد",
        description: "واجهات زجاجية بارتفاع مزدوج ومصعد خاص وشرفة بانورامية على الغروب.",
        imageSrc: "photo://luxury modern penthouse living room panoramic windows sunset architecture",
        imageAlt: "غرفة معيشة بنتهاوس فاخرة بنوافذ بانورامية عند الغروب",
      },
      {
        id: "palm-retreat",
        category: "coastal",
        title: "ملاذ ساندز الساحلي",
        location: "خليج المرجان",
        price: "$4.1M",
        area: "790 م²",
        beds: 6,
        baths: 7,
        badge: "واجهة بحرية",
        description: "إطلالة مباشرة على الشاطئ مع حدائق نخيل وجناح ضيوف مستقل.",
        imageSrc: "https://img.b2bpic.net/free-photo/beautiful-tropical-beach-front-hotel-resort-with-swimming-pool-paradise-destination-vacations-ge_1258-150769.jpg",
        imageAlt: "مسكن ساحلي فاخر بمسبح وإطلالة مباشرة على البحر",
      },
    ],
  },
};

export default function RealEstateDemo({ locale }: { locale: DemoLocale }) {
  const c = COPY[locale];
  const reduce = useReducedMotion();
  const { ease, base } = useKitMotion();
  const [filter, setFilter] = useState<PropertyCategory>("all");
  const [selectedId, setSelectedId] = useState<string>(c.properties[0].id);
  const [bookedIds, setBookedIds] = useState<string[]>([]);

  const visibleProperties = filter === "all" ? c.properties : c.properties.filter((p) => p.category === filter);
  const active = visibleProperties.find((p) => p.id === selectedId) ?? visibleProperties[0];
  const isBooked = bookedIds.includes(active.id);

  const toggleBooking = (id: string) => {
    setBookedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <div className="bg-background text-foreground">
      {/* Mini Editorial Nav */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-deep/10 px-5 py-4 sm:px-8">
        <div className="flex items-center gap-2.5">
          <span className="grid size-7 place-items-center rounded-full bg-deep text-[11px] font-bold text-secondary">V</span>
          <span className="text-[length:var(--text-small)] font-bold tracking-[0.08em] uppercase text-deep">{c.brand}</span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {c.filters.map((item) => {
            const on = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setFilter(item.id);
                  const nextList = item.id === "all" ? c.properties : c.properties.filter((p) => p.category === item.id);
                  if (nextList[0] && !nextList.some((p) => p.id === selectedId)) {
                    setSelectedId(nextList[0].id);
                  }
                }}
                className={`relative rounded-full px-3.5 py-1.5 text-[length:var(--text-label)] font-semibold transition-colors ${
                  on ? "bg-deep text-primary-foreground" : "text-muted-foreground hover:bg-deep/5 hover:text-deep"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split Editorial Showcase with Arch Frame */}
      <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:items-center lg:gap-10">
        {/* Arched Window Property Image */}
        <div className="relative">
          <div className="relative mx-auto aspect-[4/4.2] w-full max-w-[32rem] overflow-hidden rounded-t-[999px] rounded-b-[var(--radius-card)] border border-deep/12 bg-muted shadow-[0_24px_48px_-24px_rgba(20,40,32,0.28)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={reduce ? false : { opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.98 }}
                transition={{ duration: base * 0.7, ease }}
                className="absolute inset-0"
              >
                <Media src={active.imageSrc} alt={active.imageAlt} className="size-full object-cover" />
              </motion.div>
            </AnimatePresence>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-deep/85 via-deep/30 to-transparent" />
            <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 text-primary-foreground">
              <div className="min-w-0 text-start">
                <span className="inline-flex rounded-full bg-secondary px-2.5 py-0.5 text-[length:var(--text-label)] font-semibold text-deep">
                  {active.badge}
                </span>
                <p className="mt-2 text-[length:var(--text-h3)] font-bold leading-tight">{active.title}</p>
                <p className="mt-1 inline-flex items-center gap-1 text-[length:var(--text-small)] text-primary-foreground/85">
                  <MapPin size={13} aria-hidden="true" />
                  {active.location}
                </p>
              </div>
              <p className="shrink-0 text-[length:var(--text-h3)] font-extrabold tabular-nums text-secondary">{active.price}</p>
            </div>
          </div>
        </div>

        {/* Editorial Details & Selector */}
        <div className="min-w-0 text-start">
          <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            {c.eyebrow}
          </p>
          <h3 className="mt-3 text-balance text-[length:var(--text-h2)] font-bold leading-[1.15] text-deep">
            {c.headline}
          </h3>
          <p className="mt-3 text-[length:var(--text-body)] leading-[1.6] text-muted-foreground">
            {c.subline}
          </p>

          {/* Active Property Specs */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`meta-${active.id}`}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease }}
              className="mt-6 rounded-[var(--radius-card)] border border-deep/10 bg-card p-5"
            >
              <p className="text-[length:var(--text-small)] leading-[1.55] text-foreground/85">{active.description}</p>
              <div className="mt-4 grid grid-cols-3 gap-3 border-t border-deep/10 pt-4">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-[length:var(--text-label)] text-muted-foreground">
                    <BedDouble size={14} aria-hidden="true" />
                    {c.labels.beds}
                  </p>
                  <p className="mt-1 text-[length:var(--text-body-lg)] font-bold tabular-nums text-deep">{active.beds}</p>
                </div>
                <div>
                  <p className="inline-flex items-center gap-1.5 text-[length:var(--text-label)] text-muted-foreground">
                    <Bath size={14} aria-hidden="true" />
                    {c.labels.baths}
                  </p>
                  <p className="mt-1 text-[length:var(--text-body-lg)] font-bold tabular-nums text-deep">{active.baths}</p>
                </div>
                <div>
                  <p className="inline-flex items-center gap-1.5 text-[length:var(--text-label)] text-muted-foreground">
                    <Maximize2 size={14} aria-hidden="true" />
                    {c.labels.area}
                  </p>
                  <p className="mt-1 text-[length:var(--text-body-lg)] font-bold tabular-nums text-deep">{active.area}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Actions */}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <ButtonMagnetic
              onClick={() => toggleBooking(active.id)}
              className={isBooked ? "btn-secondary" : "btn-primary"}
            >
              {isBooked ? <Check size={15} aria-hidden="true" /> : <Calendar size={15} aria-hidden="true" />}
              <span>{isBooked ? c.labels.scheduled : c.labels.schedule}</span>
            </ButtonMagnetic>
            <ButtonMagnetic href="#contact" className="btn-secondary">
              <span>{c.labels.inquire}</span>
              <ArrowUpRight size={15} aria-hidden="true" className="rtl:-scale-x-100" />
            </ButtonMagnetic>
          </div>

          {/* Stats Row */}
          <div className="mt-7 grid grid-cols-3 gap-4 border-t border-deep/10 pt-5">
            {c.labels.stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-[length:var(--text-h3)] font-extrabold tabular-nums text-deep">{stat.value}</p>
                <p className="mt-0.5 text-[length:var(--text-label)] text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Residence Switcher Strip */}
      <div className="grid gap-3 border-t border-deep/10 bg-muted/45 p-5 sm:grid-cols-3 sm:px-8">
        {visibleProperties.map((item) => {
          const selected = item.id === active.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`group flex items-center gap-3 rounded-[var(--radius)] border p-2.5 text-start transition-all duration-300 ${
                selected
                  ? "border-deep bg-card shadow-[0_12px_26px_-14px_rgba(20,40,32,0.22)]"
                  : "border-deep/8 bg-card/70 hover:border-deep/25 hover:bg-card"
              }`}
            >
              <div className="relative size-14 shrink-0 overflow-hidden rounded-[calc(var(--radius)-4px)] bg-muted">
                <Media src={item.imageSrc} alt={item.imageAlt} className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[length:var(--text-small)] font-bold text-deep">{item.title}</p>
                <p className="truncate text-[length:var(--text-label)] text-muted-foreground">{item.location}</p>
                <p className="mt-0.5 text-[length:var(--text-label)] font-semibold tabular-nums text-deep/85">{item.price}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Car,
  Coffee,
  Headphones,
  type LucideIcon,
} from "lucide-react";
import MutedAccentTitle from "@/components/kit/MutedAccentTitle";
import { useKitMotion } from "@/components/kit/kitMotion";
import ButtonMagnetic from "@/components/buttons/ButtonMagnetic";
import Media from "@/components/kit/Media";
import RealEstateDemo from "./demos/RealEstateDemo";
import CafeDemo from "./demos/CafeDemo";
import AutomotiveDemo from "./demos/AutomotiveDemo";
import ElectronicsStoreDemo from "./demos/ElectronicsStoreDemo";
import type { DemoId, DemoLocale, DemoMeta } from "./demos/types";

type InteractiveDemosSectionProps = {
  locale: DemoLocale;
  label: string;
  title: string;
  mutedTitle: string;
  description: string;
  button: { text: string; href: string };
  className?: string;
};

const DEMO_ICONS: Record<DemoId, LucideIcon> = {
  "real-estate": Building2,
  cafe: Coffee,
  automotive: Car,
  electronics: Headphones,
};

const COPY: Record<
  DemoLocale,
  {
    liveBadge: string;
    prevLabel: string;
    nextLabel: string;
    openDemo: string;
    activeLabel: string;
    includedHeading: string;
    includedSub: string;
    demos: DemoMeta[];
  }
> = {
  en: {
    liveBadge: "Interactive Preview",
    prevLabel: "Previous demo",
    nextLabel: "Next demo",
    openDemo: "Load Demo",
    activeLabel: "Viewing Now",
    includedHeading: "All four demos, built right in.",
    includedSub: "Select any industry showcase below to load it directly in the interactive stage above.",
    demos: [
      {
        id: "real-estate",
        number: "01",
        label: "Real Estate",
        brandName: "Verdant Estates",
        category: "Luxury Property Showcase",
        summary: "Full multi-view luxury template with arched hero spotlight, filterable residences, interactive dossiers, shortlist saving, and private viewing booking.",
        routePath: "rbusiness.digital / demos / real-estate",
        coverSrc: "https://img.b2bpic.net/free-photo/luxurious-modern-villa-nestled-mountain-gorge_23-2152008244.jpg",
        coverAlt: "Luxury hillside villa preview for real estate demo",
        highlights: ["Multi-view nav", "Estate dossier", "Private viewing"],
      },
      {
        id: "cafe",
        number: "02",
        label: "Café & Drinks",
        brandName: "Kora Fizz",
        category: "3D Can & Online Shop",
        summary: "Playful botanical drinks storefront with vivid calm flavour themes, a 3D spinning can that transforms with every flavour, café bar menu, and full online shop cart.",
        routePath: "rbusiness.digital / demos / cafe",
        coverSrc: "https://img.b2bpic.net/free-photo/ice-coffee_1339-3420.jpg",
        coverAlt: "Ice coffee",
        highlights: ["3D flavour can", "Vivid calm UI", "Online shop"],
      },
      {
        id: "automotive",
        number: "03",
        label: "Automotive",
        brandName: "Veloce Atelier",
        category: "3D Studio & Model Comparison",
        summary: "Studio-lit 3D sports cars with live wind-tunnel aero streamlines, metallic & carbon paint finishes, performance numbers, and head-to-head comparison.",
        routePath: "rbusiness.digital / demos / automotive",
        coverSrc: "https://img.b2bpic.net/free-photo/silver-sport-coupe-driving-highway_114579-4002.jpg",
        coverAlt: "A silver sport coupe driving in the highway.",
        highlights: ["Studio 3D cars", "Aero tunnel", "Model compare"],
      },
      {
        id: "electronics",
        number: "04",
        label: "Electronics Store",
        brandName: "Vektor Audio",
        category: "3D Audio & Tech Storefront",
        summary: "Dark studio-lit audio and tech storefront featuring 3D headphones that turn as you scroll, five live anodised finishes, full specs, catalog, and a dedicated buy configurator.",
        routePath: "rbusiness.digital / demos / electronics",
        coverSrc: "photo://matte black luxury over ear wireless headphones on dark studio pedestal",
        coverAlt: "Matte black luxury wireless over-ear headphones on dark studio pedestal",
        highlights: ["3D scroll turn", "Colour options", "Buy section"],
      },
    ],
  },
  ar: {
    liveBadge: "معاينة تفاعلية",
    prevLabel: "النموذج السابق",
    nextLabel: "النموذج التالي",
    openDemo: "عرض النموذج",
    activeLabel: "يُعرض الآن",
    includedHeading: "أربعة نماذج مدمجة بالكامل.",
    includedSub: "اختر أي قطاع أدناه لتشغيله مباشرة داخل نافذة المعاينة التفاعلية أعلاه.",
    demos: [
      {
        id: "real-estate",
        number: "01",
        label: "العقارات الفاخرة",
        brandName: "فيردانت العقارية",
        category: "عرض مشاريع وعقارات",
        summary: "قالب عقاري فاخر متعدد الصفحات مع واجهة مقوسة وفلاتر وترتيب وملفات عقارية تفاعلية وحفظ المفضلة وحجز معاينة خاصة.",
        routePath: "rbusiness.digital / demos / real-estate",
        coverSrc: "https://img.b2bpic.net/free-photo/luxurious-modern-villa-nestled-mountain-gorge_23-2152008244.jpg",
        coverAlt: "معاينة فيلا فاخرة لنموذج العقارات",
        highlights: ["تصفح متعدد", "ملف العقار", "حجز معاينة"],
      },
      {
        id: "cafe",
        number: "02",
        label: "المقاهي والمشروبات",
        brandName: "كورا فيز",
        category: "عبوة 3D ومتجر إلكتروني",
        summary: "متجر مشروبات نباتية مرح بألوان هادئة وزاهية مع عبوة ثلاثية الأبعاد تتغير مع كل نكهة وقائمة مقهى وسلة تسوق إلكترونية متكاملة.",
        routePath: "rbusiness.digital / demos / cafe",
        coverSrc: "https://img.b2bpic.net/free-photo/high-angle-fresh-frappe-arrangement-black-cloth_23-2148623250.jpg",
        coverAlt: "High angle fresh frappe arrangement on black cloth",
        highlights: ["عبوة 3D متغيرة", "ألوان هادئة", "متجر إلكتروني"],
      },
      {
        id: "automotive",
        number: "03",
        label: "السيارات الرياضية",
        brandName: "فيلوتشي أتيليه",
        category: "استوديو 3D ومقارنة الطرازات",
        summary: "سيارات رياضية ثلاثية الأبعاد بإضاءة استوديو مع نفق هواء حي وألوان معدنية وكربون وأرقام أداء ومقارنة مباشرة بين الطرازين.",
        routePath: "rbusiness.digital / demos / automotive",
        coverSrc: "https://img.b2bpic.net/free-photo/closeup-shot-exterior-details-modern-black-car_181624-25346.jpg",
        coverAlt: "Closeup shot of the exterior details of a modern black car",
        highlights: ["سيارات 3D استوديو", "نفق الهواء", "مقارنة الطرازات"],
      },
      {
        id: "electronics",
        number: "04",
        label: "متجر الإلكترونيات",
        brandName: "فيكتور أوديو",
        category: "متجر صوتيات وتقنية 3D",
        summary: "متجر داكن فاخر لأجهزة الصوت والتقنية يضم سماعة ثلاثية الأبعاد تدور مع التمرير وخمسة ألوان مؤكسدة ومواصفات كاملة ومتجراً وقسم شراء مخصص.",
        routePath: "rbusiness.digital / demos / electronics",
        coverSrc: "photo://matte black luxury over ear wireless headphones on dark studio pedestal",
        coverAlt: "سماعات رأس لاسلكية فاخرة باللون الأسود المطفي في إضاءة استوديو داكنة",
        highlights: ["دوران 3D بالتمرير", "خيارات الألوان", "قسم الشراء"],
      },
    ],
  },
};

export default function InteractiveDemosSection({
  locale,
  label,
  title,
  mutedTitle,
  description,
  button,
  className = "",
}: InteractiveDemosSectionProps) {
  const c = COPY[locale];
  const reduce = useReducedMotion();
  const { ease, base } = useKitMotion();
  const [activeId, setActiveId] = useState<DemoId>("electronics");
  const stageRef = useRef<HTMLDivElement>(null);

  const activeIndex = c.demos.findIndex((d) => d.id === activeId);
  const activeDemo = c.demos[activeIndex >= 0 ? activeIndex : 0];

  const selectDemo = (id: DemoId, scrollToStage = false) => {
    setActiveId(id);
    if (scrollToStage && stageRef.current) {
      stageRef.current.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    }
  };

  const stepDemo = (delta: number) => {
    const next = (activeIndex + delta + c.demos.length) % c.demos.length;
    setActiveId(c.demos[next].id);
  };

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -8% 0px" },
    transition: { duration: base, ease, delay },
  });

  return (
    <section aria-label={label || title} className={`py-[var(--section-space)] text-foreground ${className}`}>
      <div className="mx-auto w-[var(--container)]">
        {/* Section Header */}
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end lg:gap-12">
          <div className="min-w-0">
            {label && (
              <motion.div
                {...rise(0)}
                className="liquid-glass inline-flex items-center rounded-full px-3.5 py-1.5 text-[length:var(--text-small)] font-semibold text-secondary"
              >
                <p>{label}</p>
              </motion.div>
            )}
            <MutedAccentTitle
              text={title}
              muted={mutedTitle}
              as="h2"
              className="mt-5 max-w-[18ch] text-[length:var(--text-h1)]"
            />
          </div>
          <div className="min-w-0">
            {description && (
              <motion.p
                {...rise(0.12)}
                className="text-balance text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground"
              >
                {description}
              </motion.p>
            )}
            {button && (
              <motion.div {...rise(0.18)} className="mt-6">
                <ButtonMagnetic href={button.href} className="btn-primary">
                  {button.text}
                  <ArrowRight size={14} aria-hidden="true" className="rtl:rotate-180" />
                </ButtonMagnetic>
              </motion.div>
            )}
          </div>
        </div>

        {/* 4-Demo Interactive Tab Bar */}
        <motion.div
          {...rise(0.16)}
          className="mt-[clamp(2rem,4vw,3.25rem)] flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:snap-none lg:grid-cols-4 lg:overflow-visible lg:pb-0"
          role="tablist"
          aria-label={label}
        >
          {c.demos.map((demo) => {
            const Icon = DEMO_ICONS[demo.id];
            const isActive = demo.id === activeId;
            return (
              <button
                key={demo.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => selectDemo(demo.id)}
                className={`group relative w-[76%] min-w-0 shrink-0 snap-start overflow-hidden rounded-[var(--radius-card)] border p-4 text-start transition-colors duration-300 sm:w-[46%] lg:w-auto ${
                  isActive
                    ? "border-secondary/60 bg-muted text-foreground shadow-[0_20px_44px_-22px_rgba(0,0,0,0.75)]"
                    : "border-border bg-card text-foreground hover:border-secondary/30"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-demo-tab-indicator"
                    aria-hidden="true"
                    className="absolute inset-x-4 bottom-0 h-[3px] rounded-t-full bg-secondary"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`grid size-9 place-items-center rounded-xl transition-colors ${
                      isActive ? "bg-secondary text-deep" : "bg-muted text-secondary group-hover:bg-secondary/20"
                    }`}
                  >
                    <Icon size={17} aria-hidden="true" />
                  </span>
                  <span
                    className={`text-[length:var(--text-label)] font-bold tabular-nums ${
                      isActive ? "text-secondary" : "text-muted-foreground"
                    }`}
                  >
                    {demo.number}
                  </span>
                </div>
                <p
                  className={`mt-3.5 text-[length:var(--text-body)] font-bold leading-snug ${
                    isActive ? "text-foreground" : "text-foreground/85"
                  }`}
                >
                  {demo.label}
                </p>
                <p className="mt-0.5 truncate text-[length:var(--text-label)] text-muted-foreground">
                  {demo.category}
                </p>
              </button>
            );
          })}
        </motion.div>

        {/* Live Integrated Preview Stage */}
        <motion.div
          ref={stageRef}
          {...rise(0.22)}
          className="mt-5 overflow-clip rounded-[calc(var(--radius-card)+0.25rem)] border border-border bg-card shadow-[0_32px_70px_-34px_rgba(0,0,0,0.8)]"
        >
          {/* Internal Browser Chrome Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/60 px-4 py-3 sm:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-foreground/20" />
                <span className="size-2.5 rounded-full bg-foreground/20" />
                <span className="size-2.5 rounded-full bg-secondary" />
              </div>
              <div className="min-w-0 truncate rounded-full border border-border bg-card px-3.5 py-1 text-[length:var(--text-label)] font-medium text-muted-foreground" dir="ltr">
                {activeDemo.routePath}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="hidden items-center gap-1.5 rounded-full bg-secondary/15 px-3 py-1 text-[length:var(--text-label)] font-semibold text-secondary sm:inline-flex">
                <span className="size-2 rounded-full bg-secondary animate-pulse" aria-hidden="true" />
                {c.liveBadge}
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => stepDemo(-1)}
                  aria-label={c.prevLabel}
                  className="grid size-8 place-items-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-secondary hover:bg-secondary hover:text-deep"
                >
                  <ArrowLeft size={14} aria-hidden="true" className="rtl:rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={() => stepDemo(1)}
                  aria-label={c.nextLabel}
                  className="grid size-8 place-items-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-secondary hover:bg-secondary hover:text-deep"
                >
                  <ArrowRight size={14} aria-hidden="true" className="rtl:rotate-180" />
                </button>
              </div>
            </div>
          </div>

          {/* Mounted Demo Canvas */}
          <div className="relative overflow-clip">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeId}-${locale}`}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.38, ease }}
              >
                {activeId === "real-estate" && <RealEstateDemo locale={locale} />}
                {activeId === "cafe" && <CafeDemo locale={locale} />}
                {activeId === "automotive" && <AutomotiveDemo locale={locale} />}
                {activeId === "electronics" && <ElectronicsStoreDemo locale={locale} />}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* All 4 Included Demos Overview Grid */}
        <div className="mt-10">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div className="text-start">
              <h3 className="text-[length:var(--text-h3)] font-bold text-foreground">{c.includedHeading}</h3>
              <p className="mt-1 text-[length:var(--text-small)] text-muted-foreground">{c.includedSub}</p>
            </div>
          </div>

          <div className="grid gap-[var(--gap)] sm:grid-cols-2 lg:grid-cols-4">
            {c.demos.map((demo) => {
              const isActive = demo.id === activeId;
              const Icon = DEMO_ICONS[demo.id];
              return (
                <button
                  key={`card-${demo.id}`}
                  type="button"
                  onClick={() => selectDemo(demo.id, true)}
                  className={`kit-card group flex h-full flex-col overflow-hidden text-start transition-all duration-300 hover:-translate-y-1 ${
                    isActive ? "ring-2 ring-secondary border-secondary" : "hover:border-secondary/35"
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                    <Media
                      src={demo.coverSrc}
                      alt={demo.coverAlt}
                      className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deep/75 via-transparent to-transparent" />
                    <span
                      className={`absolute start-3 top-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                        isActive ? "bg-secondary text-deep" : "bg-deep/85 text-foreground backdrop-blur-sm"
                      }`}
                    >
                      <Icon size={12} aria-hidden="true" />
                      {demo.number}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <p className="text-[length:var(--text-body)] font-bold text-foreground">{demo.brandName}</p>
                    <p className="text-[length:var(--text-label)] font-semibold text-muted-foreground">{demo.label}</p>
                    <p className="mt-2 line-clamp-2 text-[length:var(--text-small)] leading-[1.5] text-foreground/75">
                      {demo.summary}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {demo.highlights.map((chip) => (
                        <span key={chip} className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-semibold text-secondary/90">
                          {chip}
                        </span>
                      ))}
                    </div>
                    <div className="mt-auto pt-4">
                      <span
                        className={`inline-flex items-center gap-1.5 text-[length:var(--text-label)] font-bold transition-colors ${
                          isActive ? "text-secondary" : "text-muted-foreground group-hover:text-secondary"
                        }`}
                      >
                        <span>{isActive ? c.activeLabel : c.openDemo}</span>
                        <ArrowRight size={13} aria-hidden="true" className="rtl:rotate-180" />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

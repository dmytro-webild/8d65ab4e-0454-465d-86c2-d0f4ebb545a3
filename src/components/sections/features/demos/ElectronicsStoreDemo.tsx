import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Check,
  Headphones as HeadphonesIcon,
  Minus,
  Package,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import Media from "@/components/kit/Media";
import { useKitMotion } from "@/components/kit/kitMotion";
import ElectronicsHeadphones3D from "./ElectronicsHeadphones3D";
import {
  CATALOG_ITEMS,
  EDITIONS,
  ELECTRONICS_COPY,
  FLAGSHIP_FINISHES,
  SCROLL_CHAPTERS,
  SPEC_GROUPS,
  type CatalogCategory,
  type EditionId,
  type ElectronicsView,
  type FinishOption,
} from "./electronicsData";
import type { DemoLocale } from "./types";

interface BagEntry {
  key: string;
  name: string;
  variant: string;
  price: number;
  qty: number;
  swatch: string;
}

const SPEC_CURVE_PATH =
  "M 16 112 C 48 106, 86 98, 128 102 C 172 106, 210 116, 260 118 C 310 120, 355 110, 404 102 C 452 94, 492 86, 524 94 C 556 102, 586 118, 620 128";

const FLAT_REF_PATH = "M 16 118 L 620 118";

const ISOLATION_BARS = [
  { key: "isoLow", db: -44, pct: 88 },
  { key: "isoMid", db: -48, pct: 96 },
  { key: "isoHigh", db: -39, pct: 78 },
] as const;

function isLightHex(hex: string): boolean {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return 0.299 * r + 0.587 * g + 0.114 * b > 160;
}

export default function ElectronicsStoreDemo({ locale }: { locale: DemoLocale }) {
  const c = ELECTRONICS_COPY[locale];
  const reduce = useReducedMotion() ?? false;
  const { ease } = useKitMotion();

  const [view, setView] = useState<ElectronicsView>("showcase");
  const [finishId, setFinishId] = useState<string>(FLAGSHIP_FINISHES[0].id);
  const [editionId, setEditionId] = useState<EditionId>("standard");
  const [includeCare, setIncludeCare] = useState<boolean>(false);
  const [qty, setQty] = useState<number>(1);
  const [catalogFilter, setCatalogFilter] = useState<CatalogCategory>("all");
  const [selectedSwatches, setSelectedSwatches] = useState<Record<string, string>>({});
  const [bag, setBag] = useState<BagEntry[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [promoInput, setPromoInput] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState(false);
  const [orderRef, setOrderRef] = useState<string | null>(null);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [buyToast, setBuyToast] = useState(false);
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [scrollUiPct, setScrollUiPct] = useState(0);

  const demoRootRef = useRef<HTMLDivElement>(null);
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const buySectionRef = useRef<HTMLDivElement>(null);
  const chapterRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollProgressRef = useRef<number>(0);

  const finish: FinishOption = useMemo(
    () => FLAGSHIP_FINISHES.find((f) => f.id === finishId) ?? FLAGSHIP_FINISHES[0],
    [finishId],
  );

  const edition = useMemo(
    () => EDITIONS.find((e) => e.id === editionId) ?? EDITIONS[0],
    [editionId],
  );

  const unitPrice = edition.price + (includeCare ? c.buySection.carePrice : 0);
  const configTotal = unitPrice * qty;

  const filteredCatalog = useMemo(
    () =>
      catalogFilter === "all"
        ? CATALOG_ITEMS
        : CATALOG_ITEMS.filter((item) => item.category === catalogFilter),
    [catalogFilter],
  );

  const bagCount = useMemo(() => bag.reduce((sum, item) => sum + item.qty, 0), [bag]);
  const subtotal = useMemo(() => bag.reduce((sum, item) => sum + item.price * item.qty, 0), [bag]);
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const total = Math.max(0, subtotal - discount);

  // Drive the 3D headphone rotation continuously from outer scroll position across the showcase track
  useEffect(() => {
    if (view !== "showcase") return;
    let rafId = 0;

    const updateProgress = () => {
      const track = scrollTrackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const scrollable = Math.max(rect.height - vh * 0.65, 1);
      const traveled = vh * 0.28 - rect.top;
      const clamped = Math.max(0, Math.min(1, traveled / scrollable));
      scrollProgressRef.current = clamped;

      const idx = Math.min(
        SCROLL_CHAPTERS.length - 1,
        Math.floor(clamped * SCROLL_CHAPTERS.length),
      );
      setActiveChapterIdx((prev) => (prev === idx ? prev : idx));
      setScrollUiPct((prev) => (Math.abs(prev - clamped) > 0.01 ? clamped : prev));
    };

    const onScroll = () => {
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [view]);

  const jumpToChapter = (idx: number) => {
    const el = chapterRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    }
    const target = idx / Math.max(SCROLL_CHAPTERS.length - 1, 1);
    scrollProgressRef.current = target;
    setActiveChapterIdx(idx);
    setScrollUiPct(target);
  };

  const jumpToBuy = () => {
    if (view !== "showcase") {
      setView("buy");
      requestAnimationFrame(() => {
        demoRootRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      });
      return;
    }
    buySectionRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  const switchView = (next: ElectronicsView) => {
    setView(next);
    if (next === "showcase") {
      scrollProgressRef.current = 0;
      setActiveChapterIdx(0);
      setScrollUiPct(0);
    }
    requestAnimationFrame(() => {
      if (demoRootRef.current && demoRootRef.current.getBoundingClientRect().top < 80) {
        demoRootRef.current.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      }
    });
  };

  const addEntryToBag = (entry: Omit<BagEntry, "qty">, addQty = 1) => {
    setOrderRef(null);
    setBag((prev) => {
      const existing = prev.find((i) => i.key === entry.key);
      if (existing) {
        return prev.map((i) => (i.key === entry.key ? { ...i, qty: i.qty + addQty } : i));
      }
      return [...prev, { ...entry, qty: addQty }];
    });
  };

  const handleAddFlagship = (openDrawer = false) => {
    const careSuffix = includeCare ? " + VektorCare+" : "";
    addEntryToBag(
      {
        key: `vk1-${finish.id}-${edition.id}-${includeCare ? "care" : "base"}`,
        name: edition.name[locale],
        variant: `${finish.name[locale]}${careSuffix}`,
        price: unitPrice,
        swatch: finish.shellHex,
      },
      qty,
    );
    setBuyToast(true);
    window.setTimeout(() => setBuyToast(false), 2000);
    if (openDrawer) setBagOpen(true);
  };

  const handleAddCatalogItem = (itemId: string) => {
    const item = CATALOG_ITEMS.find((p) => p.id === itemId);
    if (!item) return;
    const chosenSwatch = selectedSwatches[item.id] ?? item.swatches[0];
    addEntryToBag({
      key: `cat-${item.id}-${chosenSwatch}`,
      name: item.name[locale],
      variant: item.spec[locale],
      price: item.price,
      swatch: chosenSwatch,
    });
    setJustAddedId(item.id);
    window.setTimeout(() => setJustAddedId((prev) => (prev === item.id ? null : prev)), 1500);
  };

  const updateBagQty = (key: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0),
    );
  };

  const applyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (code === "VEKTOR10") {
      setPromoApplied(true);
      setPromoError(false);
    } else {
      setPromoApplied(false);
      setPromoError(true);
    }
  };

  const completeDemoOrder = () => {
    const code = `VK-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderRef(code);
    setBag([]);
    setPromoApplied(false);
    setPromoInput("");
  };

  const formatPrice = (amount: number) => `$${amount.toLocaleString("en-US")}`;

  // Reusable dedicated Buy Configurator rendered in Showcase & Buy tab
  const renderBuySection = () => (
    <div
      ref={buySectionRef}
      id="vektor-buy-section"
      className="relative scroll-mt-24 border-t border-white/[0.08] bg-[#080a0c] px-5 py-14 sm:px-8 lg:px-10 lg:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${finish.accentHex}55 50%, transparent 100%)`,
        }}
      />

      <div className="mx-auto max-w-[1100px]">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="text-start">
            <p
              className="text-[11px] font-semibold uppercase tracking-[0.22em]"
              style={{ color: finish.accentHex }}
            >
              {c.buySection.eyebrow}
            </p>
            <h3 className="mt-2.5 text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.03em] text-[#f5f6f8]">
              {c.buySection.title}
            </h3>
            <p className="mt-2 max-w-[46ch] text-[14px] leading-relaxed text-[#9ca3af]">
              {c.buySection.sub}
            </p>
          </div>
          <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-white/[0.1] bg-white/[0.04] px-3.5 py-1.5 text-[12px] font-medium text-[#d1d5db] sm:self-auto">
            <span className="size-2 rounded-full bg-[#4ade80]" aria-hidden="true" />
            <span>{c.buySection.inStock}</span>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-start">
          {/* Left: Selected Finish Studio Summary */}
          <div className="overflow-hidden rounded-[22px] border border-white/[0.09] bg-[#0c0e12]">
            <div className="relative aspect-[4/3] overflow-hidden bg-[#050608]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-all duration-700"
                style={{
                  background: `radial-gradient(circle at 50% 45%, ${finish.glowRgba} 0%, rgba(8,10,14,0.35) 50%, #050608 100%)`,
                }}
              />
              <Media
                src="https://img.b2bpic.net/free-photo/elevated-view-black-headphone-desk-white-background_23-2148061600.jpg" alt="An elevated view of black headphone on desk over white background"
                alt={`Vektor One in ${finish.name[locale]}`}
                className="relative z-[1] size-full object-cover opacity-80 mix-blend-lighten"
              />
              <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-[#0c0e12] via-transparent to-transparent" />

              {/* Selected finish chip overlay */}
              <div className="absolute start-4 top-4 z-[3] inline-flex items-center gap-2.5 rounded-full border border-white/[0.12] bg-black/60 px-3.5 py-1.5 backdrop-blur-md">
                <span
                  className="size-3 rounded-full ring-1 ring-white/40"
                  style={{ backgroundColor: finish.shellHex }}
                />
                <span className="text-[12px] font-semibold text-[#f5f6f8]">{finish.name[locale]}</span>
              </div>
              <div className="absolute end-4 top-4 z-[3] rounded-full border border-white/[0.1] bg-black/60 px-3 py-1.5 font-mono text-[11px] font-medium text-[#9ca3af] backdrop-blur-md" dir="ltr">
                {finish.sku}
              </div>
            </div>

            <div className="p-6">
              <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
                <div>
                  <p className="text-[17px] font-bold text-[#f5f6f8]">{edition.name[locale]}</p>
                  <p className="mt-1 text-[13px] text-[#9ca3af]">{finish.finishType[locale]} · {finish.name[locale]}</p>
                </div>
                <p className="text-[22px] font-bold tabular-nums text-[#f5f6f8]">{formatPrice(unitPrice)}</p>
              </div>

              {/* Material pairing preview */}
              <div className="mt-5 flex items-center gap-3">
                <div className="flex -space-x-1.5 rtl:space-x-reverse">
                  <span className="size-6 rounded-full border border-[#0c0e12] ring-1 ring-white/25" style={{ backgroundColor: finish.shellHex }} />
                  <span className="size-6 rounded-full border border-[#0c0e12] ring-1 ring-white/25" style={{ backgroundColor: finish.cushionHex }} />
                  <span className="size-6 rounded-full border border-[#0c0e12] ring-1 ring-white/25" style={{ backgroundColor: finish.bandHex }} />
                </div>
                <p className="text-[12px] leading-snug text-[#9ca3af]">{finish.description[locale]}</p>
              </div>

              {/* Included items */}
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {edition.includes[locale].map((inc) => (
                  <li key={inc} className="flex items-center gap-2 text-[12px] text-[#d1d5db]">
                    <Package size={13} className="shrink-0 text-[#9ca3af]" aria-hidden="true" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Interactive Purchase Configurator */}
          <div className="flex flex-col gap-6 rounded-[22px] border border-white/[0.09] bg-[#0c0e12] p-6 sm:p-7">
            {/* 1. Finish Picker */}
            <div>
              <div className="flex items-center justify-between gap-2">
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#9ca3af]">
                  {c.buySection.finishLabel}
                </p>
                <span className="text-[13px] font-semibold text-[#f5f6f8]">{finish.name[locale]}</span>
              </div>
              <div className="mt-3.5 grid grid-cols-3 gap-2 sm:grid-cols-5 sm:gap-2.5">
                {FLAGSHIP_FINISHES.map((opt) => {
                  const active = opt.id === finishId;
                  const lightSwatch = isLightHex(opt.shellHex);
                  return (
                    <button
                      key={`buy-finish-${opt.id}`}
                      type="button"
                      onClick={() => setFinishId(opt.id)}
                      aria-label={opt.name[locale]}
                      aria-pressed={active}
                      className={`group flex flex-col items-center gap-1.5 rounded-2xl border p-2 transition-all sm:gap-2 sm:p-3 ${
                        active
                          ? "border-white/50 bg-white/[0.08]"
                          : "border-white/[0.08] bg-white/[0.02] hover:border-white/25"
                      }`}
                    >
                      <span
                        className="relative grid size-7 place-items-center rounded-full shadow-inner ring-1 ring-white/20 transition-transform group-hover:scale-105 sm:size-8"
                        style={{ backgroundColor: opt.shellHex }}
                      >
                        {active && (
                          <Check
                            size={14}
                            className={lightSwatch ? "text-[#07080a]" : "text-white drop-shadow"}
                            aria-hidden="true"
                          />
                        )}
                      </span>
                      <span className={`truncate max-w-full text-[11px] font-medium ${active ? "text-[#f5f6f8]" : "text-[#9ca3af]"}`}>
                        {opt.name[locale].split(" ")[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Edition Selector */}
            <div className="border-t border-white/[0.08] pt-5">
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#9ca3af]">
                {c.buySection.editionLabel}
              </p>
              <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
                {EDITIONS.map((ed) => {
                  const active = ed.id === editionId;
                  return (
                    <button
                      key={ed.id}
                      type="button"
                      onClick={() => setEditionId(ed.id)}
                      aria-pressed={active}
                      className={`flex flex-col items-start rounded-2xl border p-4 text-start transition-all ${
                        active
                          ? "border-white/50 bg-white/[0.08]"
                          : "border-white/[0.08] bg-white/[0.02] hover:border-white/25"
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span className="text-[14px] font-bold text-[#f5f6f8]">{ed.name[locale]}</span>
                        <span className="text-[14px] font-bold tabular-nums text-[#f5f6f8]">
                          {formatPrice(ed.price)}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[12px] leading-relaxed text-[#9ca3af]">{ed.desc[locale]}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Protection Plan */}
            <div className="border-t border-white/[0.08] pt-5">
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#9ca3af]">
                {c.buySection.careLabel}
              </p>
              <button
                type="button"
                onClick={() => setIncludeCare((prev) => !prev)}
                aria-pressed={includeCare}
                className={`mt-3.5 flex w-full items-start justify-between gap-4 rounded-2xl border p-4 text-start transition-all ${
                  includeCare
                    ? "border-white/50 bg-white/[0.08]"
                    : "border-white/[0.08] bg-white/[0.02] hover:border-white/25"
                }`}
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 grid size-8 shrink-0 place-items-center rounded-xl transition-colors ${
                      includeCare ? "bg-[#f5f6f8] text-[#07080a]" : "bg-white/[0.06] text-[#9ca3af]"
                    }`}
                  >
                    <ShieldCheck size={16} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[14px] font-semibold text-[#f5f6f8]">{c.buySection.careName}</p>
                    <p className="mt-1 text-[12px] leading-relaxed text-[#9ca3af]">{c.buySection.careDesc}</p>
                  </div>
                </div>
                <span className="shrink-0 text-[13px] font-bold tabular-nums text-[#f5f6f8]">
                  +{formatPrice(c.buySection.carePrice)}
                </span>
              </button>
            </div>

            {/* Qty + Price + CTAs */}
            <div className="border-t border-white/[0.08] pt-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-[13px] font-medium text-[#9ca3af]">{c.buySection.qtyLabel}</span>
                  <div className="inline-flex items-center rounded-full border border-white/[0.12] bg-white/[0.03] p-1">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="grid size-8 place-items-center rounded-full text-[#d1d5db] transition-colors hover:bg-white/[0.1] hover:text-white"
                    >
                      <Minus size={14} aria-hidden="true" />
                    </button>
                    <span className="min-w-[2.2rem] text-center text-[14px] font-bold tabular-nums text-[#f5f6f8]">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.min(8, q + 1))}
                      aria-label="Increase quantity"
                      className="grid size-8 place-items-center rounded-full text-[#d1d5db] transition-colors hover:bg-white/[0.1] hover:text-white"
                    >
                      <Plus size={14} aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="text-end">
                  <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#9ca3af]">
                    {c.buySection.totalLabel}
                  </p>
                  <p className="text-[26px] font-bold leading-none tabular-nums text-[#f5f6f8]">
                    {formatPrice(configTotal)}
                  </p>
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => handleAddFlagship(false)}
                  className="inline-flex min-h-[3.1rem] items-center justify-center gap-2 rounded-full border border-white/[0.18] bg-white/[0.05] px-5 text-[14px] font-semibold text-[#f5f6f8] transition-colors hover:bg-white/[0.12]"
                >
                  {buyToast ? <Check size={16} aria-hidden="true" /> : <ShoppingBag size={16} aria-hidden="true" />}
                  <span>{buyToast ? c.buySection.addedToast : c.buySection.addToBag}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleAddFlagship(true)}
                  className="inline-flex min-h-[3.1rem] items-center justify-center gap-2 rounded-full bg-[#f5f6f8] px-5 text-[14px] font-bold text-[#07080a] transition-all hover:bg-white"
                >
                  <span>{c.buySection.buyNow}</span>
                  <ArrowRight size={15} className="rtl:rotate-180" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#9ca3af]">
                <span className="inline-flex items-center gap-1.5">
                  <Truck size={13} aria-hidden="true" />
                  {c.buySection.shippingFree}
                </span>
                <span>{c.buySection.returnsNote}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div
      ref={demoRootRef}
      className="relative bg-[#060708] text-[#f5f6f8] [color-scheme:dark]"
    >
      {/* Frosted Studio Top Navigation */}
      <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#060708]/88 px-4 py-3 backdrop-blur-xl sm:px-7">
        <button
          type="button"
          onClick={() => switchView("showcase")}
          className="inline-flex items-center gap-2.5 text-start"
        >
          <span
            className="grid size-8 place-items-center rounded-lg border border-white/[0.14] bg-white/[0.06]"
            style={{ boxShadow: `0 0 20px -6px ${finish.accentHex}` }}
          >
            <HeadphonesIcon size={15} style={{ color: finish.accentHex }} aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[13px] font-extrabold tracking-[0.2em] text-[#f5f6f8]">
              {c.brand}
            </span>
            <span className="mt-1 text-[9px] font-semibold tracking-[0.26em] text-[#9ca3af]">
              {c.brandSub}
            </span>
          </span>
        </button>

        <nav className="flex items-center gap-1 rounded-full border border-white/[0.09] bg-white/[0.03] p-1" aria-label="Vektor store navigation">
          {(["showcase", "specs", "catalog", "buy"] as ElectronicsView[]).map((tab) => {
            const active = view === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => switchView(tab)}
                className={`relative rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                  active ? "text-[#07080a]" : "text-[#9ca3af] hover:text-[#f5f6f8]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="vektor-demo-nav-pill"
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-[#f5f6f8]"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative z-10">{c.nav[tab]}</span>
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setBagOpen(true)}
          className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.05] px-3.5 py-1.5 text-[12px] font-semibold text-[#f5f6f8] transition-colors hover:border-white/30 hover:bg-white/[0.1]"
        >
          <ShoppingBag size={14} aria-hidden="true" />
          <span className="hidden sm:inline">{c.bag}</span>
          <span
            className="grid min-w-[1.25rem] place-items-center rounded-full px-1 text-[11px] font-bold tabular-nums text-[#07080a]"
            style={{ backgroundColor: bagCount > 0 ? finish.accentHex : "#d1d5db" }}
          >
            {bagCount}
          </span>
        </button>
      </header>

      <AnimatePresence mode="wait">
        {view === "showcase" && (
          <motion.div
            key="view-showcase"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.3, ease }}
          >
            {/* Scroll-driven 3D Product Showcase */}
            <div ref={scrollTrackRef} className="relative px-4 pt-6 sm:px-8 lg:px-10">
              <div className="mx-auto grid max-w-[1180px] gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-start lg:gap-12">
                {/* Sticky 3D Studio Viewport (desktop two-column layout only) */}
                <div className="lg:sticky lg:top-20">
                  <div className="relative overflow-hidden rounded-[26px] border border-white/[0.09] bg-[#090b0f] shadow-[0_32px_90px_-30px_rgba(0,0,0,0.95)]">
                    {/* Top metadata strip inside 3D stage */}
                    <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between px-5 pt-4">
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-black/50 px-3 py-1 text-[11px] font-semibold text-[#e5e7eb] backdrop-blur-md">
                        <span
                          className="size-2 rounded-full"
                          style={{ backgroundColor: finish.accentHex }}
                          aria-hidden="true"
                        />
                        <span>{SCROLL_CHAPTERS[activeChapterIdx].index} / 0{SCROLL_CHAPTERS.length}</span>
                      </span>
                      <span className="rounded-full border border-white/[0.08] bg-black/45 px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-[#9ca3af] backdrop-blur-md" dir="ltr">
                        {finish.sku}
                      </span>
                    </div>

                    {/* 3D Canvas */}
                    <div className="relative h-[300px] w-full sm:h-[380px] lg:h-[490px]">
                      <ElectronicsHeadphones3D
                        finish={finish}
                        scrollProgressRef={scrollProgressRef}
                        reducedMotion={reduce}
                        fallbackAlt={`Vektor One headphones in ${finish.name[locale]}`}
                      />
                    </div>

                    {/* Bottom Finish Selector & Scroll Progress Bar */}
                    <div className="relative z-10 border-t border-white/[0.07] bg-[#090b0f]/85 px-4 py-3.5 backdrop-blur-md sm:px-5">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <div className="flex items-center gap-1.5">
                            {FLAGSHIP_FINISHES.map((opt) => {
                              const active = opt.id === finishId;
                              return (
                                <button
                                  key={`stage-swatch-${opt.id}`}
                                  type="button"
                                  onClick={() => setFinishId(opt.id)}
                                  aria-label={opt.name[locale]}
                                  aria-pressed={active}
                                  className={`grid size-6 place-items-center rounded-full border transition-all ${
                                    active
                                      ? "scale-110 border-white ring-2 ring-white/25"
                                      : "border-white/20 opacity-75 hover:opacity-100"
                                  }`}
                                  style={{ backgroundColor: opt.shellHex }}
                                />
                              );
                            })}
                          </div>
                          <span className="text-[12px] font-semibold text-[#f5f6f8]">
                            {finish.name[locale]}
                          </span>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <span className="hidden text-[11px] font-medium text-[#9ca3af] sm:inline">
                            {c.scrollHint}
                          </span>
                          <div className="h-1 w-16 overflow-hidden rounded-full bg-white/[0.12]">
                            <div
                              className="h-full rounded-full transition-[width] duration-150"
                              style={{
                                width: `${Math.max(12, Math.round(scrollUiPct * 100))}%`,
                                backgroundColor: finish.accentHex,
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Quick chapter angle dots under stage on desktop */}
                  <div className="mt-3 hidden items-center justify-center gap-2 lg:flex">
                    {SCROLL_CHAPTERS.map((ch, idx) => {
                      const active = idx === activeChapterIdx;
                      return (
                        <button
                          key={`dot-${ch.id}`}
                          type="button"
                          onClick={() => jumpToChapter(idx)}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors ${
                            active
                              ? "border-white/30 bg-white/[0.1] text-[#f5f6f8]"
                              : "border-white/[0.06] bg-transparent text-[#9ca3af] hover:border-white/20 hover:text-[#e5e7eb]"
                          }`}
                        >
                          <span className="font-mono text-[10px]">{ch.index}</span>
                          <span>{ch.eyebrow[locale].split("·")[0].trim()}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Scrolling Editorial Product Chapters */}
                <div className="flex flex-col gap-6 pb-10 lg:gap-20 lg:py-8">
                  {SCROLL_CHAPTERS.map((chapter, idx) => {
                    const isFirst = idx === 0;
                    const active = idx === activeChapterIdx;
                    return (
                      <div
                        key={chapter.id}
                        ref={(el) => {
                          chapterRefs.current[idx] = el;
                        }}
                        className={`rounded-[22px] border p-6 text-start transition-colors duration-500 sm:p-7 ${
                          active
                            ? "border-white/[0.18] bg-white/[0.045]"
                            : "border-white/[0.07] bg-white/[0.02]"
                        } ${isFirst ? "lg:mt-4" : ""}`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span
                            className="font-mono text-[11px] font-bold"
                            style={{ color: finish.accentHex }}
                          >
                            {chapter.index}
                          </span>
                          <span className="h-px w-6 bg-white/15" aria-hidden="true" />
                          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9ca3af]">
                            {chapter.eyebrow[locale]}
                          </p>
                        </div>

                        {isFirst ? (
                          <h2 className="mt-4 text-[clamp(2rem,3.6vw,3rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-[#f5f6f8]">
                            {chapter.title[locale]}
                          </h2>
                        ) : (
                          <h3 className="mt-4 text-[clamp(1.45rem,2.4vw,2rem)] font-bold leading-[1.15] tracking-[-0.025em] text-[#f5f6f8]">
                            {chapter.title[locale]}
                          </h3>
                        )}

                        <p className="mt-3.5 text-[14.5px] leading-[1.68] text-[#9ca3af]">
                          {chapter.body[locale]}
                        </p>

                        {/* Precision metric strip */}
                        <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/[0.08] pt-5">
                          {chapter.metrics.map((metric) => (
                            <div key={metric.value} className="min-w-0">
                              <p className="text-[15px] font-bold tabular-nums text-[#f5f6f8] sm:text-[17px]">
                                {metric.value}
                              </p>
                              <p className="mt-0.5 truncate text-[11px] text-[#9ca3af]">
                                {metric.label[locale]}
                              </p>
                            </div>
                          ))}
                        </div>

                        {isFirst && (
                          <div className="mt-7 flex flex-wrap items-center gap-3">
                            <button
                              type="button"
                              onClick={jumpToBuy}
                              className="inline-flex min-h-[2.9rem] items-center gap-2 rounded-full bg-[#f5f6f8] px-5 text-[13.5px] font-bold text-[#07080a] transition-colors hover:bg-white"
                            >
                              <span>{c.buyFlagship}</span>
                              <span className="font-mono text-[12px] opacity-70">{formatPrice(549)}</span>
                              <ArrowRight size={14} className="rtl:rotate-180" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              onClick={() => switchView("specs")}
                              className="inline-flex min-h-[2.9rem] items-center gap-2 rounded-full border border-white/[0.16] bg-white/[0.04] px-5 text-[13.5px] font-semibold text-[#f5f6f8] transition-colors hover:bg-white/[0.1]"
                            >
                              {c.exploreSpecs}
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Interactive Finish Showcase Band */}
            <div className="border-t border-white/[0.08] bg-[#07090b] px-5 py-12 sm:px-8 lg:px-10">
              <div className="mx-auto max-w-[1100px]">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div className="text-start">
                    <h3 className="text-[clamp(1.35rem,2.2vw,1.75rem)] font-bold tracking-[-0.02em] text-[#f5f6f8]">
                      {c.colourHeading}
                    </h3>
                    <p className="mt-1 text-[13.5px] text-[#9ca3af]">{c.colourSub}</p>
                  </div>
                  <p className="text-[12px] text-[#9ca3af]">
                    {c.swatchSelect}: <span className="font-semibold text-[#f5f6f8]">{finish.name[locale]}</span>
                  </p>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                  {FLAGSHIP_FINISHES.map((opt) => {
                    const active = opt.id === finishId;
                    return (
                      <button
                        key={`band-${opt.id}`}
                        type="button"
                        onClick={() => setFinishId(opt.id)}
                        aria-pressed={active}
                        className={`flex flex-col rounded-2xl border p-4 text-start transition-all ${
                          active
                            ? "border-white/45 bg-white/[0.08]"
                            : "border-white/[0.08] bg-white/[0.02] hover:border-white/25"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="size-8 rounded-full ring-1 ring-white/25"
                            style={{ backgroundColor: opt.shellHex }}
                          />
                          {active && (
                            <span className="grid size-5 place-items-center rounded-full bg-[#f5f6f8] text-[#07080a]">
                              <Check size={12} aria-hidden="true" />
                            </span>
                          )}
                        </div>
                        <p className="mt-3.5 text-[14px] font-bold text-[#f5f6f8]">{opt.name[locale]}</p>
                        <p className="mt-0.5 text-[11px] text-[#9ca3af]">{opt.finishType[locale]}</p>
                        <div className="mt-3 flex items-center gap-1.5">
                          <span className="size-2.5 rounded-full ring-1 ring-white/20" style={{ backgroundColor: opt.shellHex }} />
                          <span className="size-2.5 rounded-full ring-1 ring-white/20" style={{ backgroundColor: opt.cushionHex }} />
                          <span className="size-2.5 rounded-full ring-1 ring-white/20" style={{ backgroundColor: opt.bandHex }} />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Dedicated Buy Section */}
            {renderBuySection()}
          </motion.div>
        )}

        {view === "specs" && (
          <motion.div
            key="view-specs"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.32, ease }}
            className="px-5 py-12 sm:px-8 lg:px-10 lg:py-16"
          >
            <div className="mx-auto max-w-[1100px]">
              <div className="max-w-[44rem] text-start">
                <p
                  className="text-[11px] font-semibold uppercase tracking-[0.22em]"
                  style={{ color: finish.accentHex }}
                >
                  {c.specs.eyebrow}
                </p>
                <h3 className="mt-2.5 text-[clamp(1.75rem,3vw,2.6rem)] font-bold tracking-[-0.03em] text-[#f5f6f8]">
                  {c.specs.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#9ca3af]">{c.specs.sub}</p>
              </div>

              {/* Acoustic Graph + ANC Spectrum */}
              <div className="mt-10 grid gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
                <div className="rounded-[22px] border border-white/[0.09] bg-[#0b0d11] p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-[15px] font-bold text-[#f5f6f8]">{c.specs.chartTitle}</p>
                      <p className="text-[12px] text-[#9ca3af]">{c.specs.chartSub}</p>
                    </div>
                    <div className="flex items-center gap-4 text-[11px] font-medium text-[#9ca3af]">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-0.5 w-4 rounded-full" style={{ backgroundColor: finish.accentHex }} />
                        {c.specs.curveLabel}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-0.5 w-4 border-t border-dashed border-white/40" />
                        {c.specs.flatLabel}
                      </span>
                    </div>
                  </div>
                  <div className="mt-5 overflow-hidden rounded-xl border border-white/[0.06] bg-[#07080a] p-3">
                    <svg viewBox="0 0 640 190" className="h-auto w-full" aria-label={c.specs.chartTitle}>
                      {[40, 80, 120, 160].map((y) => (
                        <line key={y} x1="16" y1={y} x2="620" y2={y} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                      ))}
                      {[16, 166, 316, 466, 620].map((x) => (
                        <line key={x} x1={x} y1="20" x2={x} y2="165" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                      ))}
                      <path d={FLAT_REF_PATH} fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" strokeDasharray="5 5" />
                      <path d={SPEC_CURVE_PATH} fill="none" stroke={finish.accentHex} strokeWidth="2.8" strokeLinecap="round" />
                      <g fill="#9ca3af" fontSize="10" fontFamily="monospace">
                        <text x="16" y="182">20 Hz</text>
                        <text x="150" y="182">150 Hz</text>
                        <text x="302" y="182">1 kHz</text>
                        <text x="450" y="182">6 kHz</text>
                        <text x="582" y="182">20 kHz</text>
                      </g>
                    </svg>
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-[22px] border border-white/[0.09] bg-[#0b0d11] p-6">
                  <div>
                    <p className="text-[15px] font-bold text-[#f5f6f8]">{c.specs.isoTitle}</p>
                    <div className="mt-6 flex flex-col gap-5">
                      {ISOLATION_BARS.map((bar) => (
                        <div key={bar.key}>
                          <div className="flex items-center justify-between text-[12px]">
                            <span className="text-[#d1d5db]">{c.specs[bar.key]}</span>
                            <span className="font-mono font-bold text-[#f5f6f8]">{bar.db} dB</span>
                          </div>
                          <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/[0.08]">
                            <div
                              className="h-full rounded-full transition-all duration-700"
                              style={{ width: `${bar.pct}%`, backgroundColor: finish.accentHex }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => switchView("buy")}
                    className="mt-8 inline-flex min-h-[2.9rem] w-full items-center justify-center gap-2 rounded-full bg-[#f5f6f8] text-[13.5px] font-bold text-[#07080a] transition-colors hover:bg-white"
                  >
                    <span>{c.buyFlagship}</span>
                    <ArrowRight size={14} className="rtl:rotate-180" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Spec Tables */}
              <div className="mt-6 grid gap-5 md:grid-cols-3">
                {SPEC_GROUPS.map((group) => (
                  <div
                    key={group.title.en}
                    className="rounded-[22px] border border-white/[0.09] bg-[#0b0d11] p-6 text-start"
                  >
                    <h4 className="border-b border-white/[0.08] pb-3.5 text-[14px] font-bold text-[#f5f6f8]">
                      {group.title[locale]}
                    </h4>
                    <dl className="mt-4 flex flex-col gap-4">
                      {group.rows.map((row) => (
                        <div key={row.label.en}>
                          <dt className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#9ca3af]">
                            {row.label[locale]}
                          </dt>
                          <dd className="mt-1 text-[13.5px] font-semibold text-[#e5e7eb]">
                            {row.value[locale]}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {view === "catalog" && (
          <motion.div
            key="view-catalog"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.32, ease }}
            className="px-5 py-12 sm:px-8 lg:px-10 lg:py-16"
          >
            <div className="mx-auto max-w-[1100px]">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div className="text-start">
                  <p
                    className="text-[11px] font-semibold uppercase tracking-[0.22em]"
                    style={{ color: finish.accentHex }}
                  >
                    {c.catalog.eyebrow}
                  </p>
                  <h3 className="mt-2.5 text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.03em] text-[#f5f6f8]">
                    {c.catalog.title}
                  </h3>
                  <p className="mt-2 text-[14px] text-[#9ca3af]">{c.catalog.sub}</p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {(["all", "headphones", "speakers", "earbuds", "accessories"] as CatalogCategory[]).map((cat) => {
                    const active = catalogFilter === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCatalogFilter(cat)}
                        className={`rounded-full border px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                          active
                            ? "border-[#f5f6f8] bg-[#f5f6f8] text-[#07080a]"
                            : "border-white/[0.1] bg-white/[0.03] text-[#9ca3af] hover:border-white/25 hover:text-[#f5f6f8]"
                        }`}
                      >
                        {c.catalog.filters[cat]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredCatalog.map((item) => {
                  const chosen = selectedSwatches[item.id] ?? item.swatches[0];
                  const added = justAddedId === item.id;
                  return (
                    <article
                      key={item.id}
                      className="group flex flex-col overflow-hidden rounded-[22px] border border-white/[0.09] bg-[#0b0d11] transition-colors hover:border-white/25"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden bg-[#050608]">
                        <Media
                          src={item.imageSrc}
                          alt={item.imageAlt[locale]}
                          className="size-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                        />
                        {item.badge && (
                          <span className="absolute start-3.5 top-3.5 rounded-full border border-white/[0.15] bg-black/60 px-2.5 py-1 text-[10.5px] font-semibold text-[#f5f6f8] backdrop-blur-md">
                            {item.badge[locale]}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col p-5 text-start">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-[16px] font-bold text-[#f5f6f8]">{item.name[locale]}</h4>
                          <div className="text-end">
                            <p className="text-[15px] font-bold tabular-nums text-[#f5f6f8]">
                              {formatPrice(item.price)}
                            </p>
                            {item.compareAt && (
                              <p className="text-[11px] tabular-nums text-[#9ca3af] line-through">
                                {formatPrice(item.compareAt)}
                              </p>
                            )}
                          </div>
                        </div>

                        <p className="mt-1.5 text-[13px] text-[#9ca3af]">{item.tagline[locale]}</p>
                        <p className="mt-2 font-mono text-[11px] text-[#d1d5db]/75">{item.spec[locale]}</p>

                        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                          <div className="flex items-center gap-1.5">
                            {item.swatches.map((hex) => (
                              <button
                                key={`${item.id}-${hex}`}
                                type="button"
                                onClick={() =>
                                  setSelectedSwatches((prev) => ({ ...prev, [item.id]: hex }))
                                }
                                aria-label={`Select colour ${hex}`}
                                className={`size-4.5 rounded-full border transition-transform ${
                                  chosen === hex ? "scale-110 border-white ring-2 ring-white/25" : "border-white/20"
                                }`}
                                style={{ backgroundColor: hex }}
                              />
                            ))}
                          </div>
                          <button
                            type="button"
                            onClick={() => handleAddCatalogItem(item.id)}
                            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[12px] font-bold transition-colors ${
                              added
                                ? "bg-[#4ade80] text-[#052e16]"
                                : "bg-[#f5f6f8] text-[#07080a] hover:bg-white"
                            }`}
                          >
                            {added ? <Check size={13} aria-hidden="true" /> : <Plus size={13} aria-hidden="true" />}
                            <span>{added ? c.catalog.addedBtn : c.catalog.addBtn}</span>
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        {view === "buy" && (
          <motion.div
            key="view-buy"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.32, ease }}
          >
            {renderBuySection()}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle footer note inside demo */}
      <footer className="border-t border-white/[0.06] bg-[#050607] px-5 py-4 text-center">
        <p className="text-[11px] text-[#6b7280]">{c.sampleNote}</p>
      </footer>

      {/* Live Bag & Demo Checkout Drawer */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {bagOpen && (
              <div className="fixed inset-0 z-[120] flex justify-end [color-scheme:dark]">
                <motion.button
                  type="button"
                  aria-label="Close bag"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setBagOpen(false)}
                  className="absolute inset-0 bg-black/70 backdrop-blur-sm"
                />
                <motion.aside
                  initial={reduce ? false : { x: locale === "ar" ? "-100%" : "100%" }}
                  animate={{ x: 0 }}
                  exit={reduce ? undefined : { x: locale === "ar" ? "-100%" : "100%" }}
                  transition={{ duration: 0.32, ease }}
                  dir={locale === "ar" ? "rtl" : "ltr"}
                  className="relative flex h-full w-full max-w-[420px] flex-col border-s border-white/[0.1] bg-[#0a0c10] text-[#f5f6f8] shadow-2xl"
                >
                  <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-5">
                    <div className="flex items-center gap-2.5">
                      <ShoppingBag size={18} style={{ color: finish.accentHex }} aria-hidden="true" />
                      <h3 className="text-[16px] font-bold">{c.drawer.title}</h3>
                      <span className="rounded-full bg-white/[0.08] px-2 py-0.5 text-[11px] font-bold tabular-nums">
                        {bagCount}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setBagOpen(false)}
                      aria-label="Close"
                      className="grid size-8 place-items-center rounded-full border border-white/[0.1] text-[#9ca3af] hover:bg-white/[0.08] hover:text-white"
                    >
                      <X size={15} aria-hidden="true" />
                    </button>
                  </div>

                  <div className="flex-1 overflow-y-auto px-6 py-5">
                    {orderRef ? (
                      <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                        <span className="grid size-14 place-items-center rounded-full bg-[#4ade80]/15 text-[#4ade80]">
                          <Sparkles size={24} aria-hidden="true" />
                        </span>
                        <h4 className="mt-5 text-[20px] font-bold text-[#f5f6f8]">
                          {c.drawer.confirmedTitle}
                        </h4>
                        <p className="mt-2 max-w-[30ch] text-[13.5px] leading-relaxed text-[#9ca3af]">
                          {c.drawer.confirmedBody}
                        </p>
                        <div className="mt-5 rounded-full border border-white/[0.1] bg-white/[0.04] px-4 py-1.5 font-mono text-[12px] text-[#e5e7eb]">
                          {c.drawer.orderIdLabel}: {orderRef}
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setOrderRef(null);
                            setBagOpen(false);
                          }}
                          className="mt-7 inline-flex min-h-[2.85rem] items-center rounded-full bg-[#f5f6f8] px-6 text-[13px] font-bold text-[#07080a] hover:bg-white"
                        >
                          {c.drawer.continueShopping}
                        </button>
                      </div>
                    ) : bag.length === 0 ? (
                      <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                        <span className="grid size-12 place-items-center rounded-full border border-white/[0.1] bg-white/[0.03] text-[#6b7280]">
                          <ShoppingBag size={20} aria-hidden="true" />
                        </span>
                        <p className="mt-4 text-[15px] font-semibold text-[#f5f6f8]">{c.drawer.emptyTitle}</p>
                        <p className="mt-1.5 max-w-[26ch] text-[13px] text-[#9ca3af]">{c.drawer.emptySub}</p>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-3.5">
                        {bag.map((entry) => (
                          <div
                            key={entry.key}
                            className="flex items-start gap-3.5 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-3.5"
                          >
                            <span
                              className="mt-1 size-9 shrink-0 rounded-xl ring-1 ring-white/20"
                              style={{ backgroundColor: entry.swatch }}
                            />
                            <div className="min-w-0 flex-1">
                              <div className="flex items-start justify-between gap-2">
                                <p className="truncate text-[14px] font-bold text-[#f5f6f8]">{entry.name}</p>
                                <p className="text-[13.5px] font-bold tabular-nums text-[#f5f6f8]">
                                  {formatPrice(entry.price * entry.qty)}
                                </p>
                              </div>
                              <p className="mt-0.5 text-[12px] text-[#9ca3af]">{entry.variant}</p>
                              <div className="mt-3 flex items-center justify-between">
                                <div className="inline-flex items-center rounded-full border border-white/[0.1] bg-black/40 p-0.5">
                                  <button
                                    type="button"
                                    onClick={() => updateBagQty(entry.key, -1)}
                                    aria-label="Decrease"
                                    className="grid size-6 place-items-center rounded-full text-[#d1d5db] hover:bg-white/10"
                                  >
                                    <Minus size={12} aria-hidden="true" />
                                  </button>
                                  <span className="min-w-[1.6rem] text-center text-[12px] font-bold tabular-nums">
                                    {entry.qty}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => updateBagQty(entry.key, 1)}
                                    aria-label="Increase"
                                    className="grid size-6 place-items-center rounded-full text-[#d1d5db] hover:bg-white/10"
                                  >
                                    <Plus size={12} aria-hidden="true" />
                                  </button>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => updateBagQty(entry.key, -entry.qty)}
                                  aria-label={c.drawer.remove}
                                  className="inline-flex items-center gap-1 text-[11px] text-[#9ca3af] hover:text-red-400"
                                >
                                  <Trash2 size={12} aria-hidden="true" />
                                  <span>{c.drawer.remove}</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {!orderRef && bag.length > 0 && (
                    <div className="border-t border-white/[0.08] bg-[#07090c] px-6 py-5">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={promoInput}
                          onChange={(e) => {
                            setPromoInput(e.target.value);
                            setPromoError(false);
                          }}
                          placeholder={c.drawer.promoPlaceholder}
                          className="min-w-0 flex-1 rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-2 text-[12px] text-[#f5f6f8] placeholder:text-[#6b7280] focus:border-white/35 focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={applyPromo}
                          className="rounded-full border border-white/[0.15] bg-white/[0.08] px-4 py-2 text-[12px] font-semibold text-[#f5f6f8] hover:bg-white/[0.14]"
                        >
                          {c.drawer.apply}
                        </button>
                      </div>
                      {promoApplied && (
                        <p className="mt-2 text-[11px] font-medium text-[#4ade80]">{c.drawer.promoApplied}</p>
                      )}
                      {promoError && (
                        <p className="mt-2 text-[11px] font-medium text-amber-300">{c.drawer.promoInvalid}</p>
                      )}

                      <dl className="mt-4 flex flex-col gap-2 text-[13px]">
                        <div className="flex justify-between text-[#9ca3af]">
                          <dt>{c.drawer.subtotal}</dt>
                          <dd className="tabular-nums text-[#e5e7eb]">{formatPrice(subtotal)}</dd>
                        </div>
                        {discount > 0 && (
                          <div className="flex justify-between text-[#4ade80]">
                            <dt>{c.drawer.discount}</dt>
                            <dd className="tabular-nums">-{formatPrice(discount)}</dd>
                          </div>
                        )}
                        <div className="flex justify-between text-[#9ca3af]">
                          <dt>{c.drawer.shipping}</dt>
                          <dd>{c.drawer.free}</dd>
                        </div>
                        <div className="mt-1 flex justify-between border-t border-white/[0.08] pt-2.5 text-[16px] font-bold text-[#f5f6f8]">
                          <dt>{c.drawer.total}</dt>
                          <dd className="tabular-nums">{formatPrice(total)}</dd>
                        </div>
                      </dl>

                      <button
                        type="button"
                        onClick={completeDemoOrder}
                        className="mt-5 inline-flex min-h-[3.1rem] w-full items-center justify-center gap-2 rounded-full bg-[#f5f6f8] text-[14px] font-bold text-[#07080a] transition-colors hover:bg-white"
                      >
                        <span>{c.drawer.checkout}</span>
                        <ArrowRight size={15} className="rtl:rotate-180" aria-hidden="true" />
                      </button>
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

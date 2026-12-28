import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Coffee, Flame, Minus, Plus, ShoppingBag, Snowflake, Sparkles } from "lucide-react";
import Media from "@/components/kit/Media";
import ButtonMagnetic from "@/components/buttons/ButtonMagnetic";
import { useKitMotion } from "@/components/kit/kitMotion";
import type { DemoLocale } from "./types";

interface DrinkItem {
  id: string;
  name: string;
  tag: string;
  price: number;
  calories: string;
  notes: string[];
  description: string;
  accentBg: string;
  accentText: string;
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
    addLabel: string;
    addedLabel: string;
    bagLabel: string;
    checkoutLabel: string;
    orderSentLabel: string;
    icedLabel: string;
    hotLabel: string;
    sizeLabel: string;
    totalLabel: string;
    notesLabel: string;
    drinks: DrinkItem[];
  }
> = {
  en: {
    brand: "Kora Craft Bar",
    eyebrow: "Small-Batch Café & Tonic",
    headline: "Sparkling brews poured fresh to order.",
    subline: "Pick a signature blend, toggle temperature or size, and test the live pickup bag.",
    addLabel: "Add to Bag",
    addedLabel: "Added",
    bagLabel: "Pickup Bag",
    checkoutLabel: "Confirm Pickup",
    orderSentLabel: "Sample order ready in 8 min",
    icedLabel: "Iced",
    hotLabel: "Hot",
    sizeLabel: "Size",
    totalLabel: "Subtotal",
    notesLabel: "Tasting Notes",
    drinks: [
      {
        id: "citrus-tonic",
        name: "Citrus Espresso Tonic",
        tag: "Signature Fizz",
        price: 5.5,
        calories: "65 kcal",
        notes: ["Yuzu Zest", "Botanical Tonic", "Single-Origin"],
        description: "Bright espresso layered over chilled sparkling citrus tonic with a crisp rosemary finish.",
        accentBg: "bg-secondary text-deep",
        accentText: "text-deep",
        imageSrc: "https://img.b2bpic.net/free-photo/delicious-alcoholic-drink-ready-be-served_23-2148617596.jpg",
        imageAlt: "Delicious alcoholic drink ready to be served",
      },
      {
        id: "matcha-spark",
        name: "Lime Matcha Cloud",
        tag: "Best Seller",
        price: 6.25,
        calories: "82 kcal",
        notes: ["Ceremonial Matcha", "Mint Mist", "Sparkling Water"],
        description: "Vibrant stone-ground matcha whipped velvety smooth over sparkling lime fizz.",
        accentBg: "bg-deep text-secondary",
        accentText: "text-secondary",
        imageSrc: "https://img.b2bpic.net/free-photo/apple-melon-soda_1339-5590.jpg",
        imageAlt: "apple melon soda",
      },
      {
        id: "berry-brew",
        name: "Hibiscus Cold Brew",
        tag: "Seasonal Drop",
        price: 5.75,
        calories: "54 kcal",
        notes: ["Wild Berry", "Hibiscus Petal", "Cold Steeped"],
        description: "Slow-steeped botanical tea fused with dark berry reduction and crisp carbonation.",
        accentBg: "bg-brand-amber text-deep",
        accentText: "text-deep",
        imageSrc: "https://img.b2bpic.net/free-photo/cold-brew-hibiscus-tea-with-ice-basil-leaves_114579-24560.jpg",
        imageAlt: "Cold brew hibiscus tea with ice and basil leaves.",
      },
    ],
  },
  ar: {
    brand: "كورا كافيه",
    eyebrow: "مقهى ومشروبات فوارة مختصة",
    headline: "مشروبات منعشة تُحضّر طازجة عند الطلب.",
    subline: "اختر نكهتك المفضلة، بدّل الحرارة والحجم، وجرّب سلة الاستلام التفاعلية.",
    addLabel: "أضف إلى السلة",
    addedLabel: "تمت الإضافة",
    bagLabel: "سلة الاستلام",
    checkoutLabel: "تأكيد الاستلام",
    orderSentLabel: "الطلب التجريبي جاهز خلال 8 دقائق",
    icedLabel: "بارد",
    hotLabel: "ساخن",
    sizeLabel: "الحجم",
    totalLabel: "الإجمالي",
    notesLabel: "نكهات التذوق",
    drinks: [
      {
        id: "citrus-tonic",
        name: "إسبريسو تونيك بالحمضيات",
        tag: "توقيعنا الفوار",
        price: 5.5,
        calories: "65 سعرة",
        notes: ["قشر اليوزو", "تونيك نباتي", "محصول أحادي"],
        description: "إسبريسو غني فوق تونيك حمضيات بارد وفوار بلمسة إكليل الجبل المنعشة.",
        accentBg: "bg-secondary text-deep",
        accentText: "text-deep",
        imageSrc: "https://img.b2bpic.net/free-photo/still-life-cocktail-tablecloth_23-2151318424.jpg",
        imageAlt: "Still life of cocktail on tablecloth",
      },
      {
        id: "matcha-spark",
        name: "ماتشا لايم كلاود",
        tag: "الأكثر طلباً",
        price: 6.25,
        calories: "82 سعرة",
        notes: ["ماتشا فاخرة", "رذاذ النعناع", "مياه فوارة"],
        description: "ماتشا مخفوقة بقوام مخملي فوق مياه فوارة بنكهة الليمون الأخضر.",
        accentBg: "bg-deep text-secondary",
        accentText: "text-secondary",
        imageSrc: "https://img.b2bpic.net/free-photo/close-up-green-smoothie-with-ingredients_23-2151836024.jpg",
        imageAlt: "Close up on green smoothie with ingredients",
      },
      {
        id: "berry-brew",
        name: "كولد برو الكركديه والتوت",
        tag: "إصدار موسمي",
        price: 5.75,
        calories: "54 سعرة",
        notes: ["توت بري", "بتلات الكركديه", "تقطير بارد"],
        description: "شاي نباتي منقوع ببطء ممزوج بمركّز التوت الداكن ولمسة فوارة منعشة.",
        accentBg: "bg-brand-amber text-deep",
        accentText: "text-deep",
        imageSrc: "https://img.b2bpic.net/free-photo/jar-with-drink_1203-803.jpg",
        imageAlt: "Jar with drink",
      },
    ],
  },
};

const SIZES = [
  { id: "S", add: 0 },
  { id: "M", add: 0.75 },
  { id: "L", add: 1.5 },
] as const;

export default function CafeDemo({ locale }: { locale: DemoLocale }) {
  const c = COPY[locale];
  const reduce = useReducedMotion();
  const { ease } = useKitMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [temp, setTemp] = useState<"iced" | "hot">("iced");
  const [sizeIdx, setSizeIdx] = useState(1);
  const [bagPrices, setBagPrices] = useState<number[]>([]);
  const [justAdded, setJustAdded] = useState(false);
  const [checkedOut, setCheckedOut] = useState(false);

  const active = c.drinks[activeIndex];
  const unitPrice = active.price + SIZES[sizeIdx].add;
  const bagCount = bagPrices.length;
  const bagTotal = bagPrices.reduce((sum, price) => sum + price, 0);

  const handleAdd = () => {
    setBagPrices((prev) => [...prev, unitPrice]);
    setCheckedOut(false);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  const handleDecrement = () => {
    if (bagPrices.length === 0) return;
    setBagPrices((prev) => prev.slice(0, -1));
    setCheckedOut(false);
  };

  const handleCheckout = () => {
    if (bagCount === 0) return;
    setCheckedOut(true);
  };

  return (
    <div className="bg-muted/45 text-foreground">
      {/* Bold Beverage Brand Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border bg-card/90 px-5 py-4 sm:px-8">
        <div className="flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-full bg-secondary text-deep">
            <Coffee size={15} aria-hidden="true" />
          </span>
          <span className="text-[length:var(--text-body)] font-extrabold tracking-[-0.02em] text-foreground">{c.brand}</span>
        </div>

        <div className="flex items-center gap-2.5 rounded-full border border-border bg-background px-3.5 py-1.5">
          <ShoppingBag size={14} className="text-secondary" aria-hidden="true" />
          <span className="text-[length:var(--text-label)] font-semibold text-foreground">{c.bagLabel}</span>
          <span className="grid min-w-5 place-items-center rounded-full bg-secondary px-1.5 py-0.5 text-[11px] font-bold tabular-nums text-deep">
            {bagCount}
          </span>
          {bagCount > 0 && (
            <button
              type="button"
              onClick={handleDecrement}
              aria-label="Remove one item"
              className="grid size-5 place-items-center rounded-full bg-white/10 text-foreground hover:bg-white/20"
            >
              <Minus size={11} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Main Dynamic Flavor Stage */}
      <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-10">
        {/* Left: Copy + Flavour Switcher + Controls */}
        <div className="min-w-0 text-start">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-secondary/18 px-3 py-1 text-[length:var(--text-label)] font-semibold text-secondary">
            <Sparkles size={12} aria-hidden="true" />
            {c.eyebrow}
          </p>
          <h3 className="mt-4 text-balance text-[length:var(--text-h2)] font-extrabold leading-[1.1] text-foreground">
            {c.headline}
          </h3>
          <p className="mt-2.5 text-[length:var(--text-body)] leading-[1.55] text-muted-foreground">{c.subline}</p>

          {/* Flavour Pills */}
          <div className="mt-5 flex flex-wrap gap-2">
            {c.drinks.map((drink, i) => {
              const on = i === activeIndex;
              return (
                <button
                  key={drink.id}
                  type="button"
                  onClick={() => {
                    setActiveIndex(i);
                    setCheckedOut(false);
                  }}
                  className={`rounded-full border px-4 py-2 text-[length:var(--text-small)] font-bold transition-all duration-300 ${
                    on
                      ? "border-secondary bg-secondary text-deep shadow-[0_10px_22px_-12px_rgba(197,244,164,0.45)]"
                      : "border-border bg-card text-foreground hover:border-secondary/45"
                  }`}
                >
                  {drink.name}
                </button>
              );
            })}
          </div>

          {/* Drink Details Card */}
          <div className="mt-5 rounded-[var(--radius-card)] border border-border bg-card p-5 shadow-[0_16px_32px_-20px_rgba(0,0,0,0.65)]">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-[length:var(--text-h3)] font-extrabold text-foreground">{active.name}</p>
                <p className="mt-0.5 text-[length:var(--text-label)] font-medium text-muted-foreground">{active.calories}</p>
              </div>
              <p className="text-[length:var(--text-h2)] font-extrabold tabular-nums text-secondary">${unitPrice.toFixed(2)}</p>
            </div>
            <p className="mt-2.5 text-[length:var(--text-small)] leading-[1.55] text-foreground/80">{active.description}</p>

            {/* Tasting Notes */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-[length:var(--text-label)] font-semibold text-muted-foreground">{c.notesLabel}:</span>
              {active.notes.map((note) => (
                <span key={note} className="rounded-full bg-secondary/18 px-2.5 py-0.5 text-[length:var(--text-label)] font-semibold text-secondary">
                  {note}
                </span>
              ))}
            </div>

            {/* Temp & Size */}
            <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-border pt-4">
              <div className="inline-flex rounded-full bg-muted p-1">
                <button
                  type="button"
                  onClick={() => setTemp("iced")}
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[length:var(--text-label)] font-semibold transition-colors ${
                    temp === "iced" ? "bg-secondary text-deep" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Snowflake size={12} aria-hidden="true" />
                  {c.icedLabel}
                </button>
                <button
                  type="button"
                  onClick={() => setTemp("hot")}
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[length:var(--text-label)] font-semibold transition-colors ${
                    temp === "hot" ? "bg-secondary text-deep" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Flame size={12} aria-hidden="true" />
                  {c.hotLabel}
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="text-[length:var(--text-label)] font-semibold text-muted-foreground">{c.sizeLabel}:</span>
                {SIZES.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSizeIdx(i)}
                    className={`grid size-8 place-items-center rounded-full text-[length:var(--text-label)] font-bold transition-colors ${
                      sizeIdx === i ? "bg-secondary text-deep ring-1 ring-secondary/40" : "bg-muted text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {s.id}
                  </button>
                ))}
              </div>
            </div>

            {/* Add / Checkout */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <ButtonMagnetic onClick={handleAdd} className="btn-primary">
                {justAdded ? <Check size={15} aria-hidden="true" /> : <Plus size={15} aria-hidden="true" />}
                <span>{justAdded ? c.addedLabel : c.addLabel}</span>
              </ButtonMagnetic>
              {bagCount > 0 && (
                <ButtonMagnetic onClick={handleCheckout} className="btn-secondary">
                  <span>
                    {checkedOut ? c.orderSentLabel : `${c.checkoutLabel} · $${bagTotal.toFixed(2)}`}
                  </span>
                </ButtonMagnetic>
              )}
            </div>
          </div>
        </div>

        {/* Right: Soda-Brand Inspired Floating Beverage Stage */}
        <div className="relative flex items-center justify-center">
          <div className="relative aspect-[4/4.2] w-full max-w-[29rem] overflow-hidden rounded-[2.25rem] border border-deep/12 bg-deep p-5 shadow-[0_28px_56px_-26px_rgba(20,40,32,0.5)]">
            {/* Ambient radial glow matching brand lime */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 start-1/2 size-[22rem] -translate-x-1/2 rounded-full bg-secondary/30 blur-3xl rtl:translate-x-1/2"
            />
            <div className="relative h-full w-full overflow-hidden rounded-[1.5rem] bg-background">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={reduce ? false : { opacity: 0, rotate: -6, scale: 0.9, y: 18 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, rotate: 6, scale: 0.92, y: -14 }}
                  transition={{ duration: 0.5, ease }}
                  className="absolute inset-0"
                >
                  <Media src={active.imageSrc} alt={active.imageAlt} className="size-full object-cover" />
                </motion.div>
              </AnimatePresence>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-deep/80 to-transparent" />
              <div className="absolute start-4 top-4">
                <span className={`inline-flex rounded-full px-3 py-1 text-[length:var(--text-label)] font-bold shadow-sm ${active.accentBg}`}>
                  {active.tag}
                </span>
              </div>
              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between text-white">
                <div className="text-start">
                  <p className="text-[length:var(--text-label)] uppercase tracking-[0.08em] text-secondary">{temp === "iced" ? c.icedLabel : c.hotLabel} · {SIZES[sizeIdx].id}</p>
                  <p className="text-[length:var(--text-h3)] font-extrabold">{active.name}</p>
                </div>
                <div className="grid h-10 min-w-14 place-items-center rounded-full bg-secondary px-3 text-[length:var(--text-small)] font-extrabold tabular-nums text-deep">
                  ${unitPrice.toFixed(2)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

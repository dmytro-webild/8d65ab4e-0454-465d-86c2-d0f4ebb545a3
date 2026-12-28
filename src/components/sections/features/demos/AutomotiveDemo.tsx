import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Check, Gauge, Shield, Timer, Zap } from "lucide-react";
import Media from "@/components/kit/Media";
import ButtonMagnetic from "@/components/buttons/ButtonMagnetic";
import { useKitMotion } from "@/components/kit/kitMotion";
import type { DemoLocale } from "./types";

type DriveMode = "tour" | "sport" | "track";

interface FinishOption {
  id: string;
  name: string;
  swatch: string;
  glowClass: string;
  imageSrc: string;
  imageAlt: string;
}

const COPY: Record<
  DemoLocale,
  {
    brand: string;
    modelName: string;
    eyebrow: string;
    headline: string;
    finishLabel: string;
    modeLabel: string;
    bookDrive: string;
    bookedDrive: string;
    requestSpec: string;
    statsLabels: { sprint: string; power: string; topSpeed: string };
    modes: Record<DriveMode, { label: string; sprint: string; sprintPct: number; power: string; powerPct: number; topSpeed: string; speedPct: number; note: string }>;
    finishes: FinishOption[];
  }
> = {
  en: {
    brand: "Veloce Atelier",
    modelName: "GT-900 Stradale",
    eyebrow: "Performance Flagship",
    headline: "Sculpted airflow. Pure electric torque.",
    finishLabel: "Finish & Cabin",
    modeLabel: "Drive Mode",
    bookDrive: "Reserve Test Drive",
    bookedDrive: "Test Drive Reserved",
    requestSpec: "Full Specification",
    statsLabels: { sprint: "0–100 km/h", power: "Peak Output", topSpeed: "Top Speed" },
    modes: {
      tour: {
        label: "Tour",
        sprint: "3.4 s",
        sprintPct: 68,
        power: "640 hp",
        powerPct: 65,
        topSpeed: "295 km/h",
        speedPct: 76,
        note: "Adaptive damping tuned for effortless grand touring.",
      },
      sport: {
        label: "Sport",
        sprint: "2.8 s",
        sprintPct: 84,
        power: "780 hp",
        powerPct: 82,
        topSpeed: "320 km/h",
        speedPct: 88,
        note: "Active aero flap engaged with sharper throttle response.",
      },
      track: {
        label: "Track",
        sprint: "2.3 s",
        sprintPct: 98,
        power: "920 hp",
        powerPct: 98,
        topSpeed: "345 km/h",
        speedPct: 98,
        note: "Full downforce calibration with lowered carbon chassis.",
      },
    },
    finishes: [
      {
        id: "forest",
        name: "Deep Forest",
        swatch: "#142820",
        glowClass: "from-secondary/28 via-transparent to-transparent",
        imageSrc: "https://img.b2bpic.net/free-photo/vintage-bordeaux-sedan-car-driving-road-side-view_114579-5037.jpg",
        imageAlt: "Vintage bordeaux sedan car driving on the road, Side view.",
      },
      {
        id: "titanium",
        name: "Liquid Silver",
        swatch: "#c7cec9",
        glowClass: "from-white/25 via-transparent to-transparent",
        imageSrc: "https://img.b2bpic.net/free-photo/close-up-futuristic-brown-car_23-2151914155.jpg",
        imageAlt: "Close up on futuristic brown car",
      },
      {
        id: "carbon",
        name: "Carbon Cockpit",
        swatch: "#191919",
        glowClass: "from-brand-amber/22 via-transparent to-transparent",
        imageSrc: "https://img.b2bpic.net/free-photo/steering-wheel-buttons-modern-car-interior-driving-control-technology_169016-68501.jpg",
        imageAlt: "Steering wheel buttons Modern car interior Driving control technology",
      },
    ],
  },
  ar: {
    brand: "فيلوتشي أتيليه",
    modelName: "GT-900 سترادالي",
    eyebrow: "الفئة الرياضية الرائدة",
    headline: "انسيابية هوائية فائقة. عزم كهربائي خالص.",
    finishLabel: "اللون والمقصورة",
    modeLabel: "وضع القيادة",
    bookDrive: "احجز تجربة قيادة",
    bookedDrive: "تم حجز تجربة القيادة",
    requestSpec: "المواصفات الكاملة",
    statsLabels: { sprint: "0–100 كم/س", power: "القوة القصوى", topSpeed: "السرعة القصوى" },
    modes: {
      tour: {
        label: "سياحي",
        sprint: "3.4 ث",
        sprintPct: 68,
        power: "640 حصان",
        powerPct: 65,
        topSpeed: "295 كم/س",
        speedPct: 76,
        note: "تعليق متكيّف مضبوط لرحلات مريحة وسلسة لمسافات طويلة.",
      },
      sport: {
        label: "رياضي",
        sprint: "2.8 ث",
        sprintPct: 84,
        power: "780 حصان",
        powerPct: 82,
        topSpeed: "320 كم/س",
        speedPct: 88,
        note: "تفعيل الديناميكا الهوائية النشطة مع استجابة تسارع أسرع.",
      },
      track: {
        label: "حلبة",
        sprint: "2.3 ث",
        sprintPct: 98,
        power: "920 حصان",
        powerPct: 98,
        topSpeed: "345 كم/س",
        speedPct: 98,
        note: "أقصى قوة ارتكاز هوائية مع خفض ارتفاع الهيكل الكربوني.",
      },
    },
    finishes: [
      {
        id: "forest",
        name: "أخضر داكن",
        swatch: "#142820",
        glowClass: "from-secondary/28 via-transparent to-transparent",
        imageSrc: "https://img.b2bpic.net/free-photo/white-gray-coupe_417767-16.jpg",
        imageAlt: "White and gray coupe",
      },
      {
        id: "titanium",
        name: "فضي مصقول",
        swatch: "#c7cec9",
        glowClass: "from-white/25 via-transparent to-transparent",
        imageSrc: "https://img.b2bpic.net/free-photo/exterior-modern-white-luxury-car-with-white-background_181624-25460.jpg",
        imageAlt: "Exterior of a modern white luxury car with a white background",
      },
      {
        id: "carbon",
        name: "مقصورة كربون",
        swatch: "#191919",
        glowClass: "from-brand-amber/22 via-transparent to-transparent",
        imageSrc: "https://img.b2bpic.net/free-photo/direction-wheel-speedometer-black-car_114579-6113.jpg",
        imageAlt: "Direction wheel and speedometer of a black car",
      },
    ],
  },
};

export default function AutomotiveDemo({ locale }: { locale: DemoLocale }) {
  const c = COPY[locale];
  const reduce = useReducedMotion();
  const { ease } = useKitMotion();
  const [finishIdx, setFinishIdx] = useState(0);
  const [mode, setMode] = useState<DriveMode>("sport");
  const [reserved, setReserved] = useState(false);

  const finish = c.finishes[finishIdx];
  const telemetry = c.modes[mode];

  return (
    <div className="bg-deep text-primary-foreground">
      {/* Dark Showroom Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-8">
        <div className="flex items-center gap-3">
          <span className="grid size-7 place-items-center rounded-md bg-secondary text-[11px] font-extrabold text-deep">V</span>
          <span className="text-[length:var(--text-small)] font-bold uppercase tracking-[0.14em] text-primary-foreground">{c.brand}</span>
        </div>
        <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[length:var(--text-label)] font-medium text-secondary">
          {c.modelName}
        </span>
      </div>

      {/* Main Car Stage */}
      <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.9fr)] lg:items-center lg:gap-10">
        {/* Visual Vehicle Display */}
        <div className="relative overflow-hidden rounded-[var(--radius-card)] border border-white/12 bg-black/30">
          <div className={`pointer-events-none absolute inset-0 bg-gradient-to-tr ${finish.glowClass}`} aria-hidden="true" />
          <div className="relative aspect-[16/10] w-full overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={finish.id}
                initial={reduce ? false : { opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.5, ease }}
                className="absolute inset-0"
              >
                <Media src={finish.imageSrc} alt={finish.imageAlt} className="size-full object-cover" />
              </motion.div>
            </AnimatePresence>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deep/90 via-transparent to-deep/20" />
            <div className="absolute start-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-deep/75 px-3 py-1 backdrop-blur-md">
              <span className="size-2 rounded-full bg-secondary" aria-hidden="true" />
              <span className="text-[length:var(--text-label)] font-semibold text-primary-foreground">{finish.name}</span>
            </div>
            <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-end justify-between gap-3">
              <div className="text-start">
                <p className="text-[length:var(--text-label)] uppercase tracking-[0.12em] text-secondary">{c.eyebrow}</p>
                <p className="mt-1 text-[length:var(--text-h3)] font-extrabold text-primary-foreground">{c.modelName}</p>
              </div>
              <p className="rounded-full bg-secondary px-3 py-1 text-[length:var(--text-label)] font-bold text-deep">{telemetry.label}</p>
            </div>
          </div>

          {/* Finish Swatches Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 bg-deep/80 px-4 py-3.5 sm:px-5">
            <span className="text-[length:var(--text-label)] font-medium text-primary-foreground/70">{c.finishLabel}</span>
            <div className="flex items-center gap-2.5">
              {c.finishes.map((opt, idx) => {
                const active = idx === finishIdx;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFinishIdx(idx)}
                    aria-label={opt.name}
                    className={`flex items-center gap-2 rounded-full border px-2.5 py-1 text-[length:var(--text-label)] font-semibold transition-all ${
                      active ? "border-secondary bg-white/10 text-secondary" : "border-white/15 bg-white/5 text-primary-foreground/75 hover:border-white/35"
                    }`}
                  >
                    <span className="size-3.5 rounded-full border border-white/40" style={{ backgroundColor: opt.swatch }} aria-hidden="true" />
                    <span className="hidden sm:inline">{opt.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Telemetry & Drive Mode Configurator */}
        <div className="min-w-0 text-start">
          <h3 className="text-balance text-[length:var(--text-h2)] font-extrabold leading-[1.12] text-primary-foreground">
            {c.headline}
          </h3>

          {/* Drive Mode Switch */}
          <div className="mt-5">
            <p className="mb-2.5 text-[length:var(--text-label)] font-semibold uppercase tracking-[0.1em] text-primary-foreground/65">
              {c.modeLabel}
            </p>
            <div className="grid grid-cols-3 gap-2 rounded-full border border-white/12 bg-white/5 p-1">
              {(["tour", "sport", "track"] as DriveMode[]).map((m) => {
                const on = mode === m;
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMode(m)}
                    className={`rounded-full px-3 py-2 text-[length:var(--text-small)] font-bold transition-colors ${
                      on ? "bg-secondary text-deep" : "text-primary-foreground/75 hover:text-primary-foreground"
                    }`}
                  >
                    {c.modes[m].label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Animated Telemetry Bars */}
          <div className="mt-6 space-y-4 rounded-[var(--radius-card)] border border-white/12 bg-white/[0.04] p-5">
            {[
              { icon: Timer, label: c.statsLabels.sprint, value: telemetry.sprint, pct: telemetry.sprintPct },
              { icon: Zap, label: c.statsLabels.power, value: telemetry.power, pct: telemetry.powerPct },
              { icon: Gauge, label: c.statsLabels.topSpeed, value: telemetry.topSpeed, pct: telemetry.speedPct },
            ].map((row) => {
              const Icon = row.icon;
              return (
                <div key={row.label}>
                  <div className="flex items-center justify-between gap-2 text-[length:var(--text-small)]">
                    <span className="inline-flex items-center gap-2 text-primary-foreground/75">
                      <Icon size={14} className="text-secondary" aria-hidden="true" />
                      {row.label}
                    </span>
                    <span className="font-extrabold tabular-nums text-primary-foreground">{row.value}</span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/12">
                    <motion.div
                      animate={{ width: `${row.pct}%` }}
                      transition={{ duration: reduce ? 0 : 0.45, ease }}
                      className="h-full rounded-full bg-secondary"
                    />
                  </div>
                </div>
              );
            })}
            <p className="border-t border-white/10 pt-3 text-[length:var(--text-label)] leading-[1.5] text-primary-foreground/70">
              {telemetry.note}
            </p>
          </div>

          {/* Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <ButtonMagnetic
              onClick={() => setReserved(true)}
              className="btn-secondary"
            >
              {reserved ? <Check size={15} aria-hidden="true" /> : <Shield size={15} aria-hidden="true" />}
              <span>{reserved ? c.bookedDrive : c.bookDrive}</span>
            </ButtonMagnetic>
            <ButtonMagnetic
              href="#contact"
              className="inline-flex min-h-[2.85rem] items-center gap-2 rounded-full border border-white/25 px-5 text-[length:var(--text-small)] font-semibold text-primary-foreground transition-colors hover:border-secondary hover:text-secondary"
            >
              <span>{c.requestSpec}</span>
              <ArrowUpRight size={15} aria-hidden="true" className="rtl:-scale-x-100" />
            </ButtonMagnetic>
          </div>
        </div>
      </div>
    </div>
  );
}

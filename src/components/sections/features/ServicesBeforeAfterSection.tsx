import { useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  BarChart3,
  Calendar,
  Check,
  LayoutGrid,
  ListChecks,
  Rocket,
  ShoppingBag,
  Sparkle,
  type LucideIcon,
} from "lucide-react";
import BeforeAfterSplitSlider from "@/components/library/osmo/gallery/BeforeAfterSplitSlider";
import MutedAccentTitle from "@/components/kit/MutedAccentTitle";
import { useKitMotion } from "@/components/kit/kitMotion";

type Tone = "done" | "pending" | "alert";
type PanelRow = { name: string; status: string; tone?: Tone };
type PanelStat = { label: string; value: string; delta?: string };
type PanelStep = { name: string; time?: string; done?: boolean };

export type ServiceDemoTheme = "ecommerce" | "ordering" | "booking" | "portals";

export type ServiceComparisonPanel = {
  variant?: "status" | "metrics" | "timeline";
  icon?: string;
  title: string;
  meta?: string;
  rows?: PanelRow[];
  stats?: PanelStat[];
  chart?: number[];
  chartType?: "bars" | "line";
  steps?: PanelStep[];
  note?: string;
  action?: string;
  actionHref?: string;
};

export type ServiceComparisonItem = {
  title: string;
  heading?: string;
  description?: string;
  points?: string[];
  theme?: ServiceDemoTheme;
  panel?: ServiceComparisonPanel;
};

type ServicesBeforeAfterSectionProps = {
  label?: string;
  title?: string;
  mutedTitle?: string;
  description?: string;
  beforeLabel?: string;
  afterLabel?: string;
  items: ServiceComparisonItem[];
  className?: string;
};

const ICONS: Record<string, LucideIcon> = {
  shop: ShoppingBag,
  tasks: ListChecks,
  calendar: Calendar,
  rocket: Rocket,
  chart: BarChart3,
};

const THEME_ORDER: ServiceDemoTheme[] = ["ecommerce", "ordering", "booking", "portals"];

type SliderChrome = {
  tabDot: string;
  beforeBadge: string;
  afterBadge: string;
  handleBar: string;
  handleKnob: string;
};

const SLIDER_CHROME: Record<ServiceDemoTheme, SliderChrome> = {
  ecommerce: {
    tabDot: "bg-[#ffc66d]",
    beforeBadge: "border-[#c7cec8] bg-white/95 text-[#3c4a43]",
    afterBadge: "border-[#ffc66d]/35 bg-[#142820]/95 text-[#ffc66d]",
    handleBar: "bg-[#ffc66d] shadow-[0_0_0_1px_rgba(20,40,32,0.55)]",
    handleKnob: "border-[#ffc66d]/60 bg-[#142820] text-[#ffc66d] shadow-[0_8px_28px_rgba(20,40,32,0.34)]",
  },
  ordering: {
    tabDot: "bg-[#c5f4a4]",
    beforeBadge: "border-white/20 bg-[#191919]/95 text-[#d1d5db]",
    afterBadge: "border-[#142820]/18 bg-[#c5f4a4]/95 text-[#142820]",
    handleBar: "bg-[#142820] shadow-[0_0_0_1px_rgba(245,244,239,0.85)]",
    handleKnob: "border-[#142820]/20 bg-white text-[#142820] shadow-[0_8px_28px_rgba(20,40,32,0.28)]",
  },
  booking: {
    tabDot: "bg-[#6cb9f3]",
    beforeBadge: "border-[#cfd2ca] bg-[#f5f4ef]/95 text-[#49554f]",
    afterBadge: "border-[#6cb9f3]/35 bg-[#10211c]/95 text-[#6cb9f3]",
    handleBar: "bg-[#6cb9f3] shadow-[0_0_0_1px_rgba(20,40,32,0.65)]",
    handleKnob: "border-[#6cb9f3]/45 bg-[#142820] text-[#6cb9f3] shadow-[0_8px_28px_rgba(8,18,14,0.45)]",
  },
  portals: {
    tabDot: "bg-[#142820]",
    beforeBadge: "border-[#c4cfc9] bg-white/95 text-[#42544b]",
    afterBadge: "border-[#c5f4a4]/35 bg-[#0e1d17]/95 text-[#c5f4a4]",
    handleBar: "bg-[#c5f4a4] shadow-[0_0_0_1px_rgba(20,40,32,0.65)]",
    handleKnob: "border-[#c5f4a4]/45 bg-[#142820] text-[#c5f4a4] shadow-[0_8px_28px_rgba(8,18,14,0.48)]",
  },
};

const resolveTheme = (item: ServiceComparisonItem, index: number): ServiceDemoTheme => {
  if (item.theme) return item.theme;
  const name = item.title.toLowerCase();
  if (name.includes("commerce") || name.includes("store")) return "ecommerce";
  if (name.includes("order") || name.includes("dining")) return "ordering";
  if (name.includes("book") || name.includes("reserv")) return "booking";
  if (name.includes("portal") || name.includes("enterprise")) return "portals";
  return THEME_ORDER[index % THEME_ORDER.length];
};

const CHART_W = 280;
const CHART_H = 72;
const CHART_PAD = 6;

const chartPoints = (values: number[]) => {
  const min = Math.min(...values);
  const range = Math.max(...values) - min || 1;
  return values.map((value, index) => ({
    x: CHART_PAD + (index / Math.max(1, values.length - 1)) * (CHART_W - CHART_PAD * 2),
    y: CHART_H - CHART_PAD - ((value - min) / range) * (CHART_H - CHART_PAD * 2),
  }));
};

const linePath = (values: number[]) => {
  if (values.length < 2) return "";
  return chartPoints(values)
    .map((pt, index) => `${index ? "L" : "M"}${pt.x.toFixed(2)},${pt.y.toFixed(2)}`)
    .join(" ");
};

const areaPath = (values: number[]) => {
  if (values.length < 2) return "";
  const pts = chartPoints(values);
  const line = pts.map((pt, index) => `${index ? "L" : "M"}${pt.x.toFixed(2)},${pt.y.toFixed(2)}`).join(" ");
  const last = pts[pts.length - 1];
  const first = pts[0];
  return `${line} L${last.x.toFixed(2)},${CHART_H} L${first.x.toFixed(2)},${CHART_H} Z`;
};

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();

const StageFrame = ({
  children,
  bgClassName,
  backdrop,
  layoutClassName,
}: {
  children: ReactNode;
  bgClassName: string;
  backdrop: ReactNode;
  layoutClassName: string;
}) => (
  <div
    className={`relative h-full min-h-[29rem] w-full px-[clamp(1.5rem,4vw,4rem)] py-[clamp(3.75rem,5vw,4.75rem)] md:min-h-[30.5rem] ${bgClassName} ${layoutClassName}`}
  >
    {backdrop}
    {children}
  </div>
);

type PanelBodyPalette = {
  divider: string;
  subDivider: string;
  surface: string;
  avatar: string;
  textPrimary: string;
  textMuted: string;
  pillDone: string;
  pillPending: string;
  deltaPrimary: string;
  deltaSecondary: string;
  barLast: string;
  barMid: string;
  barBase: string;
  lineColor: string;
  areaColor: string;
  areaOpacity: string;
  dotFill: string;
  dotRing: string;
  stepLineDone: string;
  stepLinePending: string;
  stepDotDone: string;
  stepDotPending: string;
  stepTime: string;
  note: string;
};

const PANEL_BODY_PALETTES: Record<ServiceDemoTheme, { before: PanelBodyPalette; after: PanelBodyPalette }> = {
  ecommerce: {
    before: {
      divider: "border-[#b4b4bd]",
      subDivider: "border-[#d4d4d8]",
      surface: "rounded-none border border-[#b4b4bd] bg-[#e4e4e7]",
      avatar: "rounded-none border border-[#b4b4bd] bg-[#e4e4e7] text-[#71717a]",
      textPrimary: "text-[#3f3f46]",
      textMuted: "text-[#52525b]",
      pillDone: "rounded-none border border-[#a1a1aa] bg-white text-[#52525b]",
      pillPending: "rounded-none border border-[#a1a1aa] bg-white text-[#52525b]",
      deltaPrimary: "rounded-none border border-[#a1a1aa] bg-white text-[#52525b]",
      deltaSecondary: "rounded-none border border-[#a1a1aa] bg-white text-[#52525b]",
      barLast: "rounded-none border border-[#a1a1aa] bg-[#a1a1aa]",
      barMid: "rounded-none border border-[#a1a1aa] bg-[#b4b4bd]",
      barBase: "rounded-none border border-[#a1a1aa] bg-[#d4d4d8]",
      lineColor: "#71717a",
      areaColor: "#71717a",
      areaOpacity: "0",
      dotFill: "#71717a",
      dotRing: "#71717a",
      stepLineDone: "border-s border-[#a1a1aa]",
      stepLinePending: "border-s border-[#b4b4bd]",
      stepDotDone: "rounded-none border border-[#71717a] bg-[#d4d4d8] text-[#52525b]",
      stepDotPending: "rounded-none border border-[#a1a1aa] bg-[#e4e4e7]",
      stepTime: "text-[#52525b]",
      note: "rounded-none border border-[#b4b4bd] bg-[#e4e4e7] text-[#52525b]",
    },
    after: {
      divider: "border-[#dfe5df]",
      subDivider: "border-[#eaece6]",
      surface: "rounded-xl border border-[#dfe5df] bg-[#f5f4ef]",
      avatar: "rounded-lg bg-[#142820] text-[#ffc66d]",
      textPrimary: "text-[#142820]",
      textMuted: "text-[#557065]",
      pillDone: "rounded-full bg-[#c5f4a4]/60 text-[#142820]",
      pillPending: "rounded-full bg-[#ffc66d]/35 text-[#6d4806]",
      deltaPrimary: "rounded-full bg-[#c5f4a4]/65 text-[#142820]",
      deltaSecondary: "rounded-full bg-[#ffc66d]/35 text-[#6d4806]",
      barLast: "rounded-t-lg bg-[#142820]",
      barMid: "rounded-t-lg bg-[#557065]",
      barBase: "rounded-t-lg bg-[#ffc66d]/75",
      lineColor: "#142820",
      areaColor: "#ffc66d",
      areaOpacity: "0.38",
      dotFill: "#f5f4ef",
      dotRing: "#142820",
      stepLineDone: "bg-[#142820]",
      stepLinePending: "bg-[#d6ddd7]",
      stepDotDone: "rounded-full bg-[#142820] text-[#ffc66d]",
      stepDotPending: "rounded-full border border-[#557065]/45 bg-[#f5f4ef]",
      stepTime: "rounded-md bg-[#f5f4ef] text-[#142820]",
      note: "rounded-xl border border-[#dfe5df] bg-[#f5f4ef] text-[#557065]",
    },
  },
  ordering: {
    before: {
      divider: "border-[#3f444c]",
      subDivider: "border-[#343940]",
      surface: "rounded-none border border-[#3f444c] bg-[#1f2327]",
      avatar: "rounded-none border border-[#4b5563] bg-[#1e2124] text-[#9ca3af]",
      textPrimary: "text-[#e5e7eb]",
      textMuted: "text-[#9ca3af]",
      pillDone: "rounded-none border border-[#4b5563] bg-[#1e2124] text-[#9ca3af]",
      pillPending: "rounded-none border border-[#4b5563] bg-[#1e2124] text-[#9ca3af]",
      deltaPrimary: "rounded-none bg-[#374151] text-[#9ca3af]",
      deltaSecondary: "rounded-none bg-[#374151] text-[#9ca3af]",
      barLast: "rounded-none border border-[#4b5563] bg-[#374151]",
      barMid: "rounded-none border border-[#4b5563] bg-[#374151]",
      barBase: "rounded-none border border-[#4b5563] bg-[#374151]",
      lineColor: "#6b7280",
      areaColor: "#6b7280",
      areaOpacity: "0",
      dotFill: "#9ca3af",
      dotRing: "#4b5563",
      stepLineDone: "border-s border-[#4b5563]",
      stepLinePending: "border-s border-[#3f444c]",
      stepDotDone: "rounded-none border border-[#6b7280] bg-[#374151] text-[#9ca3af]",
      stepDotPending: "rounded-none border border-[#4b5563] bg-[#1f2327]",
      stepTime: "text-[#9ca3af]",
      note: "rounded-none border border-[#3f444c] bg-[#1f2327] text-[#9ca3af]",
    },
    after: {
      divider: "border-[#dfe5df]",
      subDivider: "border-[#e9eee9]",
      surface: "rounded-2xl border border-[#dfe5df] bg-[#f5f4ef]",
      avatar: "rounded-xl bg-[#c5f4a4] text-[#142820]",
      textPrimary: "text-[#142820]",
      textMuted: "text-[#557065]",
      pillDone: "rounded-full bg-[#c5f4a4] text-[#142820]",
      pillPending: "rounded-full bg-[#ffc66d]/35 text-[#6d4806]",
      deltaPrimary: "rounded-full bg-[#c5f4a4] text-[#142820]",
      deltaSecondary: "rounded-full bg-[#ffc66d]/35 text-[#6d4806]",
      barLast: "rounded-t-full bg-[#142820]",
      barMid: "rounded-t-full bg-[#557065]",
      barBase: "rounded-t-full bg-[#c5f4a4]",
      lineColor: "#142820",
      areaColor: "#c5f4a4",
      areaOpacity: "0.45",
      dotFill: "#ffffff",
      dotRing: "#142820",
      stepLineDone: "bg-[#142820]",
      stepLinePending: "bg-[#d6ddd7]",
      stepDotDone: "rounded-full bg-[#142820] text-[#c5f4a4]",
      stepDotPending: "rounded-full border border-[#557065]/40 bg-white",
      stepTime: "rounded-full bg-[#c5f4a4]/60 text-[#142820]",
      note: "rounded-2xl border border-[#d6ddd7] bg-[#f5f4ef] text-[#557065]",
    },
  },
  booking: {
    before: {
      divider: "border-dashed border-[#b8ae9f]",
      subDivider: "border-dashed border-[#c9c0b2]",
      surface: "rounded-none border border-dashed border-[#b8ae9f] bg-[#ebe5dc]",
      avatar: "rounded-none border border-[#a69b8d] bg-[#e6dfd4] text-[#6b6257]",
      textPrimary: "text-[#544c42]",
      textMuted: "text-[#6b6257]",
      pillDone: "rounded-none border border-[#b8ae9f] bg-[#f5f1ea] text-[#6b6257]",
      pillPending: "rounded-none border border-[#b8ae9f] bg-[#f5f1ea] text-[#6b6257]",
      deltaPrimary: "rounded-none border border-[#b8ae9f] text-[#6b6257]",
      deltaSecondary: "rounded-none border border-[#b8ae9f] text-[#6b6257]",
      barLast: "rounded-none border border-[#a69b8d] bg-[#cfc6b8]",
      barMid: "rounded-none border border-[#a69b8d] bg-[#d8d0c4]",
      barBase: "rounded-none border border-[#a69b8d] bg-[#e2dbd0]",
      lineColor: "#8e8274",
      areaColor: "#8e8274",
      areaOpacity: "0",
      dotFill: "#8e8274",
      dotRing: "#a69b8d",
      stepLineDone: "border-s border-dashed border-[#a69b8d]",
      stepLinePending: "border-s border-dashed border-[#a69b8d]",
      stepDotDone: "rounded-none border border-[#968a7b] bg-[#ebe5dc]",
      stepDotPending: "rounded-none border border-[#968a7b] bg-[#ebe5dc]",
      stepTime: "text-[#6b6257]",
      note: "rounded-none border border-dashed border-[#b8ae9f] bg-[#ebe5dc] text-[#5e554a]",
    },
    after: {
      divider: "border-[#6cb9f3]/20",
      subDivider: "border-[#6cb9f3]/12",
      surface: "rounded-xl border border-[#6cb9f3]/20 bg-[#10211c]/70",
      avatar: "rounded-lg bg-[#6cb9f3]/18 text-[#7dd3fc]",
      textPrimary: "text-[#f0f7ff]",
      textMuted: "text-[#94b3d4]",
      pillDone: "rounded-full bg-[#6cb9f3]/20 text-[#7dd3fc]",
      pillPending: "rounded-full bg-[#6366f1]/25 text-[#c7d2fe]",
      deltaPrimary: "rounded-full bg-[#6cb9f3]/20 text-[#bae6fd]",
      deltaSecondary: "rounded-full bg-[#6366f1]/25 text-[#c7d2fe]",
      barLast: "rounded-t-md bg-[#6cb9f3]",
      barMid: "rounded-t-md bg-[#0ea5e9]/75",
      barBase: "rounded-t-md bg-[#6cb9f3]/35",
      lineColor: "#6cb9f3",
      areaColor: "#6cb9f3",
      areaOpacity: "0.38",
      dotFill: "#f0f7ff",
      dotRing: "#0284c7",
      stepLineDone: "bg-[#6cb9f3]",
      stepLinePending: "bg-[#6cb9f3]/25",
      stepDotDone: "rounded-full bg-[#6cb9f3] text-[#081224] shadow-[0_0_0_4px_rgba(56,189,248,0.16)]",
      stepDotPending: "rounded-full border border-[#7dd3fc]/45 bg-[#10211c]",
      stepTime: "rounded-md bg-[#10211c]/80 text-[#7dd3fc]",
      note: "rounded-xl border border-[#6cb9f3]/25 bg-[#10211c]/75 text-[#b5cde7]",
    },
  },
  portals: {
    before: {
      divider: "border-dashed border-[#cbd5e1]",
      subDivider: "border-dashed border-[#cbd5e1]",
      surface: "rounded-none border border-dashed border-[#cbd5e1] bg-[#eef2f6]",
      avatar: "rounded-none border border-[#94a3b8] bg-[#e2e8f0] text-[#475569]",
      textPrimary: "text-[#334155]",
      textMuted: "text-[#64748b]",
      pillDone: "rounded-none border border-[#cbd5e1] bg-white text-[#64748b]",
      pillPending: "rounded-none border border-[#cbd5e1] bg-white text-[#64748b]",
      deltaPrimary: "rounded-none border border-[#cbd5e1] text-[#64748b]",
      deltaSecondary: "rounded-none border border-[#cbd5e1] text-[#64748b]",
      barLast: "rounded-none border border-[#94a3b8] bg-[#cbd5e1]",
      barMid: "rounded-none border border-[#94a3b8] bg-[#d7dee8]",
      barBase: "rounded-none border border-[#94a3b8] bg-[#e2e8f0]",
      lineColor: "#64748b",
      areaColor: "#64748b",
      areaOpacity: "0",
      dotFill: "#64748b",
      dotRing: "#94a3b8",
      stepLineDone: "border-s border-dashed border-[#94a3b8]",
      stepLinePending: "border-s border-dashed border-[#cbd5e1]",
      stepDotDone: "rounded-none border border-[#94a3b8] bg-[#e2e8f0]",
      stepDotPending: "rounded-none border border-[#94a3b8] bg-[#f8fafc]",
      stepTime: "text-[#64748b]",
      note: "rounded-none border border-dashed border-[#cbd5e1] bg-[#eef2f6] text-[#526072]",
    },
    after: {
      divider: "border-[#c5f4a4]/18",
      subDivider: "border-[#c5f4a4]/12",
      surface: "rounded-xl border border-[#c5f4a4]/18 bg-[#142820]",
      avatar: "rounded-lg bg-[#c5f4a4]/20 text-[#c5f4a4]",
      textPrimary: "text-[#f5f4ef]",
      textMuted: "text-[#a9bfb4]",
      pillDone: "rounded-full bg-[#c5f4a4]/22 text-[#c5f4a4]",
      pillPending: "rounded-full bg-[#ffc66d]/22 text-[#ffc66d]",
      deltaPrimary: "rounded-full bg-[#c5f4a4]/22 text-[#c5f4a4]",
      deltaSecondary: "rounded-full bg-[#c5f4a4]/22 text-[#c5f4a4]",
      barLast: "rounded-t-md bg-[#c5f4a4]",
      barMid: "rounded-t-md bg-[#557065]",
      barBase: "rounded-t-md bg-[#28483c]",
      lineColor: "#c5f4a4",
      areaColor: "#c5f4a4",
      areaOpacity: "0.35",
      dotFill: "#142820",
      dotRing: "#c5f4a4",
      stepLineDone: "bg-[#c5f4a4]",
      stepLinePending: "bg-[#c5f4a4]/22",
      stepDotDone: "rounded-full bg-[#c5f4a4] text-[#142820]",
      stepDotPending: "rounded-full border border-[#c5f4a4]/40 bg-[#0e1d17]",
      stepTime: "rounded-md bg-[#0e1d17] text-[#c5f4a4]",
      note: "rounded-xl border border-[#c5f4a4]/18 bg-[#142820] text-[#c5f4a4]",
    },
  },
};

const renderPanelRows = (rows: PanelRow[], palette: PanelBodyPalette, withBorderTop: boolean) => (
  <div className={withBorderTop ? `border-t ${palette.divider}` : ""}>
    {rows.map((row, idx) => (
      <div
        key={`${row.name}-${idx}`}
        className={`flex items-center justify-between gap-3 py-3 ${
          idx > 0 ? `border-t ${palette.subDivider}` : ""
        }`}
      >
        <div className="flex min-w-0 items-center gap-3">
          <div
            aria-hidden="true"
            className={`grid size-8 shrink-0 place-items-center text-[length:var(--text-label)] font-semibold ${palette.avatar}`}
          >
            {initials(row.name)}
          </div>
          <p className={`min-w-0 truncate text-[length:var(--text-small)] font-medium ${palette.textPrimary}`}>
            {row.name}
          </p>
        </div>
        <p
          className={`shrink-0 whitespace-nowrap px-2.5 py-0.5 text-[length:var(--text-label)] font-medium ${
            row.tone === "done" ? palette.pillDone : palette.pillPending
          }`}
        >
          {row.status}
        </p>
      </div>
    ))}
  </div>
);

const renderPanelStats = (
  stats: PanelStat[],
  palette: PanelBodyPalette,
  layout: "grid" | "stack" = "grid",
) => (
  <div className={layout === "stack" ? "grid grid-cols-2 gap-3 lg:grid-cols-1" : "grid grid-cols-2 gap-3"}>
    {stats.map((stat, idx) => (
      <div
        key={`${stat.label}-${idx}`}
        className={
          layout === "stack"
            ? `flex flex-wrap items-center justify-between gap-2 px-4 py-3 ${palette.surface}`
            : `p-3.5 ${palette.surface}`
        }
      >
        <div className="min-w-0">
          <p className={`text-[length:var(--text-label)] ${palette.textMuted}`}>
            {stat.label}
          </p>
          <p
            className={`${layout === "stack" ? "mt-0.5" : "mt-1"} text-[length:var(--text-h3)] font-semibold leading-none tabular-nums ${palette.textPrimary}`}
          >
            {stat.value}
          </p>
        </div>
        {stat.delta && (
          <p
            dir={/[\u0600-\u06FF]/.test(stat.delta) ? undefined : "ltr"}
            className={`${layout === "stack" ? "shrink-0" : "mt-2 inline-block"} px-2 py-0.5 text-[length:var(--text-label)] font-medium tabular-nums ${
              idx === 0 ? palette.deltaPrimary : palette.deltaSecondary
            }`}
          >
            {stat.delta}
          </p>
        )}
      </div>
    ))}
  </div>
);

const renderPanelChart = (
  values: number[],
  chartType: "bars" | "line",
  theme: ServiceDemoTheme,
  palette: PanelBodyPalette,
  after: boolean,
  className = "",
) => {
  if (chartType === "line") {
    const pts = chartPoints(values);
    const lastPt = pts[pts.length - 1];
    const gradId = `${theme}-area-grad`;
    return (
      <div className={`flex items-center p-4 ${palette.surface} ${className}`}>
        <svg
          viewBox={`0 0 ${CHART_W} ${CHART_H}`}
          aria-hidden="true"
          className="block h-[5.75rem] w-full overflow-visible"
        >
          {after && (
            <defs>
              <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={palette.areaColor} stopOpacity={palette.areaOpacity} />
                <stop offset="100%" stopColor={palette.areaColor} stopOpacity="0.02" />
              </linearGradient>
            </defs>
          )}
          {after && <path d={areaPath(values)} fill={`url(#${gradId})`} />}
          <path
            d={linePath(values)}
            fill="none"
            stroke={palette.lineColor}
            strokeWidth={after ? 2.5 : 1.5}
            strokeDasharray={after ? undefined : "5 5"}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {after && lastPt && (
            <>
              <circle cx={lastPt.x} cy={lastPt.y} r="7" fill={palette.lineColor} fillOpacity="0.28" />
              <circle cx={lastPt.x} cy={lastPt.y} r="3.5" fill={palette.dotFill} stroke={palette.dotRing} strokeWidth="1.5" />
            </>
          )}
        </svg>
      </div>
    );
  }

  const max = Math.max(...values, 1);
  return (
    <div className={`p-4 ${palette.surface} ${className}`}>
      <div className="flex h-[5.25rem] items-end gap-2" aria-hidden="true">
        {values.map((val, idx) => {
          const last = idx === values.length - 1;
          return (
            <div
              key={idx}
              style={{ height: `${Math.max(14, (val / max) * 100)}%` }}
              className={`flex-1 ${
                last ? palette.barLast : idx >= values.length - 3 ? palette.barMid : palette.barBase
              }`}
            />
          );
        })}
      </div>
    </div>
  );
};

const renderPanelSteps = (
  steps: PanelStep[],
  palette: PanelBodyPalette,
  after: boolean,
  withBorderTop: boolean,
) => (
  <ol className={`${withBorderTop ? `border-t pt-4 ${palette.divider}` : ""}`}>
    {steps.map((step, idx) => {
      const next = steps[idx + 1];
      return (
        <li key={`${step.name}-${idx}`} className="relative flex items-start gap-3 pb-4 last:pb-0">
          {next && (
            <div
              aria-hidden="true"
              className={`absolute start-[0.58rem] top-[1.35rem] h-[calc(100%-1.35rem)] w-px ${
                next.done ? palette.stepLineDone : palette.stepLinePending
              }`}
            />
          )}
          <div
            aria-hidden="true"
            className={`mt-0.5 grid size-5 shrink-0 place-items-center ${
              step.done ? palette.stepDotDone : palette.stepDotPending
            }`}
          >
            {after && step.done && <Check size={11} strokeWidth={3} />}
          </div>
          <p
            className={`min-w-0 flex-1 text-[length:var(--text-small)] font-medium ${
              after ? (step.done ? palette.textPrimary : palette.textMuted) : palette.textPrimary
            }`}
          >
            {step.name}
          </p>
          {step.time && (
            <p
              className={`shrink-0 whitespace-nowrap px-2 py-0.5 text-[length:var(--text-label)] tabular-nums ${palette.stepTime}`}
            >
              {step.time}
            </p>
          )}
        </li>
      );
    })}
  </ol>
);

const renderPanelNote = (note: string, palette: PanelBodyPalette) => (
  <p className={`mt-3 px-3 py-2.5 text-[length:var(--text-label)] leading-[1.45] ${palette.note}`}>
    {note}
  </p>
);

/* -------------------------------------------------------------------------- */
/* Demo 1: E-Commerce — Flat Grey Ledger vs Warm Espresso & Cream Boutique    */
/* -------------------------------------------------------------------------- */

const EcommerceLayer = ({ item, mode }: { item: ServiceComparisonItem; mode: "before" | "after" }) => {
  const after = mode === "after";
  const panel = item.panel;
  const Icon = ICONS[panel?.icon ?? ""] ?? ShoppingBag;
  const palette = PANEL_BODY_PALETTES.ecommerce[mode];
  const chart = (panel?.chart ?? []).filter(Number.isFinite);
  const hasRows = Boolean(panel?.rows && panel.rows.length > 0);
  const hasStats = Boolean(panel?.stats && panel.stats.length > 0);
  const hasChart = chart.length > 1;
  const hasSteps = Boolean(panel?.steps && panel.steps.length > 0);

  return (
    <StageFrame
      bgClassName={after ? "bg-[#142820] text-[#f5f4ef]" : "bg-[#e5e7eb] text-[#27272a]"}
      layoutClassName="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-12"
      backdrop={
        after ? (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(58%_68%_at_82%_20%,rgba(234,138,62,0.30)_0%,transparent_64%),radial-gradient(48%_56%_at_12%_88%,rgba(194,89,42,0.22)_0%,transparent_70%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-30 bg-[repeating-linear-gradient(-45deg,rgba(250,244,236,0.06)_0px,rgba(250,244,236,0.06)_1px,transparent_1px,transparent_18px)]"
            />
          </>
        ) : (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(to_bottom,rgba(39,39,42,0.06)_0px,rgba(39,39,42,0.06)_1px,transparent_1px,transparent_32px)]"
          />
        )
      }
    >
      <div className="relative z-10 min-w-0">
        <div
          className={`inline-flex items-center gap-2 px-3 py-1 text-[length:var(--text-label)] font-medium ${
            after
              ? "rounded-full border border-[#f5c79e]/30 bg-[#3a2319] text-[#fcd9a8]"
              : "rounded-none border border-[#a1a1aa] bg-[#f4f4f5] text-[#52525b]"
          }`}
        >
          <p>{item.title}</p>
        </div>

        <h3
          className={`mt-5 text-balance text-[length:var(--text-h2)] font-medium leading-[1.08] tracking-[var(--heading-tracking)] ${
            after ? "text-[#faf4ec]" : "text-[#3f3f46]"
          }`}
        >
          {item.heading ?? item.title}
        </h3>

        {item.description && (
          <p
            className={`mt-4 max-w-[42ch] text-balance text-[length:var(--text-body)] leading-[1.55] ${
              after ? "text-[#d9c4b0]" : "text-[#52525b]"
            }`}
          >
            {item.description}
          </p>
        )}

        {item.points && item.points.length > 0 && (
          <ul className="mt-6 flex flex-col gap-2.5">
            {item.points.map((point) => (
              <li key={point} className="flex items-center gap-2.5">
                {after ? (
                  <div className="grid size-5 shrink-0 place-items-center rounded-full bg-[#e69a57] text-[#1f1410]">
                    <Check size={12} strokeWidth={2.75} aria-hidden="true" />
                  </div>
                ) : (
                  <div className="grid size-5 shrink-0 place-items-center" aria-hidden="true">
                    <span className="size-2.5 rounded-none border border-[#71717a] bg-transparent" />
                  </div>
                )}
                <p
                  className={`text-[length:var(--text-small)] leading-[1.4] ${
                    after ? "text-[#f2e5d5]" : "text-[#52525b]"
                  }`}
                >
                  {point}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>

      {panel && (
        <div
          className={`relative z-10 min-w-0 p-[clamp(1.15rem,2.1vw,1.65rem)] ${
            after
              ? "rounded-2xl border border-[#ebd9c5] bg-[#fcf8f3] text-[#261812] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.55)]"
              : "rounded-none border-2 border-[#a1a1aa] bg-[#f4f4f5] text-[#3f3f46]"
          }`}
        >
          <div className="flex items-center gap-3 pb-4">
            <div
              className={`grid size-9 shrink-0 place-items-center ${
                after
                  ? "rounded-xl bg-[#142820] text-white"
                  : "rounded-none border border-[#a1a1aa] bg-[#e4e4e7] text-[#52525b]"
              }`}
              aria-hidden="true"
            >
              <Icon size={16} />
            </div>
            <div className="min-w-0 flex-1">
              <p className={`truncate text-[length:var(--text-body)] font-semibold ${after ? "text-[#261812]" : "text-[#3f3f46]"}`}>
                {panel.title}
              </p>
            </div>
            {panel.meta && (
              <p
                className={`shrink-0 whitespace-nowrap border px-2.5 py-0.5 text-[length:var(--text-label)] font-medium ${
                  after
                    ? "rounded-full border-[#e6ccb2] bg-[#f6eadc] text-[#8a3410]"
                    : "rounded-none border-[#a1a1aa] bg-[#e4e4e7] text-[#52525b]"
                }`}
              >
                {panel.meta}
              </p>
            )}
          </div>

          {hasRows && renderPanelRows(panel.rows!, palette, true)}

          {(hasStats || hasChart) && (
            <div className={`space-y-3 ${hasRows ? "mt-3" : `border-t pt-4 ${palette.divider}`}`}>
              {hasStats && renderPanelStats(panel.stats!, palette)}
              {hasChart && renderPanelChart(chart, panel.chartType ?? "bars", "ecommerce", palette, after)}
            </div>
          )}

          {hasSteps && (
            <div className={hasRows || hasStats || hasChart ? `mt-3 border-t pt-4 ${palette.divider}` : ""}>
              {renderPanelSteps(panel.steps!, palette, after, !(hasRows || hasStats || hasChart))}
            </div>
          )}

          {panel.note && renderPanelNote(panel.note, palette)}

          {panel.action &&
            (after ? (
              <a
                href={panel.actionHref ?? "#contact"}
                className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl border border-transparent bg-[#142820] px-4 py-2.5 text-[length:var(--text-small)] font-medium text-white transition-colors hover:bg-[#0e1d17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#142820] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fcf8f3]"
              >
                <span>{panel.action}</span>
                <ArrowUpRight size={15} className="rtl:-scale-x-100" aria-hidden="true" />
              </a>
            ) : (
              <div className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-none border border-[#a1a1aa] bg-[#d4d4d8] px-4 py-2.5 text-[length:var(--text-small)] font-medium text-[#52525b]">
                <span>{panel.action}</span>
                <span aria-hidden="true" className="size-[15px] shrink-0" />
              </div>
            ))}
        </div>
      )}
    </StageFrame>
  );
};

/* -------------------------------------------------------------------------- */
/* Demo 2: Smart Ordering — Dark Legacy POS vs Bright Mint-Teal & Coral OS    */
/* -------------------------------------------------------------------------- */

const OrderingLayer = ({ item, mode }: { item: ServiceComparisonItem; mode: "before" | "after" }) => {
  const after = mode === "after";
  const panel = item.panel;
  const Icon = ICONS[panel?.icon ?? ""] ?? ListChecks;
  const palette = PANEL_BODY_PALETTES.ordering[mode];
  const chart = (panel?.chart ?? []).filter(Number.isFinite);
  const hasStats = Boolean(panel?.stats && panel.stats.length > 0);
  const hasChart = chart.length > 1;
  const hasRows = Boolean(panel?.rows && panel.rows.length > 0);
  const hasSteps = Boolean(panel?.steps && panel.steps.length > 0);

  return (
    <StageFrame
      bgClassName={after ? "bg-[#f5f4ef] text-[#142820]" : "bg-[#1e2124] text-[#d1d5db]"}
      layoutClassName="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-12"
      backdrop={
        after ? (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_65%_at_88%_18%,rgba(13,148,136,0.16)_0%,transparent_65%),radial-gradient(46%_54%_at_12%_86%,rgba(232,93,53,0.13)_0%,transparent_70%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(15,41,34,0.10)_1px,transparent_1px)] bg-[size:1.5rem_1.5rem]"
            />
          </>
        ) : (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(to_bottom,rgba(255,255,255,0.035)_0px,rgba(255,255,255,0.035)_1px,transparent_1px,transparent_6px)]"
          />
        )
      }
    >
      <div className="relative z-10 min-w-0">
        <div
          className={`inline-flex items-center gap-2 px-3 py-1 text-[length:var(--text-label)] font-medium ${
            after
              ? "rounded-full border border-[#142820]/25 bg-white text-[#142820]"
              : "rounded-none border border-[#4b5563] bg-[#2a2e33] text-[#9ca3af]"
          }`}
        >
          <span
            aria-hidden="true"
            className={`size-1.5 ${after ? "rounded-full bg-[#e85d35]" : "rounded-none bg-[#6b7280]"}`}
          />
          <p>{item.title}</p>
        </div>

        <h3
          className={`mt-5 text-balance text-[length:var(--text-h2)] font-medium leading-[1.08] tracking-[var(--heading-tracking)] ${
            after ? "text-[#0f2922]" : "text-[#e5e7eb]"
          }`}
        >
          {item.heading ?? item.title}
        </h3>

        {item.description && (
          <p
            className={`mt-4 max-w-[42ch] text-balance text-[length:var(--text-body)] leading-[1.55] ${
              after ? "text-[#3f5f56]" : "text-[#9ca3af]"
            }`}
          >
            {item.description}
          </p>
        )}

        {item.points && item.points.length > 0 && (
          <ul className="mt-6 flex flex-col gap-2.5">
            {item.points.map((point) => (
              <li key={point} className="flex items-center gap-2.5">
                {after ? (
                  <div className="grid size-5 shrink-0 place-items-center rounded-full bg-[#142820] text-white">
                    <Check size={12} strokeWidth={2.75} aria-hidden="true" />
                  </div>
                ) : (
                  <div className="grid size-5 shrink-0 place-items-center" aria-hidden="true">
                    <span className="size-2 rounded-none bg-[#6b7280]" />
                  </div>
                )}
                <p
                  className={`text-[length:var(--text-small)] leading-[1.4] ${
                    after ? "text-[#1d3f35]" : "text-[#9ca3af]"
                  }`}
                >
                  {point}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>

      {panel && (
        <div
          className={`relative z-10 min-w-0 p-[clamp(1.15rem,2.1vw,1.65rem)] ${
            after
              ? "rounded-3xl border border-[#d6e4de] bg-white text-[#0f2922] shadow-[0_24px_56px_-22px_rgba(15,41,34,0.20)]"
              : "rounded-none border border-[#4b5563] bg-[#282c31] text-[#d1d5db]"
          }`}
        >
          <div className="flex items-center gap-3 pb-4">
            <div
              className={`grid size-9 shrink-0 place-items-center ${
                after
                  ? "rounded-2xl bg-[#c5f4a4] text-[#142820]"
                  : "rounded-none border border-[#4b5563] bg-[#1e2124] text-[#9ca3af]"
              }`}
              aria-hidden="true"
            >
              <Icon size={16} />
            </div>
            <p className={`min-w-0 flex-1 truncate text-[length:var(--text-body)] font-semibold ${after ? "text-[#0f2922]" : "text-[#e5e7eb]"}`}>
              {panel.title}
            </p>
            {panel.meta && (
              <p
                className={`shrink-0 whitespace-nowrap border px-2.5 py-0.5 text-[length:var(--text-label)] font-medium ${
                  after
                    ? "rounded-full border-transparent bg-[#ffedd5] text-[#c2410c]"
                    : "rounded-none border-[#4b5563] text-[#9ca3af]"
                }`}
              >
                {panel.meta}
              </p>
            )}
          </div>

          {(hasStats || hasChart) && (
            <div className={`border-t pt-4 ${palette.divider}`}>
              {hasStats && renderPanelStats(panel.stats!, palette)}
              {hasChart &&
                renderPanelChart(
                  chart,
                  panel.chartType ?? "bars",
                  "ordering",
                  palette,
                  after,
                  hasStats ? "mt-3" : "",
                )}
            </div>
          )}

          {hasRows && (
            <div className={hasStats || hasChart ? "mt-3" : ""}>
              {renderPanelRows(panel.rows!, palette, true)}
            </div>
          )}

          {hasSteps && (
            <div className={hasStats || hasChart || hasRows ? `mt-3 border-t pt-4 ${palette.divider}` : ""}>
              {renderPanelSteps(panel.steps!, palette, after, !(hasStats || hasChart || hasRows))}
            </div>
          )}

          {panel.note && renderPanelNote(panel.note, palette)}

          {panel.action &&
            (after ? (
              <a
                href={panel.actionHref ?? "#contact"}
                className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-full border border-transparent bg-[#0f2922] px-4 py-2.5 text-[length:var(--text-small)] font-medium text-white transition-colors hover:bg-[#163b31] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#142820] focus-visible:ring-offset-2"
              >
                <span>{panel.action}</span>
                <ArrowUpRight size={15} className="rtl:-scale-x-100" aria-hidden="true" />
              </a>
            ) : (
              <div className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-none border border-[#4b5563] bg-[#32373d] px-4 py-2.5 text-[length:var(--text-small)] font-medium text-[#9ca3af]">
                <span>{panel.action}</span>
                <span aria-hidden="true" className="size-[15px] shrink-0" />
              </div>
            ))}
        </div>
      )}
    </StageFrame>
  );
};

/* -------------------------------------------------------------------------- */
/* Demo 3: Booking Systems — Reversed Split (Panel Left / Copy Right)         */
/*         Lined Parchment Pad vs Midnight Sapphire Concierge Suite           */
/* -------------------------------------------------------------------------- */

const BookingLayer = ({ item, mode }: { item: ServiceComparisonItem; mode: "before" | "after" }) => {
  const after = mode === "after";
  const panel = item.panel;
  const Icon = ICONS[panel?.icon ?? ""] ?? Calendar;
  const palette = PANEL_BODY_PALETTES.booking[mode];
  const chart = (panel?.chart ?? []).filter(Number.isFinite);
  const hasSteps = Boolean(panel?.steps && panel.steps.length > 0);
  const hasRows = Boolean(panel?.rows && panel.rows.length > 0);
  const hasStats = Boolean(panel?.stats && panel.stats.length > 0);
  const hasChart = chart.length > 1;

  return (
    <StageFrame
      bgClassName={after ? "bg-[#10211c] text-[#f0f7ff]" : "bg-[#ebe5dc] text-[#3f3932]"}
      layoutClassName="grid items-center gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:gap-12"
      backdrop={
        after ? (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_65%_at_18%_22%,rgba(56,189,248,0.24)_0%,transparent_66%),radial-gradient(46%_54%_at_88%_82%,rgba(99,102,241,0.24)_0%,transparent_70%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(125,211,252,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(125,211,252,0.07)_1px,transparent_1px)] bg-[size:2.75rem_2.75rem]"
            />
          </>
        ) : (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(107,98,87,0.10)_1px,transparent_1px)] bg-[size:3.5rem_100%]"
          />
        )
      }
    >
      {panel && (
        <div
          className={`relative z-10 order-2 min-w-0 p-[clamp(1.15rem,2.1vw,1.65rem)] lg:order-1 ${
            after
              ? "rounded-2xl border border-[#6cb9f3]/25 bg-[#142820]/85 text-[#f0f7ff] backdrop-blur-md shadow-[0_24px_60px_-24px_rgba(3,10,24,0.75)]"
              : "rounded-none border border-dashed border-[#a69b8d] bg-[#f5f1ea] text-[#4c443b]"
          }`}
        >
          <div className="flex items-center gap-3 pb-4">
            <div
              className={`grid size-9 shrink-0 place-items-center ${
                after
                  ? "rounded-xl bg-[#6cb9f3]/20 text-[#7dd3fc] border border-[#6cb9f3]/35"
                  : "rounded-none border border-[#a69b8d] bg-[#e6dfd4] text-[#6b6257]"
              }`}
              aria-hidden="true"
            >
              <Icon size={16} />
            </div>
            <p className={`min-w-0 flex-1 truncate text-[length:var(--text-body)] font-medium ${after ? "text-[#f0f7ff]" : "text-[#4c443b]"}`}>
              {panel.title}
            </p>
            {panel.meta && (
              <p
                className={`shrink-0 whitespace-nowrap border px-2.5 py-0.5 text-[length:var(--text-label)] ${
                  after
                    ? "rounded-full border-[#6cb9f3]/30 bg-[#6cb9f3]/12 text-[#bae6fd]"
                    : "rounded-none border-[#b8ae9f] text-[#6b6257]"
                }`}
              >
                {panel.meta}
              </p>
            )}
          </div>

          {hasSteps && renderPanelSteps(panel.steps!, palette, after, true)}

          {hasRows && (
            <div className={hasSteps ? "mt-3" : ""}>
              {renderPanelRows(panel.rows!, palette, true)}
            </div>
          )}

          {(hasStats || hasChart) && (
            <div className={`space-y-3 ${hasSteps || hasRows ? `mt-3 border-t pt-4 ${palette.divider}` : `border-t pt-4 ${palette.divider}`}`}>
              {hasStats && renderPanelStats(panel.stats!, palette)}
              {hasChart && renderPanelChart(chart, panel.chartType ?? "line", "booking", palette, after)}
            </div>
          )}

          {panel.note && renderPanelNote(panel.note, palette)}

          {panel.action &&
            (after ? (
              <a
                href={panel.actionHref ?? "#contact"}
                className="mt-5 flex w-full items-center justify-center gap-1.5 rounded-xl border border-transparent bg-[#6cb9f3] px-4 py-2.5 text-[length:var(--text-small)] font-semibold text-[#081224] transition-colors hover:bg-[#7dd3fc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6cb9f3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#142820]"
              >
                <span>{panel.action}</span>
                <ArrowUpRight size={15} className="rtl:-scale-x-100" aria-hidden="true" />
              </a>
            ) : (
              <div className="mt-5 flex w-full items-center justify-center gap-1.5 rounded-none border border-[#a69b8d] bg-[#e2dbd0] px-4 py-2.5 text-[length:var(--text-small)] font-medium text-[#5e554a]">
                <span>{panel.action}</span>
                <span aria-hidden="true" className="size-[15px] shrink-0" />
              </div>
            ))}
        </div>
      )}

      <div className="relative z-10 order-1 min-w-0 lg:order-2">
        <div
          className={`inline-flex items-center gap-2 px-3 py-1 text-[length:var(--text-label)] font-medium ${
            after
              ? "rounded-full border border-[#6cb9f3]/30 bg-[#6cb9f3]/12 text-[#7dd3fc]"
              : "rounded-none border border-dashed border-[#a69b8d] bg-[#f5f1ea] text-[#6b6257]"
          }`}
        >
          <p>{item.title}</p>
        </div>

        <h3
          className={`mt-5 text-balance text-[length:var(--text-h2)] font-medium leading-[1.08] tracking-[var(--heading-tracking)] ${
            after ? "text-[#f0f7ff]" : "text-[#4c443b]"
          }`}
        >
          {item.heading ?? item.title}
        </h3>

        {item.description && (
          <p
            className={`mt-4 max-w-[42ch] text-balance text-[length:var(--text-body)] leading-[1.55] ${
              after ? "text-[#a6c0de]" : "text-[#6b6257]"
            }`}
          >
            {item.description}
          </p>
        )}

        {item.points && item.points.length > 0 && (
          <ul className="mt-6 flex flex-col gap-2.5">
            {item.points.map((point) => (
              <li key={point} className="flex items-center gap-2.5">
                {after ? (
                  <div className="grid size-5 shrink-0 place-items-center rounded-full bg-[#6cb9f3]/20 text-[#7dd3fc]">
                    <Check size={12} strokeWidth={2.75} aria-hidden="true" />
                  </div>
                ) : (
                  <div className="grid size-5 shrink-0 place-items-center" aria-hidden="true">
                    <span className="size-2 rounded-none border border-[#8e8274]" />
                  </div>
                )}
                <p
                  className={`text-[length:var(--text-small)] leading-[1.4] ${
                    after ? "text-[#d7e8fb]" : "text-[#5e554a]"
                  }`}
                >
                  {point}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </StageFrame>
  );
};

/* -------------------------------------------------------------------------- */
/* Demo 4: Web Portals — Stacked Command Deck Layout                          */
/*         Washed-Out Intranet vs Obsidian Carbon & Electric Violet Console   */
/* -------------------------------------------------------------------------- */

const PortalsLayer = ({ item, mode }: { item: ServiceComparisonItem; mode: "before" | "after" }) => {
  const after = mode === "after";
  const panel = item.panel;
  const Icon = ICONS[panel?.icon ?? ""] ?? Rocket;
  const palette = PANEL_BODY_PALETTES.portals[mode];
  const chart = (panel?.chart ?? []).filter(Number.isFinite);
  const hasStats = Boolean(panel?.stats && panel.stats.length > 0);
  const hasChart = chart.length > 1;
  const hasRows = Boolean(panel?.rows && panel.rows.length > 0);
  const hasSteps = Boolean(panel?.steps && panel.steps.length > 0);

  return (
    <StageFrame
      bgClassName={after ? "bg-[#0e1d17] text-[#f5f4ef]" : "bg-[#e8ecf2] text-[#334155]"}
      layoutClassName="flex flex-col justify-center gap-7"
      backdrop={
        after ? (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_65%_at_50%_0%,rgba(124,58,237,0.28)_0%,transparent_65%),radial-gradient(45%_55%_at_85%_95%,rgba(192,132,252,0.16)_0%,transparent_70%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(167,139,250,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(167,139,250,0.06)_1px,transparent_1px)] bg-[size:3rem_3rem]"
            />
          </>
        ) : (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(51,65,85,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(51,65,85,0.07)_1px,transparent_1px)] bg-[size:2rem_2rem]"
          />
        )
      }
    >
      <div className="relative z-10 grid gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-end">
        <div className="min-w-0">
          <div
            className={`inline-flex items-center gap-2 px-3 py-1 text-[length:var(--text-label)] font-medium ${
              after
                ? "rounded-full border border-[#c5f4a4]/35 bg-[#c5f4a4]/20 text-[#c5f4a4]"
                : "rounded-none border border-[#94a3b8] bg-white text-[#475569]"
            }`}
          >
            <p>{item.title}</p>
          </div>
          <h3
            className={`mt-4 text-balance text-[length:var(--text-h2)] font-medium leading-[1.08] tracking-[var(--heading-tracking)] ${
              after ? "text-[#f5f3ff]" : "text-[#334155]"
            }`}
          >
            {item.heading ?? item.title}
          </h3>
        </div>

        <div className="min-w-0">
          {item.description && (
            <p
              className={`max-w-[44ch] text-balance text-[length:var(--text-body)] leading-[1.55] ${
                after ? "text-[#b8acd4]" : "text-[#526072]"
              }`}
            >
              {item.description}
            </p>
          )}
          {item.points && item.points.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {item.points.map((point) => (
                <div
                  key={point}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[length:var(--text-label)] ${
                    after
                      ? "rounded-full border border-[#c5f4a4]/25 bg-[#142820] text-[#c5f4a4]"
                      : "rounded-none border border-dashed border-[#94a3b8] bg-[#f4f6f9] text-[#475569]"
                  }`}
                >
                  {after ? (
                    <Check size={11} strokeWidth={2.75} className="shrink-0 text-[#c5f4a4]" aria-hidden="true" />
                  ) : (
                    <span aria-hidden="true" className="grid size-[11px] shrink-0 place-items-center">
                      <span className="size-1.5 rounded-none border border-[#64748b]" />
                    </span>
                  )}
                  <span>{point}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {panel && (
        <div
          className={`relative z-10 p-[clamp(1.1rem,2vw,1.5rem)] ${
            after
              ? "rounded-2xl border border-[#c5f4a4]/25 bg-[#0e1d17]/90 text-[#f5f3ff] backdrop-blur-md shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)]"
              : "rounded-none border border-dashed border-[#94a3b8] bg-[#f8fafc] text-[#334155]"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
            <div className="flex min-w-0 items-center gap-3">
              <div
                className={`grid size-8 shrink-0 place-items-center ${
                  after
                    ? "rounded-lg border border-transparent bg-[#c5f4a4] text-[#142820]"
                    : "rounded-none border border-[#94a3b8] bg-[#e2e8f0] text-[#475569]"
                }`}
                aria-hidden="true"
              >
                <Icon size={15} />
              </div>
              <p className={`truncate text-[length:var(--text-body)] font-medium ${after ? "text-[#f5f3ff]" : "text-[#334155]"}`}>
                {panel.title}
              </p>
              {panel.meta && (
                <p
                  className={`shrink-0 whitespace-nowrap border px-2.5 py-0.5 text-[length:var(--text-label)] ${
                    after
                      ? "rounded-full border-transparent bg-[#c5f4a4]/15 text-[#c5f4a4]"
                      : "rounded-none border-[#cbd5e1] text-[#64748b]"
                  }`}
                >
                  {panel.meta}
                </p>
              )}
            </div>

            {panel.action &&
              (after ? (
                <a
                  href={panel.actionHref ?? "#contact"}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-transparent bg-[#c5f4a4] px-4 py-2 text-[length:var(--text-small)] font-semibold text-[#142820] transition-colors hover:bg-[#b5e990] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c5f4a4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0e1d17]"
                >
                  <span>{panel.action}</span>
                  <ArrowUpRight size={14} className="shrink-0 rtl:-scale-x-100" aria-hidden="true" />
                </a>
              ) : (
                <div className="inline-flex items-center gap-1.5 rounded-none border border-[#94a3b8] bg-[#e2e8f0] px-4 py-2 text-[length:var(--text-small)] font-medium text-[#475569]">
                  <span>{panel.action}</span>
                  <span aria-hidden="true" className="size-[14px] shrink-0" />
                </div>
              ))}
          </div>

          {(hasStats || hasChart) && (
            <div
              className={`grid gap-3 border-t pt-4 ${
                hasStats && hasChart ? "lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)]" : ""
              } ${palette.divider}`}
            >
              {hasStats && renderPanelStats(panel.stats!, palette, "stack")}
              {hasChart && renderPanelChart(chart, panel.chartType ?? "line", "portals", palette, after)}
            </div>
          )}

          {hasRows && (
            <div className={hasStats || hasChart ? "mt-3" : ""}>
              {renderPanelRows(panel.rows!, palette, true)}
            </div>
          )}

          {hasSteps && (
            <div className={hasStats || hasChart || hasRows ? `mt-3 border-t pt-4 ${palette.divider}` : ""}>
              {renderPanelSteps(panel.steps!, palette, after, !(hasStats || hasChart || hasRows))}
            </div>
          )}

          {panel.note && renderPanelNote(panel.note, palette)}
        </div>
      )}
    </StageFrame>
  );
};

const FallbackIcon = LayoutGrid;

const renderDemoLayer = (
  item: ServiceComparisonItem,
  theme: ServiceDemoTheme,
  mode: "before" | "after",
) => {
  switch (theme) {
    case "ecommerce":
      return <EcommerceLayer item={item} mode={mode} />;
    case "ordering":
      return <OrderingLayer item={item} mode={mode} />;
    case "booking":
      return <BookingLayer item={item} mode={mode} />;
    case "portals":
      return <PortalsLayer item={item} mode={mode} />;
    default: {
      const Icon = FallbackIcon;
      return (
        <div className="p-8">
          <Icon aria-hidden="true" />
        </div>
      );
    }
  }
};

export default function ServicesBeforeAfterSection({
  label = "Before & After",
  title = "Legacy workflows vs. tailored platforms.",
  mutedTitle = "tailored platforms.",
  description = "Drag the divider to compare standard layouts with our custom digital experiences built for Omani brands.",
  beforeLabel = "Before",
  afterLabel = "After",
  items,
  className = "",
}: ServicesBeforeAfterSectionProps) {
  const reduce = useReducedMotion();
  const { ease, base } = useKitMotion();
  const [active, setActive] = useState(0);
  const safeIndex = Math.min(active, Math.max(0, items.length - 1));
  const current = items[safeIndex];

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -8% 0px" },
    transition: { duration: base, ease, delay },
  });

  if (!current) return null;

  const currentTheme = resolveTheme(current, safeIndex);
  const chrome = SLIDER_CHROME[currentTheme];

  return (
    <section aria-label={label || title} className={`py-[var(--section-space)] text-foreground ${className}`}>
      <div className="mx-auto w-[var(--container)]">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-end lg:gap-12">
          <div className="min-w-0">
            {label && (
              <motion.div {...rise(0)} className="liquid-glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[length:var(--text-small)] font-semibold text-deep">
                <Sparkle size={12} fill="currentColor" aria-hidden="true" />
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
          {description && (
            <div className="min-w-0">
              <motion.p {...rise(0.12)} className="text-balance text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground">
                {description}
              </motion.p>
            </div>
          )}
        </div>

        {items.length > 1 && (
          <motion.div
            {...rise(0.16)}
            role="tablist"
            aria-label="Compare services"
            className="mt-[clamp(1.75rem,3vw,2.5rem)] flex flex-wrap gap-2"
          >
            {items.map((item, index) => {
              const selected = index === safeIndex;
              const tabTheme = resolveTheme(item, index);
              return (
                <button
                  key={`${item.title}-${index}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(index)}
                  className={`inline-flex min-h-10 items-center gap-2 rounded-[var(--radius-button)] border px-4 text-[length:var(--text-small)] font-semibold transition-colors duration-300 cursor-pointer ${
                    selected
                      ? "border-deep bg-deep text-primary-foreground shadow-[0_6px_18px_-8px_rgba(20,40,32,0.45)]"
                      : "border-deep/12 bg-card text-foreground/80 hover:border-deep/25 hover:text-deep"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`size-2 shrink-0 rounded-full ${selected && tabTheme === "portals" ? "bg-secondary" : SLIDER_CHROME[tabTheme].tabDot}`}
                  />
                  <span>{item.title}</span>
                </button>
              );
            })}
          </motion.div>
        )}

        <motion.div {...rise(0.2)} className="mt-6">
          <BeforeAfterSplitSlider
            initial={46}
            beforeLabel={beforeLabel}
            afterLabel={afterLabel}
            beforeLabelClassName={chrome.beforeBadge}
            afterLabelClassName={chrome.afterBadge}
            handleBarClassName={chrome.handleBar}
            handleKnobClassName={chrome.handleKnob}
            ariaLabel={`Compare ${current.title} before and after`}
            beforeContent={renderDemoLayer(current, currentTheme, "before")}
            afterContent={renderDemoLayer(current, currentTheme, "after")}
          />
        </motion.div>
      </div>
    </section>
  );
}

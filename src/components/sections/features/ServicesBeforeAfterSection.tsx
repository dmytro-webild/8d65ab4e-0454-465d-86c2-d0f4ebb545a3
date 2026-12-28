import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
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

const CHART_W = 280;
const CHART_H = 72;
const CHART_PAD = 6;

const linePath = (values: number[]) => {
  if (values.length < 2) return "";
  const min = Math.min(...values);
  const range = Math.max(...values) - min || 1;
  return values
    .map((value, index) => {
      const x = CHART_PAD + (index / (values.length - 1)) * (CHART_W - CHART_PAD * 2);
      const y = CHART_H - CHART_PAD - ((value - min) / range) * (CHART_H - CHART_PAD * 2);
      return `${index ? "L" : "M"}${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(" ");
};

const ServiceLayer = ({ item, mode }: { item: ServiceComparisonItem; mode: "before" | "after" }) => {
  const after = mode === "after";
  const panel = item.panel;
  const Icon = ICONS[panel?.icon ?? ""] ?? LayoutGrid;
  const chart = (panel?.chart ?? []).filter(Number.isFinite);
  const max = Math.max(...chart, 1);

  return (
    <div
      className={`relative grid min-h-[26rem] w-full items-center gap-8 px-[clamp(1.5rem,4vw,4rem)] py-[clamp(3.75rem,5vw,4.75rem)] md:min-h-[29rem] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-12 ${
        after
          ? "bg-deep text-primary-foreground"
          : "bg-muted text-foreground"
      }`}
    >
      {after ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_80%_20%,color-mix(in_srgb,var(--secondary)_22%,transparent)_0%,transparent_65%),radial-gradient(45%_55%_at_15%_90%,color-mix(in_srgb,var(--secondary)_10%,transparent)_0%,transparent_70%)]"
        />
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_srgb,var(--foreground)_5%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--foreground)_5%,transparent)_1px,transparent_1px)] bg-[size:2.5rem_2.5rem]"
        />
      )}

      <div className="relative z-10 min-w-0">
        <div
          className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[length:var(--text-label)] font-medium ${
            after
              ? "border border-white/15 bg-white/10 text-secondary"
              : "border border-dashed border-foreground/25 bg-background/70 text-muted-foreground"
          }`}
        >
          <p>{item.title}</p>
        </div>

        <h3
          className={`mt-5 text-balance text-[length:var(--text-h2)] font-medium leading-[1.08] tracking-[var(--heading-tracking)] ${
            after
              ? "text-primary-foreground"
              : "text-foreground/65"
          }`}
        >
          {item.heading ?? item.title}
        </h3>

        {item.description && (
          <p
            className={`mt-4 max-w-[42ch] text-balance text-[length:var(--text-body)] leading-[1.55] ${
              after ? "text-white/75" : "text-muted-foreground/85"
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
                  <div className="grid size-5 shrink-0 place-items-center rounded-full bg-secondary text-secondary-foreground">
                    <Check size={12} strokeWidth={2.5} aria-hidden="true" />
                  </div>
                ) : (
                  <div className="grid size-5 shrink-0 place-items-center" aria-hidden="true">
                    <span className="size-2 rounded-none border border-foreground/35 bg-transparent" />
                  </div>
                )}
                <p
                  className={`text-[length:var(--text-small)] leading-[1.4] ${
                    after ? "text-white/90" : "text-muted-foreground"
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
          className={`relative z-10 min-w-0 p-[clamp(1.1rem,2vw,1.65rem)] ${
            after
              ? "rounded-[var(--radius-card)] border border-white/15 bg-white/[0.07] text-primary-foreground backdrop-blur-md"
              : "rounded-none border border-dashed border-foreground/25 bg-background text-foreground/75"
          }`}
        >
          <div className="flex items-center gap-3 pb-4">
            <div
              className={`grid size-8 shrink-0 place-items-center ${
                after
                  ? "rounded-lg bg-secondary text-secondary-foreground"
                  : "rounded-none border border-foreground/25 bg-muted text-muted-foreground"
              }`}
              aria-hidden="true"
            >
              <Icon size={15} />
            </div>
            <p className={`min-w-0 flex-1 truncate text-[length:var(--text-body)] font-medium ${after ? "text-primary-foreground" : "text-foreground/70"}`}>
              {panel.title}
            </p>
            {panel.meta && (
              <p
                className={`shrink-0 whitespace-nowrap border px-2.5 py-0.5 text-[length:var(--text-label)] ${
                  after
                    ? "rounded-full border-transparent bg-white/10 text-white/80"
                    : "border-foreground/15 text-muted-foreground"
                }`}
              >
                {panel.meta}
              </p>
            )}
          </div>

          {panel.variant === "status" && panel.rows && (
            <div className={`border-t ${after ? "border-white/12" : "border-dashed border-foreground/20"}`}>
              {panel.rows.map((row, idx) => (
                <div
                  key={`${row.name}-${idx}`}
                  className={`flex items-center justify-between gap-3 py-3 ${
                    idx > 0
                      ? after
                        ? "border-t border-white/10"
                        : "border-t border-dashed border-foreground/15"
                      : ""
                  }`}
                >
                  <p className={`min-w-0 truncate text-[length:var(--text-small)] ${after ? "text-white/95" : "text-foreground/65"}`}>
                    {row.name}
                  </p>
                  <p
                    className={`shrink-0 whitespace-nowrap border px-2.5 py-0.5 text-[length:var(--text-label)] font-medium ${
                      after
                        ? row.tone === "done"
                          ? "rounded-full border-transparent bg-secondary text-secondary-foreground"
                          : "rounded-full border-transparent bg-white/15 text-white/90"
                        : "rounded-none border-foreground/20 text-muted-foreground"
                    }`}
                  >
                    {row.status}
                  </p>
                </div>
              ))}
            </div>
          )}

          {panel.variant === "metrics" && (
            <div className={`border-t pt-4 ${after ? "border-white/12" : "border-dashed border-foreground/20"}`}>
              {panel.stats && (
                <div className="grid grid-cols-2 gap-3">
                  {panel.stats.map((stat, idx) => (
                    <div
                      key={`${stat.label}-${idx}`}
                      className={`p-3 ${
                        after
                          ? "rounded-[var(--radius)] border border-white/10 bg-white/[0.06]"
                          : "rounded-none border border-dashed border-foreground/20 bg-muted/60"
                      }`}
                    >
                      <p className={`text-[length:var(--text-label)] ${after ? "text-white/65" : "text-muted-foreground"}`}>
                        {stat.label}
                      </p>
                      <p className={`mt-1 text-[length:var(--text-h3)] font-medium leading-none tabular-nums ${after ? "text-primary-foreground" : "text-foreground/65"}`}>
                        {stat.value}
                      </p>
                      {stat.delta && (
                        <p className={`mt-1.5 text-[length:var(--text-label)] tabular-nums ${after ? "text-secondary" : "text-muted-foreground"}`}>
                          {stat.delta}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {chart.length > 1 && (
                <div
                  className={`mt-3 p-3.5 ${
                    after
                      ? "rounded-[var(--radius)] border border-white/10 bg-white/[0.06]"
                      : "rounded-none border border-dashed border-foreground/20 bg-muted/60"
                  }`}
                >
                  {panel.chartType === "line" ? (
                    <svg viewBox={`0 0 ${CHART_W} ${CHART_H}`} aria-hidden="true" className={`block h-[4.5rem] w-full overflow-visible ${after ? "text-secondary" : "text-foreground/35"}`}>
                      <path
                        d={linePath(chart)}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={after ? 2.5 : 1.5}
                        strokeDasharray={after ? undefined : "5 5"}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    <div className="flex h-[4.5rem] items-end gap-2" aria-hidden="true">
                      {chart.map((val, idx) => (
                        <div
                          key={idx}
                          style={{ height: `${Math.max(12, (val / max) * 100)}%` }}
                          className={`flex-1 ${
                            after
                              ? idx === chart.length - 1
                                ? "rounded-t-md bg-secondary"
                                : "rounded-t-md bg-white/25"
                              : "rounded-none border border-foreground/25 bg-foreground/10"
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {panel.variant === "timeline" && panel.steps && (
            <ol className={`border-t pt-4 ${after ? "border-white/12" : "border-dashed border-foreground/20"}`}>
              {panel.steps.map((step, idx) => {
                const next = panel.steps?.[idx + 1];
                return (
                  <li key={`${step.name}-${idx}`} className="relative flex items-start gap-3 pb-3.5 last:pb-0">
                    {next && (
                      <div
                        aria-hidden="true"
                        className={`absolute left-[0.55rem] top-[1.25rem] h-[calc(100%-1.25rem)] w-px ${
                          after ? (next.done ? "bg-secondary" : "bg-white/20") : "border-l border-dashed border-foreground/25"
                        }`}
                      />
                    )}
                    <div
                      aria-hidden="true"
                      className={`mt-0.5 grid size-[1.125rem] shrink-0 place-items-center ${
                        after
                          ? step.done
                            ? "rounded-full bg-secondary text-secondary-foreground"
                            : "rounded-full border border-white/40"
                          : "rounded-none border border-foreground/30 bg-background"
                      }`}
                    >
                      {after && step.done && <Check size={10} strokeWidth={3} />}
                    </div>
                    <p className={`min-w-0 flex-1 text-[length:var(--text-small)] ${after ? (step.done ? "text-white/95" : "text-white/65") : "text-foreground/65"}`}>
                      {step.name}
                    </p>
                    {step.time && (
                      <p className={`shrink-0 whitespace-nowrap text-[length:var(--text-label)] tabular-nums ${after ? "text-white/65" : "text-muted-foreground"}`}>
                        {step.time}
                      </p>
                    )}
                  </li>
                );
              })}
            </ol>
          )}

          {panel.note && (
            <p
              className={`mt-3 px-3 py-2.5 text-[length:var(--text-label)] leading-[1.45] ${
                after
                  ? "rounded-[var(--radius)] border border-white/10 bg-white/[0.06] text-white/85"
                  : "rounded-none border border-dashed border-foreground/20 bg-muted/60 text-muted-foreground"
              }`}
            >
              {panel.note}
            </p>
          )}

          {panel.action &&
            (after ? (
              <a
                href={panel.actionHref ?? "#contact"}
                className="mt-4 block w-full rounded-[var(--radius-button)] border border-transparent bg-secondary px-4 py-2.5 text-center text-[length:var(--text-small)] font-medium text-secondary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-deep"
              >
                {panel.action}
              </a>
            ) : (
              <div
                className="mt-4 w-full rounded-none border border-foreground/25 bg-muted px-4 py-2.5 text-center text-[length:var(--text-small)] font-medium text-foreground/65"
              >
                <p>{panel.action}</p>
              </div>
            ))}
        </div>
      )}
    </div>
  );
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
  const current = items[Math.min(active, Math.max(0, items.length - 1))];

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -8% 0px" },
    transition: { duration: base, ease, delay },
  });

  if (!current) return null;

  return (
    <section aria-label={label || title} className={`py-[var(--section-space)] text-foreground ${className}`}>
      <div className="mx-auto w-[var(--container)]">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-end lg:gap-12">
          <div className="min-w-0">
            {label && (
              <motion.div {...rise(0)} className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-[length:var(--text-small)] text-foreground/85">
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
              <motion.p {...rise(0.12)} className="text-balance text-[length:var(--text-body-lg)] leading-[1.55] text-muted-foreground">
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
              const selected = index === active;
              return (
                <button
                  key={`${item.title}-${index}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(index)}
                  className={`inline-flex min-h-10 items-center rounded-[var(--radius-button)] border px-4 text-[length:var(--text-small)] font-medium transition-colors duration-300 cursor-pointer ${
                    selected
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-foreground/80 hover:bg-muted hover:text-foreground"
                  }`}
                >
                  {item.title}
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
            ariaLabel={`Compare ${current.title} before and after`}
            beforeContent={<ServiceLayer item={current} mode="before" />}
            afterContent={<ServiceLayer item={current} mode="after" />}
          />
        </motion.div>
      </div>
    </section>
  );
}

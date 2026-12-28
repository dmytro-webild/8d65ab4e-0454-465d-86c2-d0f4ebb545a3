import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, Minus } from "lucide-react";
import FluidPanel from "@/components/kit/FluidPanel";
import MutedAccentTitle from "@/components/kit/MutedAccentTitle";
import { useKitMotion } from "@/components/kit/kitMotion";
import ButtonMagnetic from "@/components/buttons/ButtonMagnetic";

type Plan = {
  number?: string;
  name: string;
  subtitle?: string;
  tagline?: string;
  price?: string;
  period?: string;
  description?: string;
  features?: string[];
  featured?: boolean;
  button?: { text: string; href: string };
  imageSrc?: string;
  imageAlt?: string;
};

type ComparisonRow = {
  feature: string;
  values: boolean[];
};

type PackageComparison = {
  title: string;
  featureLabel?: string;
  columns: string[];
  rows: ComparisonRow[];
};

type ClosingCta = {
  title: string;
  description?: string;
  button?: { text: string; href: string };
};

type PricingFluidPlansProps = {
  label?: string;
  title?: string;
  mutedTitle?: string;
  description?: string;
  button?: { text: string; href: string };
  items?: Plan[];
  comparison?: PackageComparison;
  closingCta?: ClosingCta;
  includedLabel?: string;
  notIncludedLabel?: string;
  className?: string;
};

const DEFAULT_ITEMS: Plan[] = [
  {
    name: "Starter",
    price: "$19",
    period: "/month",
    description: "For freelancers getting their money in order.",
    features: ["One business account", "Unlimited invoices", "Payment reminders", "Monthly reports"],
    button: { text: "Start free trial", href: "#" },
  },
  {
    name: "Growth",
    price: "$49",
    period: "/month",
    description: "For small teams with bills, cards and payroll.",
    features: ["Up to 10 team members", "Bill pay and approvals", "Cash flow forecast", "Accounting sync", "Priority support"],
    button: { text: "Start free trial", href: "#" },
  },
  {
    name: "Scale",
    price: "$129",
    period: "/month",
    description: "For finance teams closing the books every month.",
    features: ["Unlimited team members", "Multi entity reporting", "Custom approval rules", "Month end checklist", "Audit trail", "Dedicated manager"],
    button: { text: "Talk to sales", href: "#" },
  },
];

const columns = (count: number) => {
  if (count <= 1) return "mx-auto max-w-[28rem] grid-cols-1";
  if (count === 2) return "grid-cols-1 lg:grid-cols-2";
  if (count === 4) return "grid-cols-1 lg:grid-cols-2 xl:grid-cols-4";
  return "grid-cols-1 lg:grid-cols-3";
};

export default function PricingFluidPlans({
  label = "Pricing",
  title = "Simple plans that grow with you.",
  description = "Start small and add people, accounts and automations as you need them. Every plan includes a 14 day free trial.",
  button,
  items = DEFAULT_ITEMS,
  comparison,
  closingCta,
  includedLabel = "Included",
  notIncludedLabel = "Not included",
  className = "",
}: PricingFluidPlansProps) {
  const reduce = useReducedMotion();
  const { ease, base, fast } = useKitMotion();

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -8% 0px" },
    transition: { duration: base, ease, delay },
  });

  const featuredColIndex = comparison && comparison.columns.length === 3 ? 1 : -1;
  const useSubgrid = items.length === 2 || items.length === 3;

  return (
    <section aria-label={label || title} className={`py-[var(--section-space)] text-foreground ${className}`}>
      <div className="mx-auto w-[var(--container)]">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end lg:gap-12">
          <div className="min-w-0">
            {label && (
              <motion.div {...rise(0)} className="liquid-glass inline-flex items-center rounded-full px-3.5 py-1.5 text-[length:var(--text-small)] font-semibold text-secondary">
                <p>{label}</p>
              </motion.div>
            )}
            <MutedAccentTitle text={title} as="h2" className="mt-5 max-w-[18ch] text-[length:var(--text-h1)] text-foreground" />
          </div>
          {(description || button) && (
            <div className="min-w-0">
              {description && (
                <motion.p {...rise(0.12)} className="text-balance text-[length:var(--text-body-lg)] leading-[1.6] text-foreground/90">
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
          )}
        </div>

        <ul className={`mt-[clamp(2rem,4vw,3.5rem)] grid gap-[var(--gap)] ${columns(items.length)} ${useSubgrid ? "lg:grid-rows-[auto_auto_auto_1fr_auto] lg:gap-y-0" : ""}`}>
          {items.map((plan, index) => {
            const isFeatured = plan.featured ?? index === 1;
            const badgeText = plan.number ? `${plan.number}. ${plan.name}` : plan.name;
            return (
              <motion.li
                key={`${plan.name}-${index}`}
                initial={reduce ? false : "hide"}
                whileInView="show"
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                className={`kit-card flex min-w-0 flex-col p-3 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-18px_rgba(20,40,32,0.18)] ${useSubgrid ? "lg:grid lg:row-span-5 lg:grid-rows-subgrid" : ""} ${isFeatured ? "ring-1 ring-deep/20 shadow-[0_20px_44px_-20px_rgba(20,40,32,0.2)]" : ""}`}
              >
                <motion.div
                  className="flex flex-col"
                  variants={{
                    hide: { clipPath: "inset(48% 0% 48% 0% round 14px)" },
                    show: { clipPath: "inset(0% 0% 0% 0% round 14px)" },
                  }}
                  transition={{ duration: 0.9, ease, delay: index * 0.1 }}
                >
                  <FluidPanel
                    seed={70 + index * 1.6}
                    imageSrc={plan.imageSrc}
                    imageAlt={plan.imageAlt}
                    className="flex min-h-[12.5rem] flex-1 flex-col items-start justify-between gap-5 rounded-[var(--radius-image)] p-[clamp(0.9rem,1.6vw,1.25rem)] lg:min-h-[14.5rem]"
                  >
                    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-br from-deep/75 via-deep/45 to-deep/80" />
                    <motion.div
                      variants={{ hide: { opacity: 0, y: 12, scale: 0.96 }, show: { opacity: 1, y: 0, scale: 1 } }}
                      transition={{ duration: base, ease, delay: 0.2 + index * 0.05 }}
                      className="rounded-full border border-secondary/35 bg-deep/92 px-3.5 py-1 text-secondary shadow-[0_6px_18px_-6px_rgba(0,0,0,0.65)] backdrop-blur-md"
                    >
                      <p className="whitespace-nowrap text-[length:var(--text-label)] font-semibold leading-[1.4] tracking-[0.04em] rtl:tracking-normal">{badgeText}</p>
                    </motion.div>

                    {plan.price ? (
                      <motion.div
                        variants={{ hide: { opacity: 0, y: 24, scale: 0.96 }, show: { opacity: 1, y: 0, scale: 1 } }}
                        transition={{ duration: base, ease, delay: 0.25 + index * 0.05 }}
                        className="flex max-w-full items-baseline gap-2 rounded-[var(--radius)] border border-secondary/25 bg-deep/92 px-4 py-2.5 text-white shadow-[0_12px_28px_-10px_rgba(0,0,0,0.75)] backdrop-blur-md"
                      >
                        <p className="whitespace-nowrap text-[length:var(--text-h1)] font-bold leading-none tracking-[-0.03em] tabular-nums">{plan.price}</p>
                        {plan.period && <p className="whitespace-nowrap text-[length:var(--text-small)] text-secondary">{plan.period}</p>}
                      </motion.div>
                    ) : (
                      <motion.div
                        variants={{ hide: { opacity: 0, y: 20, scale: 0.96 }, show: { opacity: 1, y: 0, scale: 1 } }}
                        transition={{ duration: base, ease, delay: 0.25 + index * 0.05 }}
                        className="w-full rounded-[var(--radius)] border border-secondary/25 bg-deep/92 px-4 py-3.5 text-start text-white shadow-[0_12px_28px_-10px_rgba(0,0,0,0.75)] backdrop-blur-md"
                      >
                        {plan.subtitle && (
                          <h3 className="text-balance text-[length:var(--text-h3)] font-bold leading-[1.2] tracking-[-0.02em] text-white">
                            {plan.subtitle}
                          </h3>
                        )}
                        {plan.tagline && (
                          <p className="mt-1.5 text-[length:var(--text-small)] font-medium leading-[1.35] text-secondary">
                            {plan.tagline}
                          </p>
                        )}
                      </motion.div>
                    )}
                  </FluidPanel>
                </motion.div>

                <div className={plan.description ? "px-3 pt-5 text-start" : "hidden lg:block"}>
                  {plan.description && (
                    <motion.p
                      variants={{ hide: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
                      transition={{ duration: base, ease, delay: 0.15 + index * 0.05 }}
                      className="text-balance text-[length:var(--text-small)] leading-[1.6] text-foreground/95"
                    >
                      {plan.description}
                    </motion.p>
                  )}
                </div>

                <div className="px-3 pt-5">
                  <div className="relative h-px">
                    <motion.div
                      aria-hidden="true"
                      className="absolute inset-0 origin-left bg-border rtl:origin-right"
                      variants={{ hide: { scaleX: 0 }, show: { scaleX: 1 } }}
                      transition={{ duration: 0.8, ease, delay: 0.2 + index * 0.05 }}
                    />
                  </div>
                </div>

                <div className={plan.features && plan.features.length > 0 ? "px-3 pb-8 pt-5 text-start" : "hidden lg:block"}>
                  {plan.features && plan.features.length > 0 && (
                    <ul className="flex flex-col gap-2.5">
                      {plan.features.map((feature, row) => (
                        <motion.li
                          key={`${feature}-${row}`}
                          variants={{ hide: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
                          transition={{ duration: fast + 0.15, ease, delay: 0.2 + index * 0.05 + row * 0.025 }}
                          className="flex items-start gap-3"
                        >
                          <div aria-hidden="true" className="mt-[0.1rem] grid size-5 shrink-0 place-items-center rounded-full bg-secondary text-deep">
                            <Check size={12} strokeWidth={2.5} />
                          </div>
                          <p className="min-w-0 text-[length:var(--text-small)] font-medium leading-[1.45] text-foreground">{feature}</p>
                        </motion.li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className={plan.button ? "mt-auto px-3 pb-4" : "hidden lg:block"}>
                  {plan.button && (
                    <ButtonMagnetic href={plan.button.href} className={`${isFeatured ? "btn-secondary" : "btn-primary"} w-full`}>
                      {plan.button.text}
                      <ArrowRight size={14} aria-hidden="true" className="rtl:rotate-180" />
                    </ButtonMagnetic>
                  )}
                </div>
              </motion.li>
            );
          })}
        </ul>

        {comparison && comparison.rows.length > 0 && (
          <motion.div {...rise(0.1)} className="mt-[clamp(3.5rem,6vw,5.5rem)]">
            <div className="mb-6 flex flex-col gap-2 text-start sm:flex-row sm:items-end sm:justify-between">
              <h3 className="text-[length:var(--text-h2)] font-bold tracking-[-0.025em] text-foreground">{comparison.title}</h3>
            </div>
            <div className="kit-card overflow-hidden">
              <div className="overflow-x-auto [scrollbar-width:thin]">
                <table className="w-full min-w-[34rem] border-collapse text-start">
                  <thead>
                    <tr className="border-b border-border bg-muted/50">
                      <th
                        scope="col"
                        className="sticky start-0 z-10 w-[40%] bg-muted/95 px-6 py-4 text-start text-[length:var(--text-small)] font-semibold text-foreground backdrop-blur-sm"
                      >
                        {comparison.featureLabel ?? "Features"}
                      </th>
                      {comparison.columns.map((col, colIndex) => (
                        <th
                          key={col}
                          scope="col"
                          className={`w-[20%] px-4 py-4 text-center text-[length:var(--text-small)] font-bold tracking-[-0.01em] text-foreground ${colIndex === featuredColIndex ? "bg-secondary/[0.08]" : ""}`}
                        >
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {comparison.rows.map((row, rowIndex) => (
                      <tr
                        key={row.feature}
                        className={`group transition-colors hover:bg-muted/35 ${rowIndex < comparison.rows.length - 1 ? "border-b border-border/70" : ""}`}
                      >
                        <th
                          scope="row"
                          className="sticky start-0 z-10 bg-card px-6 py-4 text-start text-[length:var(--text-small)] font-medium text-foreground transition-colors group-hover:bg-[color-mix(in_srgb,var(--muted)_35%,var(--card))]"
                        >
                          {row.feature}
                        </th>
                        {comparison.columns.map((col, colIndex) => {
                          const included = Boolean(row.values[colIndex]);
                          return (
                            <td
                              key={`${row.feature}-${col}`}
                              className={`px-4 py-4 text-center ${colIndex === featuredColIndex ? "bg-secondary/[0.04]" : ""}`}
                            >
                              {included ? (
                                <span className="inline-grid size-6 place-items-center rounded-full bg-secondary text-deep" aria-label={includedLabel}>
                                  <Check size={13} strokeWidth={2.75} aria-hidden="true" />
                                </span>
                              ) : (
                                <span className="inline-grid size-6 place-items-center text-foreground/50" aria-label={notIncludedLabel}>
                                  <Minus size={14} strokeWidth={2} aria-hidden="true" />
                                </span>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {closingCta && (
          <motion.div {...rise(0.12)} className="mt-[clamp(3.5rem,6vw,5.5rem)]">
            <FluidPanel
              seed={95}
              className="rounded-[var(--radius-card)] px-[clamp(1.75rem,5vw,4.5rem)] py-[clamp(3rem,5.5vw,4.75rem)]"
            >
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-br from-deep/85 via-deep/65 to-deep/80" />
              <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center lg:gap-12">
                <div className="max-w-[40rem] text-start">
                  <h3 className="text-balance text-[length:var(--text-h1)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
                    {closingCta.title}
                  </h3>
                  {closingCta.description && (
                    <p className="mt-4 max-w-[34rem] text-balance text-[length:var(--text-body-lg)] leading-[1.6] text-white/95">
                      {closingCta.description}
                    </p>
                  )}
                </div>
                {closingCta.button && (
                  <ButtonMagnetic href={closingCta.button.href} className="btn-secondary shrink-0 px-7">
                    {closingCta.button.text}
                    <ArrowRight size={15} aria-hidden="true" className="rtl:rotate-180" />
                  </ButtonMagnetic>
                )}
              </div>
            </FluidPanel>
          </motion.div>
        )}
      </div>
    </section>
  );
}

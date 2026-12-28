import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { useKitMotion } from "@/components/kit/kitMotion";

export type PackagePlan = {
  number: string;
  name: string;
  subtitle: string;
  tagline: string;
  description: string;
  features: string[];
  featured?: boolean;
  button: { text: string; href: string };
};

type PackagesEditorialSectionProps = {
  label: string;
  title: string;
  description: string;
  expandLabel: string;
  collapseLabel: string;
  items: PackagePlan[];
  closingCta: {
    title: string;
    description: string;
    button: { text: string; href: string };
  };
};

export default function PackagesEditorialSection({
  label,
  title,
  description,
  expandLabel,
  collapseLabel,
  items,
  closingCta,
}: PackagesEditorialSectionProps) {
  const reduce = useReducedMotion() ?? false;
  const { ease, base } = useKitMotion();
  const [expandedMap, setExpandedMap] = useState<Record<string, boolean>>({});

  const toggle = (name: string) => {
    setExpandedMap((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -8% 0px" },
    transition: { duration: base, ease, delay },
  });

  return (
    <section
      aria-label={title}
      className="relative bg-deep py-[var(--section-space)] text-deep-foreground"
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="mx-auto max-w-[44rem] text-center">
          <motion.p {...rise(0)} className="eyebrow text-accent">
            {label}
          </motion.p>
          <motion.h2
            {...rise(0.06)}
            className="mt-4 text-[length:var(--text-h1)] font-semibold leading-[1.1] tracking-[-0.03em] text-deep-foreground rtl:leading-[1.26] rtl:tracking-normal"
          >
            {title}
          </motion.h2>
          <motion.p
            {...rise(0.12)}
            className="mx-auto mt-4 max-w-[48ch] text-balance text-[length:var(--text-body-lg)] leading-[1.65] text-deep-muted"
          >
            {description}
          </motion.p>
        </div>

        <div className="mt-[clamp(3rem,5vw,4.25rem)] grid items-start gap-6 lg:grid-cols-3">
          {items.map((plan, idx) => {
            const isExpanded = Boolean(expandedMap[plan.name]);
            const featured = Boolean(plan.featured);
            return (
              <motion.article
                key={plan.name}
                {...rise(0.06 + idx * 0.08)}
                className={`flex flex-col rounded-[var(--radius-card)] p-[clamp(1.75rem,3vw,2.5rem)] text-start transition-colors ${
                  featured
                    ? "bg-background text-foreground"
                    : "border border-white/14 bg-white/[0.03] text-deep-foreground"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`text-[length:var(--text-label)] font-semibold tabular-nums ${
                      featured ? "text-muted-foreground" : "text-accent"
                    }`}
                  >
                    {plan.number}
                  </span>
                </div>

                <h3 className="mt-5 text-[length:var(--text-h2)] font-bold tracking-[-0.025em]">
                  {plan.name}
                </h3>
                <p
                  className={`mt-1.5 text-[length:var(--text-small)] font-semibold ${
                    featured ? "text-foreground/80" : "text-deep-foreground/90"
                  }`}
                >
                  {plan.subtitle}
                </p>

                <div
                  className={`my-6 h-px w-full ${featured ? "bg-border" : "bg-white/12"}`}
                />

                <p
                  className={`text-[length:var(--text-body)] font-semibold ${
                    featured ? "text-foreground" : "text-deep-foreground"
                  }`}
                >
                  {plan.tagline}
                </p>
                <p
                  className={`mt-2 text-[length:var(--text-body)] leading-[1.65] ${
                    featured ? "text-muted-foreground" : "text-deep-muted"
                  }`}
                >
                  {plan.description}
                </p>

                {/* Expandable detailed features */}
                <div className="mt-6">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => toggle(plan.name)}
                    className={`flex w-full items-center justify-between border-y py-3.5 text-[length:var(--text-small)] font-semibold transition-colors ${
                      featured
                        ? "border-border text-foreground hover:text-foreground/75"
                        : "border-white/12 text-deep-foreground hover:text-accent"
                    }`}
                  >
                    <span>{isExpanded ? collapseLabel : expandLabel}</span>
                    <ChevronDown
                      size={16}
                      aria-hidden="true"
                      className={`transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.ul
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease }}
                        className="overflow-hidden pt-4"
                      >
                        {plan.features.map((feature) => (
                          <li
                            key={feature}
                            className={`flex items-start gap-2.5 py-1.5 text-[length:var(--text-small)] leading-[1.5] ${
                              featured ? "text-foreground/85" : "text-deep-muted"
                            }`}
                          >
                            <Check
                              size={15}
                              aria-hidden="true"
                              className={`mt-0.5 shrink-0 ${
                                featured ? "text-foreground" : "text-accent"
                              }`}
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>

                <div className="mt-8">
                  <a
                    href={plan.button.href}
                    className={`inline-flex min-h-[3rem] w-full items-center justify-center gap-2 rounded-full px-5 text-[length:var(--text-small)] font-semibold transition-colors ${
                      featured
                        ? "bg-primary text-primary-foreground hover:bg-[#1f3c30]"
                        : "border border-white/22 text-deep-foreground hover:border-accent hover:bg-accent hover:text-accent-foreground"
                    }`}
                  >
                    <span>{plan.button.text}</span>
                    <ArrowRight size={15} aria-hidden="true" className="rtl:rotate-180" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          {...rise(0.18)}
          className="mt-[clamp(3rem,5vw,4.5rem)] flex flex-col items-start justify-between gap-6 border-t border-white/12 pt-9 md:flex-row md:items-center"
        >
          <div className="max-w-[42rem] text-start">
            <p className="text-[length:var(--text-h3)] font-semibold text-deep-foreground">
              {closingCta.title}
            </p>
            <p className="mt-1.5 text-[length:var(--text-body)] text-deep-muted">
              {closingCta.description}
            </p>
          </div>
          <a href={closingCta.button.href} className="btn-accent shrink-0">
            <span>{closingCta.button.text}</span>
            <ArrowRight size={15} aria-hidden="true" className="rtl:rotate-180" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

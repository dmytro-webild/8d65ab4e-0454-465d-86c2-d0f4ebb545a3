import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Plus } from "lucide-react";
import { useKitMotion } from "@/components/kit/kitMotion";

export type SolutionItem = {
  number: string;
  title: string;
  headline: string;
  description: string;
  deliverables: string[];
};

type SolutionsEditorialSectionProps = {
  label: string;
  title: string;
  description: string;
  ctaText: string;
  ctaHref: string;
  items: SolutionItem[];
};

export default function SolutionsEditorialSection({
  label,
  title,
  description,
  ctaText,
  ctaHref,
  items,
}: SolutionsEditorialSectionProps) {
  const reduce = useReducedMotion() ?? false;
  const { ease, base } = useKitMotion();
  const [openIndex, setOpenIndex] = useState(0);

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -8% 0px" },
    transition: { duration: base, ease, delay },
  });

  return (
    <section
      aria-label={title}
      className="relative bg-background py-[var(--section-space)] text-foreground"
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="grid gap-[clamp(2.5rem,5vw,5rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start">
          <div className="min-w-0 text-start lg:sticky lg:top-28">
            <motion.p {...rise(0)} className="eyebrow text-muted-foreground">
              {label}
            </motion.p>
            <motion.h2
              {...rise(0.06)}
              className="mt-4 max-w-[16ch] text-[length:var(--text-h1)] font-semibold leading-[1.1] tracking-[-0.03em] text-foreground rtl:leading-[1.26] rtl:tracking-normal"
            >
              {title}
            </motion.h2>
            <motion.p
              {...rise(0.12)}
              className="mt-5 max-w-[38ch] text-balance text-[length:var(--text-body-lg)] leading-[1.65] text-muted-foreground"
            >
              {description}
            </motion.p>
            <motion.div {...rise(0.18)} className="mt-8">
              <a href={ctaHref} className="btn-link text-foreground">
                <span>{ctaText}</span>
                <ArrowRight size={15} aria-hidden="true" className="rtl:rotate-180" />
              </a>
            </motion.div>
          </div>

          <ul className="divide-y divide-border border-y border-border">
            {items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <li key={item.number}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="group flex w-full items-start gap-5 py-7 text-start transition-colors"
                  >
                    <span className="w-7 shrink-0 pt-1 text-[length:var(--text-label)] font-semibold tabular-nums text-muted-foreground">
                      {item.number}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-[length:var(--text-h2)] font-semibold leading-[1.2] text-foreground transition-colors group-hover:text-foreground/75">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-[length:var(--text-body)] text-muted-foreground">
                        {item.headline}
                      </p>
                    </div>
                    <motion.span
                      aria-hidden="true"
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.25, ease }}
                      className={`mt-1 flex size-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isOpen
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border text-foreground"
                      }`}
                    >
                      <Plus size={15} />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease }}
                        className="overflow-hidden"
                      >
                        <div className="pb-8 pe-12 ps-12 text-start">
                          <p className="max-w-[54ch] text-[length:var(--text-body)] leading-[1.7] text-muted-foreground">
                            {item.description}
                          </p>
                          <div className="mt-5 flex flex-wrap gap-2">
                            {item.deliverables.map((d) => (
                              <span
                                key={d}
                                className="inline-flex items-center rounded-full border border-border bg-card px-3.5 py-1.5 text-[length:var(--text-label)] font-medium text-foreground"
                              >
                                {d}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

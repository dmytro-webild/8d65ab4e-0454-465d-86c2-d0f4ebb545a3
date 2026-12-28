import { motion, useReducedMotion } from "motion/react";
import { useKitMotion } from "@/components/kit/kitMotion";

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

type ProcessEditorialSectionProps = {
  label: string;
  title: string;
  description: string;
  steps: ProcessStep[];
};

export default function ProcessEditorialSection({
  label,
  title,
  description,
  steps,
}: ProcessEditorialSectionProps) {
  const reduce = useReducedMotion() ?? false;
  const { ease, base } = useKitMotion();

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
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[38rem] text-start">
            <motion.p {...rise(0)} className="eyebrow text-muted-foreground">
              {label}
            </motion.p>
            <motion.h2
              {...rise(0.06)}
              className="mt-4 text-[length:var(--text-h1)] font-semibold leading-[1.1] tracking-[-0.03em] text-foreground rtl:leading-[1.26] rtl:tracking-normal"
            >
              {title}
            </motion.h2>
          </div>
          <motion.p
            {...rise(0.1)}
            className="max-w-[38ch] text-start text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground"
          >
            {description}
          </motion.p>
        </div>

        <ol className="mt-[clamp(2.75rem,5vw,4rem)] grid border-t border-border sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, idx) => (
            <motion.li
              key={step.number}
              {...rise(0.04 + (idx % 3) * 0.06)}
              className="flex flex-col border-b border-border py-8 text-start sm:pe-8 lg:py-10"
            >
              <span className="text-[length:var(--text-label)] font-semibold tabular-nums text-muted-foreground">
                {step.number}
              </span>
              <h3 className="mt-5 text-[length:var(--text-h3)] font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2.5 max-w-[32ch] text-[length:var(--text-body)] leading-[1.65] text-muted-foreground">
                {step.description}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

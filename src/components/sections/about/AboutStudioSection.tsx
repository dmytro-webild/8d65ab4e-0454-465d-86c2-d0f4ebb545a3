import { motion, useReducedMotion } from "motion/react";
import { useKitMotion } from "@/components/kit/kitMotion";

type Principle = {
  number: string;
  title: string;
  description: string;
};

type AboutStudioSectionProps = {
  label: string;
  title: string;
  statement: string;
  logoMarkSrc?: string;
  principles: Principle[];
};

export default function AboutStudioSection({
  label,
  title,
  statement,
  logoMarkSrc,
  principles,
}: AboutStudioSectionProps) {
  const reduce = useReducedMotion() ?? false;
  const { ease, base } = useKitMotion();

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -10% 0px" },
    transition: { duration: base, ease, delay },
  });

  return (
    <section
      aria-label={label}
      className="relative bg-deep py-[var(--section-space)] text-deep-foreground"
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="grid gap-[clamp(2.5rem,5vw,4.5rem)] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:items-start">
          <motion.div {...rise(0)} className="flex items-center gap-3">
            {logoMarkSrc && (
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-background p-1.5">
                <img
                  src={logoMarkSrc}
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full object-contain"
                />
              </span>
            )}
            <p className="eyebrow text-accent">{label}</p>
          </motion.div>

          <div className="min-w-0 text-start">
            <motion.h2
              {...rise(0.06)}
              className="text-[length:var(--text-h1)] font-semibold leading-[1.12] tracking-[-0.03em] text-deep-foreground rtl:leading-[1.28] rtl:tracking-normal"
            >
              {title}
            </motion.h2>
            <motion.p
              {...rise(0.14)}
              className="mt-6 max-w-[58ch] text-balance text-[length:var(--text-body-lg)] leading-[1.7] text-deep-muted"
            >
              {statement}
            </motion.p>
          </div>
        </div>

        <div className="mt-[clamp(3.5rem,6vw,5.5rem)] h-px w-full bg-white/12" />

        <div className="mt-[clamp(2.25rem,4vw,3.5rem)] grid gap-[clamp(2rem,4vw,3rem)] md:grid-cols-3">
          {principles.map((item, i) => (
            <motion.div key={item.number} {...rise(0.08 + i * 0.08)} className="min-w-0 text-start">
              <p className="text-[length:var(--text-label)] font-semibold tabular-nums text-accent">
                {item.number}
              </p>
              <h3 className="mt-3 text-[length:var(--text-h3)] font-semibold text-deep-foreground">
                {item.title}
              </h3>
              <p className="mt-3 max-w-[34ch] text-[length:var(--text-body)] leading-[1.65] text-deep-muted">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

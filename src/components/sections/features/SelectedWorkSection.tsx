import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Media from "@/components/kit/Media";
import { useKitMotion } from "@/components/kit/kitMotion";

export type SelectedWorkItem = {
  id: string;
  number: string;
  brandName: string;
  industry: string;
  tagline: string;
  description: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
  surface: string;
  accent: string;
  highlights: string[];
  ctaLabel: string;
};

type SelectedWorkSectionProps = {
  label: string;
  title: string;
  description: string;
  items: SelectedWorkItem[];
};

export default function SelectedWorkSection({
  label,
  title,
  description,
  items,
}: SelectedWorkSectionProps) {
  const reduce = useReducedMotion() ?? false;
  const { ease, base } = useKitMotion();

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -8% 0px" },
    transition: { duration: base, ease, delay },
  });

  return (
    <section
      aria-label={title}
      className="relative overflow-x-clip bg-deep py-[var(--section-space)] text-deep-foreground"
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="max-w-[44rem] text-start">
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
            className="mt-4 max-w-[54ch] text-balance text-[length:var(--text-body-lg)] leading-[1.65] text-deep-muted"
          >
            {description}
          </motion.p>
        </div>

        <div className="mt-[clamp(2.75rem,5vw,4.25rem)] grid gap-x-[clamp(1.5rem,3vw,2.5rem)] gap-y-[clamp(2.75rem,5vw,4rem)] md:grid-cols-2">
          {items.map((item, idx) => (
            <motion.article
              key={item.id}
              {...rise(0.06 + (idx % 2) * 0.08)}
              className="group min-w-0"
            >
              <Link
                to={item.href}
                className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                {/* Browser-framed animated preview with distinct industry identity */}
                <div
                  className="overflow-hidden rounded-[var(--radius-card)] border border-white/12 transition-transform duration-500 ease-[var(--ease-out)] group-hover:-translate-y-1.5"
                  style={{ backgroundColor: item.surface }}
                >
                  <div className="flex items-center justify-between border-b border-white/10 bg-black/25 px-4 py-3 backdrop-blur-sm">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="size-2 rounded-full bg-white/25" />
                      <span className="size-2 rounded-full bg-white/25" />
                      <span className="size-2 rounded-full bg-white/25" />
                    </div>
                    <span className="text-[11px] font-medium tracking-wide text-white/65" dir="ltr">
                      {item.href.replace("/", "")}
                    </span>
                    <span
                      className="size-2 rounded-full transition-transform duration-300 group-hover:scale-125"
                      style={{ backgroundColor: item.accent }}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Media
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-90"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-start">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-white/70 rtl:tracking-normal">
                          {item.industry}
                        </p>
                        <p className="mt-1 text-[length:var(--text-h2)] font-semibold leading-none text-white">
                          {item.brandName}
                        </p>
                      </div>
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-all duration-300 group-hover:bg-accent group-hover:text-accent-foreground">
                        <ArrowUpRight size={18} aria-hidden="true" className="rtl:-scale-x-100" />
                      </span>
                    </div>
                  </div>
                </div>

                {/* Editorial metadata below preview */}
                <div className="mt-5 flex items-start justify-between gap-4 text-start">
                  <div className="min-w-0">
                    <div className="flex items-center gap-3">
                      <span className="text-[length:var(--text-label)] font-semibold tabular-nums text-accent">
                        {item.number}
                      </span>
                      <span className="h-px w-6 bg-white/20" aria-hidden="true" />
                      <span className="text-[length:var(--text-label)] font-medium text-deep-muted">
                        {item.tagline}
                      </span>
                    </div>
                    <p className="mt-2.5 max-w-[48ch] text-[length:var(--text-body)] leading-[1.6] text-deep-muted">
                      {item.description}
                    </p>
                    <div className="mt-3.5 flex flex-wrap gap-x-4 gap-y-1.5 text-[length:var(--text-label)] font-medium text-white/70">
                      {item.highlights.map((h) => (
                        <span key={h}>{h}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-4 inline-flex items-center gap-1.5 text-[length:var(--text-small)] font-semibold text-accent transition-opacity duration-200 group-hover:opacity-85">
                  <span>{item.ctaLabel}</span>
                  <ArrowUpRight size={15} aria-hidden="true" className="rtl:-scale-x-100" />
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

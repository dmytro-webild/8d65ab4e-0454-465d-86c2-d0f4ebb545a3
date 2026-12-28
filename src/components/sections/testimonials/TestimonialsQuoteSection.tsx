"use client";

import { motion, useReducedMotion } from "motion/react";
import AsymmetricQuoteDuo from "@/components/showcase/AsymmetricQuoteDuo";
import MutedAccentTitle from "@/components/kit/MutedAccentTitle";
import { useKitMotion } from "@/components/kit/kitMotion";

export type TestimonialQuote = {
  quote: string;
  name: string;
  role?: string;
  company?: string;
};

export type TestimonialsQuoteSectionProps = {
  tag?: string;
  title: string;
  mutedTitle?: string;
  description?: string;
  items: TestimonialQuote[];
  summary?: string;
  summaryHighlight?: string;
  linkLabel?: string;
  linkHref?: string;
  prevLabel?: string;
  nextLabel?: string;
  ariaLabel?: string;
};

export default function TestimonialsQuoteSection({
  tag = "Client Voices",
  title,
  mutedTitle,
  description,
  items,
  summary,
  summaryHighlight,
  linkLabel,
  linkHref = "#contact",
  prevLabel,
  nextLabel,
  ariaLabel,
}: TestimonialsQuoteSectionProps) {
  const reduce = useReducedMotion() ?? false;
  const { ease, base } = useKitMotion();

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -8% 0px" },
    transition: { duration: base, ease, delay },
  });

  return (
    <section
      aria-label={ariaLabel ?? title}
      className="relative overflow-x-clip py-[var(--section-space)] text-foreground"
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="mb-[clamp(2rem,4vw,3.25rem)] max-w-[44rem] text-start">
          {tag && (
            <motion.div
              {...rise(0)}
              className="liquid-glass inline-flex items-center rounded-full px-3.5 py-1.5"
            >
              <p className="text-[length:var(--text-small)] font-semibold text-secondary">{tag}</p>
            </motion.div>
          )}
          <MutedAccentTitle
            text={title}
            muted={mutedTitle}
            as="h2"
            className="mt-5 text-[length:var(--text-h1)] text-foreground"
          />
          {description && (
            <motion.p
              {...rise(0.14)}
              className="mt-4 max-w-[52ch] text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground"
            >
              {description}
            </motion.p>
          )}
        </div>
      </div>

      <AsymmetricQuoteDuo
        items={items}
        summary={summary}
        summaryHighlight={summaryHighlight}
        linkLabel={linkLabel}
        linkHref={linkHref}
        prevLabel={prevLabel}
        nextLabel={nextLabel}
        ariaLabel={ariaLabel ?? title}
      />
    </section>
  );
}

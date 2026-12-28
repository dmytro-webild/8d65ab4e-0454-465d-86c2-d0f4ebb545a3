import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Plus } from "lucide-react";
import { useKitMotion } from "@/components/kit/kitMotion";

type FaqItem = { question: string; answer: string };
type ContactCard = { title?: string; description?: string; button?: { text: string; href: string } };

type FaqStickyAccordionProps = {
  label?: string;
  title?: string;
  description?: string;
  items?: FaqItem[];
  contactCard?: ContactCard | null;
  ariaLabel?: string;
  className?: string;
};

export default function FaqStickyAccordion({
  label = "FAQ",
  title = "Clear answers before you launch.",
  description = "Key details about our process, platforms, and timelines.",
  items = [],
  contactCard,
  ariaLabel,
  className = "",
}: FaqStickyAccordionProps) {
  const reduce = useReducedMotion() ?? false;
  const kit = useKitMotion();
  const [open, setOpen] = useState(0);

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -8% 0px" },
    transition: { duration: kit.base, ease: kit.ease, delay },
  });

  return (
    <section
      aria-label={ariaLabel ?? title}
      className={`relative bg-deep py-[var(--section-space)] text-deep-foreground ${className}`}
    >
      <div className="mx-auto grid w-[var(--container)] gap-[clamp(2.5rem,5vw,4.5rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start">
        <div className="min-w-0 text-start lg:sticky lg:top-28">
          {label && (
            <motion.p {...rise(0)} className="eyebrow text-accent">
              {label}
            </motion.p>
          )}
          <motion.h2
            {...rise(0.06)}
            className="mt-4 max-w-[16ch] text-[length:var(--text-h1)] font-semibold leading-[1.1] tracking-[-0.03em] text-deep-foreground rtl:leading-[1.26] rtl:tracking-normal"
          >
            {title}
          </motion.h2>
          {description && (
            <motion.p
              {...rise(0.12)}
              className="mt-5 max-w-[36ch] text-balance text-[length:var(--text-body-lg)] leading-[1.65] text-deep-muted"
            >
              {description}
            </motion.p>
          )}
          {contactCard && (
            <motion.div {...rise(0.18)} className="mt-9">
              {contactCard.title && (
                <p className="text-[length:var(--text-body)] font-semibold text-deep-foreground">
                  {contactCard.title}
                </p>
              )}
              {contactCard.description && (
                <p className="mt-1 text-[length:var(--text-small)] text-deep-muted">
                  {contactCard.description}
                </p>
              )}
              {contactCard.button && (
                <a href={contactCard.button.href} className="btn-link mt-4 text-accent">
                  <span>{contactCard.button.text}</span>
                  <ArrowRight size={15} aria-hidden="true" className="rtl:rotate-180" />
                </a>
              )}
            </motion.div>
          )}
        </div>

        <ul className="min-w-0 divide-y divide-white/12 border-y border-white/12">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={item.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-start gap-4 py-6 text-start"
                >
                  <span
                    aria-hidden="true"
                    className="w-7 shrink-0 pt-1 text-[length:var(--text-label)] font-semibold tabular-nums text-accent"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1 text-balance text-[length:var(--text-body-lg)] font-semibold leading-[1.45] text-deep-foreground">
                    {item.question}
                  </span>
                  <motion.span
                    aria-hidden="true"
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.25, ease: kit.ease }}
                    className={`mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isOpen
                        ? "border-accent bg-accent text-accent-foreground"
                        : "border-white/20 text-deep-foreground"
                    }`}
                  >
                    <Plus size={14} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: kit.ease }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pe-12 ps-11 text-balance text-start text-[length:var(--text-body)] leading-[1.7] text-deep-muted">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Media from "@/components/kit/Media";
import { useKitMotion } from "@/components/kit/kitMotion";

export type IndustryGalleryItem = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  capabilities: string[];
  image: string;
  alt: string;
};

type IndustryLiquidGalleryProps = {
  label: string;
  title: string;
  description: string;
  prevLabel: string;
  nextLabel: string;
  items: IndustryGalleryItem[];
};

export default function IndustryLiquidGallery({
  label,
  title,
  description,
  prevLabel,
  nextLabel,
  items,
}: IndustryLiquidGalleryProps) {
  const reduce = useReducedMotion() ?? false;
  const { ease, base } = useKitMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const mobileTrackRef = useRef<HTMLDivElement>(null);

  const safeActive = Math.max(0, Math.min(activeIndex, items.length - 1));

  const scrollMobileTo = (index: number) => {
    const clamped = Math.max(0, Math.min(index, items.length - 1));
    setActiveIndex(clamped);
    const track = mobileTrackRef.current;
    if (!track) return;
    const card = track.children[clamped] as HTMLElement | undefined;
    if (!card) return;
    card.scrollIntoView({ behavior: reduce ? "auto" : "smooth", inline: "center", block: "nearest" });
  };

  const handleMobileScroll = () => {
    const track = mobileTrackRef.current;
    if (!track) return;
    const trackRect = track.getBoundingClientRect();
    const center = trackRect.left + trackRect.width / 2;
    let closest = 0;
    let bestDist = Number.POSITIVE_INFINITY;
    Array.from(track.children).forEach((child, idx) => {
      const rect = child.getBoundingClientRect();
      const elCenter = rect.left + rect.width / 2;
      const dist = Math.abs(elCenter - center);
      if (dist < bestDist) {
        bestDist = dist;
        closest = idx;
      }
    });
    if (closest !== activeIndex) {
      setActiveIndex(closest);
    }
  };

  return (
    <section
      aria-label={title}
      className="relative overflow-x-clip bg-background py-[var(--section-space)] text-foreground"
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[42rem] text-start">
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: base, ease }}
              className="eyebrow text-muted-foreground"
            >
              {label}
            </motion.p>
            <motion.h2
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: base, ease, delay: 0.06 }}
              className="mt-4 text-[length:var(--text-h1)] font-semibold leading-[1.1] tracking-[-0.03em] text-foreground rtl:leading-[1.26] rtl:tracking-normal"
            >
              {title}
            </motion.h2>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: base, ease, delay: 0.12 }}
              className="mt-4 max-w-[52ch] text-balance text-[length:var(--text-body-lg)] leading-[1.65] text-muted-foreground"
            >
              {description}
            </motion.p>
          </div>

          <div className="hidden items-center gap-2 lg:flex">
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev - 1 + items.length) % items.length)}
              aria-label={prevLabel}
              className="flex size-11 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors duration-200 hover:border-foreground/35 hover:bg-muted"
            >
              <ChevronLeft size={18} aria-hidden="true" className="rtl:rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev + 1) % items.length)}
              aria-label={nextLabel}
              className="flex size-11 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors duration-200 hover:border-foreground/35 hover:bg-muted"
            >
              <ChevronRight size={18} aria-hidden="true" className="rtl:rotate-180" />
            </button>
          </div>
        </div>

        {/* Desktop Expanding Liquid Glass Gallery */}
        <div
          role="region"
          aria-label={label}
          className="mt-[clamp(2.5rem,4.5vw,3.75rem)] hidden h-[33rem] gap-3 lg:flex"
        >
          {items.map((item, idx) => {
            const isActive = idx === safeActive;
            return (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                aria-expanded={isActive}
                className={`group relative h-full min-w-[4.25rem] overflow-hidden rounded-[var(--radius-card)] text-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground ${
                  isActive ? "flex-[4.6]" : "flex-[0.72]"
                }`}
                style={{
                  transition: reduce ? "none" : "flex-grow 0.65s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <Media
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out)] ${
                    isActive ? "scale-[1.03]" : "scale-100 group-hover:scale-105"
                  }`}
                />
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isActive
                      ? "bg-gradient-to-t from-[#0d1c16]/85 via-[#0d1c16]/25 to-[#0d1c16]/15"
                      : "bg-[#0d1c16]/48 group-hover:bg-[#0d1c16]/32"
                  }`}
                />

                {/* Top index */}
                <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5">
                  <span className="inline-flex h-8 items-center rounded-full bg-white/16 px-3 text-[length:var(--text-label)] font-semibold tabular-nums text-white backdrop-blur-md">
                    {item.number}
                  </span>
                  {isActive && (
                    <motion.span
                      initial={reduce ? false : { opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, ease }}
                      className="text-[length:var(--text-label)] font-medium text-white/85"
                    >
                      {item.subtitle}
                    </motion.span>
                  )}
                </div>

                {/* Collapsed label */}
                {!isActive && (
                  <div className="pointer-events-none absolute inset-x-0 bottom-6 flex justify-center px-2">
                    <span
                      className="whitespace-nowrap text-[length:var(--text-small)] font-semibold text-white/92 ltr:rotate-180"
                      style={{ writingMode: "vertical-rl" }}
                    >
                      {item.title}
                    </span>
                  </div>
                )}

                {/* Expanded Liquid Glass contextual content */}
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      key={`panel-${item.id}`}
                      initial={reduce ? { opacity: 1 } : { opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
                      transition={{ duration: 0.45, ease, delay: 0.08 }}
                      className="liquid-glass-dark absolute inset-x-5 bottom-5 rounded-[var(--radius)] p-6 text-start"
                    >
                      <h3 className="text-[length:var(--text-h2)] font-semibold leading-[1.15] text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 max-w-[46ch] text-[length:var(--text-body)] leading-[1.6] text-white/82">
                        {item.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {item.capabilities.map((cap) => (
                          <span
                            key={cap}
                            className="inline-flex items-center rounded-full border border-white/18 bg-white/10 px-3 py-1 text-[length:var(--text-label)] font-medium text-accent"
                          >
                            {cap}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            );
          })}
        </div>

        {/* Mobile Touch Swipe Carousel */}
        <div className="mt-9 lg:hidden">
          <div
            ref={mobileTrackRef}
            onScroll={handleMobileScroll}
            className="-mx-[var(--gutter)] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {items.map((item) => (
              <article
                key={item.id}
                className="relative aspect-[3/4] w-[84vw] max-w-[24rem] shrink-0 snap-center overflow-hidden rounded-[var(--radius-card)]"
              >
                <Media
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0d1c16]/88 via-[#0d1c16]/25 to-[#0d1c16]/15"
                />
                <div className="absolute start-4 top-4">
                  <span className="inline-flex h-7 items-center rounded-full bg-white/18 px-3 text-[12px] font-semibold tabular-nums text-white backdrop-blur-md">
                    {item.number}
                  </span>
                </div>
                <div className="liquid-glass-dark absolute inset-x-3.5 bottom-3.5 rounded-[var(--radius)] p-4 text-start">
                  <p className="text-[12px] font-medium text-white/75">{item.subtitle}</p>
                  <h3 className="mt-1 text-[length:var(--text-h3)] font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-[length:var(--text-small)] leading-[1.55] text-white/82">
                    {item.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="inline-flex items-center rounded-full border border-white/18 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-accent"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between">
            <div className="flex items-center gap-1.5" aria-label="Slide indicator">
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={item.title}
                  onClick={() => scrollMobileTo(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === safeActive ? "w-6 bg-foreground" : "w-1.5 bg-foreground/25"
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label={prevLabel}
                onClick={() => scrollMobileTo(safeActive - 1)}
                disabled={safeActive === 0}
                className="flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground disabled:opacity-35"
              >
                <ChevronLeft size={16} aria-hidden="true" className="rtl:rotate-180" />
              </button>
              <button
                type="button"
                aria-label={nextLabel}
                onClick={() => scrollMobileTo(safeActive + 1)}
                disabled={safeActive === items.length - 1}
                className="flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground disabled:opacity-35"
              >
                <ChevronRight size={16} aria-hidden="true" className="rtl:rotate-180" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

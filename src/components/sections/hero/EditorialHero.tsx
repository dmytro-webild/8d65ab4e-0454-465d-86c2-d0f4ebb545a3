import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import Media from "@/components/kit/Media";
import { useKitMotion } from "@/components/kit/kitMotion";

const MotionLink = motion.create(Link);

type HeroMockup = {
  id: string;
  label: string;
  brand: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
  surface: string;
  ink: string;
  accent: string;
};

type EditorialHeroProps = {
  title: string;
  titleSecondLine: string;
  description: string;
  primaryButton: { text: string; href: string };
  secondaryButton: { text: string; href: string };
  studioCaption: string;
  mockups: HeroMockup[];
};

export default function EditorialHero({
  title,
  titleSecondLine,
  description,
  primaryButton,
  secondaryButton,
  studioCaption,
  mockups,
}: EditorialHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion() ?? false;
  const { ease } = useKitMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const leftCardY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const centerCardY = useTransform(scrollYProgress, [0, 1], [0, -18]);
  const rightCardY = useTransform(scrollYProgress, [0, 1], [0, -48]);

  const primaryMockup = mockups[0];
  const secondaryMockup = mockups[1];
  const tertiaryMockup = mockups[2];

  return (
    <section
      ref={sectionRef}
      aria-label={`${title} ${titleSecondLine}`}
      className="relative overflow-x-clip bg-background pb-[clamp(4.5rem,7vw,7.5rem)] pt-[clamp(7.5rem,11vw,10.5rem)] text-foreground"
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="mx-auto max-w-[58rem] text-center">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease }}
            className="eyebrow text-muted-foreground"
          >
            {studioCaption}
          </motion.p>

          <h1 className="mt-5 text-[length:var(--text-display)] font-bold leading-[1.04] tracking-[-0.04em] text-foreground rtl:leading-[1.2] rtl:tracking-normal">
            <span className="block overflow-hidden pb-[0.06em]">
              <motion.span
                initial={reduce ? false : { y: "102%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.85, ease, delay: 0.08 }}
                className="block"
              >
                {title}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <motion.span
                initial={reduce ? false : { y: "102%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.85, ease, delay: 0.18 }}
                className="block text-foreground/62"
              >
                {titleSecondLine}
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease, delay: 0.28 }}
            className="mx-auto mt-6 max-w-[44ch] text-balance text-[length:var(--text-body-lg)] leading-[1.65] text-muted-foreground"
          >
            {description}
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease, delay: 0.36 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
          >
            <a href={primaryButton.href} className="btn-primary group">
              <span>{primaryButton.text}</span>
              <ArrowRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
              />
            </a>
            <a href={secondaryButton.href} className="btn-secondary">
              <span>{secondaryButton.text}</span>
            </a>
          </motion.div>
        </div>

        {/* Animated layered website mockups */}
        <div className="relative mx-auto mt-[clamp(3.5rem,6.5vw,5.75rem)] max-w-[74rem]">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-end">
            {/* Left secondary mockup */}
            {secondaryMockup && (
              <MotionLink
                to={secondaryMockup.href}
                style={reduce ? undefined : { y: leftCardY }}
                initial={reduce ? false : { opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, ease, delay: 0.44 }}
                className="group relative hidden md:col-span-3 md:block"
              >
                <div className="overflow-hidden rounded-[var(--radius-card)] border border-border bg-card shadow-[0_24px_60px_-32px_rgba(20,40,32,0.22)] transition-transform duration-500 group-hover:-translate-y-1.5">
                  <div className="flex items-center justify-between border-b border-border/70 px-3.5 py-2.5">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="size-2 rounded-full bg-foreground/15" />
                      <span className="size-2 rounded-full bg-foreground/15" />
                      <span className="size-2 rounded-full bg-foreground/15" />
                    </div>
                    <span className="text-[11px] font-medium text-muted-foreground">{secondaryMockup.label}</span>
                  </div>
                  <div className="relative aspect-[4/5] overflow-hidden" style={{ backgroundColor: secondaryMockup.surface }}>
                    <Media
                      src={secondaryMockup.imageSrc}
                      alt={secondaryMockup.imageAlt}
                      loading="eager"
                      className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent p-4 text-start">
                      <p className="text-[11px] font-medium text-white/75">{secondaryMockup.label}</p>
                      <p className="mt-0.5 text-[length:var(--text-body)] font-semibold text-white">{secondaryMockup.brand}</p>
                    </div>
                  </div>
                </div>
              </MotionLink>
            )}

            {/* Center focal browser mockup */}
            {primaryMockup && (
              <MotionLink
                to={primaryMockup.href}
                style={reduce ? undefined : { y: centerCardY }}
                initial={reduce ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease, delay: 0.36 }}
                className="group relative block md:col-span-6"
              >
                <div className="overflow-hidden rounded-[var(--radius-card)] border border-border bg-card shadow-[0_32px_80px_-34px_rgba(20,40,32,0.28)] transition-transform duration-500 group-hover:-translate-y-1.5">
                  <div className="flex items-center justify-between border-b border-border/70 bg-card px-4 py-3">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="size-2.5 rounded-full bg-foreground/15" />
                      <span className="size-2.5 rounded-full bg-foreground/15" />
                      <span className="size-2.5 rounded-full bg-foreground/15" />
                    </div>
                    <div className="rounded-full bg-muted px-3 py-1 text-[11px] font-medium text-muted-foreground" dir="ltr">
                      rbusiness.digital
                    </div>
                    <ArrowRight size={13} aria-hidden="true" className="text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180" />
                  </div>
                  <div className="relative aspect-[16/10] overflow-hidden" style={{ backgroundColor: primaryMockup.surface }}>
                    <Media
                      src={primaryMockup.imageSrc}
                      alt={primaryMockup.imageAlt}
                      loading="eager"
                      className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/72 via-black/28 to-transparent p-5 text-start sm:p-6">
                      <div>
                        <p className="text-[length:var(--text-label)] font-medium text-white/75">{primaryMockup.label}</p>
                        <p className="mt-1 text-[length:var(--text-h3)] font-semibold text-white">{primaryMockup.brand}</p>
                      </div>
                      <span
                        className="size-2.5 rounded-full"
                        style={{ backgroundColor: primaryMockup.accent }}
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </div>
              </MotionLink>
            )}

            {/* Right secondary mockup */}
            {tertiaryMockup && (
              <MotionLink
                to={tertiaryMockup.href}
                style={reduce ? undefined : { y: rightCardY }}
                initial={reduce ? false : { opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, ease, delay: 0.52 }}
                className="group relative hidden md:col-span-3 md:block"
              >
                <div className="overflow-hidden rounded-[var(--radius-card)] border border-border bg-card shadow-[0_24px_60px_-32px_rgba(20,40,32,0.22)] transition-transform duration-500 group-hover:-translate-y-1.5">
                  <div className="flex items-center justify-between border-b border-border/70 px-3.5 py-2.5">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="size-2 rounded-full bg-foreground/15" />
                      <span className="size-2 rounded-full bg-foreground/15" />
                      <span className="size-2 rounded-full bg-foreground/15" />
                    </div>
                    <span className="text-[11px] font-medium text-muted-foreground">{tertiaryMockup.label}</span>
                  </div>
                  <div className="relative aspect-[4/5] overflow-hidden" style={{ backgroundColor: tertiaryMockup.surface }}>
                    <Media
                      src={tertiaryMockup.imageSrc}
                      alt={tertiaryMockup.imageAlt}
                      loading="eager"
                      className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent p-4 text-start">
                      <p className="text-[11px] font-medium text-white/75">{tertiaryMockup.label}</p>
                      <p className="mt-0.5 text-[length:var(--text-body)] font-semibold text-white">{tertiaryMockup.brand}</p>
                    </div>
                  </div>
                </div>
              </MotionLink>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import Marquee3D, { type Marquee3DItem } from "@/components/showcase/Marquee3D";
import MutedAccentTitle from "@/components/kit/MutedAccentTitle";
import { useKitMotion } from "@/components/kit/kitMotion";
import ButtonMagnetic from "@/components/buttons/ButtonMagnetic";

type HeroButton = { text: string; href: string };

export type Hero3DWallProps = {
  brand?: string;
  logoMarkSrc?: string;
  tag?: string;
  title: string;
  mutedTitle?: string;
  description: string;
  primaryButton: HeroButton;
  secondaryButton?: HeroButton;
  scrollHint?: string;
  wallItems: Marquee3DItem[];
  wallAriaLabel?: string;
  ariaLabel?: string;
};

export default function Hero3DWall({
  brand = "R Business",
  logoMarkSrc,
  tag,
  title,
  mutedTitle,
  description,
  primaryButton,
  secondaryButton,
  scrollHint = "Explore our work",
  wallItems,
  wallAriaLabel,
  ariaLabel,
}: Hero3DWallProps) {
  const reduce = useReducedMotion() ?? false;
  const { ease, base } = useKitMotion();

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: base, ease, delay },
  });

  return (
    <section
      aria-label={ariaLabel ?? title}
      className="relative flex min-h-svh w-full flex-col items-center justify-center overflow-hidden bg-background text-foreground"
    >
      {/* Full-screen angled 3D wall of R Business project sites */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-75">
        <Marquee3D
          items={wallItems}
          columns={6}
          imageRatio={4 / 5}
          secondsPerImage={18}
          ariaLabel={wallAriaLabel ?? `${brand} project showcase`}
          className="!h-full min-h-svh"
        />
      </div>

      {/* Atmospheric obsidian vignette & emerald spotlight so headline stays razor-sharp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse 68% 58% at 50% 48%, rgba(6,11,8,0.86) 0%, rgba(6,11,8,0.68) 46%, rgba(6,11,8,0.9) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background:
            "radial-gradient(circle at 50% 44%, rgba(197,244,164,0.14) 0%, rgba(29,87,61,0.18) 28%, transparent 62%)",
        }}
      />
      {/* Seamless fade to section below */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-44 bg-gradient-to-t from-background via-background/80 to-transparent"
      />
      {/* Soft top shade beneath fixed navbar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-32 bg-gradient-to-b from-background/85 to-transparent"
      />

      {/* Centered hero editorial stack */}
      <div className="relative z-10 mx-auto flex w-[var(--container)] flex-col items-center px-2 pb-16 pt-[clamp(6.75rem,11vh,8.5rem)] text-center">
        {tag && (
          <motion.div
            {...rise(0)}
            className="liquid-glass inline-flex items-center gap-2.5 rounded-full px-4 py-1.5"
          >
            {logoMarkSrc ? (
              <span className="inline-flex size-5 items-center justify-center rounded-full bg-[#f5f4ef] p-0.5">
                <img
                  src={logoMarkSrc}
                  alt=""
                  aria-hidden="true"
                  loading="eager"
                  decoding="async"
                  className="size-3.5 object-contain"
                />
              </span>
            ) : (
              <span className="size-2 rounded-full bg-secondary shadow-[0_0_12px_rgba(197,244,164,0.8)]" aria-hidden="true" />
            )}
            <p className="text-[length:var(--text-small)] font-semibold tracking-[0.01em] rtl:tracking-normal text-secondary">
              {tag}
            </p>
          </motion.div>
        )}

        <MutedAccentTitle
          text={title}
          muted={mutedTitle}
          as="h1"
          delay={0.08}
          className="mt-6 max-w-[19ch] text-balance text-[length:var(--text-display)] font-[weight:var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-foreground drop-shadow-[0_12px_36px_rgba(0,0,0,0.65)]"
        />

        <motion.p
          {...rise(0.22)}
          className="mt-6 max-w-[52ch] text-balance text-[length:var(--text-body-lg)] leading-[1.6] text-foreground/82 drop-shadow-[0_6px_22px_rgba(0,0,0,0.55)]"
        >
          {description}
        </motion.p>

        <motion.div
          {...rise(0.3)}
          className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
        >
          <ButtonMagnetic href={primaryButton.href} className="btn-primary !min-h-[3.1rem] !px-6">
            <span>{primaryButton.text}</span>
            <ArrowRight size={15} aria-hidden="true" className="rtl:rotate-180" />
          </ButtonMagnetic>
          {secondaryButton && (
            <ButtonMagnetic href={secondaryButton.href} className="btn-secondary !min-h-[3.1rem] !px-6">
              <span>{secondaryButton.text}</span>
            </ButtonMagnetic>
          )}
        </motion.div>

        <motion.a
          href="#reel"
          {...rise(0.4)}
          className="group mt-14 inline-flex items-center gap-2 text-[length:var(--text-label)] font-medium text-muted-foreground transition-colors hover:text-secondary"
        >
          <span>{scrollHint}</span>
          <ArrowDown size={14} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-y-1" />
        </motion.a>
      </div>
    </section>
  );
}

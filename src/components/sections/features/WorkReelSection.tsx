"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Pause, Play, Volume2, VolumeX } from "lucide-react";
import MutedAccentTitle from "@/components/kit/MutedAccentTitle";
import { MotionMedia } from "@/components/kit/Media";
import { useKitMotion } from "@/components/kit/kitMotion";
import ButtonMagnetic from "@/components/buttons/ButtonMagnetic";

export type ReelChapter = {
  index: string;
  label: string;
  title: string;
  caption: string;
  duration: string;
  posterSrc: string;
  posterAlt: string;
  startTime?: number;
};

export type WorkReelSectionProps = {
  tag?: string;
  title: string;
  mutedTitle?: string;
  description: string;
  videoSrc?: string;
  chapters: ReelChapter[];
  ctaButton?: { text: string; href: string };
  playLabel?: string;
  pauseLabel?: string;
  muteLabel?: string;
  unmuteLabel?: string;
  reelBadge?: string;
  ariaLabel?: string;
};

const SLIDE_DURATION_MS = 5500;

export default function WorkReelSection({
  tag = "Work Reel",
  title,
  mutedTitle,
  description,
  videoSrc,
  chapters,
  ctaButton,
  playLabel = "Play reel",
  pauseLabel = "Pause reel",
  muteLabel = "Mute",
  unmuteLabel = "Unmute",
  reelBadge = "2026 Studio Reel",
  ariaLabel,
}: WorkReelSectionProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(true);
  const [videoError, setVideoError] = useState(false);
  const [showChapterPoster, setShowChapterPoster] = useState(false);
  const [cycleKey, setCycleKey] = useState(0);
  const reduce = useReducedMotion() ?? false;
  const { ease, base } = useKitMotion();
  const active = chapters[activeIndex] ?? chapters[0];

  const hasPlayableVideo = Boolean(
    videoSrc && !videoSrc.startsWith("video://") && !videoError,
  );

  useEffect(() => {
    setVideoError(false);
    setShowChapterPoster(false);
  }, [videoSrc]);

  useEffect(() => {
    if (hasPlayableVideo || paused || chapters.length <= 1 || reduce) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % chapters.length);
      setCycleKey((prev) => prev + 1);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [hasPlayableVideo, paused, chapters.length, reduce, cycleKey]);

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -8% 0px" },
    transition: { duration: base, ease, delay },
  });

  const handleSelectChapter = (idx: number) => {
    const chapter = chapters[idx];
    setActiveIndex(idx);
    setCycleKey((prev) => prev + 1);

    if (hasPlayableVideo && videoRef.current) {
      if (chapter?.startTime !== undefined && videoRef.current.readyState >= 1) {
        videoRef.current.currentTime = chapter.startTime;
        setShowChapterPoster(false);
        if (!paused) {
          videoRef.current.play().catch(() => undefined);
        }
      } else {
        setShowChapterPoster(true);
      }
    }
  };

  const togglePlay = () => {
    if (hasPlayableVideo && videoRef.current) {
      const el = videoRef.current;
      if (paused || el.paused || showChapterPoster) {
        setShowChapterPoster(false);
        el.play().catch(() => undefined);
        setPaused(false);
      } else {
        el.pause();
        setPaused(true);
      }
      return;
    }

    setPaused((prev) => !prev);
    setCycleKey((prev) => prev + 1);
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el || !hasPlayableVideo) return;
    const next = !muted;
    el.muted = next;
    setMuted(next);
  };

  return (
    <section
      aria-label={ariaLabel ?? title}
      className="relative overflow-x-clip py-[var(--section-space)] text-foreground"
    >
      {/* Subtle emerald aura behind the cinema stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[36rem] w-[60rem] max-w-[95vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/18 blur-[120px]"
      />

      <div className="relative mx-auto w-[var(--container)]">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[44rem] text-start">
            {tag && (
              <motion.div
                {...rise(0)}
                className="liquid-glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5"
              >
                <span className="size-2 rounded-full bg-secondary shadow-[0_0_10px_rgba(197,244,164,0.85)]" aria-hidden="true" />
                <p className="text-[length:var(--text-small)] font-semibold text-secondary">{tag}</p>
              </motion.div>
            )}
            <MutedAccentTitle
              text={title}
              muted={mutedTitle}
              as="h2"
              className="mt-5 text-[length:var(--text-h1)] text-foreground"
            />
            <motion.p
              {...rise(0.14)}
              className="mt-4 max-w-[54ch] text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground"
            >
              {description}
            </motion.p>
          </div>
          {ctaButton && (
            <motion.div {...rise(0.18)} className="shrink-0">
              <ButtonMagnetic href={ctaButton.href} className="btn-secondary">
                <span>{ctaButton.text}</span>
                <ArrowRight size={14} aria-hidden="true" className="rtl:rotate-180" />
              </ButtonMagnetic>
            </motion.div>
          )}
        </div>

        {/* Cinema stage */}
        <motion.div
          {...rise(0.16)}
          className="relative mt-[clamp(2rem,4vw,3rem)] overflow-hidden rounded-[clamp(1.25rem,2.4vw,2rem)] border border-border bg-deep shadow-[0_32px_90px_-28px_rgba(0,0,0,0.85)]"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-deep">
            {hasPlayableVideo && (
              <video
                ref={videoRef}
                autoPlay
                muted={muted}
                loop
                playsInline
                poster={active?.posterSrc}
                src={videoSrc}
                onError={() => setVideoError(true)}
                className="h-full w-full object-cover opacity-85 transition-opacity duration-500"
              />
            )}

            {/* Animated chapter visual stage (active by default when no live video, or when switching chapters without startTime) */}
            {(!hasPlayableVideo || showChapterPoster) && active && (
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${active.index}-${active.posterSrc}`}
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={reduce ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.55, ease }}
                  className="absolute inset-0"
                >
                  <MotionMedia
                    src={active.posterSrc}
                    alt={active.posterAlt}
                    initial={reduce ? false : { scale: 1.02, x: "0%" }}
                    animate={
                      reduce || paused
                        ? { scale: 1.03, x: "0%" }
                        : { scale: 1.1, x: activeIndex % 2 === 0 ? "-1.5%" : "1.5%" }
                    }
                    transition={
                      reduce || paused
                        ? { duration: 0.4, ease }
                        : { duration: SLIDE_DURATION_MS / 1000 + 0.6, ease: "linear" }
                    }
                    className="h-full w-full object-cover opacity-85"
                  />
                </motion.div>
              </AnimatePresence>
            )}

            {/* Top bar */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-4 bg-gradient-to-b from-black/70 via-black/25 to-transparent p-4 sm:p-6">
              <div className="liquid-glass-dark inline-flex items-center gap-2 rounded-full px-3.5 py-1.5">
                <span
                  className={`size-1.5 rounded-full bg-secondary ${paused ? "opacity-45" : "shadow-[0_0_8px_rgba(197,244,164,0.85)]"}`}
                  aria-hidden="true"
                />
                <span className="text-[length:var(--text-label)] font-semibold tracking-[0.02em] text-foreground">
                  {reelBadge}
                </span>
              </div>
              {active && (
                <span className="hidden rounded-full border border-white/15 bg-black/45 px-3 py-1 text-[length:var(--text-label)] font-medium tabular-nums text-foreground/85 backdrop-blur-md sm:inline-flex">
                  {active.index} · {active.duration}
                </span>
              )}
            </div>

            {/* Bottom gradient overlay with active chapter caption & playback controls */}
            <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col justify-end gap-4 bg-gradient-to-t from-background via-background/72 to-transparent p-4 sm:flex-row sm:items-end sm:justify-between sm:p-7">
              <div className="min-w-0 max-w-[38rem] text-start">
                <AnimatePresence mode="wait">
                  {active && (
                    <motion.div
                      key={active.index}
                      initial={reduce ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? undefined : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.35, ease }}
                    >
                      <p className="text-[length:var(--text-label)] font-semibold text-secondary">
                        {active.index} — {active.label}
                      </p>
                      <h3 className="mt-1.5 text-[length:var(--text-h2)] font-bold leading-[1.15] text-foreground">
                        {active.title}
                      </h3>
                      <p className="mt-2 hidden text-[length:var(--text-small)] leading-[1.55] text-foreground/80 sm:block">
                        {active.caption}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="flex shrink-0 items-center gap-2.5">
                <ButtonMagnetic
                  type="button"
                  onClick={togglePlay}
                  ariaLabel={paused ? playLabel : pauseLabel}
                  className="liquid-glass-dark inline-flex h-11 items-center gap-2 rounded-full px-4 text-[length:var(--text-small)] font-semibold text-foreground transition-colors hover:border-secondary/50 hover:text-secondary"
                >
                  {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
                  <span>{paused ? playLabel : pauseLabel}</span>
                </ButtonMagnetic>
                {hasPlayableVideo && (
                  <ButtonMagnetic
                    type="button"
                    onClick={toggleMute}
                    ariaLabel={muted ? unmuteLabel : muteLabel}
                    className="liquid-glass-dark inline-flex size-11 items-center justify-center rounded-full text-foreground transition-colors hover:border-secondary/50 hover:text-secondary"
                  >
                    {muted ? <VolumeX size={16} aria-hidden="true" /> : <Volume2 size={16} aria-hidden="true" />}
                  </ButtonMagnetic>
                )}
              </div>
            </div>
          </div>

          {/* Interactive chapter rail */}
          <div className="grid grid-cols-2 border-t border-border bg-card/90 sm:grid-cols-4">
            {chapters.map((chapter, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={chapter.index}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleSelectChapter(idx)}
                  className={`group relative flex flex-col gap-1.5 border-e border-b border-border p-4 text-start transition-colors last:border-e-0 sm:border-b-0 sm:p-5 ${
                    isActive
                      ? "bg-secondary/[0.08] text-foreground"
                      : "text-muted-foreground hover:bg-white/[0.03] hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[2px] overflow-hidden bg-secondary/25"
                    >
                      {hasPlayableVideo || paused || reduce ? (
                        <motion.span
                          layoutId="reel-chapter-bar"
                          transition={{ duration: 0.4, ease }}
                          className="block h-full w-full bg-secondary"
                        />
                      ) : (
                        <motion.span
                          key={`progress-${idx}-${cycleKey}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: SLIDE_DURATION_MS / 1000, ease: "linear" }}
                          className="block h-full w-full origin-left bg-secondary rtl:origin-right"
                        />
                      )}
                    </span>
                  )}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[length:var(--text-label)] font-bold tabular-nums ${
                        isActive ? "text-secondary" : "text-muted-foreground/75"
                      }`}
                    >
                      {chapter.index}
                    </span>
                    <span className="text-[11px] font-medium tabular-nums text-muted-foreground/75">
                      {chapter.duration}
                    </span>
                  </div>
                  <p className="text-[length:var(--text-small)] font-semibold leading-snug">
                    {chapter.label}
                  </p>
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

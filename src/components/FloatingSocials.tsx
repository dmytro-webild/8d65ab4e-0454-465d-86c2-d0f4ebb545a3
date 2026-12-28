"use client";

import { useRef, type MouseEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

type FloatingSocialItemProps = {
  href: string;
  label: string;
  external?: boolean;
  delay: number;
  floatRange: number;
  glowClass: string;
  rimStyle: string;
  children: React.ReactNode;
};

function FloatingGlassOrb({
  href,
  label,
  external,
  delay,
  floatRange,
  glowClass,
  rimStyle,
  children,
}: FloatingSocialItemProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 160, damping: 14, mass: 0.28 });
  const springY = useSpring(y, { stiffness: 160, damping: 14, mass: 0.28 });

  const handleMouseMove = (e: MouseEvent<HTMLAnchorElement>) => {
    if (reduce || window.innerWidth < 768 || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.28);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.28);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      animate={reduce ? undefined : { y: [0, -floatRange, 0] }}
      transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay }}
      className="relative"
    >
      <motion.a
        ref={ref}
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        aria-label={label}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={reduce ? undefined : { x: springX, y: springY }}
        whileTap={{ scale: 0.94 }}
        className={`group relative flex size-[3.35rem] items-center justify-center rounded-full backdrop-blur-2xl will-change-transform transition-shadow duration-300 sm:size-[3.6rem] ${glowClass}`}
      >
        <span
          aria-hidden="true"
          style={{ background: rimStyle }}
          className="pointer-events-none absolute inset-0 rounded-full opacity-95"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[1px] rounded-full border border-white/75 bg-[linear-gradient(145deg,rgba(255,255,255,0.68)_0%,rgba(255,255,255,0.22)_55%,rgba(255,255,255,0.48)_100%)] shadow-[inset_0_2px_4px_rgba(255,255,255,0.92),inset_0_-6px_12px_rgba(255,255,255,0.28)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-[18%] top-[10%] h-[30%] w-[56%] rounded-full bg-gradient-to-b from-white/80 to-transparent blur-[2px]"
        />
        <span className="relative z-10 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
          {children}
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute end-[calc(100%+0.65rem)] top-1/2 hidden -translate-y-1/2 translate-x-1 whitespace-nowrap rounded-full border border-white/70 bg-white/85 px-3 py-1.5 text-[length:var(--text-label)] font-semibold text-deep opacity-0 shadow-[0_8px_24px_-8px_rgba(20,40,32,0.22)] backdrop-blur-xl transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 sm:block rtl:group-hover:translate-x-0 rtl:-translate-x-1"
        >
          {label}
        </span>
      </motion.a>
    </motion.div>
  );
}

type FloatingSocialsProps = {
  instagramHref?: string;
  instagramLabel?: string;
  whatsappHref?: string;
  whatsappLabel?: string;
};

export default function FloatingSocials({
  instagramHref = "https://www.instagram.com/rbusiness.digital?avpt=MWJoaW1vOWE5ZDR4ZA%3D%3D&utm_source=qr",
  instagramLabel = "Instagram",
  whatsappHref = "https://wa.link/x2sov8",
  whatsappLabel = "WhatsApp",
}: FloatingSocialsProps) {
  return (
    <div
      aria-label="Social links"
      className="fixed bottom-5 end-4 z-40 flex flex-col gap-3 sm:bottom-6 sm:end-6"
    >
      <FloatingGlassOrb
        href={instagramHref}
        label={instagramLabel}
        external
        delay={0}
        floatRange={7}
        glowClass="shadow-[0_14px_34px_-8px_rgba(221,42,123,0.48),0_4px_14px_-4px_rgba(129,52,175,0.35)] hover:shadow-[0_18px_40px_-8px_rgba(221,42,123,0.62),0_6px_18px_-4px_rgba(245,133,41,0.4)]"
        rimStyle="linear-gradient(135deg, rgba(254,218,119,0.58) 0%, rgba(245,133,41,0.48) 28%, rgba(221,42,123,0.55) 56%, rgba(129,52,175,0.52) 78%, rgba(81,91,212,0.5) 100%)"
      >
        <svg
          aria-hidden="true"
          width={28}
          height={28}
          viewBox="0 0 24 24"
          className="drop-shadow-[0_2px_6px_rgba(129,52,175,0.35)]"
        >
          <defs>
            <radialGradient id="ig-liquid-grad" cx="30%" cy="107%" r="150%">
              <stop offset="0%" stopColor="#fdf497" />
              <stop offset="8%" stopColor="#fdf497" />
              <stop offset="45%" stopColor="#fd5949" />
              <stop offset="68%" stopColor="#d6249f" />
              <stop offset="95%" stopColor="#285AEB" />
            </radialGradient>
          </defs>
          <rect
            x="2.2"
            y="2.2"
            width="19.6"
            height="19.6"
            rx="5.6"
            fill="url(#ig-liquid-grad)"
          />
          <rect
            x="5.6"
            y="5.6"
            width="12.8"
            height="12.8"
            rx="3.7"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.65"
          />
          <circle
            cx="12"
            cy="12"
            r="3.1"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.65"
          />
          <circle cx="15.75" cy="8.25" r="0.95" fill="#ffffff" />
        </svg>
      </FloatingGlassOrb>

      <FloatingGlassOrb
        href={whatsappHref}
        label={whatsappLabel}
        external
        delay={0.9}
        floatRange={7}
        glowClass="shadow-[0_14px_34px_-8px_rgba(37,211,102,0.52),0_4px_14px_-4px_rgba(18,140,126,0.35)] hover:shadow-[0_18px_40px_-8px_rgba(37,211,102,0.68),0_6px_18px_-4px_rgba(18,140,126,0.42)]"
        rimStyle="linear-gradient(135deg, rgba(163,255,193,0.6) 0%, rgba(37,211,102,0.52) 48%, rgba(18,140,126,0.55) 100%)"
      >
        <svg
          aria-hidden="true"
          width={28}
          height={28}
          viewBox="0 0 24 24"
          className="drop-shadow-[0_2px_6px_rgba(18,140,126,0.35)]"
        >
          <defs>
            <linearGradient id="wa-liquid-grad" x1="15%" y1="0%" x2="85%" y2="100%">
              <stop offset="0%" stopColor="#5df291" />
              <stop offset="48%" stopColor="#25D366" />
              <stop offset="100%" stopColor="#128C7E" />
            </linearGradient>
          </defs>
          <path
            fill="url(#wa-liquid-grad)"
            d="M12.04 2.1C6.58 2.1 2.13 6.55 2.13 12c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.2h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.55 17.5 2.1 12.04 2.1Z"
          />
          <path
            fill="#ffffff"
            d="M16.56 14.37c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.02 2.57c.12.17 1.75 2.67 4.24 3.75.59.25 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.1-.23-.17-.48-.29Z"
          />
        </svg>
      </FloatingGlassOrb>
    </div>
  );
}

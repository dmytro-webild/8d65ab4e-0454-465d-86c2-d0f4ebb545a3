"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Draggable } from "gsap/Draggable";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

gsap.registerPlugin(Draggable);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export interface BeforeAfterSplitSliderProps {
  beforeSrc?: string;
  afterSrc?: string;
  beforeAlt?: string;
  afterAlt?: string;
  beforeContent?: ReactNode;
  afterContent?: ReactNode;
  beforeLabel?: string;
  afterLabel?: string;
  beforeLabelClassName?: string;
  afterLabelClassName?: string;
  handleBarClassName?: string;
  handleKnobClassName?: string;
  initial?: number;
  ariaLabel?: string;
  className?: string;
}

const BeforeAfterSplitSlider = ({
  beforeSrc,
  afterSrc,
  beforeAlt = "",
  afterAlt = "",
  beforeContent,
  afterContent,
  beforeLabel,
  afterLabel,
  beforeLabelClassName,
  afterLabelClassName,
  handleBarClassName,
  handleKnobClassName,
  initial = 50,
  ariaLabel = "Compare before and after",
  className,
}: BeforeAfterSplitSliderProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);
  const afterRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const wrap = ref.current;
      const handle = handleRef.current;
      const after = afterRef.current;
      if (!wrap || !handle || !after) return;
      let percent = initial;
      let width = wrap.getBoundingClientRect().width;

      const apply = (value: number) => {
        percent = Math.min(100, Math.max(0, value));
        gsap.set(after, { clipPath: `inset(0 0 0 ${percent}%)` });
        handle.setAttribute("aria-valuenow", String(Math.round(percent)));
      };

      const setPositions = (value: number) => {
        width = wrap.getBoundingClientRect().width;
        gsap.set(handle, { x: (value / 100) * width, left: 0, right: "auto" });
        apply(value);
      };

      setPositions(percent);

      const [drag] = Draggable.create(handle, {
        type: "x",
        bounds: wrap,
        cursor: "ew-resize",
        activeCursor: "grabbing",
        onDrag() {
          apply((this.x / Math.max(1, width)) * 100);
        },
      });

      const onKey = (event: KeyboardEvent) => {
        const step = event.shiftKey ? 10 : 2;
        if (event.key === "ArrowLeft") setPositions(percent - step);
        else if (event.key === "ArrowRight") setPositions(percent + step);
        else return;
        event.preventDefault();
        drag.update();
      };
      handle.addEventListener("keydown", onKey);

      const ro = new ResizeObserver(() => {
        setPositions(percent);
        drag.update();
      });
      ro.observe(wrap);

      return () => {
        ro.disconnect();
        handle.removeEventListener("keydown", onKey);
        drag.kill();
      };
    },
    { scope: ref, dependencies: [initial] },
  );

  return (
    <div
      ref={ref}
      className={cn(
        "relative w-full overflow-hidden rounded-[var(--radius-card)] border border-border bg-card select-none",
        className,
      )}
    >
      <div className="relative h-full w-full">
        {beforeContent ?? (
          <img
            src={beforeSrc}
            alt={beforeAlt}
            draggable={false}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        )}
        {beforeLabel && (
          <div
            className={cn(
              "pointer-events-none absolute left-4 top-4 z-[1] rounded-full border border-border bg-background/90 px-3 py-1 backdrop-blur-md transition-colors duration-300",
              beforeLabelClassName,
            )}
          >
            <p className="text-[length:var(--text-label)] font-medium leading-none">
              {beforeLabel}
            </p>
          </div>
        )}
      </div>

      <div
        ref={afterRef}
        className="absolute inset-0 z-[1]"
        style={{ clipPath: `inset(0 0 0 ${initial}%)` }}
      >
        {afterContent ?? (
          <img
            src={afterSrc}
            alt={afterAlt}
            draggable={false}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        )}
        {afterLabel && (
          <div
            className={cn(
              "pointer-events-none absolute right-4 top-4 z-[1] rounded-full border border-white/20 bg-deep/90 px-3 py-1 text-secondary backdrop-blur-md transition-colors duration-300",
              afterLabelClassName,
            )}
          >
            <p className="text-[length:var(--text-label)] font-medium leading-none">
              {afterLabel}
            </p>
          </div>
        )}
      </div>

      <div
        ref={handleRef}
        dir="ltr"
        role="slider"
        tabIndex={0}
        aria-label={ariaLabel}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={initial}
        className={cn(
          "group absolute bottom-0 left-0 right-auto top-0 z-[3] -ml-[2px] flex h-full w-[4px] cursor-ew-resize touch-none items-center justify-center bg-foreground shadow-[0_0_0_1px_color-mix(in_srgb,var(--background)_70%,transparent)] transition-colors duration-300 focus-visible:outline-none",
          handleBarClassName,
        )}
      >
        <div
          className={cn(
            "relative flex size-11 flex-none items-center justify-center rounded-full border border-border bg-background text-foreground shadow-[0_6px_24px_rgba(20,40,32,0.18)] transition-all duration-300 group-hover:scale-105 group-focus-visible:ring-2 group-focus-visible:ring-secondary",
            handleKnobClassName,
          )}
        >
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 z-[1] size-full -translate-x-1/2 -translate-y-1/2 rounded-full border border-background/80 opacity-100 transition-all duration-[400ms] ease-[cubic-bezier(0.35,1,0.6,1)] group-hover:size-[132%] group-hover:opacity-60"
          />
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            className="w-5"
            aria-hidden="true"
          >
            <path
              d="M20.7931 11.5L15.2931 5.99995L16.0002 5.29285L22.3537 11.6464V12.3535L16.0002 18.7071L15.2931 18L20.793 12.5L3.20719 12.5L8.70714 18L8.00004 18.7071L1.64648 12.3535L1.64648 11.6464L8.00004 5.29285L8.70714 5.99995L3.2071 11.5L20.7931 11.5Z"
              fill="currentColor"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default BeforeAfterSplitSlider;

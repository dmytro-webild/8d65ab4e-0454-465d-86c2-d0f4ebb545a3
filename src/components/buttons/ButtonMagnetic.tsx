"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ButtonMagneticBaseProps = {
  children?: ReactNode;
  text?: string;
  className?: string;
  strength?: number;
  ariaLabel?: string;
  ariaLive?: "off" | "polite" | "assertive";
  ariaExpanded?: boolean;
  ariaSelected?: boolean;
  role?: string;
  tabIndex?: number;
};

type ButtonMagneticAnchorProps = ButtonMagneticBaseProps & {
  href: string;
  target?: string;
  rel?: string;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
  type?: never;
  disabled?: never;
};

type ButtonMagneticButtonProps = ButtonMagneticBaseProps & {
  href?: undefined;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
};

export type ButtonMagneticProps = ButtonMagneticAnchorProps | ButtonMagneticButtonProps;

export default function ButtonMagnetic(props: ButtonMagneticProps) {
  const {
    children,
    text,
    className = "",
    strength = 0.22,
    ariaLabel,
    ariaLive,
    ariaExpanded,
    ariaSelected,
    role,
    tabIndex,
  } = props;
  const reduce = useReducedMotion();
  const anchorRef = useRef<HTMLAnchorElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.25 });
  const springY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.25 });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (reduce || window.innerWidth < 768) return;
    if ("disabled" in props && props.disabled) return;
    const node = props.href !== undefined ? anchorRef.current : buttonRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const offsetX = (e.clientX - rect.left - rect.width / 2) * strength;
    const offsetY = (e.clientY - rect.top - rect.height / 2) * strength;
    x.set(offsetX);
    y.set(offsetY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const content = children ?? text;
  const motionStyle = reduce ? undefined : { x: springX, y: springY };

  if (props.href !== undefined) {
    return (
      <motion.a
        ref={anchorRef}
        href={props.href}
        target={props.target}
        rel={props.rel}
        onClick={props.onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={motionStyle}
        aria-label={ariaLabel}
        aria-live={ariaLive}
        aria-expanded={ariaExpanded}
        aria-selected={ariaSelected}
        role={role}
        tabIndex={tabIndex}
        className={cn("magnetic-btn will-change-transform", className)}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={buttonRef}
      type={props.type ?? "button"}
      disabled={props.disabled}
      onClick={props.onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={motionStyle}
      aria-label={ariaLabel}
      aria-live={ariaLive}
      aria-expanded={ariaExpanded}
      aria-selected={ariaSelected}
      role={role}
      tabIndex={tabIndex}
      className={cn("magnetic-btn will-change-transform", className)}
    >
      {content}
    </motion.button>
  );
}

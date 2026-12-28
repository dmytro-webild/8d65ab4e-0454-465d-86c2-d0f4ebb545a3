"use client";

import { useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { Globe } from "lucide-react";
import { useKitMotion } from "@/components/kit/kitMotion";
import useMenuDialog from "@/components/kit/useMenuDialog";
import ButtonMagnetic from "@/components/buttons/ButtonMagnetic";

type NavItem = { name: string; href: string };
type Button = { text: string; href: string };

type NavbarLoginTabProps = {
  brand?: string;
  logoSrc?: string;
  navItems?: NavItem[];
  primaryButton?: Button;
  secondaryButton?: Button;
  menuText?: string;
  closeText?: string;
  navLabel?: string;
  languageLabel?: string;
  languageAriaLabel?: string;
  onToggleLanguage?: () => void;
};

const DEFAULT_ITEMS: NavItem[] = [
  { name: "Features", href: "#process" },
  { name: "Use cases", href: "#services" },
  { name: "Pricing", href: "#pricing" },
  { name: "Demo", href: "#contact" },
  { name: "Blog", href: "#faq" },
];

export default function NavbarLoginTab({
  brand = "R Business",
  logoSrc,
  navItems = DEFAULT_ITEMS,
  primaryButton = { text: "Start for free", href: "#pricing" },
  secondaryButton = { text: "Log in", href: "#" },
  menuText = "Menu",
  closeText = "Close",
  navLabel = "Main navigation",
  languageLabel,
  languageAriaLabel,
  onToggleLanguage,
}: NavbarLoginTabProps) {
  const reduce = useReducedMotion();
  const { ease, base } = useKitMotion();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const plateRef = useRef<HTMLDivElement>(null);
  const hidden = useRef(false);
  const y = useMotionValue("0%");
  const { scrollY } = useScroll();
  useMenuDialog(open, panelRef, () => setOpen(false));

  useMotionValueEvent(scrollY, "change", (now) => {
    const prev = scrollY.getPrevious() ?? 0;
    if (plateRef.current) plateRef.current.dataset.solid = now > 40 ? "true" : "false";
    const hide = now > 160 && now > prev;
    if (hide === hidden.current || reduce) return;
    hidden.current = hide;
    animate(y, hide ? "-120%" : "0%", { duration: base * 0.7, ease });
  });

  const mark = (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="size-[1.125rem] shrink-0 fill-current">
      <rect x="1" y="1" width="7.5" height="7.5" rx="1.5" />
      <rect x="1" y="11.5" width="7.5" height="7.5" rx="1.5" />
      <rect x="11.5" y="11.5" width="7.5" height="7.5" rx="1.5" />
    </svg>
  );

  return (
    <>
      <motion.nav aria-label={navLabel} style={{ y }} className="fixed inset-x-0 top-0 z-50 px-[var(--gutter)] pt-3">
        <div
          ref={plateRef}
          data-solid="false"
          className="liquid-glass mx-auto max-w-[var(--max-w)] rounded-full transition-[background-color,box-shadow] duration-500 data-[solid=true]:shadow-[0_18px_48px_-14px_rgba(0,0,0,0.75),0_1px_0_0_rgba(255,255,255,0.16)_inset,0_0_0_1px_rgba(197,244,164,0.18)]"
        >
          <motion.div
            initial={reduce ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: base, ease, delay: 0.12 }}
            className="flex h-[3.85rem] items-center gap-[clamp(0.75rem,2vw,2rem)] px-4 sm:px-5 lg:px-6"
          >
            <a href="#" aria-label={brand} className="flex shrink-0 items-center gap-2 text-foreground">
              {logoSrc ? (
                <span className="inline-flex items-center rounded-full bg-[#f5f4ef] px-3 py-1.5 shadow-[0_4px_14px_-6px_rgba(0,0,0,0.55)]">
                  <img
                    src={logoSrc}
                    alt={brand}
                    loading="eager"
                    decoding="async"
                    className="h-[1.35rem] w-auto max-w-[8.5rem] object-contain sm:h-[1.5rem]"
                  />
                </span>
              ) : (
                <>
                  {mark}
                  <p className="text-[length:var(--text-h3)] font-bold leading-none tracking-[-0.03em]">{brand}</p>
                </>
              )}
            </a>

            {navItems.length > 0 && (
              <ul className="hidden min-w-0 items-center gap-1 lg:mx-auto lg:flex">
                {navItems.map((item, i) => (
                  <li key={`${item.href}-${i}`}>
                    <a
                      href={item.href}
                      className="inline-flex h-9 items-center rounded-full px-3.5 text-[length:var(--text-small)] font-medium text-foreground/80 transition-colors duration-200 hover:bg-secondary/12 hover:text-secondary"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            )}

            <div className="ms-auto flex shrink-0 items-center gap-2 lg:ms-0">
              {languageLabel && onToggleLanguage && (
                <ButtonMagnetic
                  type="button"
                  onClick={onToggleLanguage}
                  ariaLabel={languageAriaLabel ?? `Switch language to ${languageLabel}`}
                  className="inline-flex h-10 items-center gap-1.5 rounded-full border border-border bg-white/[0.06] px-3 text-[length:var(--text-label)] font-semibold text-foreground transition-colors duration-200 hover:border-secondary/45 hover:bg-secondary/15 hover:text-secondary"
                >
                  <Globe size={14} aria-hidden="true" className="text-muted-foreground" />
                  <span>{languageLabel}</span>
                </ButtonMagnetic>
              )}
              {secondaryButton && (
                <ButtonMagnetic href={secondaryButton.href} className="btn-secondary hidden !min-h-10 !px-4 xl:inline-flex">
                  <p>{secondaryButton.text}</p>
                </ButtonMagnetic>
              )}
              {primaryButton && (
                <ButtonMagnetic href={primaryButton.href} className="btn-primary hidden !min-h-10 !px-4 lg:inline-flex">
                  <p>{primaryButton.text}</p>
                </ButtonMagnetic>
              )}
              <ButtonMagnetic
                type="button"
                ariaExpanded={open}
                ariaLabel={open ? closeText : menuText}
                onClick={() => setOpen((value) => !value)}
                className="flex size-10 flex-col items-center justify-center gap-[0.3rem] rounded-full border border-border bg-white/[0.06] text-foreground transition-colors hover:bg-secondary/15 hover:text-secondary lg:hidden"
              >
                <div aria-hidden="true" className={`h-px w-4 bg-current transition-transform duration-300 ${open ? "translate-y-[0.19rem] rotate-45" : ""}`} />
                <div aria-hidden="true" className={`h-px w-4 bg-current transition-transform duration-300 ${open ? "-translate-y-[0.19rem] -rotate-45" : ""}`} />
              </ButtonMagnetic>
            </div>
          </motion.div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            key="sheet"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={menuText}
            initial={reduce ? { opacity: 0 } : { y: "-100%" }}
            animate={reduce ? { opacity: 1 } : { y: "0%" }}
            exit={reduce ? { opacity: 0 } : { y: "-100%" }}
            transition={{ duration: base, ease }}
            className="liquid-glass fixed inset-x-0 top-0 z-[45] flex max-h-svh flex-col overflow-y-auto rounded-b-[var(--radius-card)] px-[var(--gutter)] pb-7 pt-[6rem] lg:hidden"
          >
            <ul className="flex flex-col">
              {navItems.map((item, i) => (
                <li key={`${i}-${item.href}`} className="overflow-hidden pb-[0.15em] -mb-[0.15em]">
                  <motion.a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    initial={reduce ? false : { y: "110%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: base, ease, delay: 0.12 + i * 0.05 }}
                    className="block py-2.5 text-start text-[length:var(--text-h2)] font-bold leading-[1.2] text-foreground transition-colors hover:text-secondary [overflow-wrap:anywhere]"
                  >
                    {item.name}
                  </motion.a>
                </li>
              ))}
            </ul>
            {(primaryButton || secondaryButton) && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: base, ease, delay: 0.22 + navItems.length * 0.05 }}
                className="mt-7 grid gap-2.5"
              >
                {primaryButton && (
                  <ButtonMagnetic href={primaryButton.href} onClick={() => setOpen(false)} className="btn-primary w-full">
                    <p>{primaryButton.text}</p>
                  </ButtonMagnetic>
                )}
                {secondaryButton && (
                  <ButtonMagnetic href={secondaryButton.href} onClick={() => setOpen(false)} className="btn-secondary w-full">
                    <p>{secondaryButton.text}</p>
                  </ButtonMagnetic>
                )}
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

"use client";

import { useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { Globe } from "lucide-react";
import { useKitMotion } from "@/components/kit/kitMotion";
import useMenuDialog from "@/components/kit/useMenuDialog";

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
  languageLabel?: string;
  onToggleLanguage?: () => void;
};

const DEFAULT_ITEMS: NavItem[] = [
  { name: "About", href: "#about" },
  { name: "Industries", href: "#industries" },
  { name: "Selected Work", href: "#work" },
  { name: "Solutions", href: "#services" },
  { name: "Packages", href: "#pricing" },
  { name: "FAQ", href: "#faq" },
];

export default function NavbarLoginTab({
  brand = "R Business",
  logoSrc,
  navItems = DEFAULT_ITEMS,
  primaryButton = { text: "Start Project", href: "#contact" },
  menuText = "Menu",
  closeText = "Close",
  languageLabel,
  onToggleLanguage,
}: NavbarLoginTabProps) {
  const reduce = useReducedMotion();
  const { ease, base } = useKitMotion();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const hidden = useRef(false);
  const y = useMotionValue("0%");
  const { scrollY } = useScroll();
  useMenuDialog(open, panelRef, () => setOpen(false));

  useMotionValueEvent(scrollY, "change", (now) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(now > 24);
    const hide = now > 220 && now > prev;
    if (hide === hidden.current || reduce) return;
    hidden.current = hide;
    animate(y, hide ? "-120%" : "0%", { duration: base * 0.65, ease });
  });

  return (
    <>
      <motion.nav
        aria-label="Main"
        style={{ y }}
        className="fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300"
      >
        <div
          className={`transition-[background-color,border-color,box-shadow] duration-300 ${
            scrolled
              ? "border-b border-border bg-background/90 backdrop-blur-xl"
              : "border-b border-transparent bg-transparent"
          }`}
        >
          <motion.div
            initial={reduce ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: base, ease, delay: 0.08 }}
            className="mx-auto flex h-[4.75rem] w-[var(--container)] items-center justify-between gap-6"
          >
            <a href="#hero" aria-label={brand} className="flex shrink-0 items-center text-foreground">
              {logoSrc ? (
                <img
                  src={logoSrc}
                  alt={brand}
                  loading="eager"
                  decoding="async"
                  className="h-[1.85rem] w-auto max-w-[10.5rem] object-contain sm:h-[2rem]"
                />
              ) : (
                <span className="text-[length:var(--text-h3)] font-bold tracking-[-0.03em]">{brand}</span>
              )}
            </a>

            {navItems.length > 0 && (
              <ul className="hidden min-w-0 items-center gap-7 lg:flex">
                {navItems.map((item, i) => (
                  <li key={`${item.href}-${i}`}>
                    <a
                      href={item.href}
                      className="text-[length:var(--text-small)] font-medium text-foreground/72 transition-colors duration-200 hover:text-foreground"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            )}

            <div className="flex shrink-0 items-center gap-2.5">
              {languageLabel && onToggleLanguage && (
                <button
                  type="button"
                  onClick={onToggleLanguage}
                  aria-label={`Switch language to ${languageLabel}`}
                  className="inline-flex h-10 items-center gap-1.5 rounded-full border border-border bg-card/80 px-3.5 text-[length:var(--text-label)] font-semibold text-foreground transition-colors duration-200 hover:border-foreground/30 hover:bg-muted"
                >
                  <Globe size={14} aria-hidden="true" className="text-muted-foreground" />
                  <span>{languageLabel}</span>
                </button>
              )}
              {primaryButton && (
                <a href={primaryButton.href} className="btn-primary hidden !min-h-10 !px-5 lg:inline-flex">
                  <span>{primaryButton.text}</span>
                </a>
              )}
              <button
                type="button"
                aria-expanded={open}
                aria-label={open ? closeText : menuText}
                onClick={() => setOpen((value) => !value)}
                className="flex size-10 flex-col items-center justify-center gap-[0.3rem] rounded-full border border-border bg-card/90 text-foreground transition-colors hover:border-foreground/30 lg:hidden"
              >
                <span aria-hidden="true" className={`h-px w-4 bg-current transition-transform duration-300 ${open ? "translate-y-[0.19rem] rotate-45" : ""}`} />
                <span aria-hidden="true" className={`h-px w-4 bg-current transition-transform duration-300 ${open ? "-translate-y-[0.19rem] -rotate-45" : ""}`} />
              </button>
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
            transition={{ duration: base * 0.85, ease }}
            className="fixed inset-x-0 top-0 z-[45] flex max-h-svh flex-col overflow-y-auto border-b border-border bg-background px-[var(--gutter)] pb-8 pt-[6.25rem] lg:hidden"
          >
            <ul className="flex flex-col divide-y divide-border">
              {navItems.map((item, i) => (
                <li key={`${i}-${item.href}`}>
                  <motion.a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    initial={reduce ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: base * 0.7, ease, delay: 0.08 + i * 0.04 }}
                    className="block py-4 text-start text-[length:var(--text-h2)] font-semibold tracking-[-0.02em] text-foreground transition-colors hover:text-muted-foreground"
                  >
                    {item.name}
                  </motion.a>
                </li>
              ))}
            </ul>
            {primaryButton && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: base * 0.7, ease, delay: 0.25 }}
                className="mt-7"
              >
                <a href={primaryButton.href} onClick={() => setOpen(false)} className="btn-primary w-full">
                  <span>{primaryButton.text}</span>
                </a>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

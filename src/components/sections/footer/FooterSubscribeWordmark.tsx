import { useRef } from "react";
import { Link as RouterLink } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useKitMotion } from "@/components/kit/kitMotion";
import { useSiteForm } from "@/components/kit/submitForm";
import { InstagramIcon, WhatsAppIcon } from "@/components/SocialIcons";

type SocialIcon = "instagram" | "whatsapp";
type Link = { text: string; href: string; dir?: "ltr" | "rtl"; icon?: SocialIcon; external?: boolean };
type Column = { title: string; links: Link[] };

type FooterSubscribeWordmarkProps = {
  brand?: string;
  logoSrc?: string;
  description?: string;
  subscribe?: { placeholder?: string; button?: string };
  columns?: Column[];
  socials?: Link[];
  copyright?: string;
  successText?: string;
  sendingText?: string;
  errorText?: string;
  className?: string;
};

const renderSocialIcon = (icon?: SocialIcon) => {
  if (icon === "instagram") return <InstagramIcon size={15} className="shrink-0" />;
  if (icon === "whatsapp") return <WhatsAppIcon size={15} className="shrink-0" />;
  return null;
};

export default function FooterSubscribeWordmark({
  brand = "R Business",
  logoSrc,
  description = "A digital design studio crafting bespoke websites, e-commerce, and smart business systems worldwide.",
  subscribe = { placeholder: "you@company.com", button: "Subscribe" },
  columns = [],
  socials = [],
  copyright = "© 2026 R Business. All rights reserved.",
  successText = "Subscribed",
  sendingText = "Sending...",
  errorText = "Not sent, please try again",
  className = "",
}: FooterSubscribeWordmarkProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion() ?? false;
  const { ease, base } = useKitMotion();
  const form = useSiteForm();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const wordY = useTransform(scrollYProgress, [0, 1], ["34%", "18%"]);
  const rise = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: 14 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -6% 0px" },
    transition: { duration: base * 0.85, ease, delay: i * 0.05 },
  });

  return (
    <section
      ref={ref}
      aria-label="Footer"
      className={`relative overflow-x-clip bg-deep pt-[clamp(4.5rem,8vw,7rem)] text-deep-foreground ${className}`}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="grid gap-[clamp(2.5rem,5vw,5rem)] lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
          <motion.div {...rise(0)} className="min-w-0">
            <a href="#hero" aria-label={brand} className="inline-flex items-center">
              {logoSrc ? (
                <span className="inline-flex items-center rounded-full bg-background px-4 py-2">
                  <img
                    src={logoSrc}
                    alt={brand}
                    loading="lazy"
                    decoding="async"
                    className="h-6 w-auto max-w-[10.5rem] object-contain"
                  />
                </span>
              ) : (
                <span className="text-[length:var(--text-h3)] font-bold tracking-[-0.03em] text-deep-foreground">{brand}</span>
              )}
            </a>
            {description && (
              <p className="mt-6 max-w-[30ch] text-start text-[length:var(--text-body)] leading-[1.65] text-deep-muted">
                {description}
              </p>
            )}
            <form
              onSubmit={form.onSubmit}
              className="mt-7 flex h-12 w-full max-w-[22rem] overflow-hidden rounded-full border border-white/15 bg-white/[0.05] p-1"
            >
              {form.honeypot}
              <input
                type="email"
                name="email"
                required
                aria-label={subscribe.placeholder ?? "Email"}
                placeholder={subscribe.placeholder}
                className="min-w-0 flex-1 bg-transparent px-4 text-start text-[length:var(--text-small)] text-deep-foreground outline-none placeholder:text-deep-muted/75"
              />
              <button
                type="submit"
                disabled={form.sent || form.sending}
                aria-live="polite"
                className="shrink-0 whitespace-nowrap rounded-full bg-accent px-5 text-[length:var(--text-small)] font-semibold text-accent-foreground transition-opacity hover:opacity-90 disabled:opacity-70"
              >
                {form.sent ? successText : form.sending ? sendingText : form.failed ? errorText : subscribe.button}
              </button>
            </form>
          </motion.div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-[repeat(3,minmax(0,1fr))_minmax(0,1.4fr)]">
            {columns.map((column, i) => (
              <motion.div key={`${column.title}-${i}`} {...rise(1 + i)} className="min-w-0 text-start">
                <p className="text-[length:var(--text-small)] font-semibold text-deep-foreground">{column.title}</p>
                <ul className="mt-4 flex flex-col gap-3">
                  {column.links.map((link, j) => (
                    <li key={`${link.text}-${j}`}>
                      {link.href.startsWith("/") ? (
                        <RouterLink
                          to={link.href}
                          dir={link.dir}
                          className="inline-block text-start text-[length:var(--text-small)] text-deep-muted transition-colors [overflow-wrap:anywhere] hover:text-accent"
                        >
                          {link.text}
                        </RouterLink>
                      ) : (
                        <a
                          href={link.href}
                          dir={link.dir}
                          target={link.external ? "_blank" : undefined}
                          rel={link.external ? "noopener noreferrer" : undefined}
                          className="inline-block text-start text-[length:var(--text-small)] text-deep-muted transition-colors [overflow-wrap:anywhere] hover:text-accent"
                        >
                          {link.text}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-[clamp(3.25rem,6vw,5rem)] h-px w-full bg-white/12" />
        <div className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[length:var(--text-small)] text-deep-muted">{copyright}</p>
          {socials.length > 0 && (
            <ul className="flex flex-wrap items-center gap-2.5">
              {socials.map((social, i) => {
                const iconNode = renderSocialIcon(social.icon);
                return (
                  <li key={`${social.text}-${i}`}>
                    <a
                      href={social.href}
                      target={social.external ? "_blank" : undefined}
                      rel={social.external ? "noopener noreferrer" : undefined}
                      aria-label={social.text}
                      className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full border border-white/15 px-4 text-[length:var(--text-small)] font-medium text-deep-foreground transition-colors hover:border-accent hover:bg-accent hover:text-accent-foreground"
                    >
                      {iconNode}
                      <span>{social.text}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>

      <div aria-hidden="true" className="relative mt-[clamp(0.5rem,2vw,2rem)] flex h-[15vw] justify-center overflow-hidden">
        <motion.p
          dir="ltr"
          style={reduce ? { y: "18%" } : { y: wordY }}
          className="whitespace-nowrap text-[length:22vw] font-bold leading-[0.82] tracking-[-0.06em] text-white/[0.045] will-change-transform"
        >
          {brand}
        </motion.p>
      </div>
    </section>
  );
}

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useKitMotion } from "@/components/kit/kitMotion";
import { useSiteForm } from "@/components/kit/submitForm";
import { InstagramIcon, WhatsAppIcon } from "@/components/SocialIcons";
import ButtonMagnetic from "@/components/buttons/ButtonMagnetic";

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
  ariaLabel?: string;
  className?: string;
};

const renderSocialIcon = (icon?: SocialIcon) => {
  if (icon === "instagram") return <InstagramIcon size={16} className="shrink-0" />;
  if (icon === "whatsapp") return <WhatsAppIcon size={16} className="shrink-0" />;
  return null;
};

const DEFAULT_COLUMNS: Column[] = [
  { title: "Product", links: [{ text: "Overview", href: "#" }, { text: "Insights", href: "#" }, { text: "Integrations", href: "#integrations" }, { text: "Pricing", href: "#pricing" }] },
  {
    title: "Company",
    links: [
      { text: "About", href: "#" },
      { text: "Customers", href: "#customers" },
      { text: "Careers", href: "#" },
      { text: "Contact", href: "#contact" },
    ],
  },
  { title: "Legal", links: [{ text: "Privacy", href: "#" }, { text: "Terms", href: "#" }, { text: "Security", href: "#" }] },
];

export default function FooterSubscribeWordmark({
  brand = "Veyra",
  logoSrc,
  description = "One calm view of your money, built for small teams.",
  subscribe = { placeholder: "you@company.com", button: "Subscribe" },
  columns = DEFAULT_COLUMNS,
  socials = [{ text: "Dribbble", href: "#" }, ],
  copyright = "© 2026 Veyra. All rights reserved.",
  successText = "Subscribed",
  sendingText = "Sending...",
  errorText = "Not sent, please try again",
  ariaLabel = "Footer",
  className = "",
}: FooterSubscribeWordmarkProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion() ?? false;
  const { ease, base } = useKitMotion();
  const form = useSiteForm();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const wordY = useTransform(scrollYProgress, [0, 1], ["38%", "22%"]);
  const rise = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -8% 0px" },
    transition: { duration: base, ease, delay: i * 0.06 },
  });

  return (
    <section
      ref={ref}
      aria-label={ariaLabel}
      className={`relative overflow-x-clip border-t border-border bg-background pt-[clamp(4rem,8vw,7rem)] text-foreground ${className}`}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="grid gap-[clamp(2.5rem,5vw,5rem)] lg:grid-cols-[minmax(0,23rem)_minmax(0,1fr)]">
          <motion.div {...rise(0)} className="min-w-0">
            <a href="#" aria-label={brand} className="inline-flex items-center gap-3 text-foreground">
              {logoSrc ? (
                <span className="inline-flex items-center rounded-full bg-[#f5f4ef] px-3.5 py-2 shadow-[0_6px_20px_-10px_rgba(0,0,0,0.65)]">
                  <img
                    src={logoSrc}
                    alt={brand}
                    loading="lazy"
                    decoding="async"
                    className="h-7 w-auto max-w-[11rem] object-contain"
                  />
                </span>
              ) : (
                <>
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-deep">
                    <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4 fill-current">
                      <rect x="1" y="1" width="7.5" height="7.5" rx="1.5" />
                      <rect x="1" y="11.5" width="7.5" height="7.5" rx="1.5" />
                      <rect x="11.5" y="11.5" width="7.5" height="7.5" rx="1.5" />
                    </svg>
                  </div>
                  <p className="text-[length:var(--text-h3)] font-bold leading-none tracking-[-0.03em]">{brand}</p>
                </>
              )}
            </a>
            {description && (
              <p className="mt-5 text-balance text-start text-[length:var(--text-body)] leading-[1.6] text-muted-foreground">
                {description}
              </p>
            )}
            <form
              onSubmit={form.onSubmit}
              className="mt-6 flex h-12 w-full max-w-[23rem] overflow-hidden rounded-full border border-border bg-card p-1 shadow-[0_12px_30px_-14px_rgba(0,0,0,0.65)]"
            >
              {form.honeypot}
              <input
                type="email"
                name="email"
                required
                aria-label={subscribe.placeholder ?? "Email"}
                placeholder={subscribe.placeholder}
                className="min-w-0 flex-1 bg-transparent px-4 text-start text-[length:var(--text-small)] text-foreground outline-none placeholder:text-muted-foreground"
              />
              <ButtonMagnetic
                type="submit"
                disabled={form.sent || form.sending}
                ariaLive="polite"
                className="shrink-0 whitespace-nowrap rounded-full bg-primary px-5 text-[length:var(--text-small)] font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                {form.sent ? successText : form.sending ? sendingText : form.failed ? errorText : subscribe.button}
              </ButtonMagnetic>
            </form>
          </motion.div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-[repeat(3,minmax(0,1fr))_minmax(0,1.45fr)]">
            {columns.map((column, i) => (
              <motion.div key={`${column.title}-${i}`} {...rise(1 + i)} className="min-w-0 text-start">
                <p className="text-[length:var(--text-small)] font-semibold text-foreground">{column.title}</p>
                <ul className="mt-4 flex flex-col gap-3">
                  {column.links.map((link, j) => (
                    <li key={`${link.text}-${j}`}>
                      <a
                        href={link.href}
                        dir={link.dir}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noopener noreferrer" : undefined}
                        className="inline-block text-start text-[length:var(--text-body)] text-muted-foreground transition-colors [overflow-wrap:anywhere] hover:text-secondary"
                      >
                        {link.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: base, ease }}
          className="mt-[clamp(3rem,6vw,5rem)] h-px origin-left bg-border rtl:origin-right"
        />
        <motion.div {...rise(2)} className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[length:var(--text-small)] text-muted-foreground">{copyright}</p>
          {socials.length > 0 && (
            <ul className="flex flex-wrap items-center gap-3">
              {socials.map((social, i) => {
                const iconNode = renderSocialIcon(social.icon);
                return (
                  <li key={`${social.text}-${i}`}>
                    <ButtonMagnetic
                      href={social.href}
                      target={social.external ? "_blank" : undefined}
                      rel={social.external ? "noopener noreferrer" : undefined}
                      ariaLabel={social.text}
                      className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full border border-border bg-card px-3.5 text-[length:var(--text-small)] font-medium text-foreground transition-colors hover:border-secondary/50 hover:bg-secondary hover:text-deep"
                    >
                      {iconNode}
                      <span>{social.text}</span>
                    </ButtonMagnetic>
                  </li>
                );
              })}
            </ul>
          )}
        </motion.div>
      </div>

      <div aria-hidden="true" className="relative mt-[clamp(1rem,3vw,3rem)] flex h-[18vw] justify-center overflow-hidden">
        <motion.p
          dir="ltr"
          style={reduce ? { y: "22%" } : { y: wordY }}
          className="whitespace-nowrap text-[length:26vw] font-extrabold leading-[0.8] tracking-[-0.06em] text-secondary/[0.06] will-change-transform"
        >
          {brand}
        </motion.p>
      </div>
    </section>
  );
}

import { useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ArrowRight, ChevronDown, Globe, Mail, Phone } from "lucide-react";
import FluidPanel from "@/components/kit/FluidPanel";
import MutedAccentTitle from "@/components/kit/MutedAccentTitle";
import { useImageReady, useKitMotion } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";
import { useSiteForm } from "@/components/kit/submitForm";
import { InstagramIcon, WhatsAppIcon } from "@/components/SocialIcons";
import ButtonMagnetic from "@/components/buttons/ButtonMagnetic";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const COUNTRY_CODES = [
  { code: "+968", country: "OM", label: "Oman (+968)" },
  { code: "+971", country: "AE", label: "UAE (+971)" },
  { code: "+966", country: "SA", label: "Saudi Arabia (+966)" },
  { code: "+974", country: "QA", label: "Qatar (+974)" },
  { code: "+965", country: "KW", label: "Kuwait (+965)" },
  { code: "+973", country: "BH", label: "Bahrain (+973)" },
  { code: "+962", country: "JO", label: "Jordan (+962)" },
  { code: "+961", country: "LB", label: "Lebanon (+961)" },
  { code: "+20", country: "EG", label: "Egypt (+20)" },
  { code: "+212", country: "MA", label: "Morocco (+212)" },
  { code: "+216", country: "TN", label: "Tunisia (+216)" },
  { code: "+213", country: "DZ", label: "Algeria (+213)" },
  { code: "+964", country: "IQ", label: "Iraq (+964)" },
  { code: "+967", country: "YE", label: "Yemen (+967)" },
  { code: "+970", country: "PS", label: "Palestine (+970)" },
  { code: "+963", country: "SY", label: "Syria (+963)" },
  { code: "+249", country: "SD", label: "Sudan (+249)" },
  { code: "+218", country: "LY", label: "Libya (+218)" },
  { code: "+44", country: "GB", label: "United Kingdom (+44)" },
  { code: "+1", country: "US", label: "USA / Canada (+1)" },
  { code: "+49", country: "DE", label: "Germany (+49)" },
  { code: "+33", country: "FR", label: "France (+33)" },
  { code: "+39", country: "IT", label: "Italy (+39)" },
  { code: "+34", country: "ES", label: "Spain (+34)" },
  { code: "+31", country: "NL", label: "Netherlands (+31)" },
  { code: "+41", country: "CH", label: "Switzerland (+41)" },
  { code: "+46", country: "SE", label: "Sweden (+46)" },
  { code: "+90", country: "TR", label: "Turkey (+90)" },
  { code: "+91", country: "IN", label: "India (+91)" },
  { code: "+92", country: "PK", label: "Pakistan (+92)" },
  { code: "+60", country: "MY", label: "Malaysia (+60)" },
  { code: "+65", country: "SG", label: "Singapore (+65)" },
  { code: "+81", country: "JP", label: "Japan (+81)" },
  { code: "+82", country: "KR", label: "South Korea (+82)" },
  { code: "+86", country: "CN", label: "China (+86)" },
  { code: "+61", country: "AU", label: "Australia (+61)" },
  { code: "+55", country: "BR", label: "Brazil (+55)" },
  { code: "+27", country: "ZA", label: "South Africa (+27)" },
] as const;

type ContactInfo = {
  phone?: string;
  phoneHref?: string;
  phoneLabel?: string;
  whatsappHref?: string;
  whatsappLabel?: string;
  email?: string;
  emailHref?: string;
  emailLabel?: string;
  instagramHref?: string;
  instagramLabel?: string;
};

type ContactFluidFormProps = {
  tag?: string;
  title?: string;
  mutedTitle?: string;
  companyLabel?: string;
  emailLabel?: string;
  whatsappLabel?: string;
  countryCodeLabel?: string;
  instagramLabel?: string;
  websiteLabel?: string;
  optionalText?: string;
  messageLabel?: string;
  defaultCountryCode?: string;
  placeholders?: {
    company?: string;
    email?: string;
    whatsapp?: string;
    instagram?: string;
    website?: string;
    message?: string;
  };
  submitText?: string;
  successText?: string;
  sendingText?: string;
  errorText?: string;
  variant?: "reply" | "calendar" | "status";
  avatars?: Avatar[];
  note?: string;
  contactInfo?: ContactInfo;
  calendar?: Calendar;
  status?: Status;
  imageSrc?: string;
  imageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

type Avatar = { imageSrc?: string; imageAlt?: string; initials?: string };
type Calendar = { title?: string; days?: { label: string; date: string }[]; activeDay?: number; slots?: string[]; buttonText?: string; href?: string };
type Status = { online?: string; responseLabel?: string; responseValue?: string; queue?: { title: string; meta: string; done?: boolean }[] };

const px = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=160`;

const DEFAULT_AVATARS: Avatar[] = [
  { imageSrc: px(1181686), imageAlt: "Support teammate portrait", initials: "MV" },
  { imageSrc: px(2182970), imageAlt: "Support teammate portrait", initials: "MS" },
  { imageSrc: px(8790862), imageAlt: "Support teammate portrait", initials: "EM" },
];

const row = { hide: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } };
const pop = { hide: { opacity: 0, scale: 0.8 }, show: { opacity: 1, scale: 1 } };

const ContactFluidForm = ({
  tag = "Contact",
  title = "Talk to a real person.",
  mutedTitle = "a real person.",
  companyLabel = "Company / Business Name",
  emailLabel = "Work email",
  whatsappLabel = "WhatsApp Number",
  countryCodeLabel = "Country code",
  instagramLabel = "Instagram page",
  websiteLabel = "Website URL",
  optionalText = "Optional",
  messageLabel = "Message",
  defaultCountryCode = "+968",
  placeholders,
  submitText = "Send message",
  successText = "Message sent, thank you",
  sendingText = "Sending...",
  errorText = "Not sent, please try again",
  variant = "reply",
  avatars = DEFAULT_AVATARS,
  note = "Replies in under 2 hours",
  contactInfo,
  calendar = {},
  status = {},
  imageSrc,
  imageAlt,
  ariaLabel,
  className,
}: ContactFluidFormProps) => {
  const mediaRef = useRef<HTMLDivElement>(null);
  const form = useSiteForm();
  const reduce = Boolean(useReducedMotion());
  const mediaInView = useInView(mediaRef, { once: true, margin: "0px 0px -10% 0px" });
  const mediaReady = useImageReady(mediaRef, mediaInView);
  const { ease, base } = useKitMotion();
  const { scrollYProgress } = useScroll({ target: mediaRef, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);
  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: base, ease, delay },
  });

  const inputClass =
    "h-11 w-full rounded-xl border border-border bg-background/70 px-3.5 text-start text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground/70 focus:border-secondary/60 focus:bg-muted/70 focus:outline-none";

  const requiredMark = (
    <span className="ms-1 text-secondary" aria-hidden="true">
      *
    </span>
  );

  const optionalBadge = (
    <span className="ms-1.5 text-[length:var(--text-label)] font-normal text-muted-foreground/70">
      ({optionalText})
    </span>
  );

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        {tag && (
          <motion.div {...rise(0)} className="liquid-glass inline-flex items-center rounded-full px-3.5 py-1.5 text-secondary">
            <p className="text-[length:var(--text-small)] font-semibold">{tag}</p>
          </motion.div>
        )}
        <MutedAccentTitle text={title} muted={mutedTitle} as="h2" className="mt-5 max-w-[18ch] text-[length:var(--text-h1)] [overflow-wrap:anywhere]" />
        <div className="mt-[clamp(2rem,4vw,3.5rem)] grid gap-[var(--gap)] lg:grid-cols-2">
          <motion.form {...rise(0.1)} onSubmit={form.onSubmit} className="kit-card flex flex-col gap-5 p-6 sm:p-7">
            {form.honeypot}
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-start text-[length:var(--text-small)] font-medium text-muted-foreground">
                <span>
                  {companyLabel}
                  {requiredMark}
                </span>
                <input
                  type="text"
                  name="company"
                  required
                  aria-required="true"
                  autoComplete="organization"
                  placeholder={placeholders?.company ?? "Your company or business name"}
                  className={inputClass}
                />
              </label>
              <label className="flex flex-col gap-2 text-start text-[length:var(--text-small)] font-medium text-muted-foreground">
                <span>
                  {emailLabel}
                  {requiredMark}
                </span>
                <input
                  type="email"
                  name="email"
                  required
                  aria-required="true"
                  autoComplete="email"
                  placeholder={placeholders?.email ?? "you@email.com"}
                  className={inputClass}
                />
              </label>
            </div>
            <div className="flex flex-col gap-2 text-start text-[length:var(--text-small)] font-medium text-muted-foreground">
              <label htmlFor="contact-whatsapp-number">
                {whatsappLabel}
                {requiredMark}
              </label>
              <div className="flex gap-2.5" dir="ltr">
                <div className="relative w-[8.5rem] shrink-0 sm:w-[9.5rem]">
                  <select
                    id="contact-whatsapp-code"
                    name="countryCode"
                    required
                    aria-required="true"
                    aria-label={countryCodeLabel}
                    defaultValue={defaultCountryCode}
                    className="h-11 w-full appearance-none rounded-xl border border-border bg-background/70 ps-3 pe-8 text-[length:var(--text-small)] font-medium text-foreground tabular-nums focus:border-secondary/60 focus:bg-muted/70 focus:outline-none"
                  >
                    {COUNTRY_CODES.map((entry) => (
                      <option key={`${entry.country}-${entry.code}`} value={entry.code} className="bg-popover text-foreground">
                        {entry.country} {entry.code}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={14}
                    aria-hidden="true"
                    className="pointer-events-none absolute end-2.5 top-1/2 -translate-y-1/2 text-muted-foreground"
                  />
                </div>
                <input
                  id="contact-whatsapp-number"
                  type="tel"
                  name="whatsapp"
                  required
                  aria-required="true"
                  autoComplete="tel-national"
                  inputMode="tel"
                  placeholder={placeholders?.whatsapp ?? "Phone number"}
                  className={cn(inputClass, "min-w-0 flex-1 text-left tabular-nums")}
                />
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-start text-[length:var(--text-small)] font-medium text-muted-foreground">
                <span>
                  {instagramLabel}
                  {optionalBadge}
                </span>
                <div className="relative" dir="ltr">
                  <InstagramIcon
                    size={15}
                    className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/70"
                  />
                  <input
                    type="text"
                    name="instagram"
                    dir="ltr"
                    placeholder={placeholders?.instagram ?? "@yourbrand"}
                    className={cn(inputClass, "ps-10 text-left")}
                  />
                </div>
              </label>
              <label className="flex flex-col gap-2 text-start text-[length:var(--text-small)] font-medium text-muted-foreground">
                <span>
                  {websiteLabel}
                  {optionalBadge}
                </span>
                <div className="relative" dir="ltr">
                  <Globe
                    size={15}
                    aria-hidden="true"
                    className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/70"
                  />
                  <input
                    type="url"
                    name="website"
                    dir="ltr"
                    autoComplete="url"
                    placeholder={placeholders?.website ?? "https://yourwebsite.com"}
                    className={cn(inputClass, "ps-10 text-left")}
                  />
                </div>
              </label>
            </div>
            <label className="flex flex-1 flex-col gap-2 text-start text-[length:var(--text-small)] font-medium text-muted-foreground">
              <span>
                {messageLabel}
                {requiredMark}
              </span>
              <textarea
                name="message"
                rows={4}
                required
                aria-required="true"
                placeholder={placeholders?.message ?? "Tell us a little about your project"}
                className="min-h-28 w-full flex-1 resize-none rounded-xl border border-border bg-background/70 px-3.5 py-3 text-start text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground/70 focus:border-secondary/60 focus:bg-muted/70 focus:outline-none"
              />
            </label>
            <ButtonMagnetic type="submit" disabled={form.sent || form.sending} ariaLive="polite" className="btn-primary w-full">
              {form.sent ? successText : form.sending ? sendingText : form.failed ? errorText : submitText}
              <ArrowRight size={14} aria-hidden="true" className="rtl:rotate-180" />
            </ButtonMagnetic>
          </motion.form>
          <motion.div
            ref={mediaRef}
            initial={reduce ? false : "hide"}
            animate={reduce || (mediaInView && mediaReady) ? "show" : "hide"}
            className="min-w-0"
          >
            <motion.div
              variants={{ hide: { clipPath: "inset(48% 0% 48% 0% round 14px)" }, show: { clipPath: "inset(0% 0% 0% 0% round 14px)" } }}
              transition={{ duration: 0.9, ease }}
              className={cn(
                "relative overflow-hidden rounded-[var(--radius-image)] lg:aspect-auto lg:h-full",
                contactInfo && variant === "reply" ? "min-h-[24rem]" : "aspect-[4/3] min-h-[17rem]",
              )}
            >
              <motion.div style={reduce ? undefined : { y: drift }} className="absolute inset-x-0 -inset-y-[6%] will-change-transform">
                <FluidPanel seed={120} imageSrc={imageSrc} imageAlt={imageAlt} className="h-full w-full" />
              </motion.div>
              <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-6">
                <motion.div
                  variants={{ hide: { opacity: 0, y: 24, scale: 0.96 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: base, ease, delay: 0.2, delayChildren: 0.3, staggerChildren: 0.06 } } }}
                  className={cn(
                    "liquid-glass-dark text-white",
                    variant === "reply" && !contactInfo
                      ? "flex w-max max-w-full items-center gap-3.5 rounded-full p-3 pe-5"
                      : variant === "reply" && contactInfo
                        ? "flex w-full max-w-[23rem] flex-col gap-5 rounded-[var(--radius-card)] p-5 sm:p-6"
                        : "flex w-full max-w-[21rem] flex-col gap-3 rounded-[var(--radius)] p-3",
                  )}
                >
                  {variant === "reply" && (
                    <>
                      <div className="flex flex-wrap items-center gap-3">
                        {avatars.length > 0 && (
                          <div className="flex shrink-0">
                            {avatars.map((avatar, index) => (
                              <motion.div
                                key={index}
                                variants={pop}
                                className="-ms-2 flex size-9 items-center justify-center overflow-hidden rounded-full border-2 border-deep bg-white text-deep first:ms-0"
                              >
                                {avatar.imageSrc ? (
                                  <Media src={avatar.imageSrc} alt={avatar.imageAlt ?? ""} loading="lazy" decoding="async" className="size-full object-cover saturate-[0.9]" />
                                ) : (
                                  <p className="text-[length:var(--text-label)] font-semibold leading-none">{avatar.initials}</p>
                                )}
                              </motion.div>
                            ))}
                          </div>
                        )}
                        {note && (
                          <motion.div variants={row} className="flex items-center gap-2 whitespace-nowrap text-[length:var(--text-small)] font-medium leading-[1.3]">
                            <span className="size-2 shrink-0 rounded-full bg-secondary" aria-hidden="true" />
                            <p>{note}</p>
                          </motion.div>
                        )}
                      </div>

                      {contactInfo && (
                        <>
                          <div aria-hidden="true" className="h-px w-full bg-white/12" />
                          <div className="flex flex-col gap-2.5">
                            {contactInfo.phone && contactInfo.phoneHref && (
                              <motion.a
                                variants={row}
                                href={contactInfo.phoneHref}
                                className="group flex items-center gap-3.5 rounded-xl border border-white/12 bg-white/[0.06] px-4 py-3 text-start transition-colors hover:border-secondary/60 hover:bg-white/[0.12]"
                              >
                                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-secondary text-deep transition-transform group-hover:scale-105">
                                  <Phone size={15} aria-hidden="true" />
                                </span>
                                <span className="min-w-0 flex-1">
                                  {contactInfo.phoneLabel && (
                                    <span className="block text-[length:var(--text-label)] text-white/70">{contactInfo.phoneLabel}</span>
                                  )}
                                  <span dir="ltr" className="block text-[length:var(--text-body)] font-semibold leading-[1.3] text-white tabular-nums">
                                    {contactInfo.phone}
                                  </span>
                                </span>
                              </motion.a>
                            )}
                            {contactInfo.email && contactInfo.emailHref && (
                              <motion.a
                                variants={row}
                                href={contactInfo.emailHref}
                                className="group flex items-center gap-3.5 rounded-xl border border-white/12 bg-white/[0.06] px-4 py-3 text-start transition-colors hover:border-secondary/60 hover:bg-white/[0.12]"
                              >
                                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-secondary text-deep transition-transform group-hover:scale-105">
                                  <Mail size={15} aria-hidden="true" />
                                </span>
                                <span className="min-w-0 flex-1">
                                  {contactInfo.emailLabel && (
                                    <span className="block text-[length:var(--text-label)] text-white/70">{contactInfo.emailLabel}</span>
                                  )}
                                  <span dir="ltr" className="block text-[length:var(--text-small)] font-semibold leading-[1.35] text-white [overflow-wrap:anywhere]">
                                    {contactInfo.email}
                                  </span>
                                </span>
                              </motion.a>
                            )}
                          </div>

                          {(contactInfo.whatsappHref || contactInfo.instagramHref) && (
                            <motion.div variants={row} className="flex flex-wrap items-center gap-2.5">
                              {contactInfo.whatsappHref && (
                                <ButtonMagnetic
                                  href={contactInfo.whatsappHref}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  ariaLabel={contactInfo.whatsappLabel ?? "WhatsApp"}
                                  className="inline-flex min-h-10 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-secondary px-4 text-[length:var(--text-small)] font-semibold text-deep transition-opacity hover:opacity-90"
                                >
                                  <WhatsAppIcon size={16} className="shrink-0" />
                                  <span>{contactInfo.whatsappLabel ?? "WhatsApp"}</span>
                                </ButtonMagnetic>
                              )}
                              {contactInfo.instagramHref && (
                                <ButtonMagnetic
                                  href={contactInfo.instagramHref}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  ariaLabel={contactInfo.instagramLabel ?? "Instagram"}
                                  className="inline-flex min-h-10 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/25 bg-white/[0.08] px-4 text-[length:var(--text-small)] font-semibold text-white transition-colors hover:border-secondary/60 hover:text-secondary"
                                >
                                  <InstagramIcon size={16} className="shrink-0" />
                                  <span>{contactInfo.instagramLabel ?? "Instagram"}</span>
                                </ButtonMagnetic>
                              )}
                            </motion.div>
                          )}
                        </>
                      )}
                    </>
                  )}
                  {variant === "calendar" && (
                    <>
                      {calendar.title && <motion.p variants={row} className="text-[length:var(--text-small)] font-medium leading-[1.3]">{calendar.title}</motion.p>}
                      {calendar.days && calendar.days.length > 0 && (
                        <motion.div variants={row} className="grid auto-cols-fr grid-flow-col gap-1 border-y border-white/10 py-2">
                          {calendar.days.map((day, index) => (
                            <div key={index} className={cn("flex flex-col items-center gap-1 rounded-lg py-1.5", index === calendar.activeDay ? "bg-white text-black" : "text-white/70")}>
                              <p className="text-[length:var(--text-label)] leading-none">{day.label}</p>
                              <p className="text-[length:var(--text-small)] font-medium leading-none tabular-nums">{day.date}</p>
                            </div>
                          ))}
                        </motion.div>
                      )}
                      {calendar.slots && calendar.slots.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {calendar.slots.map((slot, index) => (
                            <motion.p key={index} variants={pop} className={cn("whitespace-nowrap rounded-full px-2.5 py-1 text-[length:var(--text-label)] leading-none tabular-nums", index === 0 ? "bg-white text-black" : "border border-white/30 text-white")}>
                              {slot}
                            </motion.p>
                          ))}
                        </div>
                      )}
                      {calendar.buttonText && (
                        <motion.a variants={row} href={calendar.href ?? "#"} className="flex h-9 items-center justify-center whitespace-nowrap rounded-lg bg-white px-3 text-[length:var(--text-small)] font-medium text-black">
                          {calendar.buttonText}
                        </motion.a>
                      )}
                    </>
                  )}
                  {variant === "status" && (
                    <>
                      {status.online && (
                        <motion.div variants={row} className="flex items-center gap-2">
                          <div aria-hidden="true" className="size-2 shrink-0 rounded-full bg-emerald-400" />
                          <p className="text-[length:var(--text-small)] font-medium leading-[1.3]">{status.online}</p>
                        </motion.div>
                      )}
                      {status.responseValue && (
                        <motion.div variants={row} className="flex items-baseline justify-between gap-4 border-t border-white/10 pt-3">
                          <p className="text-[length:var(--text-small)] text-white/70">{status.responseLabel}</p>
                          <p className="whitespace-nowrap text-[length:var(--text-h3)] font-medium leading-none tabular-nums">{status.responseValue}</p>
                        </motion.div>
                      )}
                      {status.queue && status.queue.length > 0 && (
                        <div className="flex flex-col">
                          {status.queue.map((item, index) => (
                            <motion.div key={index} variants={row} className="flex items-center justify-between gap-3 border-t border-white/10 py-2">
                              <p className="min-w-0 text-[length:var(--text-small)] leading-[1.3] [overflow-wrap:anywhere]">{item.title}</p>
                              <p className={cn("shrink-0 whitespace-nowrap rounded-full px-2 py-0.5 text-[length:var(--text-label)]", item.done ? "bg-white text-black" : "border border-white/30 text-white")}>{item.meta}</p>
                            </motion.div>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactFluidForm;

import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ChevronDown, Globe, Mail, Phone } from "lucide-react";
import { useKitMotion } from "@/components/kit/kitMotion";
import { useSiteForm } from "@/components/kit/submitForm";
import { InstagramIcon, WhatsAppIcon } from "@/components/SocialIcons";

const COUNTRY_CODES = [
  { code: "+968", country: "OM" },
  { code: "+971", country: "AE" },
  { code: "+966", country: "SA" },
  { code: "+974", country: "QA" },
  { code: "+965", country: "KW" },
  { code: "+973", country: "BH" },
  { code: "+962", country: "JO" },
  { code: "+961", country: "LB" },
  { code: "+20", country: "EG" },
  { code: "+212", country: "MA" },
  { code: "+44", country: "GB" },
  { code: "+1", country: "US" },
  { code: "+49", country: "DE" },
  { code: "+33", country: "FR" },
  { code: "+39", country: "IT" },
  { code: "+34", country: "ES" },
  { code: "+90", country: "TR" },
  { code: "+91", country: "IN" },
  { code: "+65", country: "SG" },
  { code: "+61", country: "AU" },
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
  description?: string;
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
  note?: string;
  contactInfo?: ContactInfo;
  ariaLabel?: string;
  className?: string;
};

export default function ContactFluidForm({
  tag = "Start a Project",
  title = "Let's build something exceptional.",
  description = "Tell us about your business and goals. We'll respond directly to plan your next step.",
  companyLabel = "Company / Business Name",
  emailLabel = "Business Email",
  whatsappLabel = "WhatsApp Number",
  countryCodeLabel = "Country code",
  instagramLabel = "Instagram Page",
  websiteLabel = "Website URL",
  optionalText = "Optional",
  messageLabel = "Project Scope",
  defaultCountryCode = "+968",
  placeholders,
  submitText = "Send Inquiry",
  successText = "Inquiry sent successfully",
  sendingText = "Sending inquiry...",
  errorText = "Unable to send, please try again",
  note,
  contactInfo,
  ariaLabel,
  className = "",
}: ContactFluidFormProps) {
  const reduce = useReducedMotion() ?? false;
  const { ease, base } = useKitMotion();
  const form = useSiteForm();

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -8% 0px" },
    transition: { duration: base, ease, delay },
  });

  const inputClass =
    "h-12 w-full rounded-xl border border-border bg-card px-4 text-start text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-foreground focus:outline-none";

  return (
    <section
      aria-label={ariaLabel ?? title}
      className={`relative bg-background py-[var(--section-space)] text-foreground ${className}`}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="grid gap-[clamp(3rem,6vw,5.5rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start">
          {/* Left column: editorial intro & direct contact links */}
          <div className="min-w-0 text-start">
            <motion.p {...rise(0)} className="eyebrow text-muted-foreground">
              {tag}
            </motion.p>
            <motion.h2
              {...rise(0.06)}
              className="mt-4 max-w-[16ch] text-[length:var(--text-h1)] font-semibold leading-[1.1] tracking-[-0.03em] text-foreground rtl:leading-[1.26] rtl:tracking-normal"
            >
              {title}
            </motion.h2>
            <motion.p
              {...rise(0.12)}
              className="mt-5 max-w-[38ch] text-balance text-[length:var(--text-body-lg)] leading-[1.65] text-muted-foreground"
            >
              {description}
            </motion.p>

            {contactInfo && (
              <motion.div {...rise(0.18)} className="mt-10 space-y-5 border-t border-border pt-8">
                {contactInfo.email && contactInfo.emailHref && (
                  <a
                    href={contactInfo.emailHref}
                    className="group flex items-center gap-3.5 text-foreground transition-colors hover:text-muted-foreground"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-card">
                      <Mail size={16} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[12px] font-medium text-muted-foreground">{contactInfo.emailLabel}</p>
                      <p dir="ltr" className="text-[length:var(--text-body)] font-semibold">{contactInfo.email}</p>
                    </div>
                  </a>
                )}

                {contactInfo.phone && contactInfo.phoneHref && (
                  <a
                    href={contactInfo.phoneHref}
                    className="group flex items-center gap-3.5 text-foreground transition-colors hover:text-muted-foreground"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-card">
                      <Phone size={16} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[12px] font-medium text-muted-foreground">{contactInfo.phoneLabel}</p>
                      <p dir="ltr" className="text-[length:var(--text-body)] font-semibold tabular-nums">{contactInfo.phone}</p>
                    </div>
                  </a>
                )}

                <div className="flex flex-wrap gap-2.5 pt-2">
                  {contactInfo.whatsappHref && (
                    <a
                      href={contactInfo.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-card px-4 text-[length:var(--text-small)] font-semibold text-foreground transition-colors hover:border-foreground/35 hover:bg-muted"
                    >
                      <WhatsAppIcon size={15} />
                      <span>{contactInfo.whatsappLabel}</span>
                    </a>
                  )}
                  {contactInfo.instagramHref && (
                    <a
                      href={contactInfo.instagramHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-card px-4 text-[length:var(--text-small)] font-semibold text-foreground transition-colors hover:border-foreground/35 hover:bg-muted"
                    >
                      <InstagramIcon size={15} />
                      <span>{contactInfo.instagramLabel}</span>
                    </a>
                  )}
                </div>

                {note && (
                  <p className="pt-1 text-[length:var(--text-small)] text-muted-foreground">
                    {note}
                  </p>
                )}
              </motion.div>
            )}
          </div>

          {/* Right column: minimal editorial form */}
          <motion.form
            {...rise(0.1)}
            onSubmit={form.onSubmit}
            className="flex flex-col gap-5 rounded-[var(--radius-card)] border border-border bg-card p-[clamp(1.75rem,3.5vw,2.75rem)]"
          >
            {form.honeypot}
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-start text-[length:var(--text-small)] font-medium text-foreground">
                <span>
                  {companyLabel} <span className="text-muted-foreground">*</span>
                </span>
                <input
                  type="text"
                  name="company"
                  required
                  aria-required="true"
                  placeholder={placeholders?.company}
                  className={inputClass}
                />
              </label>

              <label className="flex flex-col gap-2 text-start text-[length:var(--text-small)] font-medium text-foreground">
                <span>
                  {emailLabel} <span className="text-muted-foreground">*</span>
                </span>
                <input
                  type="email"
                  name="email"
                  required
                  aria-required="true"
                  dir="ltr"
                  placeholder={placeholders?.email ?? "you@email.com"}
                  className={inputClass}
                />
              </label>
            </div>

            <div className="flex flex-col gap-2 text-start text-[length:var(--text-small)] font-medium text-foreground">
              <label htmlFor="contact-whatsapp-number">
                {whatsappLabel} <span className="text-muted-foreground">*</span>
              </label>
              <div className="flex gap-2.5" dir="ltr">
                <div className="relative w-[8.25rem] shrink-0">
                  <select
                    id="contact-whatsapp-code"
                    name="countryCode"
                    required
                    aria-required="true"
                    aria-label={countryCodeLabel}
                    defaultValue={defaultCountryCode}
                    className="h-12 w-full appearance-none rounded-xl border border-border bg-card ps-3.5 pe-8 text-[length:var(--text-small)] font-medium text-foreground tabular-nums focus:border-foreground focus:outline-none"
                  >
                    {COUNTRY_CODES.map((entry) => (
                      <option key={`${entry.country}-${entry.code}`} value={entry.code}>
                        {entry.country} {entry.code}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={14}
                    aria-hidden="true"
                    className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-muted-foreground"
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
                  placeholder={placeholders?.whatsapp}
                  className={`${inputClass} min-w-0 flex-1 text-left tabular-nums`}
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-start text-[length:var(--text-small)] font-medium text-foreground">
                <span>
                  {instagramLabel}{" "}
                  <span className="text-xs font-normal text-muted-foreground">({optionalText})</span>
                </span>
                <div className="relative" dir="ltr">
                  <InstagramIcon
                    size={15}
                    className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
                  />
                  <input
                    type="text"
                    name="instagram"
                    dir="ltr"
                    placeholder={placeholders?.instagram ?? "@yourbrand"}
                    className={`${inputClass} ps-10 text-left`}
                  />
                </div>
              </label>

              <label className="flex flex-col gap-2 text-start text-[length:var(--text-small)] font-medium text-foreground">
                <span>
                  {websiteLabel}{" "}
                  <span className="text-xs font-normal text-muted-foreground">({optionalText})</span>
                </span>
                <div className="relative" dir="ltr">
                  <Globe
                    size={15}
                    aria-hidden="true"
                    className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
                  />
                  <input
                    type="url"
                    name="website"
                    dir="ltr"
                    autoComplete="url"
                    placeholder={placeholders?.website ?? "https://yourwebsite.com"}
                    className={`${inputClass} ps-10 text-left`}
                  />
                </div>
              </label>
            </div>

            <label className="flex flex-col gap-2 text-start text-[length:var(--text-small)] font-medium text-foreground">
              <span>
                {messageLabel} <span className="text-muted-foreground">*</span>
              </span>
              <textarea
                name="message"
                rows={4}
                required
                aria-required="true"
                placeholder={placeholders?.message}
                className="min-h-32 w-full resize-none rounded-xl border border-border bg-card px-4 py-3 text-start text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-foreground focus:outline-none"
              />
            </label>

            <button
              type="submit"
              disabled={form.sent || form.sending}
              aria-live="polite"
              className="btn-primary mt-1 w-full disabled:opacity-70"
            >
              <span>{form.sent ? successText : form.sending ? sendingText : form.failed ? errorText : submitText}</span>
              <ArrowRight size={15} aria-hidden="true" className="rtl:rotate-180" />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

"use client";

import { InstagramIcon, WhatsAppIcon } from "@/components/SocialIcons";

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
      className="fixed bottom-5 end-4 z-40 flex flex-col gap-2.5 sm:bottom-6 sm:end-6"
    >
      <a
        href={instagramHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={instagramLabel}
        className="group relative flex size-11 items-center justify-center rounded-full border border-white/15 bg-deep/90 text-deep-foreground backdrop-blur-md transition-colors duration-200 hover:border-accent hover:bg-accent hover:text-accent-foreground"
      >
        <InstagramIcon size={18} />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute end-[calc(100%+0.6rem)] top-1/2 hidden -translate-y-1/2 whitespace-nowrap rounded-full border border-border bg-card px-3 py-1 text-[length:var(--text-label)] font-medium text-foreground opacity-0 transition-opacity duration-200 group-hover:opacity-100 sm:block"
        >
          {instagramLabel}
        </span>
      </a>
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={whatsappLabel}
        className="group relative flex size-11 items-center justify-center rounded-full border border-white/15 bg-deep/90 text-deep-foreground backdrop-blur-md transition-colors duration-200 hover:border-accent hover:bg-accent hover:text-accent-foreground"
      >
        <WhatsAppIcon size={18} />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute end-[calc(100%+0.6rem)] top-1/2 hidden -translate-y-1/2 whitespace-nowrap rounded-full border border-border bg-card px-3 py-1 text-[length:var(--text-label)] font-medium text-foreground opacity-0 transition-opacity duration-200 group-hover:opacity-100 sm:block"
        >
          {whatsappLabel}
        </span>
      </a>
    </div>
  );
}

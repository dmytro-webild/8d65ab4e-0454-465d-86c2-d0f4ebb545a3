import { Outlet } from "react-router-dom";
import NavbarLoginTab from "@/components/navbars/NavbarLoginTab";
import FooterSubscribeWordmark from "@/components/sections/footer/FooterSubscribeWordmark";
import FloatingSocials from "@/components/FloatingSocials";
import { R_BUSINESS_LOGO_LOCKUP } from "@/constants/brand";
import { useLocale } from "@/contexts/locale";

const COPY = {
  en: {
    brand: "R Business",
    languageLabel: "عربي",
    menuText: "Menu",
    closeText: "Close",
    navItems: [
      { name: "About", href: "#about" },
      { name: "Industries", href: "#industries" },
      { name: "Selected Work", href: "#work" },
      { name: "Solutions", href: "#services" },
      { name: "Packages", href: "#pricing" },
      { name: "FAQ", href: "#faq" },
    ],
    primaryButton: { text: "Start a Project", href: "#contact" },
    footerDescription:
      "A digital design studio crafting bespoke websites, e-commerce platforms, and smart business systems worldwide.",
    subscribe: { placeholder: "Enter your email address", button: "Subscribe" },
    columns: [
      {
        title: "Explore",
        links: [
          { text: "About", href: "#about" },
          { text: "Industry Showcase", href: "#industries" },
          { text: "Selected Work", href: "#work" },
          { text: "Solutions", href: "#services" },
          { text: "Packages", href: "#pricing" },
        ],
      },
      {
        title: "Studio",
        links: [
          { text: "Process", href: "#process" },
          { text: "FAQ", href: "#faq" },
          { text: "Contact", href: "#contact" },
        ],
      },
      {
        title: "Interactive Demos",
        links: [
          { text: "Verdant Estates", href: "/demos/real-estate" },
          { text: "Kora Fizz", href: "/demos/cafe" },
          { text: "Veloce Atelier", href: "/demos/automotive" },
          { text: "Vektor Audio", href: "/demos/electronics" },
        ],
      },
      {
        title: "Contact",
        links: [
          { text: "Worldwide", href: "#contact" },
          { text: "+968 96569962", href: "tel:+96896569962", dir: "ltr" as const },
          { text: "Contact@rbusiness.digital", href: "mailto:Contact@rbusiness.digital", dir: "ltr" as const },
          { text: "WhatsApp", href: "https://wa.link/x2sov8", external: true },
        ],
      },
    ],
    socials: [
      {
        text: "Instagram",
        href: "https://www.instagram.com/rbusiness.digital?avpt=MWJoaW1vOWE5ZDR4ZA%3D%3D&utm_source=qr",
        icon: "instagram" as const,
        external: true,
      },
      { text: "WhatsApp", href: "https://wa.link/x2sov8", icon: "whatsapp" as const, external: true },
    ],
    copyright: "© 2026 R Business. All rights reserved.",
    successText: "Thank you for subscribing.",
    sendingText: "Sending...",
    errorText: "Could not subscribe, please try again.",
  },
  ar: {
    brand: "R Business",
    languageLabel: "EN",
    menuText: "القائمة",
    closeText: "إغلاق",
    navItems: [
      { name: "عن الاستوديو", href: "#about" },
      { name: "القطاعات", href: "#industries" },
      { name: "أعمال مختارة", href: "#work" },
      { name: "الحلول", href: "#services" },
      { name: "الباقات", href: "#pricing" },
      { name: "الأسئلة", href: "#faq" },
    ],
    primaryButton: { text: "ابدأ مشروعك", href: "#contact" },
    footerDescription:
      "استوديو تصميم رقمي يبتكر مواقع مخصصة ومنصات تجارة إلكترونية وأنظمة ذكية حول العالم.",
    subscribe: { placeholder: "أدخل بريدك الإلكتروني", button: "اشترك" },
    columns: [
      {
        title: "استكشف",
        links: [
          { text: "عن الاستوديو", href: "#about" },
          { text: "معرض القطاعات", href: "#industries" },
          { text: "أعمال مختارة", href: "#work" },
          { text: "الحلول", href: "#services" },
          { text: "الباقات", href: "#pricing" },
        ],
      },
      {
        title: "الاستوديو",
        links: [
          { text: "آلية العمل", href: "#process" },
          { text: "الأسئلة الشائعة", href: "#faq" },
          { text: "تواصل معنا", href: "#contact" },
        ],
      },
      {
        title: "النماذج التفاعلية",
        links: [
          { text: "فيردانت العقارية", href: "/demos/real-estate" },
          { text: "كورا فيز", href: "/demos/cafe" },
          { text: "فيلوتشي أتيليه", href: "/demos/automotive" },
          { text: "فيكتور أوديو", href: "/demos/electronics" },
        ],
      },
      {
        title: "التواصل",
        links: [
          { text: "حول العالم", href: "#contact" },
          { text: "+968 96569962", href: "tel:+96896569962", dir: "ltr" as const },
          { text: "Contact@rbusiness.digital", href: "mailto:Contact@rbusiness.digital", dir: "ltr" as const },
          { text: "واتساب", href: "https://wa.link/x2sov8", external: true },
        ],
      },
    ],
    socials: [
      {
        text: "إنستغرام",
        href: "https://www.instagram.com/rbusiness.digital?avpt=MWJoaW1vOWE5ZDR4ZA%3D%3D&utm_source=qr",
        icon: "instagram" as const,
        external: true,
      },
      { text: "واتساب", href: "https://wa.link/x2sov8", icon: "whatsapp" as const, external: true },
    ],
    copyright: "© 2026 R Business. جميع الحقوق محفوظة.",
    successText: "شكراً لاشتراكك معنا.",
    sendingText: "جارٍ الإرسال...",
    errorText: "تعذر الاشتراك، يرجى المحاولة مرة أخرى.",
  },
} as const;

export default function Layout() {
  const { locale, toggleLocale } = useLocale();
  const c = COPY[locale];

  return (
    <div className="relative isolate flex min-h-svh flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarLoginTab
          brand={c.brand}
          logoSrc={R_BUSINESS_LOGO_LOCKUP}
          navItems={[...c.navItems]}
          primaryButton={c.primaryButton}
          menuText={c.menuText}
          closeText={c.closeText}
          languageLabel={c.languageLabel}
          onToggleLanguage={toggleLocale}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterSubscribeWordmark
          brand={c.brand}
          logoSrc={R_BUSINESS_LOGO_LOCKUP}
          description={c.footerDescription}
          subscribe={c.subscribe}
          columns={c.columns.map((col) => ({ title: col.title, links: [...col.links] }))}
          socials={[...c.socials]}
          copyright={c.copyright}
          successText={c.successText}
          sendingText={c.sendingText}
          errorText={c.errorText}
        />
      </footer>
      <FloatingSocials
        instagramHref={c.socials[0].href}
        instagramLabel={c.socials[0].text}
        whatsappHref={c.socials[1].href}
        whatsappLabel={c.socials[1].text}
      />
    </div>
  );
}

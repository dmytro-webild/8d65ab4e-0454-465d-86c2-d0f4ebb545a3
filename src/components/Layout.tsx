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
    languageAriaLabel: "Switch language to Arabic",
    navLabel: "Main navigation",
    footerAriaLabel: "Footer",
    socialsAriaLabel: "Social links",
    menuText: "Menu",
    closeText: "Close",
    navItems: [
      { name: "Work Reel", href: "#reel" },
      { name: "Services", href: "#services" },
      { name: "Industries", href: "#integrations" },
      { name: "Packages", href: "#pricing" },
      { name: "FAQ", href: "#faq" },
    ],
    primaryButton: { text: "Start Project", href: "#contact" },
    secondaryButton: { text: "Inquire Now", href: "#contact" },
    footerDescription:
      "Premier digital studio crafting custom websites, e-commerce, and smart systems worldwide.",
    subscribe: { placeholder: "Enter your email address", button: "Subscribe" },
    columns: [
      {
        title: "Solutions",
        links: [
          { text: "Overview", href: "#hero" },
          { text: "Work Reel", href: "#reel" },
          { text: "Industry Demos", href: "#integrations" },
          { text: "Services", href: "#services" },
          { text: "Packages", href: "#pricing" },
        ],
      },
      {
        title: "Studio",
        links: [
          { text: "Our Process", href: "#process" },
          { text: "Client FAQ", href: "#faq" },
          { text: "Get in Touch", href: "#contact" },
        ],
      },
      {
        title: "Capabilities",
        links: [
          { text: "Custom Web Design", href: "#services" },
          { text: "E-Commerce Platforms", href: "#services" },
          { text: "Smart Ordering Systems", href: "#services" },
          { text: "Digital Strategy", href: "#services" },
        ],
      },
      {
        title: "Contact",
        links: [
          { text: "Worldwide", href: "#contact" },
          { text: "+968 96569962", href: "tel:+96896569962", dir: "ltr" as const },
          { text: "Contact@rbusiness.digital", href: "mailto:Contact@rbusiness.digital", dir: "ltr" as const },
          { text: "WhatsApp", href: "https://wa.link/x2sov8", external: true },
          { text: "Start a Project", href: "#contact" },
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
    languageAriaLabel: "تغيير اللغة إلى الإنجليزية",
    navLabel: "التنقل الرئيسي",
    footerAriaLabel: "تذييل الصفحة",
    socialsAriaLabel: "روابط التواصل",
    menuText: "القائمة",
    closeText: "إغلاق",
    navItems: [
      { name: "عرض الأعمال", href: "#reel" },
      { name: "الخدمات", href: "#services" },
      { name: "القطاعات", href: "#integrations" },
      { name: "الباقات", href: "#pricing" },
      { name: "الأسئلة", href: "#faq" },
    ],
    primaryButton: { text: "ابدأ مشروعك", href: "#contact" },
    secondaryButton: { text: "استفسر الآن", href: "#contact" },
    footerDescription:
      "استوديو رقمي متميز يبتكر مواقع مخصصة ومتاجر إلكترونية وأنظمة ذكية حول العالم.",
    subscribe: { placeholder: "أدخل بريدك الإلكتروني", button: "اشترك" },
    columns: [
      {
        title: "الحلول",
        links: [
          { text: "نظرة عامة", href: "#hero" },
          { text: "عرض الأعمال", href: "#reel" },
          { text: "نماذج القطاعات", href: "#integrations" },
          { text: "الخدمات", href: "#services" },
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
        title: "القدرات",
        links: [
          { text: "تصميم مواقع مخصصة", href: "#services" },
          { text: "منصات التجارة الإلكترونية", href: "#services" },
          { text: "أنظمة الطلب الذكية", href: "#services" },
          { text: "الاستراتيجية الرقمية", href: "#services" },
        ],
      },
      {
        title: "التواصل",
        links: [
          { text: "حول العالم", href: "#contact" },
          { text: "+968 96569962", href: "tel:+96896569962", dir: "ltr" as const },
          { text: "Contact@rbusiness.digital", href: "mailto:Contact@rbusiness.digital", dir: "ltr" as const },
          { text: "واتساب", href: "https://wa.link/x2sov8", external: true },
          { text: "ابدأ مشروعاً", href: "#contact" },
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
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarLoginTab
          brand={c.brand}
          logoSrc={R_BUSINESS_LOGO_LOCKUP}
          navItems={[...c.navItems]}
          primaryButton={c.primaryButton}
          secondaryButton={c.secondaryButton}
          menuText={c.menuText}
          closeText={c.closeText}
          navLabel={c.navLabel}
          languageLabel={c.languageLabel}
          languageAriaLabel={c.languageAriaLabel}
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
          ariaLabel={c.footerAriaLabel}
        />
      </footer>
      <FloatingSocials
        instagramHref={c.socials[0].href}
        instagramLabel={c.socials[0].text}
        whatsappHref={c.socials[1].href}
        whatsappLabel={c.socials[1].text}
        ariaLabel={c.socialsAriaLabel}
      />
    </div>
  );
}

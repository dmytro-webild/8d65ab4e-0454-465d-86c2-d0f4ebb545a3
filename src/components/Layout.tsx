import { Outlet } from "react-router-dom";
import NavbarLoginTab from "@/components/navbars/NavbarLoginTab";
import FooterSubscribeWordmark from "@/components/sections/footer/FooterSubscribeWordmark";
import { R_BUSINESS_LOGO_LOCKUP } from "@/constants/brand";
import { useLocale } from "@/contexts/locale";

const COPY = {
  en: {
    brand: "R Business",
    languageLabel: "عربي",
    menuText: "Menu",
    closeText: "Close",
    navItems: [
      { name: "Solutions", href: "#services" },
      { name: "Industries", href: "#integrations" },
      { name: "Process", href: "#process" },
      { name: "Packages", href: "#pricing" },
      { name: "FAQ", href: "#faq" },
    ],
    primaryButton: { text: "Start Project", href: "#contact" },
    secondaryButton: { text: "Inquire Now", href: "#contact" },
    footerDescription:
      "Premier Oman-based digital studio crafting custom web platforms, e-commerce solutions, and smart business systems.",
    subscribe: { placeholder: "Enter your email address", button: "Subscribe" },
    columns: [
      {
        title: "Solutions",
        links: [
          { text: "Overview", href: "#hero" },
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
          { text: "Email us", href: "#contact" },
          { text: "Muscat, Oman", href: "#contact" },
          { text: "Start a Project", href: "#contact" },
        ],
      },
    ],
    socials: [
      { text: "Instagram", href: "#" },
      { text: "LinkedIn", href: "#" },
      { text: "X / Twitter", href: "#" },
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
      { name: "الحلول", href: "#services" },
      { name: "القطاعات", href: "#integrations" },
      { name: "آلية العمل", href: "#process" },
      { name: "الباقات", href: "#pricing" },
      { name: "الأسئلة", href: "#faq" },
    ],
    primaryButton: { text: "ابدأ مشروعك", href: "#contact" },
    secondaryButton: { text: "استفسر الآن", href: "#contact" },
    footerDescription:
      "استوديو رقمي متميز في سلطنة عُمان يبتكر مواقع مخصصة، ومتاجر إلكترونية، وحلول أعمال ذكية.",
    subscribe: { placeholder: "أدخل بريدك الإلكتروني", button: "اشترك" },
    columns: [
      {
        title: "الحلول",
        links: [
          { text: "نظرة عامة", href: "#hero" },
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
          { text: "راسلنا", href: "#contact" },
          { text: "مسقط، عُمان", href: "#contact" },
          { text: "ابدأ مشروعاً", href: "#contact" },
        ],
      },
    ],
    socials: [
      { text: "إنستغرام", href: "#" },
      { text: "لينكدإن", href: "#" },
      { text: "إكس / تويتر", href: "#" },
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
    </div>
  );
}

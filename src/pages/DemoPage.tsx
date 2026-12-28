import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, Globe } from "lucide-react";
import RealEstateDemo from "@/components/sections/features/demos/RealEstateDemo";
import CafeDemo from "@/components/sections/features/demos/CafeDemo";
import AutomotiveDemo from "@/components/sections/features/demos/AutomotiveDemo";
import ElectronicsStoreDemo from "@/components/sections/features/demos/ElectronicsStoreDemo";
import type { DemoId } from "@/components/sections/features/demos/types";
import { useLocale } from "@/contexts/locale";
import { R_BUSINESS_LOGO_MARK } from "@/constants/brand";

const VALID_DEMOS: { id: DemoId; labelEn: string; labelAr: string; surface: string; ink: string }[] = [
  { id: "real-estate", labelEn: "Real Estate", labelAr: "العقارات", surface: "#f6f3ec", ink: "#1b2620" },
  { id: "cafe", labelEn: "Café & Drinks", labelAr: "المقاهي والمشروبات", surface: "#f3f6f4", ink: "#142820" },
  { id: "automotive", labelEn: "Automotive", labelAr: "السيارات", surface: "#0e1013", ink: "#f5f5f7" },
  { id: "electronics", labelEn: "Electronics", labelAr: "الإلكترونيات", surface: "#0a0c0e", ink: "#f5f6f8" },
];

export default function DemoPage() {
  const { demoId } = useParams<{ demoId: string }>();
  const { locale, toggleLocale } = useLocale();
  const isAr = locale === "ar";

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [demoId]);

  const active = VALID_DEMOS.find((d) => d.id === demoId);
  if (!active) {
    return <Navigate to="/" replace />;
  }

  const isDarkDemo = active.id === "automotive" || active.id === "electronics";

  return (
    <div
      className="relative min-h-svh w-full"
      style={{ backgroundColor: active.surface, color: active.ink }}
    >
      {/* Slim unobtrusive studio navigation bar */}
      <header
        className={`sticky top-0 z-50 border-b backdrop-blur-xl ${
          isDarkDemo
            ? "border-white/10 bg-[#0b0e10]/85 text-white"
            : "border-black/10 bg-[#f5f4ef]/88 text-[#142820]"
        }`}
      >
        <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between gap-3 px-4 sm:px-6">
          <Link
            to="/#work"
            className={`inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-1.5 text-[13px] font-semibold transition-colors ${
              isDarkDemo
                ? "text-white/85 hover:bg-white/10 hover:text-white"
                : "text-[#142820]/85 hover:bg-[#142820]/8 hover:text-[#142820]"
            }`}
          >
            <ArrowLeft size={14} aria-hidden="true" className="rtl:rotate-180" />
            <span className="inline-flex size-5 items-center justify-center rounded-full bg-[#f5f4ef] p-0.5">
              <img src={R_BUSINESS_LOGO_MARK} alt="" aria-hidden="true" className="h-full w-full object-contain" />
            </span>
            <span className="hidden sm:inline">{isAr ? "العودة للاستوديو" : "Back to R Business"}</span>
          </Link>

          <nav
            aria-label={isAr ? "تبديل النموذج التفاعلي" : "Switch interactive demo"}
            className="flex min-w-0 items-center gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {VALID_DEMOS.map((demo) => {
              const selected = demo.id === active.id;
              return (
                <Link
                  key={demo.id}
                  to={`/demos/${demo.id}`}
                  aria-current={selected ? "page" : undefined}
                  className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1 text-[12px] font-semibold transition-colors ${
                    selected
                      ? isDarkDemo
                        ? "bg-[#c5f4a4] text-[#142820]"
                        : "bg-[#142820] text-[#f5f4ef]"
                      : isDarkDemo
                        ? "text-white/65 hover:bg-white/10 hover:text-white"
                        : "text-[#142820]/65 hover:bg-[#142820]/8 hover:text-[#142820]"
                  }`}
                >
                  {isAr ? demo.labelAr : demo.labelEn}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={toggleLocale}
            aria-label={isAr ? "Switch to English" : "التبديل إلى العربية"}
            className={`inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border px-3 text-[12px] font-semibold transition-colors ${
              isDarkDemo
                ? "border-white/18 text-white hover:bg-white/10"
                : "border-[#142820]/18 text-[#142820] hover:bg-[#142820]/8"
            }`}
          >
            <Globe size={13} aria-hidden="true" />
            <span>{isAr ? "EN" : "عربي"}</span>
          </button>
        </div>
      </header>

      <main className="w-full">
        {active.id === "real-estate" && <RealEstateDemo locale={locale} />}
        {active.id === "cafe" && <CafeDemo locale={locale} />}
        {active.id === "automotive" && <AutomotiveDemo locale={locale} />}
        {active.id === "electronics" && <ElectronicsStoreDemo locale={locale} />}
      </main>
    </div>
  );
}

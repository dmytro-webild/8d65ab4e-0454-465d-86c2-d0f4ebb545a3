export type DemoId = "real-estate" | "cafe" | "automotive" | "electronics";

export type DemoLocale = "en" | "ar";

export interface DemoMeta {
  id: DemoId;
  number: string;
  label: string;
  brandName: string;
  category: string;
  summary: string;
  routePath: string;
  coverSrc: string;
  coverAlt: string;
  highlights: string[];
}

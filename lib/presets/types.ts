export type IndustryKey = "restaurant" | "beauty" | "repair" | "school";

export type ThemeConfig = {
  primary: string;
  accent: string;
  bg: string;
  text: string;
  fontFamily: string;
};

export type ServiceItem = {
  name: string;
  description: string;
  price?: string;
};

export type ReviewItem = {
  stars: number;
  text: string;
  author: string;
};

export type Preset = {
  industry: IndustryKey;
  industryLabel: string;
  theme: ThemeConfig;
  hero: {
    title: string;
    subtitle: string;
    ctaLabel: string;
  };
  about: {
    heading: string;
    body: string;
  };
  services: {
    heading: string;
    items: ServiceItem[];
  };
  reviews: {
    heading: string;
    items: ReviewItem[];
  };
  contact: {
    heading: string;
    phone: string;
    address: string;
    hours: string;
  };
  footer: {
    copy: string;
  };
};

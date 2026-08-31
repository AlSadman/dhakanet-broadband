export interface PackageItem {
  id: string;
  name: string;
  speed: string;
  speedValue: number;
  price: number;
  currency: string;
  period: string;
  tagline: string;
  isPopular?: boolean;
  accentColor: "blue" | "cyan" | "yellow" | "green";
  features: string[];
  specs: {
    downloadSpeed: string;
    uploadSpeed: string;
    youtubeCaching: string;
    bdixSpeed: string;
    realIp: string;
    supportSla: string;
    idealFor: string;
  };
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  badge: string;
  iconName: string;
  accentColor: "blue" | "cyan" | "yellow" | "green";
  features: string[];
  sla: string;
}

export interface CoverageArea {
  id: string;
  city: string;
  name: string;
  status: "available" | "coming_soon";
  subAreas: string[];
  hub: string;
  contactNumber: string;
}

export interface TestimonialItem {
  id: string;
  role: string;
  userType: string;
  quote: string;
  location: string;
  packageUsed: string;
  rating: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface ConnectionFormData {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  area: string;
  packageId: string;
  fullAddress: string;
  note?: string;
}

export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

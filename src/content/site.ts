import { REPAIR_PAGES } from "./repair-services";

/** Canonical base URL — no trailing slash */
export const SITE_URL = "https://www.numunix.com";

const CONTACT_EMAIL = "numunix@gmail.com";

export const CONTACT = {
  phone: "+91 98862 85028",
  phoneHref: "tel:+919886285028",
  email: CONTACT_EMAIL,
  emailHref: `mailto:${CONTACT_EMAIL}`,
  whatsappHref: `https://wa.me/919886285028?text=${encodeURIComponent("Hi Numunix, I would like to request a repair.\n\nModel:\nIssue:\nLocation:")}`,
  hours: "Mon – Sat · 9:00 AM – 8:00 PM IST",
  address: "575, 8th Main Rd, HBR Layout 5th Block, HRBR Layout, Nagavara, Bengaluru, Karnataka 560043",
  addressLocality: "Bengaluru",
  addressRegion: "Karnataka",
  postalCode: "560043",
  addressCountry: "IN",
};

type Extra = {
  pains: string[];
  gains: string[];
  included: string[];
  useCases: { industry: string; body: string }[];
};

export const DEFAULT_EXTRA: Extra = {pains:["A device or appliance is not working","The cause needs assessment","The repair scope is unclear"],gains:["Model-specific checks","A reviewed estimate","Informed repair choices"],included:["Assessment scope","Parts and labour review","Function checks"],useCases:[]};
export const FEATURE_EXTRAS: Record<string,Extra> = Object.fromEntries(REPAIR_PAGES.map(service=>[service.slug,{pains:service.faults,gains:service.checks,included:service.preparation,useCases:[]} ]));

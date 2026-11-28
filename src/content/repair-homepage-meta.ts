import { HOMEPAGE_FAQS } from "./combined-repair-homepage";
import { REPAIR_SERVICES, type RepairCategory } from "./homepage-repairs";
import { REPAIR_PAGES, repairPageHref } from "./repair-services";
import { repairPageHead, repairItemList, repairServiceSchema } from "./repair-seo";

export { SITE_URL as REPAIR_SITE_URL } from "./site";
import { REPAIR_HOME_PATHS } from "./category-selection";
export { REPAIR_HOME_PATHS } from "./category-selection";

const PAGE_META = {
  all: {
    title: "Electronics & Appliance Repair in Bangalore | Numunix",
    description:
      "Electronics and home appliance repair in Bangalore. Explore mobile, laptop, TV, AC, washing machine and fridge repairs. Request an assessment with Numunix.",
  },
  electronics: {
    title: "Electronics Repair in Bangalore | Numunix",
    description:
      "Mobile, laptop, desktop, tablet, TV and CCTV repair in Bangalore. Explore fault diagnosis, data recovery, repair estimates and device testing with Numunix.",
  },
  appliances: {
    title: "Home Appliance Repair in Bangalore | Numunix",
    description:
      "Washing machine, AC, refrigerator, microwave and water purifier repair in Bangalore. Request a doorstep assessment and review repair options with Numunix.",
  },
};

export function repairHomepageHead(category: RepairCategory | "all") {
  const { title, description } = PAGE_META[category];
  const services = REPAIR_PAGES.filter(
    (service) => category === "all" || service.category === category,
  );
  return repairPageHead({
    title,
    description,
    path: category === "all" ? "/" : REPAIR_HOME_PATHS[category],
    type: "CollectionPage",
    ...(category === "all"
      ? {
          image: {
            path: "/images/numunix-repair-preview.webp",
            width: 1200,
            height: 1200,
            alt: "Illustration of a laptop, phone, washing machine and refrigerator for Numunix repair services",
          },
          socialImage: {
            path: "/images/homepage-hero-og.webp",
            width: 1200,
            height: 630,
            alt: "Numunix homepage hero — Electronics & Appliances Repair in Bangalore",
          },
        }
      : {}),
    breadcrumbs:
      category === "all"
        ? []
        : [
            {
              name: category === "electronics" ? "Electronics repair" : "Home appliance repair",
              path: REPAIR_HOME_PATHS[category],
            },
          ],
    about: (category === "all"
      ? [...REPAIR_SERVICES.electronics, ...REPAIR_SERVICES.appliances]
      : REPAIR_SERVICES[category]
    ).map((service) => ({
      "@type": "Service",
      name: service.nav,
      serviceType: service.nav,
    })),
    entities: [
      ...(category === "all"
        ? [
            {
              "@type": "FAQPage",
              "@id": "https://www.numunix.com/#repair-faqs",
              mainEntity: HOMEPAGE_FAQS.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: { "@type": "Answer", text: faq.answer },
              })),
            },
          ]
        : []),
      repairItemList(
        services.map((service) => ({ name: service.name, path: repairPageHref(service) })),
      ),
      ...services.map((service) => repairServiceSchema(service, repairPageHref(service))),
    ],
  });
}

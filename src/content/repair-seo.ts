import { SITE_URL, CONTACT } from "./site";

type SchemaNode = Record<string, unknown>;
type Breadcrumb = { name: string; path: string };

export const REPAIR_ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const REPAIR_WEBSITE_ID = `${SITE_URL}/#website`;

export function repairSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness"],
        "@id": REPAIR_ORGANIZATION_ID,
        name: "Numunix",
        url: SITE_URL,
        description:
          "Electronics and home appliance repair assessment, service and aftercare in Bangalore.",
        telephone: CONTACT.phone,
        email: CONTACT.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: CONTACT.address,
          addressLocality: CONTACT.addressLocality,
          addressRegion: CONTACT.addressRegion,
          postalCode: CONTACT.postalCode,
          addressCountry: CONTACT.addressCountry,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            opens: "09:00",
            closes: "20:00",
          },
        ],
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/numunix-logo.webp`,
          width: 1728,
          height: 345,
        },
        areaServed: { "@type": "City", name: "Bangalore" },
      },
      {
        "@type": "WebSite",
        "@id": REPAIR_WEBSITE_ID,
        name: "Numunix Repairs",
        url: SITE_URL,
        inLanguage: "en-IN",
        publisher: { "@id": REPAIR_ORGANIZATION_ID },
      },
    ],
  };
}

export function repairServiceSchema(
  service: { name: string; intro: string },
  path: string,
): SchemaNode {
  return {
    "@type": "Service",
    "@id": `${SITE_URL}${path}#service`,
    name: service.name,
    description: service.intro,
    url: `${SITE_URL}${path}`,
    serviceType: service.name,
    areaServed: { "@type": "City", name: "Bangalore" },
    provider: { "@id": REPAIR_ORGANIZATION_ID },
  };
}

export function repairItemList(items: { name: string; path: string }[]): SchemaNode {
  return {
    "@type": "ItemList",
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: `${SITE_URL}${item.path}`,
    })),
  };
}

export function repairPageHead({
  title,
  description,
  path,
  type = "WebPage",
  breadcrumbs = [],
  entities = [],
  about = [],
  image,
  socialImage = image,
}: {
  title: string;
  description: string;
  path: string;
  type?: "WebPage" | "CollectionPage" | "ContactPage";
  breadcrumbs?: Breadcrumb[];
  entities?: SchemaNode[];
  about?: SchemaNode[];
  image?: { path: string; width: number; height: number; alt: string };
  socialImage?: { path: string; width: number; height: number; alt: string };
}) {
  const url = `${SITE_URL}${path}`;
  const trail = [{ name: "Numunix Repairs", path: "/" }, ...breadcrumbs];
  return {
    meta: [
      { title },
      { name: "description", content: description },
      ...(socialImage
        ? [
            { property: "og:image", content: `${SITE_URL}${socialImage.path}` },
            { property: "og:image:width", content: String(socialImage.width) },
            { property: "og:image:height", content: String(socialImage.height) },
            { property: "og:image:alt", content: socialImage.alt },
            { name: "twitter:image", content: `${SITE_URL}${socialImage.path}` },
            { name: "robots", content: "index, follow, max-image-preview:large" },
          ]
        : []),
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:locale", content: "en_IN" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": type,
              "@id": `${url}#webpage`,
              name: title,
              description,
              url,
              inLanguage: "en-IN",
              isPartOf: { "@id": REPAIR_WEBSITE_ID },
              publisher: { "@id": REPAIR_ORGANIZATION_ID },
              ...(image
                ? {
                    primaryImageOfPage: {
                      "@type": "ImageObject",
                      url: `${SITE_URL}${image.path}`,
                      contentUrl: `${SITE_URL}${image.path}`,
                      width: image.width,
                      height: image.height,
                      caption: image.alt,
                    },
                  }
                : {}),
              ...(entities.length ? { mainEntity: entities } : {}),
              ...(about.length ? { about } : {}),
              ...(breadcrumbs.length ? { breadcrumb: { "@id": `${url}#breadcrumbs` } } : {}),
            },
            ...(breadcrumbs.length
              ? [
                  {
                    "@type": "BreadcrumbList",
                    "@id": `${url}#breadcrumbs`,
                    itemListElement: trail.map((item, index) => ({
                      "@type": "ListItem",
                      position: index + 1,
                      name: item.name,
                      item: `${SITE_URL}${item.path}`,
                    })),
                  },
                ]
              : []),
          ],
        }),
      },
    ],
  };
}

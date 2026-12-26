import { site } from "./study-data";

export const organization = {
  "@type": "Organization",
  "@id": site + "/#organization",
  name: "ArdayCaawiye",
  alternateName: "Arday Caawiye",
  url: site + "/",
  logo: site + "/icon.png",
  areaServed: ["East Africa", "Ethiopia", "Somaliland", "Somalia", "Puntland", "Banaadir"],
};

export const website = {
  "@type": "WebSite",
  "@id": site + "/#website",
  name: organization.name,
  url: organization.url,
  publisher: { "@id": organization["@id"] },
  inLanguage: "en",
};

export function breadcrumbs(name: string, url: string) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: website.url },
      { "@type": "ListItem", position: 2, name, item: url },
    ],
  };
}

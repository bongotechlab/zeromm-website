import type { Metadata } from "next";
import { company, siteUrl } from "@/data/company";
import type { Photo } from "@/types/content";

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  image?: Photo;
}

/** Builds consistent per-page metadata with canonical URL and Open Graph. */
export function pageMetadata({ title, description, path, image }: PageMetaInput): Metadata {
  const images = image ? [{ url: image.src, width: image.width, height: image.height, alt: image.alt }] : undefined;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${company.name}`,
      description,
      url: path,
      siteName: company.name,
      locale: "en_BD",
      type: "website",
      images,
    },
    twitter: { card: "summary_large_image", title: `${title} | ${company.name}`, description },
  };
}

export const absoluteUrl = (path: string) => new URL(path, siteUrl).toString();

/** Local business structured data (demo details). */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": absoluteUrl("/#studio"),
    name: company.name,
    description: company.description,
    url: siteUrl,
    email: company.contact.email,
    foundingDate: String(company.founded),
    image: absoluteUrl("/images/hero.jpg"),
    address: {
      "@type": "PostalAddress",
      streetAddress: company.contact.addressLines[0],
      addressLocality: "Dhaka",
      postalCode: "1212",
      addressCountry: "BD",
    },
    geo: { "@type": "GeoCoordinates", ...company.contact.geo },
    areaServed: company.contact.cities.map((name) => ({ "@type": "City", name })),
    openingHours: "Su-Th 10:00-19:00",
    priceRange: "BDT",
    sameAs: company.social.map((s) => s.href),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

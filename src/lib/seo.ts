import type { Metadata } from "next";
import { company } from "@/data/company";
import ogImages from "@/data/photos-og.json";
import { photoAlt, photoSize, photoSrc, slots } from "@/lib/photos";

export function absoluteUrl(path: string): string {
  return new URL(path, company.siteUrl).toString();
}

export function buildMetadata(opts: {
  title: string;
  description: string;
  path: string;
  /** Emplacement de la photo affichée au partage (WhatsApp, Facebook…) ; par défaut, celle de l'accueil. */
  imageSlot?: string;
}): Metadata {
  const url = absoluteUrl(opts.path);
  const slot = opts.imageSlot && photoSrc(opts.imageSlot) ? opts.imageSlot : slots.homeCover;
  const src = photoSrc(slot);
  // Image de partage en JPEG 1200 × 630 si elle est prête, sinon la photo elle-même.
  const og = src?.replace(/^\/photos\//, "").replace(/\.webp$/, ".jpg");
  const shared = og && (ogImages as string[]).includes(og) ? { url: `/photos/_og/${og}`, width: 1200, height: 630 } : undefined;
  const size = photoSize(slot);
  const images = src
    ? [{ ...(shared ?? { url: src, ...(size ?? {}) }), url: absoluteUrl(shared?.url ?? src), alt: photoAlt(slot, undefined, opts.title) }]
    : undefined;
  return {
    title: opts.title,
    description: opts.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url,
      siteName: company.name,
      locale: "fr_CH",
      type: "website",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: images?.map((image) => image.url),
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${company.siteUrl}/#organization`,
    name: company.name,
    url: company.siteUrl,
    logo: absoluteUrl("/logo-guy-monnet-officiel.png"),
    foundingDate: String(company.foundedYear),
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address.street,
      postalCode: company.address.postalCode,
      addressLocality: company.address.city,
      addressRegion: company.address.region,
      addressCountry: "CH",
    },
    telephone: company.phone.office,
    email: company.email,
    founder: { "@type": "Person", name: company.founder },
    sameAs: socialLinks(),
  };
}

function socialLinks(): string[] {
  return [company.social.instagram].filter((link): link is string => Boolean(link));
}

/** URL absolue d'une photo, si elle existe. */
function photoUrl(slot: string): string | undefined {
  const src = photoSrc(slot);
  return src ? absoluteUrl(src) : undefined;
}

export function localBusinessJsonLd() {
  // TODO: contenu client nécessaire — remplacer par une photographie réelle
  // (chantier ou façade) une fois les images migrées depuis l'ancien site.
  return {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    "@id": `${company.siteUrl}/#localbusiness`,
    name: company.name,
    image: [photoUrl(slots.homeCover), absoluteUrl("/logo-guy-monnet-officiel.png")].filter(Boolean),
    logo: absoluteUrl("/logo-guy-monnet-officiel.png"),
    description:
      "Entreprise familiale valaisanne depuis 1980 : génie civil, terrassement, transport, maçonnerie, aménagements extérieurs, démolition et déneigement à Riddes et dans tout le Valais.",
    foundingDate: String(company.foundedYear),
    url: company.siteUrl,
    telephone: company.phone.office,
    email: company.email,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address.street,
      postalCode: company.address.postalCode,
      addressLocality: company.address.city,
      addressRegion: company.address.region,
      addressCountry: "CH",
    },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Valais, Suisse" },
      { "@type": "City", name: "Riddes" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "06:30",
        closes: "16:00",
      },
    ],
    sameAs: socialLinks(),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${company.siteUrl}/#website`,
    url: company.siteUrl,
    name: company.name,
    inLanguage: "fr-CH",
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

export function serviceJsonLd(opts: {
  name: string;
  description: string;
  path: string;
  images?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: opts.name,
    name: opts.name,
    description: opts.description,
    url: absoluteUrl(opts.path),
    ...(opts.images && opts.images.length > 0 ? { image: opts.images.map(absoluteUrl) } : {}),
    provider: {
      "@id": `${company.siteUrl}/#organization`,
    },
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Valais, Suisse",
    },
  };
}

/** Réalisation : chantier mené par l'entreprise, avec ses photos. */
export function projectJsonLd(opts: {
  name: string;
  description: string;
  path: string;
  location: string;
  year?: string;
  services: string[];
  images: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: opts.name,
    description: opts.description,
    url: absoluteUrl(opts.path),
    inLanguage: "fr-CH",
    ...(opts.images.length > 0 ? { image: opts.images.map(absoluteUrl) } : {}),
    ...(opts.year && /^\d{4}$/.test(opts.year) ? { dateCreated: opts.year } : {}),
    ...(opts.location && opts.location !== "?"
      ? { locationCreated: { "@type": "Place", name: `${opts.location}, Valais, Suisse` } }
      : {}),
    keywords: opts.services.join(", "),
    creator: { "@id": `${company.siteUrl}/#organization` },
  };
}

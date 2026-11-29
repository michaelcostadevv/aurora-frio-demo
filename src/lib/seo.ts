// SEO: helpers de metadata (title/description/canonical/OG/Twitter) e JSON-LD.
import type { Metadata } from "next";
import { company, rating, testimonials, type Service } from "@/data/demo";

export const abs = (path: string) => `${company.url}${path === "/" ? "" : path}`;

// URL absoluta (inclui o basePath do GitHub Pages, que já faz parte de company.url).
export const OG_IMAGE = { url: abs("/images/imagem-og.webp"), width: 1200, height: 630, alt: "Aurora Frio Climatização — ar-condicionado e refrigeração em Salvador (demonstração)" };

/** Metadata única por página: title ≤ 60, description ≤ 155, canonical e OG/Twitter. */
export function pageMeta({ title, description, path, type = "website" }: { title: string; description: string; path: string; type?: "website" | "article" }): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: abs(path) },
    openGraph: {
      type,
      locale: "pt_BR",
      url: abs(path),
      siteName: company.name,
      title,
      description,
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}

/* ---------------- JSON-LD ---------------- */

const businessId = `${company.url}/#empresa`;

/** HVACBusiness (subtipo de LocalBusiness). Avaliações marcadas como demonstração. */
export function businessLd() {
  return {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    "@id": businessId,
    name: company.name,
    description: "Empresa FICTÍCIA de demonstração: instalação e manutenção de ar-condicionado, freezers, câmaras frias e refrigeração industrial em Salvador.",
    url: company.url,
    telephone: company.phoneE164,
    email: company.email,
    image: OG_IMAGE.url,
    priceRange: "$$",
    foundingDate: String(company.foundedYear),
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address.street,
      addressLocality: company.address.city,
      addressRegion: company.address.state,
      postalCode: company.address.postalCode,
      addressCountry: company.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: company.geo.lat, longitude: company.geo.lng },
    areaServed: company.serviceArea.map((name) => ({ "@type": "City", name })),
    openingHoursSpecification: company.hours
      .filter((h) => h.schema)
      .map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.schema!.days, opens: h.schema!.opens, closes: h.schema!.closes })),
    sameAs: Object.values(company.social),
    // DEMONSTRAÇÃO: nota e avaliações fictícias. Remover antes de usar com cliente real.
    aggregateRating: { "@type": "AggregateRating", ratingValue: rating.value, reviewCount: rating.count, bestRating: 5, description: "Dados de demonstração" },
    review: testimonials.map((t) => ({
      "@type": "Review",
      author: { "@type": "Person", name: t.name },
      reviewRating: { "@type": "Rating", ratingValue: t.rating, bestRating: 5 },
      reviewBody: t.text,
      description: "Depoimento fictício (demonstração)",
    })),
  };
}

export function serviceLd(s: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.h1,
    serviceType: s.serviceType,
    description: s.metaDescription,
    url: abs(`/servicos/${s.slug}`),
    provider: { "@id": businessId },
    areaServed: { "@type": "City", name: "Salvador" },
  };
}

export function faqLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((i, idx) => ({ "@type": "ListItem", position: idx + 1, name: i.name, item: abs(i.path) })),
  };
}

import { useEffect } from "react";

const BRAND = "NOVA Building Solutions";
const DEFAULT_TITLE = `${BRAND} — Perth Residential Building, Renovations & Landscaping`;
const DEFAULT_DESCRIPTION =
  "Complete residential building, renovation and landscaping transformations across Perth and Western Australia.";
const DEFAULT_IMAGE = "/images/og-default.jpg";

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export interface PageMeta {
  title?: string;
  description?: string;
  /** Path or absolute URL of the share image. */
  image?: string;
  /** Structured-data object(s) for this page (replaces the page-level JSON-LD). */
  jsonLd?: object | object[];
}

/**
 * Sets per-page <title>, meta description and Open Graph/Twitter tags
 * (for Google, which renders JS, and for the browser tab). Social
 * crawlers that do not run JS get server-injected tags from the Worker
 * for /services/* and /blog/* detail pages.
 */
export function usePageMeta(meta: PageMeta = {}) {
  const { title, description, image, jsonLd } = meta;
  const fullTitle = title ? `${title} | ${BRAND}` : DEFAULT_TITLE;
  const desc = description ?? DEFAULT_DESCRIPTION;
  const img = image
    ? image.startsWith("http")
      ? image
      : `${window.location.origin}${image}`
    : `${window.location.origin}${DEFAULT_IMAGE}`;
  const url = window.location.origin + window.location.pathname;

  useEffect(() => {
    document.title = fullTitle;
    upsertMeta("name", "description", desc);
    upsertMeta("property", "og:title", fullTitle);
    upsertMeta("property", "og:description", desc);
    upsertMeta("property", "og:image", img);
    upsertMeta("property", "og:url", url);
    upsertMeta("name", "twitter:title", fullTitle);
    upsertMeta("name", "twitter:description", desc);
    upsertMeta("name", "twitter:image", img);

    let script = document.getElementById("page-jsonld") as HTMLScriptElement | null;
    if (jsonLd) {
      if (!script) {
        script = document.createElement("script");
        script.id = "page-jsonld";
        script.type = "application/ld+json";
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(jsonLd);
    } else if (script) {
      script.remove();
    }
  }, [fullTitle, desc, img, url, JSON.stringify(jsonLd)]);
}

const BUSINESS_ID = "https://www.novabuildingsolutions.com.au/#business";
export const ORIGIN = "https://www.novabuildingsolutions.com.au";

export function faqJsonLd(questions: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

export function serviceJsonLd(name: string, description: string, subServices: string[], slug: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType: name,
    url: `${ORIGIN}/services/${slug}`,
    areaServed: { "@type": "Place", name: "Perth, Western Australia" },
    provider: { "@id": BUSINESS_ID },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${name} services`,
      itemListElement: subServices.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s },
      })),
    },
  };
}

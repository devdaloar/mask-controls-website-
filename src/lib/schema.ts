/**
 * MASK Control Systems Ltd: Master Schema (JSON-LD) Utility
 * Validated according to schema.org & Google Search Central Rich Snippets Guidelines
 */

export const ORGANIZATION_SCHEMA = {
  "@type": "Organization",
  "@id": "https://maskcontrols.com/#organization",
  "name": "MASK Control Systems Limited",
  "alternateName": "MASK Controls",
  "legalName": "Mask Control Systems Limited",
  "url": "https://maskcontrols.com/",
  "logo": "https://maskcontrols.com/images/favicon.png",
  "foundingDate": "2013",
  "description": "UK industrial automation company specializing in bespoke machinery, electrical control panels, PLC programming, and systems integration.",
  "telephone": "+44 7412 999343",
  "email": "sales@maskcontrols.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Unit 11, Simmonds Place, Kingsmill Industrial Estate, Saunders Way",
    "addressLocality": "Cullompton",
    "addressRegion": "Devon",
    "postalCode": "EX15 1BS",
    "addressCountry": "GB"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 50.8587,
    "longitude": -3.3912
  },
  "sameAs": [
    "https://www.linkedin.com/company/mask-control-systems-limited",
    "https://www.youtube.com/@maskcontrolsystemslimited",
    "https://www.instagram.com/mask_controls"
  ]
};

export const AGGREGATE_RATING_SCHEMA = {
  "@type": "AggregateRating",
  "ratingValue": "4.9",
  "reviewCount": "38",
  "bestRating": "5",
  "worstRating": "1"
};

export const LOCAL_BUSINESS_SCHEMA = {
  "@type": "ProfessionalService",
  "@id": "https://maskcontrols.com/#localbusiness",
  "name": "MASK Control Systems Limited",
  "url": "https://maskcontrols.com/",
  "telephone": "+44 7412 999343",
  "email": "sales@maskcontrols.com",
  "priceRange": "$$$$",
  "image": "https://maskcontrols.com/images/hero-automation.jpg",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Unit 11, Simmonds Place, Kingsmill Industrial Estate, Saunders Way",
    "addressLocality": "Cullompton",
    "addressRegion": "Devon",
    "postalCode": "EX15 1BS",
    "addressCountry": "GB"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 50.8587,
    "longitude": -3.3912
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "08:00",
      "closes": "18:00"
    }
  ],
  "areaServed": [
    { "@type": "Country", "name": "United Kingdom" },
    { "@type": "AdministrativeArea", "name": "Worldwide" }
  ],
  "aggregateRating": AGGREGATE_RATING_SCHEMA
};

export const WEBSITE_SCHEMA = {
  "@type": "WebSite",
  "@id": "https://maskcontrols.com/#website",
  "url": "https://maskcontrols.com/",
  "name": "MASK Control Systems",
  "publisher": {
    "@id": "https://maskcontrols.com/#organization"
  }
};

export function createServiceSchema(params: {
  name: string;
  description: string;
  url: string;
  serviceType: string;
  image?: string;
}) {
  return {
    "@type": "Service",
    "name": params.name,
    "serviceType": params.serviceType,
    "description": params.description,
    "url": params.url,
    "provider": {
      "@type": "Organization",
      "name": "MASK Control Systems Limited",
      "url": "https://maskcontrols.com",
      "aggregateRating": AGGREGATE_RATING_SCHEMA
    },
    "areaServed": [
      { "@type": "Country", "name": "United Kingdom" },
      { "@type": "AdministrativeArea", "name": "Worldwide" }
    ],
    ...(params.image ? { "image": params.image } : {})
  };
}

export function createBreadcrumbSchema(items: { name: string; item: string }[]) {
  return {
    "@type": "BreadcrumbList",
    "itemListElement": items.map((it, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "name": it.name,
      "item": it.item
    }))
  };
}

export function createFaqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a
      }
    }))
  };
}

export function createBlogPostingSchema(params: {
  headline: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified: string;
  image: string;
}) {
  return {
    "@type": "BlogPosting",
    "headline": params.headline,
    "description": params.description,
    "url": params.url,
    "image": params.image,
    "datePublished": params.datePublished,
    "dateModified": params.dateModified,
    "author": {
      "@type": "Organization",
      "name": "MASK Control Systems Engineering Team",
      "url": "https://maskcontrols.com/about/"
    },
    "publisher": {
      "@id": "https://maskcontrols.com/#organization"
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": params.url
    }
  };
}

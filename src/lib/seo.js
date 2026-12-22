const SITE_URL = "https://www.tsmnexus.com";
const SOCIAL_IMAGE = `${SITE_URL}/images/hero-nexus.png`;

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "TSM Nexus",
  legalName: "TSM Nexus Private Limited",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/images/tsm-mark.png`,
  description:
    "TSM Nexus is a website revenue diagnostic firm for founders that audits websites across 13 layers and 144 parameters to find where they lose leads and revenue.",
  email: "admin@tsmnexus.com",
  founder: {
    "@type": "Person",
    name: "Shreyas Murthy",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
  areaServed: ["IN", "US", "GB", "AU"],
  sameAs: [
    "https://www.linkedin.com/company/tsmnexus/",
    "https://www.instagram.com/tsmnexus/",
  ],
};

export const PUBLIC_ROUTES = [
  "/",
  "/method",
  "/cohort",
  "/contact",
  "/guide",
  "/apply",
];

const pageMetadata = {
  "/": {
    title: "Website Revenue Leak Audit for Founders | TSM Nexus",
    description:
      "TSM Nexus audits your website across 13 layers and 144 parameters to find where it loses leads and revenue. Results in 72 hours. Based in Bengaluru.",
    structuredData: ORGANIZATION_SCHEMA,
  },
  "/method": {
    title: "The 13-Layer Website Audit Method | TSM Nexus",
    description:
      "How TSM Nexus scores a website across 13 layers and 144 parameters, from business context to revenue, and turns the findings into five ranked priorities.",
  },
  "/cohort": {
    title: "Founding Cohort: Audit + 30-Day Fix Sprint | TSM Nexus",
    description:
      "Five businesses get the full TSM Nexus cycle: 144-parameter audit, signed plan, 30-day fix sprint and before/after readout. $2,997 with a 50% deposit.",
  },
  "/contact": {
    title: "Contact TSM Nexus | Website Revenue Audit, Bengaluru",
    description:
      "Talk to TSM Nexus about a website revenue leak audit or the founding cohort. Email admin@tsmnexus.com or book a fit call. Based in Bengaluru, India.",
  },
  "/guide": {
    title: "Website Revenue Leak Field Guide: 5 Leak Types | TSM Nexus",
    description:
      "What a website revenue leak is, the five leak types (conversion, trust, clarity, performance, business) and how the 13-layer system finds them.",
  },
  "/apply": {
    title: "Apply for a Website Revenue Leak Audit | TSM Nexus",
    description:
      "Apply for a TSM Nexus website revenue leak audit or a founding cohort slot. Share your business, website and goals so we can check fit.",
  },
};

export function serializeStructuredData(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

const adminMetadata = {
  title: "Admin login | TSM Nexus",
  description: "TSM Nexus back-office login.",
  robots: "noindex, nofollow",
};

const notFoundMetadata = {
  title: "Page not found | TSM Nexus",
  description: "This page isn't in the TSM Nexus field guide.",
  robots: "noindex, nofollow",
};

export function getPageMetadata(pathname) {
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";

  if (normalizedPath === "/admin") {
    return { ...adminMetadata, canonical: null, image: null, url: null };
  }

  const page = pageMetadata[normalizedPath];
  if (!page) {
    return { ...notFoundMetadata, canonical: null, image: null, url: null };
  }

  const canonical = normalizedPath === "/" ? `${SITE_URL}/` : `${SITE_URL}${normalizedPath}`;
  return {
    ...page,
    canonical,
    image: SOCIAL_IMAGE,
    url: canonical,
    type: "website",
  };
}

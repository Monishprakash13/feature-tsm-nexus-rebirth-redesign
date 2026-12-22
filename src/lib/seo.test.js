import { getPageMetadata, PUBLIC_ROUTES } from "./seo";

describe("route SEO metadata", () => {
  test.each(PUBLIC_ROUTES)("%s has a self-referencing canonical URL", (route) => {
    const metadata = getPageMetadata(route);
    const expectedUrl = route === "/" ? "https://www.tsmnexus.com/" : `https://www.tsmnexus.com${route}`;

    expect(metadata.title).toBeTruthy();
    expect(metadata.description).toBeTruthy();
    expect(metadata.canonical).toBe(expectedUrl);
    expect(metadata.url).toBe(expectedUrl);
  });

  it.each([
    [
      "/",
      "Website Revenue Leak Audit for Founders | TSM Nexus",
      "TSM Nexus audits your website across 13 layers and 144 parameters to find where it loses leads and revenue. Results in 72 hours. Based in Bengaluru.",
    ],
    [
      "/method",
      "The 13-Layer Website Audit Method | TSM Nexus",
      "How TSM Nexus scores a website across 13 layers and 144 parameters, from business context to revenue, and turns the findings into five ranked priorities.",
    ],
    [
      "/cohort",
      "Founding Cohort: Audit + 30-Day Fix Sprint | TSM Nexus",
      "Five businesses get the full TSM Nexus cycle: 144-parameter audit, signed plan, 30-day fix sprint and before/after readout. $2,997 with a 50% deposit.",
    ],
    [
      "/contact",
      "Contact TSM Nexus | Website Revenue Audit, Bengaluru",
      "Talk to TSM Nexus about a website revenue leak audit or the founding cohort. Email admin@tsmnexus.com or book a fit call. Based in Bengaluru, India.",
    ],
    [
      "/guide",
      "Website Revenue Leak Field Guide: 5 Leak Types | TSM Nexus",
      "What a website revenue leak is, the five leak types (conversion, trust, clarity, performance, business) and how the 13-layer system finds them.",
    ],
    [
      "/apply",
      "Apply for a Website Revenue Leak Audit | TSM Nexus",
      "Apply for a TSM Nexus website revenue leak audit or a founding cohort slot. Share your business, website and goals so we can check fit.",
    ],
  ])("%s uses the supplied search title and description", (route, title, description) => {
    expect(getPageMetadata(route)).toMatchObject({ title, description });
  });

  it("includes the Organization schema on the home page only", () => {
    const schema = getPageMetadata("/").structuredData;

    expect(schema).toMatchObject({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "TSM Nexus",
      legalName: "TSM Nexus Private Limited",
      url: "https://www.tsmnexus.com/",
      logo: "https://www.tsmnexus.com/images/tsm-mark.png",
      email: "admin@tsmnexus.com",
    });
    expect(schema.description).toContain("13 layers and 144 parameters");
    expect(getPageMetadata("/method").structuredData).toBeUndefined();
  });

  it("keeps admin pages out of search indexes", () => {
    const metadata = getPageMetadata("/admin/");

    expect(metadata.robots).toBe("noindex, nofollow");
    expect(metadata.canonical).toBeNull();
  });

  it("marks unknown routes as non-indexable not-found pages", () => {
    const metadata = getPageMetadata("/missing");

    expect(metadata.robots).toBe("noindex, nofollow");
    expect(metadata.canonical).toBeNull();
  });
});

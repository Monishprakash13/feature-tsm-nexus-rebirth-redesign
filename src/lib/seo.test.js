import { getPageMetadata, PUBLIC_ROUTES } from "./seo";

describe("route SEO metadata", () => {
  test.each(PUBLIC_ROUTES)("%s has a canonical URL on https://www.tsmnexus.com", (route) => {
    const metadata = getPageMetadata(route);
    const expectedUrl =
      route === "/" ? "https://www.tsmnexus.com/" : `https://www.tsmnexus.com${route}`;

    expect(metadata.title).toBeTruthy();
    expect(metadata.description).toBeTruthy();
    expect(metadata.canonical).toBe(expectedUrl);
    expect(metadata.url).toBe(expectedUrl);
    expect(metadata.type).toBe("website");
    expect(metadata.siteName).toBe("TSM Nexus");
    expect(metadata.twitterCard).toBe("summary_large_image");
  });

  it("assigns unique titles and descriptions across all public routes", () => {
    const titles = PUBLIC_ROUTES.map((route) => getPageMetadata(route).title);
    const descriptions = PUBLIC_ROUTES.map((route) => getPageMetadata(route).description);

    expect(new Set(titles).size).toBe(PUBLIC_ROUTES.length);
    expect(new Set(descriptions).size).toBe(PUBLIC_ROUTES.length);
  });

  it("uses the approved titles and descriptions on the six primary pages", () => {
    expect(getPageMetadata("/")).toMatchObject({
      title: "Website Revenue Leak Audit for Founders | TSM Nexus",
      description:
        "TSM Nexus audits your website across 13 layers and 144 parameters to find where it loses leads and revenue. Results in 72 hours. Based in Bengaluru.",
    });
    expect(getPageMetadata("/method")).toMatchObject({
      title: "The 13-Layer Website Audit Method | TSM Nexus",
      description:
        "How TSM Nexus scores a website across 13 layers and 144 parameters, from business context to revenue, and turns the findings into five ranked priorities.",
    });
    expect(getPageMetadata("/guide")).toMatchObject({
      title: "Website Revenue Leak Field Guide: 5 Leak Types | TSM Nexus",
      description:
        "What a website revenue leak is, the five leak types (conversion, trust, clarity, performance, business) and how the 13-layer system finds them.",
    });
    expect(getPageMetadata("/cohort")).toMatchObject({
      title: "Founding Cohort: Audit + 30-Day Fix Sprint | TSM Nexus",
      description:
        "Five businesses get the full TSM Nexus cycle: 144-parameter audit, signed plan, 30-day fix sprint and before/after readout. $2,997 with a 50% deposit.",
    });
    expect(getPageMetadata("/contact")).toMatchObject({
      title: "Contact TSM Nexus | Website Revenue Audit, Bengaluru",
      description:
        "Talk to TSM Nexus about a website revenue leak audit or the founding cohort. Email admin@tsmnexus.com or book a fit call. Based in Bengaluru, India.",
    });
    expect(getPageMetadata("/apply")).toMatchObject({
      title: "Apply for a Website Revenue Leak Audit | TSM Nexus",
      description:
        "Apply for a TSM Nexus website revenue leak audit or a founding cohort slot. Share your business, website and goals so we can check fit.",
    });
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

// TSM Nexus — Case Studies Bento Showcase Data
// Each project includes an optional `liveUrl` field: when populated with an
// embeddable URL, the iframe tile loads it directly; otherwise it renders an
// interactive branded preview inside a live scrollable iframe.

export const CASE_STUDIES = [
  {
    id: "brinovelle",
    index: "01",
    name: "Brinovelle",
    industry: "Apparel & Lifestyle",
    segment: "Direct-to-Consumer",
    logo: "/assets/aistudio/BRINOVELLE_83626670.png",
    logoSurface: "dark",
    accent: "#12D2FF",
    accentRgb: "18 210 255",
    liveUrl: "https://brinovelle.ai.studio/",
    domainLabel: "brinovelle.ai.studio",
    layoutVariant: "odd",
    scopeMarquee: [
      "Positioning Architecture",
      "Collection Discovery UX",
      "Product Page Proof",
      "Checkout Friction Audit",
      "144-Parameter Review",
    ],
    preview: {
      bg: "#070709",
      surface: "#121318",
      ink: "#F5F2EB",
      muted: "#9A9892",
      accent: "#E5D8BF",
      accentInk: "#0A0A0D",
      eyebrow: "Autumn Capsule · Tailored Essentials",
      headline: "Quiet structure built for daily movement.",
      subcopy:
        "Small-batch outerwear and modular wardrobe staples cut in breathable Italian wool blends with transparent fit guidance.",
      cta: "Explore Collection",
      secondaryCta: "Size & Fit Guide",
      nav: ["New Arrivals", "Outerwear", "Tailoring", "Journal"],
      highlights: [
        { label: "Fit Confidence", value: "True-to-size matrix" },
        { label: "Dispatch", value: "48h express dispatch" },
        { label: "Returns", value: "30-day complimentary" },
      ],
      cards: [
        { title: "Structured Wool Overcoat", meta: "Outerwear · 3 colorways", tag: "Core piece" },
        { title: "Relaxed Pleat Trouser", meta: "Tailoring · Midweight drape", tag: "Bestseller" },
        { title: "Merino Knit Polo", meta: "Layering · Breathable gauge", tag: "New drop" },
      ],
    },
    info: {
      summary:
        "Modern apparel label pairing editorial lookbooks with direct-to-consumer commerce across outerwear, tailoring, and seasonal drops.",
      challenge:
        "High-intent visitors admired the visual lookbook, yet hesitated on sizing, fabric weight, and returns before adding to bag.",
      takeaway:
        "Brought fit clarity, fabric proof, and delivery reassurance directly alongside product selection.",
    },
    stackCards: [
      {
        step: "01",
        tag: "Clarity",
        title: "Above-the-fold category framing",
        body: "Replaced abstract seasonal slogans with direct garment positioning and immediate entry into core collections.",
      },
      {
        step: "02",
        tag: "Fit Proof",
        title: "Inline sizing & fabric transparency",
        body: "Surfaced model measurements, fabric GSM weight, and fit notes directly next to size selectors to curb hesitation.",
      },
      {
        step: "03",
        tag: "Conversion",
        title: "Frictionless bag-to-checkout flow",
        body: "Consolidated shipping thresholds, duties, and 30-day return terms inside the cart drawer before checkout begins.",
      },
      {
        step: "04",
        tag: "Mobile UX",
        title: "Thumb-zone variant selection",
        body: "Rebuilt sticky mobile size and add-to-bag controls so shoppers never lose purchase context while scanning imagery.",
      },
    ],
    dataMetrics: [
      { label: "Parameters audited", value: "144", detail: "Full 13-layer matrix" },
      { label: "Priority leak zones", value: "05", detail: "PDP, sizing, cart, nav, mobile" },
      { label: "Primary audit focus", value: "PDP", detail: "Decision-stage trust & fit" },
      { label: "Delivery window", value: "72h", detail: "Diagnostic report & roadmap" },
    ],
    layers: ["02", "03", "05", "07", "08"],
    ourRole: {
      headline: "Commercial diagnostic & conversion path architecture.",
      summary:
        "Evaluated the entire storefront journey from landing impression to cart completion, isolating where aesthetic restraint created buying ambiguity.",
      pillars: [
        {
          title: "Storefront Clarity",
          detail: "Aligned editorial storytelling with immediate collection routing and clear value framing.",
        },
        {
          title: "Decision-Point Proof",
          detail: "Placed garment construction specs, sizing reassurance, and shipping policies beside the primary CTA.",
        },
        {
          title: "Prioritized Fix Sprint",
          detail: "Sequenced the five highest-leverage PDP and mobile checkout refinements by commercial impact.",
        },
      ],
    },
  },
  {
    id: "kestorae",
    index: "02",
    name: "Kestorae",
    industry: "Home & Lifestyle",
    segment: "Direct-to-Consumer",
    logo: "/assets/aistudio/KESTORAE_f8485794.png",
    logoSurface: "light",
    accent: "#3BE0A4",
    accentRgb: "59 224 164",
    liveUrl: "https://kestorae-985584126390.asia-east1.run.app/",
    domainLabel: "kestorae.run.app",
    layoutVariant: "even",
    scopeMarquee: [
      "Information Architecture",
      "Catalog Filtering",
      "Room-Set Proof",
      "Delivery Clarity",
      "Revenue Leak Matrix",
    ],
    preview: {
      bg: "#F6F3EC",
      surface: "#ECE7DC",
      ink: "#1E261E",
      muted: "#5A6359",
      accent: "#283B2C",
      accentInk: "#F6F3EC",
      eyebrow: "Architectural Objects · Living & Dining",
      headline: "Tactile home objects designed to age with calm.",
      subcopy:
        "Hand-finished stoneware, solid oak dining essentials, and woven linens crafted for long-term everyday spaces.",
      cta: "Browse Rooms",
      secondaryCta: "Material Library",
      nav: ["Living", "Dining", "Textiles", "Craft"],
      highlights: [
        { label: "Materials", value: "FSC oak & matte glaze" },
        { label: "Packaging", value: "Damage-free crate transit" },
        { label: "Care Guide", value: "Room dimensions included" },
      ],
      cards: [
        { title: "Fluted Stoneware Carafe", meta: "Dining · Hand-thrown clay", tag: "In stock" },
        { title: "Low Oak Side Table", meta: "Living · Solid white oak", tag: "Made to order" },
        { title: "Washed Linen Throw", meta: "Textiles · Belgian flax", tag: "Bestseller" },
      ],
    },
    info: {
      summary:
        "Design-forward homeware and lifestyle storefront offering sculptural tableware, textiles, and crafted living pieces.",
      challenge:
        "Shoppers browsed multiple categories without clear room-scale dimensions, care instructions, or breakage-protected shipping details.",
      takeaway:
        "Structured navigation by room intent and brought dimension scale and transit guarantees upfront.",
    },
    stackCards: [
      {
        step: "01",
        tag: "Architecture",
        title: "Room-first catalog taxonomy",
        body: "Reorganized fragmented product tags into intuitive room and material pathways to shorten discovery depth.",
      },
      {
        step: "02",
        tag: "Offer",
        title: "Curated pairing & set logic",
        body: "Connected complementary dining and textile pieces cleanly so visitors could build cohesive room sets without guesswork.",
      },
      {
        step: "03",
        tag: "Trust",
        title: "Transit protection & lead times",
        body: "Made fragile-item packaging guarantees and made-to-order dispatch windows visible before cart commitment.",
      },
      {
        step: "04",
        tag: "Performance",
        title: "High-res imagery without lag",
        body: "Audited uncompressed lookbook photography and layout shifts to keep mobile browsing crisp on slower networks.",
      },
    ],
    dataMetrics: [
      { label: "Parameters audited", value: "144", detail: "Full 13-layer matrix" },
      { label: "Catalog pathways", value: "06", detail: "Room & material routing" },
      { label: "Primary audit focus", value: "IA", detail: "Findability & shipping trust" },
      { label: "Delivery window", value: "72h", detail: "Diagnostic report & roadmap" },
    ],
    layers: ["01", "05", "06", "08", "11"],
    ourRole: {
      headline: "Navigation clarity, trust signals & catalog flow.",
      summary:
        "Audited product discovery, information architecture, and image delivery so tactile home pieces convert with the same confidence as an in-store visit.",
      pillars: [
        {
          title: "Taxonomy Simplification",
          detail: "Reduced dead-end filter combinations and clarified collection entry points across desktop and mobile.",
        },
        {
          title: "Shipping & Dimension Proof",
          detail: "Added clear scale specs, material care details, and transit protection messaging on high-ticket pieces.",
        },
        {
          title: "Speed & Visual Stability",
          detail: "Identified image weight bottlenecks and cumulative layout shifts slowing down first-view engagement.",
        },
      ],
    },
  },
  {
    id: "ossaryn",
    index: "03",
    name: "Ossaryn",
    industry: "Nutrition & Wellness",
    segment: "Subscription & DTC",
    logo: "/assets/aistudio/Ossaryn_logo_c9d167fa.png",
    logoSurface: "dark",
    accent: "#7CC46B",
    accentRgb: "124 196 107",
    liveUrl: "https://osaryn.netlify.app/",
    domainLabel: "osaryn.netlify.app",
    layoutVariant: "odd",
    scopeMarquee: [
      "Ingredient Evidence",
      "Subscription Framing",
      "Quiz Routing",
      "Trust Architecture",
      "Retention Path",
    ],
    preview: {
      bg: "#0A2114",
      surface: "#122E1E",
      ink: "#F4F1E6",
      muted: "#A3B5A8",
      accent: "#88B95B",
      accentInk: "#07180E",
      eyebrow: "Daily Formulation · Clinical Botanicals",
      headline: "Foundational nutrition backed by transparent dosing.",
      subcopy:
        "Third-party tested daily greens, adaptogen blends, and mineral complexes with clear sourcing and flexible refills.",
      cta: "Build Daily Routine",
      secondaryCta: "View Lab Reports",
      nav: ["Formulas", "Ingredients", "Testing", "Subscriptions"],
      highlights: [
        { label: "Verification", value: "Batch lab certificates" },
        { label: "Formulation", value: "Zero proprietary blends" },
        { label: "Flexibility", value: "Pause or skip anytime" },
      ],
      cards: [
        { title: "Daily Cellular Greens", meta: "30-day supply · Bioavailable", tag: "Flagship" },
        { title: "Evening Magnesium Complex", meta: "Sleep & recovery · Chelated", tag: "Core" },
        { title: "Electrolyte Hydration Pack", meta: "Daily minerals · Zero sugar", tag: "Bundle" },
      ],
    },
    info: {
      summary:
        "Daily nutrition and wellness brand specializing in clean-label formulations, third-party lab transparency, and recurring replenishment.",
      challenge:
        "Health-conscious visitors struggled to compare formulations and verify clinical dosing without digging through separate FAQ pages.",
      takeaway:
        "Paired every benefit claim with dosing proof, batch testing visibility, and low-friction subscription terms.",
    },
    stackCards: [
      {
        step: "01",
        tag: "Trust",
        title: "Claim-adjacent ingredient proof",
        body: "Placed dosage breakdowns and third-party lab testing badges directly beside headline health outcomes.",
      },
      {
        step: "02",
        tag: "Offer",
        title: "Clear one-time vs. refill value",
        body: "Reframed subscription options with plain-English pause/cancel reassurance instead of default lock-in friction.",
      },
      {
        step: "03",
        tag: "Messaging",
        title: "Outcome-led product comparison",
        body: "Added a fast three-column formula comparison so first-time buyers immediately see where to start.",
      },
      {
        step: "04",
        tag: "Analytics",
        title: "Funnel drop-off instrumentation",
        body: "Mapped event tracking across quiz steps, refill toggle selections, and checkout abandonment points.",
      },
    ],
    dataMetrics: [
      { label: "Parameters audited", value: "144", detail: "Full 13-layer matrix" },
      { label: "Trust checkpoints", value: "08", detail: "Dosing, COA, sourcing, FAQ" },
      { label: "Primary audit focus", value: "Trust", detail: "Claim credibility & refills" },
      { label: "Delivery window", value: "72h", detail: "Diagnostic report & roadmap" },
    ],
    layers: ["03", "04", "07", "08", "12"],
    ourRole: {
      headline: "Evidence-led messaging & subscription conversion.",
      summary:
        "Diagnosed trust bottlenecks across product education, ingredient verification, and refill onboarding to turn skeptical research into confident first orders.",
      pillars: [
        {
          title: "Transparent Proof Placement",
          detail: "Moved lab certificates, active dosages, and sourcing notes into the primary purchase scan path.",
        },
        {
          title: "Subscription Clarity",
          detail: "Clarified savings, delivery cadence, and one-click cancellation terms to reduce recurring-plan hesitation.",
        },
        {
          title: "Measurement Hygiene",
          detail: "Defined clean funnel events from formula comparison to subscription checkout completion.",
        },
      ],
    },
  },
  {
    id: "zorvellae",
    index: "04",
    name: "Zorvellae",
    industry: "Science-Led Skincare",
    segment: "Direct-to-Consumer",
    logo: "/assets/aistudio/ZORVELLAE_skin_care_logo__1__5d68bf3f.png",
    logoSurface: "light",
    accent: "#C8A98E",
    accentRgb: "200 169 142",
    liveUrl: "https://zoreavallae.netlify.app/",
    domainLabel: "zoreavallae.netlify.app",
    layoutVariant: "even",
    scopeMarquee: [
      "Regimen Architecture",
      "Clinical Proof",
      "Skin-Type Routing",
      "PDP Hierarchy",
      "Conversion Clarity",
    ],
    preview: {
      bg: "#FCF9F5",
      surface: "#F2ECE4",
      ink: "#231B15",
      muted: "#6B5D51",
      accent: "#3A2B20",
      accentInk: "#FCF9F5",
      eyebrow: "Dermatologist Formulated · Barrier Science",
      headline: "Targeted skincare calibrated to skin barrier biology.",
      subcopy:
        "Fragrance-free actives with published concentration percentages, patch-test data, and guided AM/PM routine pairing.",
      cta: "Find Your Regimen",
      secondaryCta: "Active Glossary",
      nav: ["Serums", "Barrier Care", "Regimens", "Clinical Data"],
      highlights: [
        { label: "Actives", value: "Published % concentrations" },
        { label: "Compatibility", value: "Sensitive-skin tested" },
        { label: "Guidance", value: "AM / PM layering order" },
      ],
      cards: [
        { title: "Ceramide Repair Serum", meta: "5% Panthenol · Barrier focus", tag: "Step 02" },
        { title: "Peptide Renewal Cream", meta: "Night recovery · Non-comedogenic", tag: "Step 03" },
        { title: "Gentle Enzyme Cleanser", meta: "pH 5.2 balanced · Daily prep", tag: "Step 01" },
      ],
    },
    info: {
      summary:
        "Science-led skincare house built around published active percentages, barrier-safe formulations, and multi-step daily regimens.",
      challenge:
        "Buyers were unsure which serum matched their skin concern or how to layer multiple actives safely together.",
      takeaway:
        "Turned technical formulation data into scannable skin-concern pathways and clear AM/PM routine order.",
    },
    stackCards: [
      {
        step: "01",
        tag: "Positioning",
        title: "Concern-first entry routing",
        body: "Guided visitors immediately by skin barrier concern rather than forcing them to decode chemical INCI names alone.",
      },
      {
        step: "02",
        tag: "Content",
        title: "Scannable clinical proof blocks",
        body: "Paired active concentration callouts with plain-language skin benefits and patch-test tolerances.",
      },
      {
        step: "03",
        tag: "UX",
        title: "Clear AM/PM layering sequence",
        body: "Visualized exact step order on every product page so multi-item regimens felt effortless rather than overwhelming.",
      },
      {
        step: "04",
        tag: "Conversion",
        title: "Routine starter entry offer",
        body: "Structured a low-risk discovery step for first-time buyers before asking for full multi-bottle commitment.",
      },
    ],
    dataMetrics: [
      { label: "Parameters audited", value: "144", detail: "Full 13-layer matrix" },
      { label: "Regimen journeys", value: "04", detail: "Concern-to-routine paths" },
      { label: "Primary audit focus", value: "UX", detail: "Education-to-cart clarity" },
      { label: "Delivery window", value: "72h", detail: "Diagnostic report & roadmap" },
    ],
    layers: ["02", "04", "05", "08", "09"],
    ourRole: {
      headline: "Clinical clarity & guided routine selection.",
      summary:
        "Evaluated how formulation credibility translated into buying confidence, restructuring product comparison and layering education across the funnel.",
      pillars: [
        {
          title: "Plain-Language Science",
          detail: "Balanced clinical authority with fast scannability so shoppers grasp product fit in seconds.",
        },
        {
          title: "Regimen Compatibility",
          detail: "Clarified which actives pair together and where each formula sits inside a morning or evening routine.",
        },
        {
          title: "Lower-Friction Entry",
          detail: "Outlined clearer discovery pathways to increase first-purchase confidence for cautious skincare buyers.",
        },
      ],
    },
  },
  {
    id: "praxoriq",
    index: "05",
    name: "Praxoriq",
    industry: "Productivity Technology",
    segment: "B2B & SaaS",
    logo: "/assets/aistudio/Praxoriq_logo__69626e87.png",
    logoSurface: "dark",
    accent: "#38BDF8",
    accentRgb: "56 189 248",
    liveUrl: "https://praxoriq.netlify.app/",
    domainLabel: "praxoriq.netlify.app",
    layoutVariant: "odd",
    scopeMarquee: [
      "B2B Positioning",
      "Buyer-Role Routing",
      "Demo Qualification",
      "Interactive Proof",
      "Pipeline Economics",
    ],
    preview: {
      bg: "#040812",
      surface: "#0B1528",
      ink: "#F0F6FF",
      muted: "#8BA3C7",
      accent: "#1AA3FF",
      accentInk: "#030B17",
      eyebrow: "Workflow Engine · Operations Teams",
      headline: "Eliminate manual handoffs across every operational queue.",
      subcopy:
        "Unify intake routing, approval workflows, and live SLA telemetry in one workspace built for multi-team execution.",
      cta: "Book Workflow Demo",
      secondaryCta: "See Architecture",
      nav: ["Platform", "Workflows", "Security", "Pricing"],
      highlights: [
        { label: "Deployment", value: "SOC 2 Type II ready" },
        { label: "Integrations", value: "40+ native connectors" },
        { label: "Onboarding", value: "Live in under 14 days" },
      ],
      cards: [
        { title: "Automated Intake Triage", meta: "Routing · Rule-based queues", tag: "Core module" },
        { title: "SLA Breach Radar", meta: "Telemetry · Real-time alerts", tag: "Operations" },
        { title: "Executive Yield View", meta: "Reporting · Cycle latency", tag: "Leadership" },
      ],
    },
    info: {
      summary:
        "Productivity technology platform helping operations leaders automate recurring intake, cross-team approvals, and SLA tracking.",
      challenge:
        "Technical feature lists spoke to engineers while economic buyers needed clear workflow ROI, security proof, and role-specific demos.",
      takeaway:
        "Separated operator and executive narratives and tightened demo qualification so sales focuses on ready accounts.",
    },
    stackCards: [
      {
        step: "01",
        tag: "Positioning",
        title: "Five-second category clarity",
        body: "Shifted homepage messaging from abstract productivity claims to the concrete operational bottlenecks eliminated.",
      },
      {
        step: "02",
        tag: "Qualification",
        title: "Intent-matched CTA hierarchy",
        body: "Split self-guided product tour visitors from enterprise demo buyers to protect sales team qualification quality.",
      },
      {
        step: "03",
        tag: "Trust",
        title: "Enterprise security upfront",
        body: "Surfaced compliance posture, integration coverage, and onboarding timelines ahead of the demo form.",
      },
      {
        step: "04",
        tag: "Revenue",
        title: "Pipeline attribution alignment",
        body: "Connected form intent signals with CRM routing so high-fit accounts receive immediate tailored follow-up.",
      },
    ],
    dataMetrics: [
      { label: "Parameters audited", value: "144", detail: "Full 13-layer matrix" },
      { label: "Buyer personas", value: "03", detail: "Ops, IT security, executive" },
      { label: "Primary audit focus", value: "B2B", detail: "Demo fit & positioning" },
      { label: "Delivery window", value: "72h", detail: "Diagnostic report & roadmap" },
    ],
    layers: ["01", "02", "07", "12", "13"],
    ourRole: {
      headline: "B2B positioning, demo qualification & revenue alignment.",
      summary:
        "Audited the full acquisition funnel across landing pages, product architecture explainers, and demo booking to sharpen pipeline quality.",
      pillars: [
        {
          title: "Buying-Committee Fit",
          detail: "Structured distinct proof tracks for operations leads, security reviewers, and executive sponsors.",
        },
        {
          title: "Conversion Path Hygiene",
          detail: "Removed redundant multi-page loops between feature discovery and booking a scoped workflow walkthrough.",
        },
        {
          title: "Commercial Telemetry",
          detail: "Aligned form fields and attribution events with downstream pipeline velocity rather than raw form volume.",
        },
      ],
    },
  },
];

// TSM Nexus — Client Portal Accounts, Performance Telemetry & Scope of Work Data

export const CLIENT_SESSION_KEY = "tsm_client_session_v1";
export const CLIENT_SOW_STATE_KEY = "tsm_client_sow_overrides_v1";

export const CLIENT_ACCOUNTS = [
  {
    id: "brinovelle",
    email: "elena@brinovelle.com",
    password: "Brino#2026",
    contactName: "Elena Vance",
    contactRole: "Head of Digital Commerce",
    company: "Brinovelle",
    industry: "Apparel & Lifestyle · DTC",
    website: "https://brinovelle.ai.studio/",
    domain: "brinovelle.ai.studio",
    logo: "/assets/aistudio/BRINOVELLE_83626670.png",
    logoSurface: "dark",
    accent: "#12D2FF",
    plan: "Full Diagnostic & Fix Sprint",
    sprintLabel: "Sprint Week 4 of 6",
    lastAuditSync: "Updated today · 09:40 UTC",
    leadAnalyst: "Monish Prakash",
    kpis: {
      "7D": [
        {
          id: "cvr",
          label: "Conversion Rate",
          value: "3.42%",
          baseline: "2.38%",
          delta: "+1.04 pts",
          trend: "up",
          detail: "Post-PDP fit matrix rollout",
        },
        {
          id: "rev",
          label: "Recovered Revenue",
          value: "$48,600",
          baseline: "Baseline $0",
          delta: "+31.4%",
          trend: "up",
          detail: "Incremental 7-day cart capture",
        },
        {
          id: "lcp",
          label: "Mobile LCP Speed",
          value: "1.64s",
          baseline: "3.18s",
          delta: "-1.54s",
          trend: "up",
          detail: "Core Web Vitals passing",
        },
        {
          id: "checkout",
          label: "Checkout Completion",
          value: "68.5%",
          baseline: "52.1%",
          delta: "+16.4 pts",
          trend: "up",
          detail: "Cart drawer duty & return clarity",
        },
      ],
      "30D": [
        {
          id: "cvr",
          label: "Conversion Rate",
          value: "3.18%",
          baseline: "2.38%",
          delta: "+0.80 pts",
          trend: "up",
          detail: "30-day rolling storefront average",
        },
        {
          id: "rev",
          label: "Recovered Revenue",
          value: "$184,200",
          baseline: "Baseline $0",
          delta: "+28.9%",
          trend: "up",
          detail: "Attributed to resolved leak fixes",
        },
        {
          id: "lcp",
          label: "Mobile LCP Speed",
          value: "1.78s",
          baseline: "3.18s",
          delta: "-1.40s",
          trend: "up",
          detail: "Hero lookbook WebP optimization",
        },
        {
          id: "checkout",
          label: "Checkout Completion",
          value: "65.2%",
          baseline: "52.1%",
          delta: "+13.1 pts",
          trend: "up",
          detail: "Reduced surprise-fee drop-offs",
        },
      ],
      "90D": [
        {
          id: "cvr",
          label: "Conversion Rate",
          value: "2.94%",
          baseline: "2.38%",
          delta: "+0.56 pts",
          trend: "up",
          detail: "Full engagement trajectory",
        },
        {
          id: "rev",
          label: "Recovered Revenue",
          value: "$412,800",
          baseline: "Baseline $0",
          delta: "+24.2%",
          trend: "up",
          detail: "Cumulative funnel recovery",
        },
        {
          id: "lcp",
          label: "Mobile LCP Speed",
          value: "1.95s",
          baseline: "3.18s",
          delta: "-1.23s",
          trend: "up",
          detail: "From 3.18s pre-audit baseline",
        },
        {
          id: "checkout",
          label: "Checkout Completion",
          value: "61.8%",
          baseline: "52.1%",
          delta: "+9.7 pts",
          trend: "up",
          detail: "Steady lift across mobile & desktop",
        },
      ],
    },
    series: {
      "7D": [
        { label: "Dec 08", cvr: 2.92, baselineCvr: 2.38, revenue: 5800, checkout: 63.2, lcp: 1.82 },
        { label: "Dec 09", cvr: 3.04, baselineCvr: 2.38, revenue: 6240, checkout: 64.8, lcp: 1.76 },
        { label: "Dec 10", cvr: 3.15, baselineCvr: 2.38, revenue: 6780, checkout: 66.1, lcp: 1.72 },
        { label: "Dec 11", cvr: 3.22, baselineCvr: 2.38, revenue: 6950, checkout: 66.9, lcp: 1.69 },
        { label: "Dec 12", cvr: 3.35, baselineCvr: 2.38, revenue: 7420, checkout: 67.8, lcp: 1.66 },
        { label: "Dec 13", cvr: 3.41, baselineCvr: 2.38, revenue: 7610, checkout: 68.1, lcp: 1.65 },
        { label: "Dec 14", cvr: 3.48, baselineCvr: 2.38, revenue: 7800, checkout: 68.8, lcp: 1.62 },
      ],
      "30D": [
        { label: "Wk 1", cvr: 2.46, baselineCvr: 2.38, revenue: 28400, checkout: 54.0, lcp: 2.86 },
        { label: "Wk 2", cvr: 2.74, baselineCvr: 2.38, revenue: 39200, checkout: 59.4, lcp: 2.24 },
        { label: "Wk 3", cvr: 3.08, baselineCvr: 2.38, revenue: 52100, checkout: 64.1, lcp: 1.84 },
        { label: "Wk 4", cvr: 3.38, baselineCvr: 2.38, revenue: 64500, checkout: 68.2, lcp: 1.64 },
      ],
      "90D": [
        { label: "Oct", cvr: 2.41, baselineCvr: 2.38, revenue: 88400, checkout: 53.2, lcp: 3.04 },
        { label: "Nov", cvr: 2.89, baselineCvr: 2.38, revenue: 140200, checkout: 61.5, lcp: 2.12 },
        { label: "Dec", cvr: 3.36, baselineCvr: 2.38, revenue: 184200, checkout: 67.9, lcp: 1.66 },
      ],
    },
    funnelStages: [
      { stage: "Landing Entry", baseline: 100, current: 100, note: "Matched ad & editorial framing" },
      { stage: "Collection Browse", baseline: 61, current: 74, note: "+13 pts from category framing" },
      { stage: "Product Detail View", baseline: 34, current: 46, note: "Clear garment filter chips" },
      { stage: "Add to Bag", baseline: 9.2, current: 13.8, note: "Inline GSM & fit matrix" },
      { stage: "Checkout Complete", baseline: 2.38, current: 3.42, note: "Upfront duty & 30-day returns" },
    ],
    deviceSplit: [
      { device: "Mobile (68% traffic)", beforeCvr: "1.92%", afterCvr: "2.98%", lift: "+55.2%" },
      { device: "Desktop (32% traffic)", beforeCvr: "3.36%", afterCvr: "4.35%", lift: "+29.5%" },
    ],
    pageTelemetry: [
      { path: "/collections/outerwear", sessions: "18,420", bounce: "31.4%", cvr: "4.12%", status: "Improved" },
      { path: "/products/wool-overcoat", sessions: "11,280", bounce: "24.8%", cvr: "5.24%", status: "Improved" },
      { path: "/cart", sessions: "4,960", bounce: "19.2%", cvr: "68.5%", status: "Improved" },
      { path: "/journal/autumn-edit", sessions: "6,140", bounce: "49.1%", cvr: "1.45%", status: "Monitoring" },
    ],
    scopeOfWork: [
      {
        id: "br-sow-1",
        title: "144-Parameter Commercial Diagnostic Baseline",
        layer: "01 · Business Context",
        phase: "Phase 1 · Audit",
        owner: "Monish Prakash",
        status: "Completed",
        dueDate: "Nov 18, 2026",
        impact: "Mapped 5 primary revenue leak clusters across PDP, sizing, and mobile cart.",
        deliverableNote: "Full annotated teardown + revenue impact prioritization matrix delivered.",
        comments: [
          {
            author: "Monish Prakash",
            time: "Nov 18",
            text: "Baseline diagnostic locked. Sizing uncertainty on outerwear PDPs accounts for 38% of drop-off.",
          },
        ],
      },
      {
        id: "br-sow-2",
        title: "Above-the-Fold Category & Capsule Framing",
        layer: "02 · Positioning",
        phase: "Phase 2 · Core UX",
        owner: "TSM UX Studio",
        status: "Completed",
        dueDate: "Nov 25, 2026",
        impact: "+13% click-through from homepage hero into core outerwear collections.",
        deliverableNote: "Replaced abstract lookbook opener with direct garment positioning and quick collection routes.",
        comments: [],
      },
      {
        id: "br-sow-3",
        title: "Inline Fit Matrix & Italian Wool GSM Proof Module",
        layer: "05 · UX",
        phase: "Phase 2 · Core UX",
        owner: "TSM UX Studio",
        status: "Completed",
        dueDate: "Dec 02, 2026",
        impact: "Add-to-bag rate on outerwear lifted from 9.2% to 13.8% within 10 days.",
        deliverableNote: "Added model measurements, garment drape notes, and interactive size guidance beside size buttons.",
        comments: [],
      },
      {
        id: "br-sow-4",
        title: "Cart Drawer Shipping Thresholds & 30-Day Return Guarantee",
        layer: "07 · Conversion",
        phase: "Phase 2 · Core UX",
        owner: "TSM Engineering",
        status: "Completed",
        dueDate: "Dec 06, 2026",
        impact: "Checkout completion improved +16.4 percentage points.",
        deliverableNote: "Consolidated express dispatch cutoffs, duties, and complimentary return reassurance before checkout.",
        comments: [],
      },
      {
        id: "br-sow-5",
        title: "Sticky Mobile Thumb-Zone Variant & Bag Bar",
        layer: "10 · Mobile Experience",
        phase: "Phase 3 · Optimization",
        owner: "TSM Engineering",
        status: "In Review",
        dueDate: "Dec 15, 2026",
        impact: "Target +0.4 pts additional mobile PDP conversion lift.",
        deliverableNote: "Ready on staging URL for Elena's sign-off before production rollout.",
        comments: [
          {
            author: "TSM Engineering",
            time: "Yesterday",
            text: "Staging build deployed. Please verify iOS Safari bottom safe-area spacing and approve.",
          },
        ],
      },
      {
        id: "br-sow-6",
        title: "Lookbook Hero WebP & Preload Performance Pass",
        layer: "11 · Performance",
        phase: "Phase 3 · Optimization",
        owner: "TSM Engineering",
        status: "Completed",
        dueDate: "Dec 09, 2026",
        impact: "Mobile LCP cut from 3.18s down to 1.64s.",
        deliverableNote: "Converted 14 uncompressed lookbook assets, preloaded hero image, eliminated CLS.",
        comments: [],
      },
      {
        id: "br-sow-7",
        title: "GA4 Funnel Drop-off & Variant Selection Telemetry",
        layer: "12 · Analytics",
        phase: "Phase 3 · Optimization",
        owner: "Monish Prakash",
        status: "In Progress",
        dueDate: "Dec 18, 2026",
        impact: "Clean attribution for size-guide opens vs. add-to-bag completion.",
        deliverableNote: "Event schema configured; validating server-side checkout purchase deduplication.",
        comments: [],
      },
      {
        id: "br-sow-8",
        title: "Post-Purchase Care Guide & Repeat Capsule Retention Flow",
        layer: "13 · Revenue",
        phase: "Phase 4 · Scale",
        owner: "TSM Strategy",
        status: "Scheduled",
        dueDate: "Dec 24, 2026",
        impact: "Designed to lift 60-day repeat purchase rate on knitwear and layering.",
        deliverableNote: "Scheduled to kick off immediately following Sprint Week 5 telemetry review.",
        comments: [],
      },
    ],
    layerAudit: {
      "01": { status: "Resolved", score: "11/11", note: "Unit economics and AOV tiers mapped to funnel." },
      "02": { status: "Resolved", score: "12/12", note: "Category framing live across landing hero." },
      "03": { status: "Resolved", score: "10/11", note: "Complimentary 30-day returns integrated." },
      "04": { status: "Monitored", score: "10/11", note: "Journal editorial copy aligned with product proof." },
      "05": { status: "Resolved", score: "12/12", note: "Inline fit matrix and GSM specs shipped." },
      "06": { status: "Monitored", score: "9/10", note: "Collection taxonomy streamlined to 4 roots." },
      "07": { status: "Resolved", score: "11/11", note: "Cart drawer duties and dispatch clarity live." },
      "08": { status: "Resolved", score: "11/12", note: "Verified textile provenance surfaced on PDPs." },
      "09": { status: "Monitored", score: "9/10", note: "Visual hierarchy clean; mobile typography tightened." },
      "10": { status: "In Progress", score: "9/11", note: "Sticky mobile bag bar awaiting final approval." },
      "11": { status: "Resolved", score: "11/11", note: "Mobile LCP reduced from 3.18s to 1.64s." },
      "12": { status: "In Progress", score: "8/11", note: "GA4 size-guide & checkout event QA underway." },
      "13": { status: "Priority", score: "7/11", note: "Repeat capsule retention flow scheduled Week 6." },
    },
    reports: [
      {
        id: "rep-br-1",
        title: "144-Parameter Full Diagnostic Teardown",
        date: "Nov 18, 2026",
        type: "Diagnostic PDF Brief",
        summary: "Complete baseline audit across all 13 TSM Nexus layers with prioritized leak scorecard.",
      },
      {
        id: "rep-br-2",
        title: "Sprint Week 4 Commercial Performance Summary",
        date: "Dec 12, 2026",
        type: "Telemetry Report",
        summary: "Before/after conversion lift, mobile LCP reduction, and checkout recovery attribution.",
      },
    ],
  },
  {
    id: "kestorae",
    email: "marcus@kestorae.com",
    password: "Kesto#2026",
    contactName: "Marcus Lindholm",
    contactRole: "Founder & Creative Director",
    company: "Kestorae",
    industry: "Home & Lifestyle · DTC",
    website: "https://kestorae-985584126390.asia-east1.run.app/",
    domain: "kestorae.run.app",
    logo: "/assets/aistudio/KESTORAE_f8485794.png",
    logoSurface: "light",
    accent: "#3BE0A4",
    plan: "Founding Cohort · Full Cycle",
    sprintLabel: "Sprint Week 6 of 8",
    lastAuditSync: "Updated today · 08:15 UTC",
    leadAnalyst: "Monish Prakash",
    kpis: {
      "7D": [
        { id: "cvr", label: "Conversion Rate", value: "2.86%", baseline: "1.94%", delta: "+0.92 pts", trend: "up", detail: "Room-first catalog taxonomy live" },
        { id: "rev", label: "Recovered Revenue", value: "$39,400", baseline: "Baseline $0", delta: "+34.2%", trend: "up", detail: "Higher AOV via dining room sets" },
        { id: "lcp", label: "Mobile LCP Speed", value: "1.52s", baseline: "3.45s", delta: "-1.93s", trend: "up", detail: "Responsive srcset photography" },
        { id: "checkout", label: "Checkout Completion", value: "71.2%", baseline: "56.8%", delta: "+14.4 pts", trend: "up", detail: "Fragile crate transit guarantee" },
      ],
      "30D": [
        { id: "cvr", label: "Conversion Rate", value: "2.71%", baseline: "1.94%", delta: "+0.77 pts", trend: "up", detail: "30-day catalog performance" },
        { id: "rev", label: "Recovered Revenue", value: "$149,800", baseline: "Baseline $0", delta: "+30.6%", trend: "up", detail: "Direct room-set pairing impact" },
        { id: "lcp", label: "Mobile LCP Speed", value: "1.61s", baseline: "3.45s", delta: "-1.84s", trend: "up", detail: "Zero layout shift across galleries" },
        { id: "checkout", label: "Checkout Completion", value: "69.4%", baseline: "56.8%", delta: "+12.6 pts", trend: "up", detail: "Upfront lead times on oak pieces" },
      ],
      "90D": [
        { id: "cvr", label: "Conversion Rate", value: "2.48%", baseline: "1.94%", delta: "+0.54 pts", trend: "up", detail: "Cohort cycle progress" },
        { id: "rev", label: "Recovered Revenue", value: "$328,500", baseline: "Baseline $0", delta: "+26.1%", trend: "up", detail: "Cumulative recovery" },
        { id: "lcp", label: "Mobile LCP Speed", value: "1.88s", baseline: "3.45s", delta: "-1.57s", trend: "up", detail: "Improved from 3.45s baseline" },
        { id: "checkout", label: "Checkout Completion", value: "65.1%", baseline: "56.8%", delta: "+8.3 pts", trend: "up", detail: "Consistent lift on high-ticket orders" },
      ],
    },
    series: {
      "7D": [
        { label: "Dec 08", cvr: 2.54, baselineCvr: 1.94, revenue: 4900, checkout: 68.1, lcp: 1.62 },
        { label: "Dec 09", cvr: 2.61, baselineCvr: 1.94, revenue: 5180, checkout: 69.0, lcp: 1.59 },
        { label: "Dec 10", cvr: 2.72, baselineCvr: 1.94, revenue: 5490, checkout: 69.8, lcp: 1.56 },
        { label: "Dec 11", cvr: 2.76, baselineCvr: 1.94, revenue: 5620, checkout: 70.4, lcp: 1.55 },
        { label: "Dec 12", cvr: 2.84, baselineCvr: 1.94, revenue: 5910, checkout: 70.9, lcp: 1.54 },
        { label: "Dec 13", cvr: 2.88, baselineCvr: 1.94, revenue: 6050, checkout: 71.1, lcp: 1.53 },
        { label: "Dec 14", cvr: 2.91, baselineCvr: 1.94, revenue: 6250, checkout: 71.5, lcp: 1.51 },
      ],
      "30D": [
        { label: "Wk 1", cvr: 2.12, baselineCvr: 1.94, revenue: 24100, checkout: 60.4, lcp: 2.62 },
        { label: "Wk 2", cvr: 2.41, baselineCvr: 1.94, revenue: 34800, checkout: 65.2, lcp: 2.01 },
        { label: "Wk 3", cvr: 2.68, baselineCvr: 1.94, revenue: 43200, checkout: 68.9, lcp: 1.68 },
        { label: "Wk 4", cvr: 2.86, baselineCvr: 1.94, revenue: 47700, checkout: 71.2, lcp: 1.52 },
      ],
      "90D": [
        { label: "Oct", cvr: 1.99, baselineCvr: 1.94, revenue: 69200, checkout: 57.4, lcp: 3.31 },
        { label: "Nov", cvr: 2.46, baselineCvr: 1.94, revenue: 109500, checkout: 65.8, lcp: 2.05 },
        { label: "Dec", cvr: 2.82, baselineCvr: 1.94, revenue: 149800, checkout: 70.9, lcp: 1.54 },
      ],
    },
    funnelStages: [
      { stage: "Landing Entry", baseline: 100, current: 100, note: "Calm architectural framing" },
      { stage: "Room Navigation", baseline: 54, current: 71, note: "+17 pts room-intent menu" },
      { stage: "Product Detail View", baseline: 31, current: 44, note: "Zero-dead-end filters" },
      { stage: "Add to Cart", baseline: 7.4, current: 11.2, note: "Scale specs & room pairings" },
      { stage: "Order Completed", baseline: 1.94, current: 2.86, note: "Damage-free crate promise" },
    ],
    deviceSplit: [
      { device: "Mobile (62% traffic)", beforeCvr: "1.58%", afterCvr: "2.44%", lift: "+54.4%" },
      { device: "Desktop (38% traffic)", beforeCvr: "2.52%", afterCvr: "3.54%", lift: "+40.5%" },
    ],
    pageTelemetry: [
      { path: "/rooms/dining", sessions: "14,210", bounce: "27.2%", cvr: "3.41%", status: "Improved" },
      { path: "/objects/fluted-carafe", sessions: "8,940", bounce: "22.6%", cvr: "4.82%", status: "Improved" },
      { path: "/objects/low-oak-table", sessions: "5,320", bounce: "29.4%", cvr: "2.18%", status: "Improved" },
      { path: "/materials-library", sessions: "4,110", bounce: "35.8%", cvr: "1.92%", status: "Monitoring" },
    ],
    scopeOfWork: [
      {
        id: "ks-sow-1",
        title: "Room-First Information Architecture & Filter Rebuild",
        layer: "06 · Information Architecture",
        phase: "Phase 1 · Architecture",
        owner: "TSM UX Studio",
        status: "Completed",
        dueDate: "Nov 14, 2026",
        impact: "Room navigation engagement jumped +17 percentage points.",
        deliverableNote: "Reorganized 42 fragmented tags into Living, Dining, Textiles, and Craft pathways.",
        comments: [],
      },
      {
        id: "ks-sow-2",
        title: "Dimension Scale Specs & Care Guide Drawer",
        layer: "05 · UX",
        phase: "Phase 2 · PDP Proof",
        owner: "TSM UX Studio",
        status: "Completed",
        dueDate: "Nov 24, 2026",
        impact: "Reduced pre-purchase sizing enquiries by 41%.",
        deliverableNote: "Added metric/imperial scale cards and FSC oak care details on every furniture PDP.",
        comments: [],
      },
      {
        id: "ks-sow-3",
        title: "Fragile Crate Transit Protection & Lead-Time Badge",
        layer: "08 · Trust",
        phase: "Phase 2 · PDP Proof",
        owner: "TSM Engineering",
        status: "Completed",
        dueDate: "Dec 01, 2026",
        impact: "Checkout completion lifted +14.4 percentage points on fragile stoneware.",
        deliverableNote: "Surfaced damage-free transit guarantee and exact dispatch window next to Add to Bag.",
        comments: [],
      },
      {
        id: "ks-sow-4",
        title: "Curated Room-Set Pairing Module",
        layer: "03 · Offer",
        phase: "Phase 3 · AOV Lift",
        owner: "TSM Engineering",
        status: "In Review",
        dueDate: "Dec 16, 2026",
        impact: "Early tests show +18% average order value on dining sets.",
        deliverableNote: "Ready for Marcus to inspect pairing copy and stoneware bundle pricing.",
        comments: [],
      },
      {
        id: "ks-sow-5",
        title: "Gallery Image Weight & CLS Remediation",
        layer: "11 · Performance",
        phase: "Phase 3 · Optimization",
        owner: "TSM Engineering",
        status: "Completed",
        dueDate: "Dec 07, 2026",
        impact: "Mobile LCP cut from 3.45s to 1.52s.",
        deliverableNote: "Responsive AVIF/WebP pipeline + explicit image dimensions across catalog.",
        comments: [],
      },
      {
        id: "ks-sow-6",
        title: "Trade & Interior Designer Portal Funnel",
        layer: "13 · Revenue",
        phase: "Phase 4 · Scale",
        owner: "TSM Strategy",
        status: "Scheduled",
        dueDate: "Dec 28, 2026",
        impact: "Dedicated B2B specification request flow for architectural studios.",
        deliverableNote: "Wireframes queued after room-set bundle sign-off.",
        comments: [],
      },
    ],
    layerAudit: {
      "01": { status: "Resolved", score: "11/11", note: "AOV & shipping margin mechanics modeled." },
      "02": { status: "Resolved", score: "11/12", note: "Architectural homeware positioning clarified." },
      "03": { status: "In Progress", score: "9/11", note: "Curated room-set bundles awaiting sign-off." },
      "04": { status: "Resolved", score: "11/11", note: "Material provenance copy finalized." },
      "05": { status: "Resolved", score: "12/12", note: "Dimension & care specs live on all PDPs." },
      "06": { status: "Resolved", score: "10/10", note: "Room-first catalog taxonomy deployed." },
      "07": { status: "Resolved", score: "10/11", note: "Single-page checkout friction cleared." },
      "08": { status: "Resolved", score: "12/12", note: "Crate transit protection live before cart." },
      "09": { status: "Monitored", score: "10/10", note: "Editorial restraint preserved across breakpoints." },
      "10": { status: "Resolved", score: "11/11", note: "Mobile room filter sheet verified." },
      "11": { status: "Resolved", score: "11/11", note: "Mobile LCP at 1.52s, zero CLS." },
      "12": { status: "Monitored", score: "10/11", note: "Set-pairing attribution events live." },
      "13": { status: "Priority", score: "8/11", note: "Trade designer inquiry funnel scheduled." },
    },
    reports: [
      {
        id: "rep-ks-1",
        title: "Kestorae Information Architecture & Leak Audit",
        date: "Nov 10, 2026",
        type: "Diagnostic PDF Brief",
        summary: "Taxonomy restructuring map and fragile-goods checkout trust analysis.",
      },
      {
        id: "rep-ks-2",
        title: "Sprint Week 6 Performance & Speed Benchmark",
        date: "Dec 11, 2026",
        type: "Telemetry Report",
        summary: "Mobile LCP 1.52s verification and room-set conversion metrics.",
      },
    ],
  },
  {
    id: "praxoriq",
    email: "devon@praxoriq.com",
    password: "Praxo#2026",
    contactName: "Devon Hart",
    contactRole: "VP of Growth & Product",
    company: "Praxoriq",
    industry: "Productivity Technology · B2B & Hardware",
    website: "https://praxoriq.netlify.app/",
    domain: "praxoriq.netlify.app",
    logo: "/assets/aistudio/Praxoriq_logo__69626e87.png",
    logoSurface: "dark",
    accent: "#38BDF8",
    plan: "B2B Funnel & Revenue Sprint",
    sprintLabel: "Sprint Week 3 of 6",
    lastAuditSync: "Updated today · 10:05 UTC",
    leadAnalyst: "Monish Prakash",
    kpis: {
      "7D": [
        { id: "cvr", label: "Qualified Demo Rate", value: "4.18%", baseline: "2.65%", delta: "+1.53 pts", trend: "up", detail: "Intent-split CTA hierarchy" },
        { id: "rev", label: "Pipeline Influenced", value: "$126,000", baseline: "Baseline $0", delta: "+38.5%", trend: "up", detail: "Qualified enterprise & studio leads" },
        { id: "lcp", label: "Desktop LCP Speed", value: "1.18s", baseline: "2.64s", delta: "-1.46s", trend: "up", detail: "Zero-blocking hero render" },
        { id: "checkout", label: "Form Completion", value: "58.4%", baseline: "39.0%", delta: "+19.4 pts", trend: "up", detail: "Trimmed qualification steps" },
      ],
      "30D": [
        { id: "cvr", label: "Qualified Demo Rate", value: "3.84%", baseline: "2.65%", delta: "+1.19 pts", trend: "up", detail: "30-day rolling B2B intake" },
        { id: "rev", label: "Pipeline Influenced", value: "$448,000", baseline: "Baseline $0", delta: "+33.2%", trend: "up", detail: "Higher fit accounts reaching sales" },
        { id: "lcp", label: "Desktop LCP Speed", value: "1.26s", baseline: "2.64s", delta: "-1.38s", trend: "up", detail: "Optimized interactive embeds" },
        { id: "checkout", label: "Form Completion", value: "54.8%", baseline: "39.0%", delta: "+15.8 pts", trend: "up", detail: "Security proof placed ahead of form" },
      ],
      "90D": [
        { id: "cvr", label: "Qualified Demo Rate", value: "3.42%", baseline: "2.65%", delta: "+0.77 pts", trend: "up", detail: "90-day funnel lift" },
        { id: "rev", label: "Pipeline Influenced", value: "$920,000", baseline: "Baseline $0", delta: "+27.8%", trend: "up", detail: "Cumulative pipeline lift" },
        { id: "lcp", label: "Desktop LCP Speed", value: "1.48s", baseline: "2.64s", delta: "-1.16s", trend: "up", detail: "Improved from 2.64s baseline" },
        { id: "checkout", label: "Form Completion", value: "51.2%", baseline: "39.0%", delta: "+12.2 pts", trend: "up", detail: "Consistent form lift" },
      ],
    },
    series: {
      "7D": [
        { label: "Dec 08", cvr: 3.62, baselineCvr: 2.65, revenue: 15200, checkout: 53.4, lcp: 1.29 },
        { label: "Dec 09", cvr: 3.78, baselineCvr: 2.65, revenue: 16800, checkout: 54.8, lcp: 1.25 },
        { label: "Dec 10", cvr: 3.91, baselineCvr: 2.65, revenue: 17900, checkout: 56.1, lcp: 1.23 },
        { label: "Dec 11", cvr: 4.04, baselineCvr: 2.65, revenue: 18400, checkout: 57.0, lcp: 1.21 },
        { label: "Dec 12", cvr: 4.11, baselineCvr: 2.65, revenue: 18900, checkout: 57.6, lcp: 1.19 },
        { label: "Dec 13", cvr: 4.16, baselineCvr: 2.65, revenue: 19200, checkout: 58.1, lcp: 1.18 },
        { label: "Dec 14", cvr: 4.24, baselineCvr: 2.65, revenue: 19600, checkout: 58.9, lcp: 1.17 },
      ],
      "30D": [
        { label: "Wk 1", cvr: 2.84, baselineCvr: 2.65, revenue: 78000, checkout: 43.2, lcp: 2.18 },
        { label: "Wk 2", cvr: 3.38, baselineCvr: 2.65, revenue: 108000, checkout: 50.1, lcp: 1.56 },
        { label: "Wk 3", cvr: 3.89, baselineCvr: 2.65, revenue: 136000, checkout: 55.6, lcp: 1.28 },
        { label: "Wk 4", cvr: 4.18, baselineCvr: 2.65, revenue: 126000, checkout: 58.4, lcp: 1.18 },
      ],
      "90D": [
        { label: "Oct", cvr: 2.71, baselineCvr: 2.65, revenue: 184000, checkout: 40.4, lcp: 2.54 },
        { label: "Nov", cvr: 3.44, baselineCvr: 2.65, revenue: 288000, checkout: 50.8, lcp: 1.62 },
        { label: "Dec", cvr: 4.12, baselineCvr: 2.65, revenue: 448000, checkout: 58.1, lcp: 1.19 },
      ],
    },
    funnelStages: [
      { stage: "Landing Impression", baseline: 100, current: 100, note: "5-second value framing" },
      { stage: "Ecosystem Explore", baseline: 48, current: 66, note: "+18 pts role-based entry" },
      { stage: "Specs & Security", baseline: 22, current: 35, note: "Upfront compliance proof" },
      { stage: "Booking / Cart Start", baseline: 6.8, current: 10.4, note: "Split tour vs. enterprise CTA" },
      { stage: "Qualified Submission", baseline: 2.65, current: 4.18, note: "+57% pipeline efficiency" },
    ],
    deviceSplit: [
      { device: "Desktop (71% traffic)", beforeCvr: "3.14%", afterCvr: "4.82%", lift: "+53.5%" },
      { device: "Mobile (29% traffic)", beforeCvr: "1.45%", afterCvr: "2.61%", lift: "+80.0%" },
    ],
    pageTelemetry: [
      { path: "/", sessions: "24,800", bounce: "28.9%", cvr: "4.18%", status: "Improved" },
      { path: "/ecosystem/soundstage-one", sessions: "9,410", bounce: "21.4%", cvr: "5.04%", status: "Improved" },
      { path: "/security-architecture", sessions: "3,890", bounce: "18.7%", cvr: "6.12%", status: "Improved" },
      { path: "/pricing", sessions: "7,240", bounce: "34.2%", cvr: "3.65%", status: "Monitoring" },
    ],
    scopeOfWork: [
      {
        id: "px-sow-1",
        title: "Five-Second Positioning & Hero Value Architecture",
        layer: "02 · Positioning",
        phase: "Phase 1 · Messaging",
        owner: "Monish Prakash",
        status: "Completed",
        dueDate: "Nov 22, 2026",
        impact: "Hero-to-ecosystem engagement lifted +18 percentage points.",
        deliverableNote: "Reframed homepage headline around concrete workspace performance outcomes.",
        comments: [],
      },
      {
        id: "px-sow-2",
        title: "Intent-Matched CTA Split (Self-Guided vs. Enterprise)",
        layer: "07 · Conversion",
        phase: "Phase 2 · Qualification",
        owner: "TSM UX Studio",
        status: "Completed",
        dueDate: "Dec 03, 2026",
        impact: "Qualified demo conversion rose from 2.65% to 4.18%.",
        deliverableNote: "Separated product exploration from high-intent enterprise scoping calls.",
        comments: [],
      },
      {
        id: "px-sow-3",
        title: "Security & Onboarding Posture Block Above Form",
        layer: "08 · Trust",
        phase: "Phase 2 · Qualification",
        owner: "TSM Engineering",
        status: "In Review",
        dueDate: "Dec 15, 2026",
        impact: "Form completion up +19.4 pts in staged rollout.",
        deliverableNote: "SOC 2 Type II summary and 14-day deployment SLA card ready for Devon's review.",
        comments: [],
      },
      {
        id: "px-sow-4",
        title: "CRM Intent Routing & Pipeline Attribution Events",
        layer: "12 · Analytics",
        phase: "Phase 3 · Telemetry",
        owner: "TSM Engineering",
        status: "In Progress",
        dueDate: "Dec 19, 2026",
        impact: "Connects landing page persona clicks directly to sales queue velocity.",
        deliverableNote: "Mapping webhook payloads for HubSpot deal stage attribution.",
        comments: [],
      },
      {
        id: "px-sow-5",
        title: "Executive ROI Calculator & Team Pricing Matrix",
        layer: "13 · Revenue",
        phase: "Phase 4 · Scale",
        owner: "TSM Strategy",
        status: "Scheduled",
        dueDate: "Dec 29, 2026",
        impact: "Gives economic buyers an instant business case before demo calls.",
        deliverableNote: "Scoping starts Week 5.",
        comments: [],
      },
    ],
    layerAudit: {
      "01": { status: "Resolved", score: "11/11", note: "B2B buying committee roles documented." },
      "02": { status: "Resolved", score: "12/12", note: "Homepage value framing deployed." },
      "03": { status: "Monitored", score: "10/11", note: "Team tier structure reviewed." },
      "04": { status: "Resolved", score: "11/11", note: "Operator vs. executive copy separated." },
      "05": { status: "Resolved", score: "11/12", note: "Product spec walkthrough streamlined." },
      "06": { status: "Monitored", score: "9/10", note: "Top navigation reduced to 4 destinations." },
      "07": { status: "Resolved", score: "11/11", note: "Intent-matched CTAs & short form live." },
      "08": { status: "In Progress", score: "10/12", note: "Enterprise security block in client review." },
      "09": { status: "Resolved", score: "10/10", note: "Dark hardware precision styling unified." },
      "10": { status: "Monitored", score: "9/11", note: "Mobile spec comparison drawer verified." },
      "11": { status: "Resolved", score: "11/11", note: "Desktop LCP down to 1.18s." },
      "12": { status: "In Progress", score: "8/11", note: "CRM pipeline attribution in integration." },
      "13": { status: "Priority", score: "7/11", note: "Executive ROI calculator queued Week 5." },
    },
    reports: [
      {
        id: "rep-px-1",
        title: "Praxoriq B2B Funnel & Qualification Diagnostic",
        date: "Nov 20, 2026",
        type: "Diagnostic PDF Brief",
        summary: "Persona routing teardown and demo qualification friction report.",
      },
      {
        id: "rep-px-2",
        title: "Sprint Week 3 Pipeline Telemetry Snapshot",
        date: "Dec 13, 2026",
        type: "Telemetry Report",
        summary: "Demo conversion lift (+1.53 pts) and form abandonment analysis.",
      },
    ],
  },
];

export function authenticateClient(email, password) {
  const normalizedEmail = String(email || "").trim().toLowerCase();
  const normalizedPass = String(password || "").trim();
  return (
    CLIENT_ACCOUNTS.find(
      (acc) =>
        acc.email.toLowerCase() === normalizedEmail &&
        acc.password === normalizedPass,
    ) || null
  );
}

export function loadClientSession() {
  if (typeof window === "undefined") return null;
  try {
    const id = window.localStorage.getItem(CLIENT_SESSION_KEY);
    if (!id) return null;
    return CLIENT_ACCOUNTS.find((a) => a.id === id) || null;
  } catch {
    return null;
  }
}

export function saveClientSession(clientId) {
  if (typeof window === "undefined") return;
  try {
    if (clientId) {
      window.localStorage.setItem(CLIENT_SESSION_KEY, clientId);
    } else {
      window.localStorage.removeItem(CLIENT_SESSION_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export function loadSowOverrides() {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(CLIENT_SOW_STATE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveSowOverrides(overrides) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CLIENT_SOW_STATE_KEY, JSON.stringify(overrides));
  } catch {
    // Ignore storage errors
  }
}

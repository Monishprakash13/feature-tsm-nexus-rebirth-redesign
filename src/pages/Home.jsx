import React from "react";
import BrandLayout from "@/components/brand/BrandLayout";
import {
  Rise,
  SectionHead,
  CTA,
} from "@/components/brand/ui";
import ChooseNextStep from "@/components/brand/ChooseNextStep";
import RebirthHero from "@/components/home/RebirthHero";
import DiagnosticConsoleSection from "@/components/home/DiagnosticConsoleSection";
import LeakDiagnosisSection from "@/components/home/LeakDiagnosisSection";
import { LAYERS, VALUE_CHAIN, PROCESS } from "@/data/guide";

const LEAKS = [
  {
    n: "01",
    tone: "cyan",
    title: "The Clarity Leak",
    body: "Your headline sounds impressive but the visitor still can't tell what you do, who it's for, or why you.",
  },
  {
    n: "02",
    tone: "violet",
    title: "The Trust Leak",
    body: "They understand the offer but don't believe the company. No proof, no specifics, no authority. Uncertainty kills action.",
  },
  {
    n: "03",
    tone: "magenta",
    title: "The Conversion Leak",
    body: "“Learn More” → generic page → another page → an eleven-field form. Nothing is broken. The journey is leaking intent.",
  },
  {
    n: "04",
    tone: "cyan",
    title: "The Performance Leak",
    body: "Visually impressive, technically expensive, and still making people wait. Technology in the way of the objective.",
  },
  {
    n: "05",
    tone: "violet",
    title: "The Qualification Leak",
    body: "You generate leads — the wrong ones. Sales burns cycles on people who were never going to buy.",
  },
  {
    n: "06",
    tone: "magenta",
    title: "The Business Leak",
    body: "Sometimes the website isn't the problem. If it isn't the bottleneck, we'll tell you. That's part of the audit.",
  },
];

const OFFERS = [
  {
    step: "01",
    tone: "cyan",
    name: "Website Revenue Audit",
    forWhom: "For founders, CEOs & growth teams needing unbiased truth",
    deliverables: [
      "Full 144-parameter / 13-layer diagnostic",
      "Prioritized opportunity matrix",
      "Recommended fixes + implementation roadmap",
      "Personal findings walkthrough",
    ],
    timeline: "72 hours",
    price: "$750",
    priceNote: "Standard working price",
    scopeBased: false,
    hidePrice: true,
    crosssell: "Leads into the Website Revenue Fix Sprint.",
  },
  {
    step: "02",
    tone: "violet",
    name: "Website Revenue Fix Sprint",
    forWhom: "Teams ready to implement solutions and rapidly recover lost yield",
    deliverables: [
      "Implements the highest-priority audit findings",
      "Across conversion, UX, messaging & trust",
      "Performance + measurement, in agreed scope",
    ],
    timeline: "30 days",
    price: "$1,500–$3,000",
    priceNote: "Depending on scope",
    scopeBased: false,
    hidePrice: true,
    crosssell: "Leads into a Growth / Revenue Engagement.",
  },
  {
    step: "03",
    tone: "magenta",
    name: "Growth / Revenue Engagement",
    forWhom: "Continuous optimization and strategic commercial engineering.",
    deliverables: [
      "Longer-term implementation & experimentation",
      "Ongoing measurement & optimization",
      "Scoped around what the audit and sprint surfaced",
    ],
    timeline: "3–6 months",
    price: "Scope-based",
    priceNote: "Typically $2,500+/mo · available after audit",
    scopeBased: true,
    crosssell: "Available after your audit & sprint, when it's the right next step.",
  },
];

const TONE_BAR = {
  cyan: "rgb(var(--brand-cyan))",
  violet: "rgb(var(--brand-violet))",
  magenta: "rgb(var(--brand-magenta))",
};

const DELIVERABLE_CARD_DETAILS = [
  {
    n: "01",
    category: "AUDIT",
    title: "12-Layer Diagnostic",
    body: "A structured evaluation across all 144 commercial parameters.",
    footer: "COMPLETE DOSSIER",
  },
  {
    n: "02",
    category: "REPORT",
    title: "Revenue Leak Matrix",
    body: "The highest-priority friction points ranked by financial downside.",
    footer: "RANKED FRICTION",
  },
  {
    n: "03",
    category: "ACTION",
    title: "Priority Matrix",
    body: "Exactly what to fix now, what to change later, and what to ignore.",
    footer: "ACTION PLAN",
  },
  {
    n: "04",
    category: "PROOF",
    title: "Concrete Evidence",
    body: "Screenshots, user flow examples, and forensic observations.",
    footer: "VISUAL PROOF",
  },
  {
    n: "05",
    category: "BLUEPRINT",
    title: "Implementation Roadmap",
    body: "Prioritized actionable steps to correct the high-impact gaps.",
    footer: "SPRINT READY",
  },
  {
    n: "06",
    category: "FINANCIALS",
    title: "Revenue Impact Model",
    body: "Modeled commercial upside using realistic transparent projections.",
    footer: "UPSIDE ESTIMATE",
  },
  {
    n: "07",
    category: "BRIEFING",
    title: "Personal Executive Walkthrough",
    body: "A private video debrief explaining what we uncovered and why it directly affects your growth economics.",
    footer: "30-MIN DEBRIEF",
  },
];

const BELIEF_TONES = ["cyan", "violet", "magenta"];

export default function Home() {
  return (
    <BrandLayout>
      {/* ============================================================ HERO */}
      <RebirthHero />

      {/* ============================================== DIAGNOSTIC CONSOLE */}
      <DiagnosticConsoleSection />

      {/* ==================================================== VALUE CHAIN */}
      <section className="relative border-t border-white/[0.07] py-20 md:py-28" data-testid="home-belief-section">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <SectionHead
            className="home-belief-heading"
            eyebrow="The belief"
            title={
              <>
                <span>
                  <span className="home-belief-word">Websites</span> don't exist just to{" "}
                  <span className="brand-text doctor-glitch text-[0.75em] font-normal">look good</span>.
                </span>
                <br />
                They exist to{" "}
                <span className="brand-text doctor-glitch font-black uppercase">PERFORM</span>
              </>
            }
            sub="Your website sits inside a larger commercial chain. A failure anywhere in that chain creates a leak — and leaks compound quietly."
          />
          <div className="rb-belief-grid mt-9">
            {VALUE_CHAIN.map((item, index) => {
              const tone = BELIEF_TONES[index % BELIEF_TONES.length];
              return (
                <Rise key={item.label} delay={index * 45} className="h-full">
                  <article className={`leak-card leak-card-${tone} h-full`}>
                    <div className="leak-card-kicker">
                      <span>{String(index + 1).padStart(2, "0")}</span> &middot; VALUE CHAIN
                    </div>
                    <h3>{item.label}</h3>
                    <p>{item.leak}</p>
                  </article>
                </Rise>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================== LEAKS */}
      <LeakDiagnosisSection leaks={LEAKS} />

      {/* ========================================================= LAYERS */}
      <section className="home-method-section relative py-20 md:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.95fr,1.05fr] lg:items-center">
            <SectionHead
              eyebrow="The method"
              title="A 13-layer system, not an opinion."
              sub="Aesthetics are one parameter of 144. We examine business context, positioning, offer, messaging, UX, architecture, conversion, trust, content, SEO, performance, analytics and revenue."
              className="max-w-none"
            />
            <Rise delay={140}>
              <div className="glass rounded-[12px] p-5 sm:p-7">
                <div className="grid grid-cols-2 gap-x-6 gap-y-0 sm:grid-cols-2">
                  {LAYERS.map((l) => (
                    <div
                      key={l.n}
                      className="flex items-baseline gap-3 border-b border-white/[0.07] py-2.5"
                    >
                      <span className="font-mono text-[10px] tracking-[0.14em] text-[rgb(var(--brand-sky))]">
                        {l.n}
                      </span>
                      <span className="text-[14px] text-white/70">{l.name}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6">
                  <CTA to="/method" testid="layers-method-cta" variant="ghost">
                    Explore the method
                  </CTA>
                </div>
              </div>
            </Rise>
          </div>
        </div>
      </section>

      {/* =================================================== DELIVERABLES */}
      <section className="relative py-20 md:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <SectionHead
            eyebrow="What you receive"
            title="Seven deliverables. Zero generic advice."
            center
          />
          <div className="deliverables-grid mt-12 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-12">
            {DELIVERABLE_CARD_DETAILS.map((d, i) => (
              <Rise
                key={d.n}
                delay={i * 55}
                className={`h-full ${i < 4 ? "lg:col-span-3" : i === 6 ? "lg:col-span-6" : "lg:col-span-3"}`}
              >
                <article className={`deliverable-card deliverable-card-${i + 1} h-full`}>
                  <div className="deliverable-card-kicker">
                    <span>{d.n}</span> &middot; {d.category}
                  </div>
                  <h3>{d.title}</h3>
                  <p>{d.body}</p>
                  <div className="deliverable-card-footer">{d.footer}</div>
                </article>
              </Rise>
            ))}
          </div>
        </div>
      </section>

      <div
        className="home-process-pathway"
        onPointerMove={(event) => {
          if (event.pointerType === "touch") return;
          const bounds = event.currentTarget.getBoundingClientRect();
          event.currentTarget.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
          event.currentTarget.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
          event.currentTarget.dataset.pointerActive = "true";
        }}
        onPointerLeave={(event) => {
          event.currentTarget.dataset.pointerActive = "false";
        }}
      >
        {/* ======================================================== PROCESS */}
        <section className="home-process-section relative border-t border-white/[0.07] py-20 md:py-28">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <SectionHead eyebrow="The process" title="From application to diagnosis in seven steps." />
            <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-12">
              {PROCESS.map((p, i) => (
                <Rise
                  key={p.n}
                  delay={i * 55}
                  className={`h-full ${i < 4 ? "lg:col-span-3" : "lg:col-span-4"}`}
                >
                  <div className="glass tilt-card h-full rounded-[10px] p-5">
                    <div className="font-display font-semibold text-2xl brand-text">{p.n}</div>
                    <div className="mt-2.5 font-mono text-[10px] font-semibold tracking-[0.22em] uppercase text-white">
                      {p.title}
                    </div>
                    <p className="mt-2 text-[14px] leading-relaxed text-white/55">{p.body}</p>
                  </div>
                </Rise>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================ OFFER ARCHITECTURE */}
        <section
          className="offer-architecture-section relative py-20 md:py-28"
          data-testid="offer-architecture"
        >
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <SectionHead
              eyebrow="The pathway"
              title="One audit. A clear path to growth."
              sub="Most engagements start with the audit, then move into a fix sprint, then — when it's the right next step — a longer growth engagement. You choose how far to go; each stage stands on its own."
              center
              className="offer-section-heading"
            />

            <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3" data-testid="offer-cards">
              {OFFERS.map((o, i) => (
              <Rise key={o.step} delay={i * 80} className="h-full">
                <div
                  className={`offer-card relative flex h-full flex-col rounded-[12px] p-6 sm:p-7 ${
                    i === 1 ? "offer-card-featured" : ""
                  }`}
                  data-testid={`offer-card-${o.step}`}
                >
                  {i === 1 && <span className="offer-featured-badge">Most popular</span>}
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[10px] font-semibold tracking-[0.22em] text-white/40">
                      STEP {o.step}
                    </span>
                    {o.scopeBased && (
                      <span className="rounded-[4px] border border-white/12 bg-white/[0.05] px-2.5 py-1 font-mono text-[8.5px] font-semibold tracking-[0.16em] uppercase text-white/60">
                        Scope-based
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-display font-semibold text-[1.35rem] leading-snug text-white">
                    {o.name}
                  </h3>

                  
                  <p className="mt-1.5 text-[14px] leading-relaxed text-white/70">{o.forWhom}</p>

                  
                  
                  <p className="mt-1.5 text-[14px] leading-relaxed text-white/55">{o.problem}</p>

                  <div className="offer-card-rule mt-5" />
                  <div className="mt-5 font-mono text-[9px] font-semibold tracking-[0.2em] uppercase text-[rgb(var(--brand-sky))]">
                    What you get
                  </div>
                  <ul className="mt-2 space-y-2">
                    {o.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2.5">
                        <span aria-hidden="true" className="offer-card-check" style={{ color: TONE_BAR[o.tone] }}>
                          &#10003;
                        </span>
                        <span className="text-[13.5px] leading-relaxed text-white/70">{d}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-5">
                    <div className="offer-card-rule mb-4" />
                    <div
                      className={`grid gap-px overflow-hidden rounded-[8px] border border-white/[0.08] bg-white/[0.06] ${
                        o.hidePrice ? "grid-cols-1" : "grid-cols-2"
                      }`}
                    >
                      <div className="bg-paper-sheet/60 p-3.5">
                        <div className="font-mono text-[8.5px] tracking-[0.14em] uppercase text-white/45">
                          Timeline
                        </div>
                        <div className="mt-1 font-medium text-[14px] text-white">{o.timeline}</div>
                      </div>
                      {!o.hidePrice && (
                        <div className="bg-paper-sheet/60 p-3.5">
                          <div className="font-mono text-[8.5px] tracking-[0.14em] uppercase text-white/45">
                            {o.scopeBased ? "Investment" : "Working price"}
                          </div>
                          <div
                            className="mt-1 font-display font-semibold text-[15px] brand-text"
                            data-testid={`offer-price-${o.step}`}
                          >
                            {o.price}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                </div>
              </Rise>
              ))}
            </div>

            <Rise delay={260}>
              <p className="mt-10 text-center font-mono text-[9.5px] tracking-[0.16em] uppercase text-white/35">
                Every pathway begins with the audit &middot; later stages are scoped to what it finds
              </p>
            </Rise>
          </div>
        </section>
      </div>

      {/* ============================================================ NEXT STEP */}
      <ChooseNextStep
        eyebrow="Founding cohort now active"
        eyebrowSignal
        intro="We're running the TSM Nexus methodology through a founding cohort of five select businesses. Secure priority evaluation now."
      />
    </BrandLayout>
  );
}

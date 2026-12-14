import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import BrandLayout from "@/components/brand/BrandLayout";
import CaseStudyIframePreview from "@/components/case-studies/CaseStudyIframePreview";
import CaseStudyStackDeck from "@/components/case-studies/CaseStudyStackDeck";
import { CASE_STUDIES } from "@/data/caseStudies";
import { LAYERS } from "@/data/guide";
import "./CaseStudies.css";

const LAYER_MAP = Object.fromEntries(LAYERS.map((layer) => [layer.n, layer]));

function easeOutCubic(t) {
  return 1 - (1 - t) ** 3;
}

function CaseStudyShowcaseBlock({ study, isFirst, isRevealed, registerSectionRef }) {
  const [selectedLayer, setSelectedLayer] = useState(study.layers[0]);
  const activeLayerObj = LAYER_MAP[selectedLayer] || LAYER_MAP[study.layers[0]];
  const marqueeLoop = useMemo(
    () => [...study.scopeMarquee, ...study.scopeMarquee],
    [study.scopeMarquee],
  );

  return (
    <article
      id={study.id}
      ref={(node) => registerSectionRef(study.id, node)}
      className={`cs-showcase-block cs-variant-${study.layoutVariant}${
        isFirst ? " cs-first-showcase" : ""
      }${isRevealed ? " is-revealed" : ""}`}
      data-revealed={isRevealed ? "true" : "false"}
      style={{ "--cs-accent": study.accent, "--cs-accent-rgb": study.accentRgb }}
      data-testid={`case-study-${study.id}`}
    >
      <header className="cs-showcase-header">
        <div className="cs-showcase-title-group">
          <span className="cs-showcase-index tabular-nums">{study.index}</span>
          <span className="cs-title-mask">
            <h2>{study.name}</h2>
          </span>
        </div>
        <div className="cs-showcase-meta">
          <span>{study.industry}</span>
          <span aria-hidden="true">·</span>
          <span>{study.segment}</span>
          <span aria-hidden="true">·</span>
          <span>Illustrative diagnostic walkthrough</span>
        </div>
      </header>

      <div className="cs-bento-frame">
        {/* ROW 1: iframe · Info · Stack card */}
        <div className="cs-bento-row cs-bento-row-top">
          <CaseStudyIframePreview study={study} />

          <div className="cs-bento-card cs-card-info" data-testid={`case-info-${study.id}`}>
            <div className="cs-card-head">
              <span className="cs-card-kicker">Project Info</span>
              <span className="cs-card-meta-text">{study.segment}</span>
            </div>

            <div className={`cs-info-logo cs-info-logo-${study.logoSurface}`}>
              <img
                src={study.logo}
                alt={`${study.name} logo`}
                width="2172"
                height="724"
                loading="eager"
                referrerPolicy="no-referrer"
              />
            </div>

            <p className="cs-info-summary">{study.info.summary}</p>

            <div className="cs-info-divider" />

            <div className="cs-info-block">
              <span className="cs-sub-label">Core Challenge</span>
              <p>{study.info.challenge}</p>
            </div>

            <div className="cs-info-takeaway">
              <span className="cs-sub-label">Direction</span>
              <p>{study.info.takeaway}</p>
            </div>
          </div>

          <CaseStudyStackDeck study={study} />
        </div>

        {/* Floating scope ticker ribbon inspired by Griflan Labs */}
        <div className="cs-scope-ribbon" aria-hidden="true">
          <div className="cs-scope-track">
            {marqueeLoop.map((item, idx) => (
              <span key={`${study.id}-scope-${idx}`} className="cs-scope-item">
                {item}
                <i className="cs-scope-sep">·</i>
              </span>
            ))}
          </div>
        </div>

        {/* ROW 2: Some Data · Layer · Our Role */}
        <div className="cs-bento-row cs-bento-row-bottom">
          <div className="cs-bento-card cs-card-data" data-testid={`case-data-${study.id}`}>
            <div className="cs-card-head">
              <span className="cs-card-kicker">Audit Data</span>
              <span className="cs-card-meta-text">Scope</span>
            </div>

            <div className="cs-data-grid">
              {study.dataMetrics.map((metric) => (
                <div key={metric.label} className="cs-data-cell">
                  <div className="cs-data-value tabular-nums">{metric.value}</div>
                  <div className="cs-data-label">{metric.label}</div>
                  <div className="cs-data-detail">{metric.detail}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="cs-bento-card cs-card-layers" data-testid={`case-layers-${study.id}`}>
            <div className="cs-card-head">
              <span className="cs-card-kicker">Layers Audited</span>
              <span className="cs-card-meta-text tabular-nums">
                {study.layers.length} of 13
              </span>
            </div>

            <div className="cs-layer-list" role="tablist" aria-label={`${study.name} audited layers`}>
              {study.layers.map((layerCode) => {
                const layer = LAYER_MAP[layerCode];
                if (!layer) return null;
                const isActive = selectedLayer === layerCode;
                return (
                  <button
                    key={layer.n}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`cs-layer-row${isActive ? " is-active" : ""}`}
                    onClick={() => setSelectedLayer(layerCode)}
                  >
                    <span className="cs-layer-num tabular-nums">{layer.n}</span>
                    <span className="cs-layer-name">{layer.name}</span>
                  </button>
                );
              })}
            </div>

            {activeLayerObj && (
              <div className="cs-layer-question" aria-live="polite">
                <span className="cs-sub-label">Layer {activeLayerObj.n} focus</span>
                <p>{activeLayerObj.question}</p>
              </div>
            )}
          </div>

          <div className="cs-bento-card cs-card-role" data-testid={`case-role-${study.id}`}>
            <div className="cs-card-head">
              <span className="cs-card-kicker">Our Role</span>
              <span className="cs-card-meta-text">TSM Nexus Diagnostic</span>
            </div>

            <h3 className="cs-role-headline">{study.ourRole.headline}</h3>
            <p className="cs-role-summary">{study.ourRole.summary}</p>

            <div className="cs-role-pillars">
              {study.ourRole.pillars.map((pillar, idx) => (
                <div key={pillar.title} className="cs-role-pillar">
                  <div className="cs-role-pillar-head">
                    <span className="cs-role-pillar-num tabular-nums">
                      0{idx + 1}
                    </span>
                    <h4>{pillar.title}</h4>
                  </div>
                  <p>{pillar.detail}</p>
                </div>
              ))}
            </div>

            <div className="cs-role-footer">
              <Link to="/method" className="cs-role-link">
                Inspect 13-layer method
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
              <Link to="/apply" className="cs-role-link cs-role-link-accent">
                Apply for a similar audit
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function CaseStudies() {
  const [activeId, setActiveId] = useState(CASE_STUDIES[0].id);
  const [menuOpen, setMenuOpen] = useState(false);
  const [motionArmed, setMotionArmed] = useState(false);
  const [revealedIds, setRevealedIds] = useState(() => ({
    [CASE_STUDIES[0].id]: true,
  }));
  const sectionRefs = useRef({});
  const scrollAnimRef = useRef(0);
  const dropdownRef = useRef(null);

  const registerSectionRef = useCallback((id, node) => {
    if (node) {
      sectionRefs.current[id] = node;
    } else {
      delete sectionRefs.current[id];
    }
  }, []);

  const markRevealed = useCallback((id) => {
    setRevealedIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  }, []);

  const activeStudy = useMemo(
    () => CASE_STUDIES.find((s) => s.id === activeId) || CASE_STUDIES[0],
    [activeId],
  );

  // Smooth inertial scroll jump when picking a project from the floating switcher
  const smoothScrollToStudy = useCallback(
    (id) => {
      setMenuOpen(false);
      const target = sectionRefs.current[id] || document.getElementById(id);
      if (!target || typeof window === "undefined") return;

      setActiveId(id);
      markRevealed(id);

      const headerOffset = window.innerWidth <= 639 ? 96 : 168;
      const startY = window.scrollY;
      const targetY = Math.max(
        0,
        target.getBoundingClientRect().top + window.scrollY - headerOffset,
      );

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        window.scrollTo({ top: targetY, behavior: "instant" });
        return;
      }

    if (scrollAnimRef.current) {
      window.cancelAnimationFrame(scrollAnimRef.current);
      scrollAnimRef.current = 0;
    }

    const distance = targetY - startY;
    const duration = Math.min(920, Math.max(460, Math.abs(distance) * 0.45));
    let startTime = null;

    const cancelOnUserScroll = () => {
      if (scrollAnimRef.current) {
        window.cancelAnimationFrame(scrollAnimRef.current);
        scrollAnimRef.current = 0;
      }
      window.removeEventListener("wheel", cancelOnUserScroll);
      window.removeEventListener("touchstart", cancelOnUserScroll);
    };

    window.addEventListener("wheel", cancelOnUserScroll, { passive: true, once: true });
    window.addEventListener("touchstart", cancelOnUserScroll, { passive: true, once: true });

    const step = (timestamp) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(1, elapsed / duration);
      window.scrollTo({
        top: startY + distance * easeOutCubic(progress),
        behavior: "instant",
      });
      if (progress < 1) {
        scrollAnimRef.current = window.requestAnimationFrame(step);
      } else {
        scrollAnimRef.current = 0;
        window.removeEventListener("wheel", cancelOnUserScroll);
        window.removeEventListener("touchstart", cancelOnUserScroll);
      }
    };

      scrollAnimRef.current = window.requestAnimationFrame(step);
    },
    [markRevealed],
  );

  // Arm entrance choreography and observe below-the-fold showcases for crisp staggered reveal
  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setRevealedIds(
        Object.fromEntries(CASE_STUDIES.map((study) => [study.id, true])),
      );
      return undefined;
    }

    setMotionArmed(true);

    if (typeof IntersectionObserver === "undefined") {
      setRevealedIds(
        Object.fromEntries(CASE_STUDIES.map((study) => [study.id, true])),
      );
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id) {
            markRevealed(entry.target.id);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -48px 0px" },
    );

    CASE_STUDIES.forEach((study, idx) => {
      if (idx === 0) return;
      const node = sectionRefs.current[study.id];
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, [markRevealed]);

  // ScrollSpy + smooth scroll-linked depth reveal choreography
  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;

    const updateScrollChoreography = () => {
      rafId = 0;
      const vh = window.innerHeight || 900;
      const pivot = vh * 0.36;
      const reduced = motionQuery.matches;

      let closestId = CASE_STUDIES[0].id;
      let closestDist = Number.POSITIVE_INFINITY;

      CASE_STUDIES.forEach((study) => {
        const node = sectionRefs.current[study.id];
        if (!node) return;
        const rect = node.getBoundingClientRect();

        // Active switcher detection
        const dist = Math.abs(rect.top - pivot);
        if (rect.top <= pivot + vh * 0.2 && rect.bottom >= pivot * 0.5 && dist < closestDist) {
          closestDist = dist;
          closestId = study.id;
        } else if (dist < closestDist && closestDist === Number.POSITIVE_INFINITY) {
          closestDist = dist;
          closestId = study.id;
        }

        // Subtle compositor-only vertical glide & entrance clarity
        if (reduced) {
          node.style.setProperty("--cs-enter", "1");
          node.style.setProperty("--cs-glide", "0px");
        } else {
          const enterRaw = (vh - rect.top) / (vh * 0.42);
          const enter = Math.max(0, Math.min(1, enterRaw));
          const centerOffset = (rect.top + rect.height * 0.35 - vh * 0.5) / vh;
          const glide = Math.max(-14, Math.min(14, centerOffset * 16));
          node.style.setProperty("--cs-enter", enter.toFixed(3));
          node.style.setProperty("--cs-glide", `${glide.toFixed(2)}px`);
        }
      });

      setActiveId((prev) => (prev === closestId ? prev : closestId));
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScrollChoreography);
      }
    };

    updateScrollChoreography();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (scrollAnimRef.current) window.cancelAnimationFrame(scrollAnimRef.current);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  // Close project dropdown on outside click or Escape
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onPointerDown = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <BrandLayout>
      <div
        className={`case-studies-page${motionArmed ? " cs-motion-armed" : ""}`}
        data-testid="case-studies-page"
      >
        <section className="cs-hero">
          <div className="cs-hero-aura" aria-hidden="true" />
          <div className="cs-container">
            <div className="cs-hero-grid">
              <div>
                <p className="rb-mono cs-hero-kicker">
                  Selected case studies · diagnostic walkthroughs
                </p>
                <h1 className="cs-hero-title">
                  <span className="cs-line-mask">
                    <span className="cs-line-inner cs-line-1">Where the revenue</span>
                  </span>{" "}
                  <span className="cs-line-mask">
                    <span className="cs-line-inner cs-line-2">journey loses</span>
                  </span>{" "}
                  <span className="cs-line-mask">
                    <span className="cs-line-inner cs-line-3">momentum.</span>
                  </span>
                </h1>
              </div>
              <div className="cs-hero-side">
                <p className="cs-hero-lead">
                  Inspect interactive storefront previews, layered diagnostic stacks, and
                  13-layer audit breakdowns across five brand showcases.
                </p>
                <p className="cs-hero-note">
                  Illustrative walkthroughs structured around TSM Nexus&rsquo;s 144-parameter
                  diagnostic framework.
                </p>
              </div>
            </div>
          </div>
          <div className="cs-hero-hairline" aria-hidden="true" />
        </section>

        {/* Sticky floating Griflan-style project switcher dock */}
        <div className="cs-dock-wrap">
          <div className="cs-dock" data-testid="case-studies-dock">
            <div className="cs-dock-brand">TSM Nexus</div>

            <div className="cs-dock-select" ref={dropdownRef}>
              <button
                type="button"
                className="cs-dock-trigger"
                aria-expanded={menuOpen}
                aria-haspopup="listbox"
                onClick={() => setMenuOpen((prev) => !prev)}
                data-testid="case-switcher-trigger"
              >
                <span className="cs-dock-idx tabular-nums">{activeStudy.index}</span>
                <span>{activeStudy.name}</span>
                <ChevronDown
                  size={14}
                  aria-hidden="true"
                  className={menuOpen ? "cs-chevron-open" : undefined}
                />
              </button>

              {menuOpen && (
                <div className="cs-dock-menu" role="listbox" aria-label="Jump to case study">
                  {CASE_STUDIES.map((study) => (
                    <button
                      key={study.id}
                      type="button"
                      role="option"
                      aria-selected={study.id === activeId}
                      className={`cs-dock-option${study.id === activeId ? " is-active" : ""}`}
                      onClick={() => smoothScrollToStudy(study.id)}
                    >
                      <span className="tabular-nums">{study.index}</span>
                      <strong>{study.name}</strong>
                      <small>{study.industry}</small>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <nav className="cs-dock-tabs" aria-label="Case study quick navigation">
              {CASE_STUDIES.map((study) => (
                <button
                  key={study.id}
                  type="button"
                  className={`cs-dock-tab${study.id === activeId ? " is-active" : ""}`}
                  onClick={() => smoothScrollToStudy(study.id)}
                >
                  {study.name}
                </button>
              ))}
            </nav>

            <Link to="/apply" className="cs-dock-cta" data-testid="case-dock-cta">
              Start an audit
            </Link>
          </div>
        </div>

        <section className="cs-feed" aria-label="Interactive case study showcases">
          <div className="cs-container cs-feed-stack">
            {CASE_STUDIES.map((study, idx) => (
              <CaseStudyShowcaseBlock
                key={study.id}
                study={study}
                isFirst={idx === 0}
                isRevealed={Boolean(revealedIds[study.id])}
                registerSectionRef={registerSectionRef}
              />
            ))}
          </div>
        </section>

        <section className="cs-bottom-cta">
          <div className="cs-container cs-bottom-cta-inner">
            <div>
              <p className="rb-mono">Your website is its own system</p>
              <h2>Find out where your journey leaks.</h2>
            </div>
            <Link to="/apply" className="rb-btn" data-testid="case-bottom-apply-cta">
              Apply for an audit <span className="rb-ar" aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </div>
    </BrandLayout>
  );
}

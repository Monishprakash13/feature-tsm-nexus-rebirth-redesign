import React, { useEffect, useMemo, useState } from "react";
import { ExternalLink, Maximize2, Monitor, Smartphone, X } from "lucide-react";

function escapeHtml(text = "") {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildPreviewSrcDoc(study) {
  const p = study.preview;
  const origin =
    typeof window !== "undefined" && window.location?.origin
      ? window.location.origin
      : "";
  const logoUrl = `${origin}${study.logo}`;

  const navItems = p.nav
    .map((item) => `<span>${escapeHtml(item)}</span>`)
    .join("");

  const highlightsHtml = p.highlights
    .map(
      (h) => `
      <div class="stat">
        <div class="stat-label">${escapeHtml(h.label)}</div>
        <div class="stat-val">${escapeHtml(h.value)}</div>
      </div>`,
    )
    .join("");

  const cardsHtml = p.cards
    .map(
      (c, i) => `
      <article class="item-card">
        <div class="item-top">
          <span class="item-idx">0${i + 1}</span>
          <span class="item-tag">${escapeHtml(c.tag)}</span>
        </div>
        <h3>${escapeHtml(c.title)}</h3>
        <p>${escapeHtml(c.meta)}</p>
      </article>`,
    )
    .join("");

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<style>
  * { box-sizing: border-box; }
  html, body {
    margin: 0;
    padding: 0;
    background: ${p.bg};
    color: ${p.ink};
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .shell {
    min-height: 100vh;
    padding: 18px 20px 28px;
    background:
      radial-gradient(ellipse at 85% 8%, ${study.accent}22, transparent 46%),
      ${p.bg};
  }
  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding-bottom: 14px;
    border-bottom: 1px solid ${p.ink}18;
  }
  .brand-img {
    height: 26px;
    width: auto;
    max-width: 118px;
    object-fit: cover;
    border-radius: 4px;
    display: block;
  }
  nav {
    display: flex;
    gap: 14px;
    font-size: 11px;
    color: ${p.muted};
    letter-spacing: 0.04em;
  }
  .hero {
    padding: 26px 0 22px;
  }
  .eyebrow {
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 0.16em;
    color: ${p.muted};
    margin-bottom: 10px;
  }
  h1 {
    margin: 0;
    font-size: clamp(22px, 4.2vw, 34px);
    line-height: 1.08;
    letter-spacing: -0.03em;
    max-width: 18ch;
    font-weight: 700;
  }
  .sub {
    margin: 12px 0 0;
    max-width: 48ch;
    font-size: 13px;
    line-height: 1.6;
    color: ${p.muted};
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 18px;
  }
  .btn-primary {
    background: ${p.accent};
    color: ${p.accentInk};
    border: 0;
    border-radius: 6px;
    padding: 9px 15px;
    font-size: 11.5px;
    font-weight: 600;
    letter-spacing: 0.03em;
  }
  .btn-secondary {
    background: transparent;
    color: ${p.ink};
    border: 1px solid ${p.ink}28;
    border-radius: 6px;
    padding: 9px 14px;
    font-size: 11.5px;
    font-weight: 500;
  }
  .stats {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px;
    margin-top: 22px;
    padding-top: 16px;
    border-top: 1px solid ${p.ink}14;
  }
  .stat-label {
    font-size: 9.5px;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    color: ${p.muted};
  }
  .stat-val {
    margin-top: 4px;
    font-size: 12px;
    font-weight: 600;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px;
    margin-top: 18px;
  }
  .item-card {
    background: ${p.surface};
    border: 1px solid ${p.ink}14;
    border-radius: 10px;
    padding: 13px;
  }
  .item-top {
    display: flex;
    justify-content: space-between;
    font-size: 9.5px;
    color: ${p.muted};
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }
  .item-card h3 {
    margin: 10px 0 4px;
    font-size: 13px;
    line-height: 1.3;
  }
  .item-card p {
    margin: 0;
    font-size: 11px;
    color: ${p.muted};
    line-height: 1.45;
  }
  @media (max-width: 480px) {
    nav { display: none; }
    .stats, .grid { grid-template-columns: 1fr; }
  }
</style>
</head>
<body>
  <div class="shell">
    <header>
      <img class="brand-img" src="${escapeHtml(logoUrl)}" alt="${escapeHtml(study.name)}" />
      <nav>${navItems}</nav>
    </header>
    <section class="hero">
      <div class="eyebrow">${escapeHtml(p.eyebrow)}</div>
      <h1>${escapeHtml(p.headline)}</h1>
      <p class="sub">${escapeHtml(p.subcopy)}</p>
      <div class="actions">
        <button type="button" class="btn-primary">${escapeHtml(p.cta)}</button>
        <button type="button" class="btn-secondary">${escapeHtml(p.secondaryCta)}</button>
      </div>
      <div class="stats">${highlightsHtml}</div>
    </section>
    <section class="grid">${cardsHtml}</section>
  </div>
</body>
</html>`;
}

export default function CaseStudyIframePreview({ study }) {
  const [viewportMode, setViewportMode] = useState("desktop");
  const [expanded, setExpanded] = useState(false);
  const [loaded, setLoaded] = useState(!study.liveUrl);

  const srcDoc = useMemo(
    () => (study.liveUrl ? null : buildPreviewSrcDoc(study)),
    [study],
  );

  useEffect(() => {
    setLoaded(!study.liveUrl);
  }, [study.liveUrl]);

  useEffect(() => {
    if (!expanded) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setExpanded(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [expanded]);

  const iframeProps = study.liveUrl
    ? { src: study.liveUrl }
    : { srcDoc };

  const displayUrl = study.liveUrl
    ? study.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : study.domainLabel;

  const sandboxPermissions =
    "allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox";

  return (
    <>
      <div className="cs-bento-card cs-card-iframe" data-testid={`case-iframe-${study.id}`}>
        <div className="cs-iframe-chrome">
          <div className="cs-iframe-chrome-left">
            <span className="cs-chrome-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="cs-iframe-url" title={study.liveUrl || study.domainLabel}>
              {displayUrl}
            </span>
          </div>

          <div className="cs-iframe-controls">
            <div className="cs-viewport-toggle" role="group" aria-label="Preview viewport">
              <button
                type="button"
                className={viewportMode === "desktop" ? "is-active" : undefined}
                onClick={() => setViewportMode("desktop")}
                aria-label="Desktop preview"
                title="Desktop preview"
              >
                <Monitor size={13} aria-hidden="true" />
              </button>
              <button
                type="button"
                className={viewportMode === "mobile" ? "is-active" : undefined}
                onClick={() => setViewportMode("mobile")}
                aria-label="Mobile preview"
                title="Mobile preview"
              >
                <Smartphone size={13} aria-hidden="true" />
              </button>
            </div>

            {study.liveUrl && (
              <a
                href={study.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cs-iframe-icon-btn"
                aria-label={`Open ${study.name} in new tab`}
                title="Open live website"
              >
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            )}

            <button
              type="button"
              className="cs-iframe-icon-btn"
              onClick={() => setExpanded(true)}
              aria-label={`Expand ${study.name} preview`}
              title="Expand preview"
            >
              <Maximize2 size={13} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className={`cs-iframe-stage ${viewportMode === "mobile" ? "is-mobile" : ""}`}>
          {!loaded && (
            <div className="cs-iframe-loader" aria-hidden="true">
              <span>Loading {study.name}…</span>
            </div>
          )}
          <iframe
            title={`${study.name} interactive website preview`}
            className={`cs-iframe-el${loaded ? " is-loaded" : ""}`}
            loading={study.index === "01" ? "eager" : "lazy"}
            sandbox={sandboxPermissions}
            referrerPolicy="strict-origin-when-cross-origin"
            onLoad={() => setLoaded(true)}
            {...iframeProps}
          />
        </div>
      </div>

      {expanded && (
        <div
          className="cs-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${study.name} fullscreen preview`}
          onClick={() => setExpanded(false)}
        >
          <div className="cs-lightbox-panel" onClick={(e) => e.stopPropagation()}>
            <div className="cs-lightbox-bar">
              <div className="cs-lightbox-title">
                <span className="cs-mono-muted">{study.index}</span>
                <strong>{study.name}</strong>
                <span className="cs-mono-muted">{displayUrl}</span>
              </div>
              <div className="cs-lightbox-actions">
                {study.liveUrl && (
                  <a
                    href={study.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cs-lightbox-close"
                  >
                    <ExternalLink size={14} aria-hidden="true" />
                    <span>Open site</span>
                  </a>
                )}
                <button
                  type="button"
                  className="cs-lightbox-close"
                  onClick={() => setExpanded(false)}
                  aria-label="Close fullscreen preview"
                >
                  <X size={16} aria-hidden="true" />
                  <span>Close</span>
                </button>
              </div>
            </div>
            <iframe
              title={`${study.name} expanded interactive preview`}
              className="cs-lightbox-iframe"
              sandbox={sandboxPermissions}
              referrerPolicy="strict-origin-when-cross-origin"
              {...iframeProps}
            />
          </div>
        </div>
      )}
    </>
  );
}

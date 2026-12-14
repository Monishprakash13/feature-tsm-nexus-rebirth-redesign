import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function CaseStudyStackDeck({ study }) {
  const cards = study.stackCards || [];
  const [activeIndex, setActiveIndex] = useState(0);

  const count = cards.length;
  const goNext = () => setActiveIndex((prev) => (prev + 1) % count);
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + count) % count);

  return (
    <div
      className="cs-bento-card cs-card-stack"
      data-testid={`case-stack-${study.id}`}
      style={{ "--cs-accent": study.accent, "--cs-accent-rgb": study.accentRgb }}
    >
      <div className="cs-card-head">
        <span className="cs-card-kicker">Diagnostic Stack</span>
        <span className="cs-stack-counter tabular-nums">
          {String(activeIndex + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </span>
      </div>

      <div
        className="cs-stack-stage"
        role="region"
        aria-label={`${study.name} diagnostic insight cards`}
      >
        {cards.map((card, idx) => {
          const offset = (idx - activeIndex + count) % count;
          const isFront = offset === 0;
          const depth = Math.min(offset, 3);
          return (
            <button
              key={card.step}
              type="button"
              className={`cs-stack-item${isFront ? " is-front" : ""}`}
              style={{
                "--stack-depth": depth,
                zIndex: count - offset,
              }}
              onClick={goNext}
              aria-hidden={!isFront}
              tabIndex={isFront ? 0 : -1}
              aria-label={
                isFront
                  ? `${card.title}. Click to view next finding.`
                  : undefined
              }
            >
              <div className="cs-stack-item-meta">
                <span className="tabular-nums">{card.step}</span>
                <span aria-hidden="true">·</span>
                <span>{card.tag}</span>
              </div>
              <h4>{card.title}</h4>
              <p>{card.body}</p>
            </button>
          );
        })}
      </div>

      <div className="cs-stack-controls">
        <span className="cs-stack-hint">Tap card to cycle findings</span>
        <div className="cs-stack-nav">
          <button
            type="button"
            className="cs-stack-btn"
            onClick={goPrev}
            aria-label={`Previous ${study.name} finding`}
          >
            <ChevronLeft size={14} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="cs-stack-btn"
            onClick={goNext}
            aria-label={`Next ${study.name} finding`}
          >
            <ChevronRight size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

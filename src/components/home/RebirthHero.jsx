import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { TOTAL_PARAMS } from "@/data/guide";

const STAGES = [
  "00 — Traffic · arriving",
  "01 — Leaks · detected",
  "02 — Fixes · prioritized",
  "03 — Stream · recovered",
];

const HEADLINES = [
  { line1: "Your website", line2Prefix: "is ", accent: "leaking." },
  { line1: "We find", line2Prefix: "the ", accent: "leaks." },
  { line1: "We fix what", line2Prefix: "", accent: "matters." },
  { line1: "Built to", line2Prefix: "", accent: "perform." },
];

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function pad3(value) {
  return String(value).padStart(3, "0");
}

function cubicBezier(p0, p1, p2, p3, t) {
  const u = 1 - t;
  return u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3;
}

function traceRoundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  if (typeof ctx.roundRect === "function") {
    ctx.roundRect(x, y, width, height, radius);
    return;
  }
  const r = Math.min(radius, width / 2, height / 2);
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

export default function RebirthHero() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const stageLabelRef = useRef(null);
  const leakRateRef = useRef(null);
  const recoveryRef = useRef(null);
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;

    let width = 0;
    let height = 0;
    let lines = [];
    let gradient = null;
    let progress = 0;
    let mouseY = 0;
    let smoothY = 0;
    let currentStage = 0;
    let scrollQueued = false;
    let rafId = 0;
    const startTime = performance.now();

    const getLeakFraction = () =>
      0.42 * (1 - clamp((progress - 0.08) / 0.75, 0, 1));

    const buildStreams = () => {
      const count = width < 700 ? 30 : 56;
      lines = Array.from({ length: count }, (_, idx) => {
        const seed = (idx + 1) / (count + 1);
        return {
          y0: Math.random() * height,
          off: seed - 0.5 + (Math.random() - 0.5) * 0.14,
          y1: Math.random() * height,
          leak: Math.random(),
          speed: 0.035 + Math.random() * 0.06,
          phase: Math.random(),
          leakSpread: Math.random() - 0.5,
        };
      });
    };

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      gradient = ctx.createLinearGradient(0, 0, width, 0);
      gradient.addColorStop(0, "#12D2FF");
      gradient.addColorStop(0.45, "#4E9BF0");
      gradient.addColorStop(0.75, "#8A6BE8");
      gradient.addColorStop(1, "#B93BE0");
      buildStreams();
    };

    const getGeometry = () => {
      const cx = width < 760 ? width * 0.5 : width * 0.64;
      const cy = (width < 760 ? height * 0.34 : height * 0.38) + smoothY * 14;
      const frameW = Math.min(width * 0.24, 270);
      const safeFrameW = Math.max(168, frameW);
      return { cx, cy, frameW: safeFrameW, frameH: safeFrameW * 0.62 };
    };

    const getPoint = (stream, t, g, leakMix) => {
      const ax = g.cx - g.frameW / 2;
      const ay = g.cy + stream.off * g.frameH * 0.7;

      if (t <= 0.4) {
        const k = t / 0.4;
        return [
          cubicBezier(-20, g.cx - g.frameW * 1.3, g.cx - g.frameW * 0.95, ax, k),
          cubicBezier(stream.y0, stream.y0, g.cy + stream.off * g.frameH * 0.8, ay, k),
        ];
      }

      let nx;
      let ny;
      if (t <= 0.6) {
        nx = ax + g.frameW * ((t - 0.4) / 0.2);
        ny = ay;
      } else {
        const k = (t - 0.6) / 0.4;
        nx = cubicBezier(
          g.cx + g.frameW / 2,
          g.cx + g.frameW * 0.95,
          g.cx + g.frameW * 1.3,
          width + 20,
          k,
        );
        ny = cubicBezier(ay, g.cy + stream.off * g.frameH * 0.8, stream.y1, stream.y1, k);
      }

      if (leakMix <= 0) return [nx, ny];

      const k = (t - 0.4) / 0.6;
      const lx = cubicBezier(
        ax,
        ax + g.frameW * 0.18,
        ax + g.frameW * (0.3 + stream.leakSpread * 0.3),
        g.cx + stream.leakSpread * g.frameW * 1.2,
        k,
      );
      const ly = cubicBezier(ay, ay + 30, height * 0.8, height + 40, k);
      return [nx + (lx - nx) * leakMix, ny + (ly - ny) * leakMix];
    };

    const draw = (now) => {
      smoothY += (mouseY - smoothY) * 0.08;
      ctx.clearRect(0, 0, width, height);

      const g = getGeometry();
      const leakFrac = getLeakFraction();
      const elapsed = (now - startTime) * 0.001;

      // Subtle atmospheric backdrop behind the wireframe card
      const aura = ctx.createRadialGradient(
        g.cx,
        g.cy,
        12,
        g.cx,
        g.cy,
        Math.max(width, height) * 0.45,
      );
      aura.addColorStop(0, `rgba(85, 51, 255, ${0.12 + progress * 0.14})`);
      aura.addColorStop(0.5, `rgba(18, 210, 255, ${0.04 + progress * 0.05})`);
      aura.addColorStop(1, "rgba(3, 4, 9, 0)");
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, width, height);

      // Draw stream paths + particles
      for (let i = 0; i < lines.length; i += 1) {
        const stream = lines[i];
        const isLeaking = stream.leak < leakFrac;
        const leakMix = isLeaking ? clamp((leakFrac - stream.leak) / 0.12, 0, 1) : 0;

        ctx.beginPath();
        const steps = 26;
        for (let s = 0; s <= steps; s += 1) {
          const t = s / steps;
          const [px, py] = getPoint(stream, t, g, leakMix);
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }

        if (leakMix > 0.35) {
          ctx.strokeStyle = `rgba(255, 92, 122, ${0.16 + leakMix * 0.24})`;
          ctx.lineWidth = 1;
        } else {
          ctx.strokeStyle = gradient;
          ctx.globalAlpha = 0.16 + progress * 0.16;
          ctx.lineWidth = 1.05;
        }
        ctx.stroke();
        ctx.globalAlpha = 1;

        // Moving particles along each stream
        for (let pIdx = 0; pIdx < 2; pIdx += 1) {
          const tt = (stream.phase + elapsed * stream.speed + pIdx * 0.5) % 1;
          const [qx, qy] = getPoint(stream, tt, g, leakMix);
          const dropping = leakMix > 0.5 && tt > 0.4;
          const alpha = dropping ? clamp(1 - (tt - 0.4) / 0.5, 0, 1) : 1;
          ctx.fillStyle = dropping
            ? `rgba(255, 92, 122, ${alpha})`
            : `rgba(255, 255, 255, ${0.85 * alpha})`;
          ctx.fillRect(qx - 1.5, qy - 1.5, 3, 3);
        }
      }

      // Website diagnostic wireframe frame
      const x = g.cx - g.frameW / 2;
      const y = g.cy - g.frameH / 2;

      ctx.save();
      ctx.shadowColor = `rgba(85, 51, 255, ${0.15 + progress * 0.6})`;
      ctx.shadowBlur = 20 + progress * 40;
      ctx.fillStyle = "rgba(6, 7, 15, 0.92)";
      traceRoundedRect(ctx, x, y, g.frameW, g.frameH, 10);
      ctx.fill();
      ctx.restore();

      ctx.strokeStyle = gradient;
      ctx.lineWidth = 1.2;
      traceRoundedRect(ctx, x, y, g.frameW, g.frameH, 10);
      ctx.stroke();

      // Browser dots
      ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
      for (let d = 0; d < 3; d += 1) {
        ctx.beginPath();
        ctx.arc(x + 14 + d * 10, y + 13, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Wireframe content skeleton
      ctx.fillStyle = "rgba(255, 255, 255, 0.07)";
      ctx.fillRect(x + 14, y + 28, g.frameW * 0.5, 8);
      ctx.fillRect(x + 14, y + 44, g.frameW * 0.32, 6);
      const blockW = (g.frameW - 44) / 3;
      for (let b = 0; b < 3; b += 1) {
        ctx.fillRect(x + 14 + b * (blockW + 8), y + g.frameH * 0.48, blockW, g.frameH * 0.3);
      }

      // Health progress bar
      const health = 0.48 + progress * 0.4;
      ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
      ctx.fillRect(x + 14, y + g.frameH - 14, g.frameW - 28, 3);
      ctx.fillStyle = gradient;
      ctx.fillRect(x + 14, y + g.frameH - 14, (g.frameW - 28) * health, 3);

      if (width >= 760) {
        ctx.font = '500 10px "JetBrains Mono", monospace';
        ctx.fillStyle = "rgba(255, 255, 255, 0.65)";
        ctx.textAlign = "right";
        ctx.fillText(`HEALTH ${Math.round(health * 100)}`, x + g.frameW - 14, y + 16);
        ctx.textAlign = "left";
      }

      // Corner registration brackets
      ctx.strokeStyle = "rgba(255, 255, 255, 0.5)";
      ctx.lineWidth = 1;
      const arm = 12;
      const offset = 10;
      const corners = [
        [x - offset, y - offset, 1, 1],
        [x + g.frameW + offset, y - offset, -1, 1],
        [x - offset, y + g.frameH + offset, 1, -1],
        [x + g.frameW + offset, y + g.frameH + offset, -1, -1],
      ];
      corners.forEach(([cx, cy, sx, sy]) => {
        ctx.beginPath();
        ctx.moveTo(cx, cy + arm * sy);
        ctx.lineTo(cx, cy);
        ctx.lineTo(cx + arm * sx, cy);
        ctx.stroke();
      });
    };

    const syncScroll = () => {
      scrollQueued = false;
      const vh = window.innerHeight || 1;
      const rect = section.getBoundingClientRect();
      const scrollRange = Math.max(1, rect.height - vh);
      progress = clamp(-rect.top / scrollRange, 0, 1);

      const nextStage = Math.min(3, Math.floor(progress * 4.001));
      if (nextStage !== currentStage) {
        currentStage = nextStage;
        setActiveStage(nextStage);
        if (stageLabelRef.current) {
          stageLabelRef.current.textContent = STAGES[nextStage];
        }
      }

      if (leakRateRef.current) {
        leakRateRef.current.textContent = `${Math.round(getLeakFraction() * 100)}%`;
      }
      if (recoveryRef.current) {
        recoveryRef.current.textContent = pad3(Math.round(progress * 100));
      }

      if (reducedMotion) {
        draw(performance.now());
      }
    };

    const onScroll = () => {
      if (!scrollQueued) {
        scrollQueued = true;
        window.requestAnimationFrame(syncScroll);
      }
    };

    const onResize = () => {
      resize();
      syncScroll();
    };

    const onPointerMove = (event) => {
      mouseY = event.clientY / (window.innerHeight || 1) - 0.5;
    };

    const onMotionChange = (event) => {
      reducedMotion = event.matches;
      if (reducedMotion && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
        draw(performance.now());
      } else if (!reducedMotion && !rafId) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    const loop = (now) => {
      draw(now);
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    resize();
    syncScroll();
    rafId = window.requestAnimationFrame(loop);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    if (typeof motionQuery.addEventListener === "function") {
      motionQuery.addEventListener("change", onMotionChange);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      if (typeof motionQuery.removeEventListener === "function") {
        motionQuery.removeEventListener("change", onMotionChange);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="intro"
      className="rb-hero -mt-[var(--nav-h)]"
      data-testid="home-hero"
    >
      <div className="rb-stage">
        <canvas ref={canvasRef} className="rb-flow-canvas" aria-hidden="true" />

        <div className="rb-tele" aria-label="Revenue stream diagnostic readout">
          <span className="rb-mono">
            TSM Nexus · 13 Layers · {TOTAL_PARAMS} Parameters
          </span>
          <div className="rb-tele-right">
            <span className="rb-mono" ref={stageLabelRef}>
              {STAGES[0]}
            </span>
            <span className="rb-mono">
              Leak rate{" "}
              <b className="rb-num" ref={leakRateRef}>
                42%
              </b>
            </span>
            <span className="rb-mono">
              <b className="rb-num" ref={recoveryRef}>
                000
              </b>{" "}
              / 100
            </span>
          </div>
        </div>

        <div className="rb-wrap rb-stage-wrap">
          <div className="rb-hls">
            {HEADLINES.map((item, idx) => {
              const isOn = activeStage === idx;
              const Tag = idx === 0 ? "h1" : "div";
              return (
                <Tag
                  key={item.line1}
                  className={`rb-hl${isOn ? " is-on" : ""}`}
                  aria-hidden={idx === 0 ? undefined : !isOn}
                >
                  <span>{item.line1}</span>
                  <span>
                    {item.line2Prefix}
                    <span className="rb-g">{item.accent}</span>
                  </span>
                </Tag>
              );
            })}
          </div>

          <p className="mb-6 max-w-[48ch] font-display text-base leading-relaxed text-white/70 sm:text-lg">
            TSM Nexus finds where your website loses leads and revenue — and what to fix first.
          </p>

          <div className="rb-hero-foot">
            <div className="rb-hero-foot-left">
              <div className="rb-scrollhint rb-mono">
                <i aria-hidden="true" />
                <span>Scroll to repair the stream</span>
              </div>
              <div className="rb-hero-meta">
                <strong>5 founding cohort slots</strong> · Ecommerce &amp; DTC · B2B &amp; SaaS · Professional services
              </div>
            </div>

            <div className="rb-hero-act">
              <p>
                A forensic diagnostic for founders and CEOs. We evaluate your website as a
                commercial system across 13 layers and {TOTAL_PARAMS} parameters, then tell you
                the five things to fix first.
              </p>
              <div className="rb-hero-actions">
                <Link to="/apply" className="rb-btn" data-testid="hero-apply-cta">
                  Claim a founding slot <span className="rb-ar" aria-hidden="true">→</span>
                </Link>
                <Link to="/guide" className="rb-btn rb-btn-line" data-testid="hero-guide-cta">
                  Read the field guide
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

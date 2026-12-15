import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Check,
  CheckSquare,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Layers,
  LayoutDashboard,
  Lock,
  LogOut,
  Menu,
  MessageSquare,
  Search,
  Send,
  TrendingUp,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { LogoLockup } from "@/components/brand/NavBar";
import { LAYERS } from "@/data/guide";
import { buildIcsContent, loadStoredBookings } from "@/data/booking";
import {
  CLIENT_ACCOUNTS,
  authenticateClient,
  loadClientSession,
  loadSowOverrides,
  saveClientSession,
  saveSowOverrides,
} from "@/data/clientPortal";
import "./ClientPortal.css";

const NAV_VIEWS = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "performance", label: "Performance", icon: TrendingUp },
  { id: "scope", label: "Scope of Work", icon: CheckSquare },
  { id: "layers", label: "13-Layer Audit", icon: Layers },
  { id: "reports", label: "Reports & Calls", icon: FileText },
];

const METRIC_OPTIONS = [
  { id: "cvr", label: "Conversion Rate (%)", unit: "%", baselineKey: "baselineCvr" },
  { id: "revenue", label: "Recovered Revenue ($)", unit: "$", baselineKey: null },
  { id: "checkout", label: "Checkout Completion (%)", unit: "%", baselineKey: null },
  { id: "lcp", label: "LCP Speed (s)", unit: "s", baselineKey: null },
];

const SOW_FILTERS = ["All", "Completed", "In Review", "In Progress", "Scheduled"];

function formatChartValue(metricId, val) {
  if (metricId === "revenue") return `$${Number(val).toLocaleString()}`;
  if (metricId === "lcp") return `${Number(val).toFixed(2)}s`;
  return `${Number(val).toFixed(2)}%`;
}

function downloadBrief(client, report) {
  const lines = [
    `TSM NEXUS — CLIENT DIAGNOSTIC BRIEF`,
    `============================================================`,
    `Client: ${client.company} (${client.domain})`,
    `Report: ${report.title}`,
    `Date: ${report.date}`,
    `Plan: ${client.plan} · ${client.sprintLabel}`,
    `Lead Analyst: ${client.leadAnalyst}`,
    ``,
    `EXECUTIVE SUMMARY`,
    `${report.summary}`,
    ``,
    `CURRENT 30-DAY KEY METRICS`,
    ...client.kpis["30D"].map(
      (k) => `- ${k.label}: ${k.value} (${k.delta} vs. baseline ${k.baseline})`,
    ),
    ``,
    `ACTIVE SCOPE OF WORK`,
    ...client.scopeOfWork.map(
      (s) => `- [${s.status}] ${s.title} (${s.layer}) — ${s.impact}`,
    ),
  ].join("\n");

  const blob = new Blob([lines], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${client.id}-${report.id}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  toast.success("Diagnostic brief downloaded");
}

function downloadBookingIcs(booking) {
  const blob = new Blob([buildIcsContent(booking)], {
    type: "text/calendar;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `tsm-nexus-${booking.id.toLowerCase()}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  toast.success("Calendar invite (.ics) downloaded");
}

function StatusLabel({ status }) {
  const key = String(status || "").toLowerCase().replace(/\s+/g, "-");
  return (
    <span className={`cp-status cp-status-${key}`}>
      <span className="cp-status-mark" aria-hidden="true" />
      {status}
    </span>
  );
}

function ChartTooltip({ active, payload, label, metricId }) {
  if (!active || !payload || !payload.length) return null;
  const primary = payload[0];
  const baseline = payload[1];

  return (
    <div className="cp-tooltip">
      <div className="cp-tooltip-label tabular-nums">{label}</div>
      <div className="cp-tooltip-row">
        <span>Current</span>
        <strong className="tabular-nums">
          {formatChartValue(metricId, primary.value)}
        </strong>
      </div>
      {baseline && (
        <div className="cp-tooltip-row is-muted">
          <span>Pre-Audit Baseline</span>
          <strong className="tabular-nums">
            {formatChartValue(metricId, baseline.value)}
          </strong>
        </div>
      )}
    </div>
  );
}

/* ==========================================================================
   LOGIN SCREEN
   ========================================================================== */
function ClientLoginScreen({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const matched = authenticateClient(email, password);
    if (!matched) {
      setError(
        "Invalid email or password. Use your assigned client credentials or pick a sample workspace below.",
      );
      return;
    }
    setError("");
    if (remember) saveClientSession(matched.id);
    toast.success(`Signed in to ${matched.company} workspace`);
    onLogin(matched);
  };

  const quickLogin = (account) => {
    setEmail(account.email);
    setPassword(account.password);
    setError("");
    if (remember) saveClientSession(account.id);
    toast.success(`Signed in to ${account.company} workspace`);
    onLogin(account);
  };

  return (
    <main className="cp-login-shell" data-testid="client-portal-login">
      <div className="cp-login-top">
        <Link to="/" className="cp-login-back">
          <ArrowLeft size={14} aria-hidden="true" />
          Back to TSM Nexus
        </Link>
        <Link to="/book" className="cp-login-book-link">
          Need a consultation? Book a call
          <ArrowUpRight size={14} aria-hidden="true" />
        </Link>
      </div>

      <div className="cp-login-grid">
        {/* Left: Workspace Value Brief */}
        <section className="cp-login-brief">
          <LogoLockup size={36} />
          <p className="rb-mono cp-login-kicker">Client Workspace · Live Telemetry &amp; Scope</p>
          <h1>Track every fix, metric, and deliverable in one place.</h1>
          <p className="cp-login-copy">
            Sign in with your workspace credentials to monitor post-audit conversion
            movement, inspect all 13 diagnostic layers, review completed scope of work,
            and approve upcoming sprint releases.
          </p>

          <dl className="cp-login-pillars">
            <div>
              <dt>Performance Telemetry</dt>
              <dd>Conversion rate, checkout completion, Core Web Vitals LCP, and funnel stage recovery against baseline.</dd>
            </div>
            <div>
              <dt>Scope of Work Ledger</dt>
              <dd>Live status across completed fixes, staging deliverables awaiting sign-off, and upcoming sprint items.</dd>
            </div>
            <div>
              <dt>Direct Review &amp; Calls</dt>
              <dd>Approve releases, leave deliverable feedback, download briefs, and manage weekly sprint calls.</dd>
            </div>
          </dl>
        </section>

        {/* Right: Login Card + Demo Account Switcher */}
        <section className="cp-login-card-wrap">
          <div className="cp-login-card">
            <div className="cp-login-card-head">
              <div className="cp-lock-badge" aria-hidden="true">
                <Lock size={15} />
              </div>
              <div>
                <h2>Client Portal Sign In</h2>
                <p>Enter the credentials provisioned for your website workspace.</p>
              </div>
            </div>

            <form className="cp-login-form" onSubmit={handleSubmit} noValidate>
              <label className="cp-field">
                <span>Work Email</span>
                <input
                  type="email"
                  autoComplete="username"
                  data-testid="portal-email-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  required
                />
              </label>

              <label className="cp-field">
                <span>Password</span>
                <div className="cp-pass-wrap">
                  <input
                    type={showPass ? "text" : "password"}
                    autoComplete="current-password"
                    data-testid="portal-password-input"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter workspace password"
                    required
                  />
                  <button
                    type="button"
                    className="cp-pass-toggle"
                    onClick={() => setShowPass((v) => !v)}
                    aria-label={showPass ? "Hide password" : "Show password"}
                  >
                    {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </label>

              <label className="cp-remember">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                <span>Keep me signed in on this device</span>
              </label>

              {error && (
                <p className="cp-login-error" role="alert" data-testid="portal-login-error">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="cp-submit-btn"
                data-testid="portal-login-submit"
              >
                Sign in to workspace
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            </form>

            {/* Quick-access sample client workspaces */}
            <div className="cp-demo-box">
              <div className="cp-demo-head">
                <span>Preview with sample client credentials</span>
                <span>Click to enter</span>
              </div>
              <div className="cp-demo-list">
                {CLIENT_ACCOUNTS.map((acc) => (
                  <button
                    key={acc.id}
                    type="button"
                    data-testid={`portal-demo-${acc.id}`}
                    className="cp-demo-item"
                    onClick={() => quickLogin(acc)}
                  >
                    <div>
                      <strong>{acc.company}</strong>
                      <span className="tabular-nums">
                        {acc.email} · {acc.password}
                      </span>
                    </div>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

/* ==========================================================================
   AUTHENTICATED CLIENT DASHBOARD WORKSPACE
   ========================================================================== */
export default function ClientPortal() {
  const [client, setClient] = useState(() => loadClientSession());
  const [view, setView] = useState("overview");
  const [range, setRange] = useState("30D");
  const [metricId, setMetricId] = useState("cvr");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Scope of Work interactive filters & overrides
  const [sowFilter, setSowFilter] = useState("All");
  const [sowSearch, setSowSearch] = useState("");
  const [sowOverrides, setSowOverrides] = useState(() => loadSowOverrides());
  const [selectedTaskId, setSelectedTaskId] = useState(null);
  const [commentDraft, setCommentDraft] = useState("");

  // 13-Layer filter
  const [layerFilter, setLayerFilter] = useState("All");

  // Bookings synced live from /book
  const [bookings, setBookings] = useState(() => loadStoredBookings());
  useEffect(() => {
    setBookings(loadStoredBookings());
  }, [client, view]);

  const mergedScope = useMemo(() => {
    if (!client) return [];
    const clientOverrides = sowOverrides[client.id] || {};
    return client.scopeOfWork.map((item) => {
      const ov = clientOverrides[item.id];
      if (!ov) return item;
      return {
        ...item,
        status: ov.status || item.status,
        comments: [...(item.comments || []), ...(ov.comments || [])],
      };
    });
  }, [client, sowOverrides]);

  const sowStats = useMemo(() => {
    const total = mergedScope.length;
    const completed = mergedScope.filter((s) => s.status === "Completed").length;
    const inReview = mergedScope.filter((s) => s.status === "In Review").length;
    const inProgress = mergedScope.filter((s) => s.status === "In Progress").length;
    const pct = total ? Math.round((completed / total) * 100) : 0;
    return { total, completed, inReview, inProgress, pct };
  }, [mergedScope]);

  const filteredScope = useMemo(() => {
    const q = sowSearch.trim().toLowerCase();
    return mergedScope.filter((item) => {
      if (sowFilter !== "All" && item.status !== sowFilter) return false;
      if (
        q &&
        !`${item.title} ${item.layer} ${item.phase} ${item.owner} ${item.impact}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [mergedScope, sowFilter, sowSearch]);

  const activeTask = useMemo(() => {
    if (!mergedScope.length) return null;
    return (
      mergedScope.find((t) => t.id === selectedTaskId) ||
      filteredScope[0] ||
      mergedScope[0]
    );
  }, [mergedScope, filteredScope, selectedTaskId]);

  const handleApproveDeliverable = (taskId) => {
    if (!client) return;
    const next = {
      ...sowOverrides,
      [client.id]: {
        ...(sowOverrides[client.id] || {}),
        [taskId]: {
          ...(sowOverrides[client.id]?.[taskId] || {}),
          status: "Completed",
          comments: [
            ...(sowOverrides[client.id]?.[taskId]?.comments || []),
            {
              author: client.contactName,
              time: "Just now",
              text: "Approved for production deployment.",
            },
          ],
        },
      },
    };
    setSowOverrides(next);
    saveSowOverrides(next);
    toast.success("Deliverable approved & marked Completed");
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!client || !activeTask || !commentDraft.trim()) return;
    const next = {
      ...sowOverrides,
      [client.id]: {
        ...(sowOverrides[client.id] || {}),
        [activeTask.id]: {
          ...(sowOverrides[client.id]?.[activeTask.id] || {}),
          comments: [
            ...(sowOverrides[client.id]?.[activeTask.id]?.comments || []),
            {
              author: client.contactName,
              time: "Just now",
              text: commentDraft.trim(),
            },
          ],
        },
      },
    };
    setSowOverrides(next);
    saveSowOverrides(next);
    setCommentDraft("");
    toast.success("Note added to deliverable");
  };

  const handleSignOut = () => {
    saveClientSession(null);
    setClient(null);
    setView("overview");
    setSelectedTaskId(null);
    toast.message("Signed out of client workspace");
  };

  if (!client) {
    return <ClientLoginScreen onLogin={(acc) => setClient(acc)} />;
  }

  const activeViewLabel =
    NAV_VIEWS.find((v) => v.id === view)?.label || "Overview";
  const activeMetric =
    METRIC_OPTIONS.find((m) => m.id === metricId) || METRIC_OPTIONS[0];
  const chartData = client.series[range] || client.series["30D"];
  const kpiCards = client.kpis[range] || client.kpis["30D"];

  const filteredLayers = LAYERS.filter((layer) => {
    const info = client.layerAudit[layer.n];
    if (layerFilter === "All") return true;
    return info?.status === layerFilter;
  });

  return (
    <div
      className="cp-shell"
      style={{ "--cp-accent": client.accent }}
      data-testid="client-portal-dashboard"
    >
      {/* Mobile sidebar backdrop */}
      {mobileNavOpen && (
        <button
          type="button"
          className="cp-backdrop"
          aria-label="Close workspace navigation"
          onClick={() => setMobileNavOpen(false)}
        />
      )}

      {/* LEFT SIDEBAR */}
      <aside className={`cp-sidebar${mobileNavOpen ? " is-open" : ""}`}>
        <div className="cp-sidebar-top">
          <Link to="/" className="cp-sidebar-logo" aria-label="TSM Nexus home">
            <LogoLockup size={30} />
          </Link>
          <button
            type="button"
            className="cp-sidebar-close"
            onClick={() => setMobileNavOpen(false)}
            aria-label="Close navigation"
          >
            <X size={16} />
          </button>
        </div>

        {/* Active Client Identity */}
        <div className="cp-client-box">
          <div className={`cp-client-logo cp-logo-${client.logoSurface}`}>
            <img
              src={client.logo}
              alt={`${client.company} logo`}
              width="2172"
              height="724"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="cp-client-meta">
            <a
              href={client.website}
              target="_blank"
              rel="noopener noreferrer"
              className="cp-client-domain"
            >
              {client.domain}
              <ExternalLink size={12} aria-hidden="true" />
            </a>
            <div className="cp-client-plan">
              {client.plan} · {client.sprintLabel}
            </div>
          </div>
        </div>

        <nav className="cp-nav" aria-label="Client workspace sections">
          {NAV_VIEWS.map((item) => {
            const Icon = item.icon;
            const isActive = view === item.id;
            return (
              <button
                key={item.id}
                type="button"
                data-testid={`portal-nav-${item.id}`}
                className={`cp-nav-item${isActive ? " is-active" : ""}`}
                onClick={() => {
                  setView(item.id);
                  setMobileNavOpen(false);
                }}
              >
                <Icon size={16} aria-hidden="true" />
                <span>{item.label}</span>
                {item.id === "scope" && sowStats.inReview > 0 && (
                  <span className="cp-nav-count tabular-nums">
                    {sowStats.inReview} review
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="cp-sidebar-footer">
          <div className="cp-user-row">
            <div className="cp-user-avatar" aria-hidden="true">
              {client.contactName
                .split(" ")
                .map((p) => p[0])
                .join("")}
            </div>
            <div className="cp-user-info">
              <strong>{client.contactName}</strong>
              <span>{client.contactRole}</span>
            </div>
          </div>

          <button
            type="button"
            className="cp-signout-btn"
            data-testid="portal-signout-btn"
            onClick={handleSignOut}
          >
            <LogOut size={14} aria-hidden="true" />
            Sign out
          </button>
        </div>
      </aside>

      {/* MAIN WORKSPACE COLUMN */}
      <div className="cp-main-col">
        {/* Top Bar Contract: Breadcrumb left + Controls/Action right */}
        <header className="cp-topbar">
          <div className="cp-topbar-left">
            <button
              type="button"
              className="cp-mobile-menu-btn"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open workspace navigation"
            >
              <Menu size={18} />
            </button>
            <nav className="cp-breadcrumb" aria-label="Breadcrumb">
              <span>Client Portal</span>
              <span aria-hidden="true">/</span>
              <span>{client.company}</span>
              <span aria-hidden="true">/</span>
              <strong>{activeViewLabel}</strong>
            </nav>
          </div>

          <div className="cp-topbar-right">
            {(view === "overview" || view === "performance") && (
              <div className="cp-range-group" role="group" aria-label="Date range">
                {["7D", "30D", "90D"].map((r) => (
                  <button
                    key={r}
                    type="button"
                    data-testid={`portal-range-${r}`}
                    className={range === r ? "is-active" : undefined}
                    onClick={() => setRange(r)}
                  >
                    {r}
                  </button>
                ))}
              </div>
            )}

            <Link
              to="/book?type=client-checkin"
              className="cp-topbar-cta"
              data-testid="portal-book-call-cta"
            >
              <Calendar size={14} aria-hidden="true" />
              Book Review Call
            </Link>
          </div>
        </header>

        <main className="cp-content">
          {/* ===================== VIEW 1: OVERVIEW ===================== */}
          {view === "overview" && (
            <div className="cp-stack" data-testid="portal-view-overview">
              <div className="cp-page-head">
                <div>
                  <h1>{client.company} Performance &amp; Scope</h1>
                  <p>
                    {client.industry} · Lead Analyst: {client.leadAnalyst} ·{" "}
                    <span className="tabular-nums">{client.lastAuditSync}</span>
                  </p>
                </div>
                <div className="cp-sprint-progress-mini">
                  <div className="cp-progress-meta">
                    <span>Scope completion</span>
                    <strong className="tabular-nums">
                      {sowStats.completed}/{sowStats.total} ({sowStats.pct}%)
                    </strong>
                  </div>
                  <div className="cp-progress-track">
                    <div
                      className="cp-progress-fill"
                      style={{ width: `${sowStats.pct}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* 4 KPI Strip */}
              <section className="cp-kpi-grid" aria-label="Key website metrics">
                {kpiCards.map((kpi) => (
                  <div key={kpi.id} className="cp-kpi-card">
                    <div className="cp-kpi-top">
                      <span className="cp-kpi-label">{kpi.label}</span>
                      <span className="cp-kpi-delta tabular-nums">{kpi.delta}</span>
                    </div>
                    <div className="cp-kpi-val tabular-nums">{kpi.value}</div>
                    <div className="cp-kpi-sub">
                      <span className="tabular-nums">Baseline: {kpi.baseline}</span>
                      <span aria-hidden="true">·</span>
                      <span>{kpi.detail}</span>
                    </div>
                  </div>
                ))}
              </section>

              {/* Main Performance Chart + Funnel Recovery */}
              <div className="cp-two-col">
                <section className="cp-panel cp-panel-chart">
                  <div className="cp-panel-head">
                    <div>
                      <h2>{activeMetric.label}</h2>
                      <p>Live post-remediation trend vs. pre-audit baseline ({range})</p>
                    </div>
                    <div className="cp-metric-tabs" role="tablist" aria-label="Chart metric">
                      {METRIC_OPTIONS.map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          role="tab"
                          aria-selected={metricId === m.id}
                          className={metricId === m.id ? "is-active" : undefined}
                          onClick={() => setMetricId(m.id)}
                        >
                          {m.id === "cvr"
                            ? "CVR"
                            : m.id === "revenue"
                              ? "Revenue"
                              : m.id === "checkout"
                                ? "Checkout"
                                : "LCP"}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="cp-chart-box">
                    <ResponsiveContainer width="100%" height={265}>
                      <AreaChart
                        data={chartData}
                        margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
                      >
                        <defs>
                          <linearGradient id="cpAreaFill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={client.accent} stopOpacity={0.3} />
                            <stop offset="100%" stopColor={client.accent} stopOpacity={0.01} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid
                          stroke="rgba(255,255,255,0.06)"
                          vertical={false}
                        />
                        <XAxis
                          dataKey="label"
                          stroke="#8e93aa"
                          tick={{ fill: "#8e93aa", fontSize: 11 }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <YAxis
                          stroke="#8e93aa"
                          tick={{ fill: "#8e93aa", fontSize: 11 }}
                          axisLine={false}
                          tickLine={false}
                          width={54}
                          tickFormatter={(v) =>
                            metricId === "revenue"
                              ? `$${Math.round(v / 1000)}k`
                              : metricId === "lcp"
                                ? `${v}s`
                                : `${v}%`
                          }
                        />
                        <Tooltip content={<ChartTooltip metricId={metricId} />} />
                        <Area
                          type="monotone"
                          dataKey={metricId}
                          stroke={client.accent}
                          strokeWidth={2.2}
                          fill="url(#cpAreaFill)"
                          isAnimationActive={false}
                        />
                        {activeMetric.baselineKey && (
                          <Area
                            type="monotone"
                            dataKey={activeMetric.baselineKey}
                            stroke="rgba(255,255,255,0.34)"
                            strokeDasharray="4 4"
                            strokeWidth={1.4}
                            fill="transparent"
                            isAnimationActive={false}
                          />
                        )}
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </section>

                <section className="cp-panel">
                  <div className="cp-panel-head">
                    <div>
                      <h2>Funnel Stage Recovery</h2>
                      <p>Pre-audit baseline vs. current progression</p>
                    </div>
                  </div>
                  <div className="cp-funnel-list">
                    {client.funnelStages.map((st) => (
                      <div key={st.stage} className="cp-funnel-item">
                        <div className="cp-funnel-row">
                          <strong>{st.stage}</strong>
                          <span className="tabular-nums">
                            {st.baseline}% → <em>{st.current}%</em>
                          </span>
                        </div>
                        <div className="cp-funnel-bars">
                          <div
                            className="cp-bar-base"
                            style={{ width: `${Math.min(100, st.baseline)}%` }}
                          />
                          <div
                            className="cp-bar-curr"
                            style={{ width: `${Math.min(100, st.current)}%` }}
                          />
                        </div>
                        <div className="cp-funnel-note">{st.note}</div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              {/* Active Scope Preview + Pending Approvals */}
              <section className="cp-panel">
                <div className="cp-panel-head">
                  <div>
                    <h2>Active Scope of Work</h2>
                    <p>
                      Recent completed fixes and deliverables awaiting your sign-off
                    </p>
                  </div>
                  <button
                    type="button"
                    className="cp-link-btn"
                    onClick={() => setView("scope")}
                  >
                    Open full ledger
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </button>
                </div>

                <div className="cp-table-wrap">
                  <table className="cp-table">
                    <thead>
                      <tr>
                        <th>Deliverable</th>
                        <th>Layer</th>
                        <th>Status</th>
                        <th>Target / Delivered</th>
                        <th className="cp-right">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mergedScope.slice(0, 5).map((item) => (
                        <tr key={item.id}>
                          <td>
                            <div className="cp-cell-title">{item.title}</div>
                            <div className="cp-cell-sub">{item.impact}</div>
                          </td>
                          <td className="cp-mono-muted">{item.layer}</td>
                          <td>
                            <StatusLabel status={item.status} />
                          </td>
                          <td className="cp-mono-muted tabular-nums">{item.dueDate}</td>
                          <td className="cp-right">
                            {item.status === "In Review" ? (
                              <button
                                type="button"
                                className="cp-approve-btn"
                                data-testid={`overview-approve-${item.id}`}
                                onClick={() => handleApproveDeliverable(item.id)}
                              >
                                <Check size={13} aria-hidden="true" />
                                Approve
                              </button>
                            ) : (
                              <button
                                type="button"
                                className="cp-row-view-btn"
                                onClick={() => {
                                  setSelectedTaskId(item.id);
                                  setView("scope");
                                }}
                              >
                                Inspect
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {/* ===================== VIEW 2: PERFORMANCE ===================== */}
          {view === "performance" && (
            <div className="cp-stack" data-testid="portal-view-performance">
              <div className="cp-page-head">
                <div>
                  <h1>Website Performance &amp; Funnel Telemetry</h1>
                  <p>
                    Device conversion lift and page-level commercial health for{" "}
                    {client.domain}
                  </p>
                </div>
              </div>

              <section className="cp-panel">
                <div className="cp-panel-head">
                  <div>
                    <h2>{activeMetric.label} Trajectory</h2>
                    <p>Window: {range} · Toggle metrics to inspect lift</p>
                  </div>
                  <div className="cp-metric-tabs" role="tablist">
                    {METRIC_OPTIONS.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        role="tab"
                        aria-selected={metricId === m.id}
                        className={metricId === m.id ? "is-active" : undefined}
                        onClick={() => setMetricId(m.id)}
                      >
                        {m.label.split(" ")[0]}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="cp-chart-box">
                  <ResponsiveContainer width="100%" height={280}>
                    <AreaChart
                      data={chartData}
                      margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
                    >
                      <defs>
                        <linearGradient id="cpPerfFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor={client.accent} stopOpacity={0.32} />
                          <stop offset="100%" stopColor={client.accent} stopOpacity={0.01} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                      <XAxis
                        dataKey="label"
                        stroke="#8e93aa"
                        tick={{ fill: "#8e93aa", fontSize: 11 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        stroke="#8e93aa"
                        tick={{ fill: "#8e93aa", fontSize: 11 }}
                        axisLine={false}
                        tickLine={false}
                        width={54}
                        tickFormatter={(v) =>
                          metricId === "revenue"
                            ? `$${Math.round(v / 1000)}k`
                            : metricId === "lcp"
                              ? `${v}s`
                              : `${v}%`
                        }
                      />
                      <Tooltip content={<ChartTooltip metricId={metricId} />} />
                      <Area
                        type="monotone"
                        dataKey={metricId}
                        stroke={client.accent}
                        strokeWidth={2.2}
                        fill="url(#cpPerfFill)"
                        isAnimationActive={false}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </section>

              <div className="cp-two-col">
                <section className="cp-panel">
                  <div className="cp-panel-head">
                    <div>
                      <h2>Device Conversion Lift</h2>
                      <p>Pre-audit baseline vs. post-fix conversion rate</p>
                    </div>
                  </div>
                  <div className="cp-device-grid">
                    {client.deviceSplit.map((d) => (
                      <div key={d.device} className="cp-device-card">
                        <div className="cp-device-title">{d.device}</div>
                        <div className="cp-device-nums tabular-nums">
                          <span>{d.beforeCvr}</span>
                          <span aria-hidden="true">→</span>
                          <strong>{d.afterCvr}</strong>
                        </div>
                        <div className="cp-device-lift tabular-nums">
                          Relative lift {d.lift}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="cp-panel">
                  <div className="cp-panel-head">
                    <div>
                      <h2>Priority Page Telemetry</h2>
                      <p>High-intent pages monitored across the funnel</p>
                    </div>
                  </div>
                  <div className="cp-table-wrap">
                    <table className="cp-table">
                      <thead>
                        <tr>
                          <th>Page Path</th>
                          <th className="cp-right">Sessions</th>
                          <th className="cp-right">Bounce</th>
                          <th className="cp-right">CVR</th>
                          <th>State</th>
                        </tr>
                      </thead>
                      <tbody>
                        {client.pageTelemetry.map((pg) => (
                          <tr key={pg.path}>
                            <td className="cp-mono-cell">{pg.path}</td>
                            <td className="cp-right tabular-nums">{pg.sessions}</td>
                            <td className="cp-right tabular-nums">{pg.bounce}</td>
                            <td className="cp-right tabular-nums">{pg.cvr}</td>
                            <td>
                              <StatusLabel status={pg.status} />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              </div>
            </div>
          )}

          {/* ===================== VIEW 3: SCOPE OF WORK ===================== */}
          {view === "scope" && (
            <div className="cp-stack" data-testid="portal-view-scope">
              <div className="cp-page-head">
                <div>
                  <h1>Scope of Work &amp; Deliverables</h1>
                  <p>
                    {sowStats.completed} of {sowStats.total} deliverables shipped ·{" "}
                    {sowStats.inReview} awaiting sign-off · {sowStats.inProgress} in active build
                  </p>
                </div>
                <div className="cp-sprint-progress-mini">
                  <div className="cp-progress-meta">
                    <span>Overall Sprint Progress</span>
                    <strong className="tabular-nums">{sowStats.pct}%</strong>
                  </div>
                  <div className="cp-progress-track">
                    <div
                      className="cp-progress-fill"
                      style={{ width: `${sowStats.pct}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Filter & Search Toolbar */}
              <div className="cp-toolbar">
                <div className="cp-filter-tabs" role="tablist" aria-label="Filter deliverables by status">
                  {SOW_FILTERS.map((st) => (
                    <button
                      key={st}
                      type="button"
                      role="tab"
                      aria-selected={sowFilter === st}
                      data-testid={`sow-filter-${st.toLowerCase().replace(/\s+/g, "-")}`}
                      className={sowFilter === st ? "is-active" : undefined}
                      onClick={() => setSowFilter(st)}
                    >
                      {st}
                    </button>
                  ))}
                </div>

                <label className="cp-search-box">
                  <Search size={14} aria-hidden="true" />
                  <input
                    type="search"
                    data-testid="sow-search-input"
                    value={sowSearch}
                    onChange={(e) => setSowSearch(e.target.value)}
                    placeholder="Search deliverable, layer, or owner..."
                  />
                </label>
              </div>

              <div className="cp-scope-layout">
                {/* Left: Deliverable Table */}
                <section className="cp-panel cp-panel-flush">
                  {filteredScope.length === 0 ? (
                    <div className="cp-empty-state">
                      <p>No deliverables match the current filter.</p>
                      <button
                        type="button"
                        className="cp-row-view-btn"
                        onClick={() => {
                          setSowFilter("All");
                          setSowSearch("");
                        }}
                      >
                        Reset filters
                      </button>
                    </div>
                  ) : (
                    <div className="cp-table-wrap">
                      <table className="cp-table">
                        <thead>
                          <tr>
                            <th>Deliverable</th>
                            <th>Phase</th>
                            <th>Status</th>
                            <th>Target Date</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredScope.map((item) => {
                            const isSelected = activeTask?.id === item.id;
                            return (
                              <tr
                                key={item.id}
                                data-testid={`sow-row-${item.id}`}
                                className={`cp-clickable-row${isSelected ? " is-selected" : ""}`}
                                onClick={() => setSelectedTaskId(item.id)}
                              >
                                <td>
                                  <div className="cp-cell-title">{item.title}</div>
                                  <div className="cp-cell-sub">{item.layer}</div>
                                </td>
                                <td className="cp-mono-muted">{item.phase}</td>
                                <td>
                                  <StatusLabel status={item.status} />
                                </td>
                                <td className="cp-mono-muted tabular-nums">
                                  {item.dueDate}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>

                {/* Right: Selected Deliverable Inspector & Sign-Off */}
                {activeTask && (
                  <aside className="cp-panel cp-task-detail" data-testid="sow-detail-panel">
                    <div className="cp-task-head">
                      <span className="cp-mono-accent">{activeTask.layer}</span>
                      <StatusLabel status={activeTask.status} />
                    </div>
                    <h3>{activeTask.title}</h3>
                    <p className="cp-task-meta">
                      {activeTask.phase} · Owner: {activeTask.owner} · Target:{" "}
                      <span className="tabular-nums">{activeTask.dueDate}</span>
                    </p>

                    <div className="cp-task-section">
                      <span>Execution Summary</span>
                      <p>{activeTask.deliverableNote}</p>
                    </div>

                    <div className="cp-task-section">
                      <span>Measured / Expected Commercial Impact</span>
                      <p>{activeTask.impact}</p>
                    </div>

                    {activeTask.status === "In Review" && (
                      <button
                        type="button"
                        className="cp-approve-full-btn"
                        data-testid="sow-approve-btn"
                        onClick={() => handleApproveDeliverable(activeTask.id)}
                      >
                        <Check size={15} aria-hidden="true" />
                        Approve Deliverable for Production
                      </button>
                    )}

                    <div className="cp-comments">
                      <div className="cp-comments-head">
                        <MessageSquare size={14} aria-hidden="true" />
                        <span>Deliverable Notes ({activeTask.comments?.length || 0})</span>
                      </div>

                      {activeTask.comments && activeTask.comments.length > 0 ? (
                        <ul className="cp-comment-list">
                          {activeTask.comments.map((c, idx) => (
                            <li key={`${activeTask.id}-c-${idx}`}>
                              <div className="cp-comment-top">
                                <strong>{c.author}</strong>
                                <span>{c.time}</span>
                              </div>
                              <p>{c.text}</p>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="cp-comment-empty">
                          No comments yet. Leave a note for your TSM Nexus team below.
                        </p>
                      )}

                      <form className="cp-comment-form" onSubmit={handleAddComment}>
                        <input
                          type="text"
                          data-testid="sow-comment-input"
                          value={commentDraft}
                          onChange={(e) => setCommentDraft(e.target.value)}
                          placeholder="Add feedback or question on this deliverable..."
                        />
                        <button
                          type="submit"
                          data-testid="sow-comment-submit"
                          aria-label="Send comment"
                        >
                          <Send size={14} />
                        </button>
                      </form>
                    </div>
                  </aside>
                )}
              </div>
            </div>
          )}

          {/* ===================== VIEW 4: 13-LAYER AUDIT ===================== */}
          {view === "layers" && (
            <div className="cp-stack" data-testid="portal-view-layers">
              <div className="cp-page-head">
                <div>
                  <h1>13-Layer Diagnostic Matrix</h1>
                  <p>
                    Live parameter audit status across all 13 TSM Nexus layers for{" "}
                    {client.company}
                  </p>
                </div>
                <div className="cp-filter-tabs" role="tablist" aria-label="Filter layers">
                  {["All", "Resolved", "In Progress", "Monitored", "Priority"].map((st) => (
                    <button
                      key={st}
                      type="button"
                      role="tab"
                      aria-selected={layerFilter === st}
                      className={layerFilter === st ? "is-active" : undefined}
                      onClick={() => setLayerFilter(st)}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <section className="cp-panel cp-panel-flush">
                <div className="cp-table-wrap">
                  <table className="cp-table">
                    <thead>
                      <tr>
                        <th>Layer</th>
                        <th>Diagnostic Focus</th>
                        <th>Parameters Cleared</th>
                        <th>Status</th>
                        <th>Active Audit Note</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredLayers.map((layer) => {
                        const audit = client.layerAudit[layer.n] || {
                          status: "Monitored",
                          score: "10/11",
                          note: "Under ongoing monitoring.",
                        };
                        return (
                          <tr key={layer.n}>
                            <td>
                              <div className="cp-layer-cell">
                                <span className="cp-mono-accent tabular-nums">{layer.n}</span>
                                <strong>{layer.name}</strong>
                              </div>
                            </td>
                            <td className="cp-cell-sub">{layer.question}</td>
                            <td className="cp-mono-cell tabular-nums">{audit.score}</td>
                            <td>
                              <StatusLabel status={audit.status} />
                            </td>
                            <td className="cp-cell-sub">{audit.note}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {/* ===================== VIEW 5: REPORTS & CALLS ===================== */}
          {view === "reports" && (
            <div className="cp-stack" data-testid="portal-view-reports">
              <div className="cp-page-head">
                <div>
                  <h1>Reports &amp; Scheduled Calls</h1>
                  <p>
                    Download diagnostic briefs and manage your upcoming TSM Nexus review
                    sessions
                  </p>
                </div>
              </div>

              <div className="cp-two-col">
                <section className="cp-panel">
                  <div className="cp-panel-head">
                    <div>
                      <h2>Diagnostic Reports &amp; Briefs</h2>
                      <p>Export formatted summaries for internal stakeholder reviews</p>
                    </div>
                  </div>
                  <div className="cp-report-list">
                    {client.reports.map((rep) => (
                      <div key={rep.id} className="cp-report-row">
                        <div>
                          <div className="cp-cell-title">{rep.title}</div>
                          <div className="cp-cell-sub">
                            {rep.type} · <span className="tabular-nums">{rep.date}</span>
                          </div>
                          <p className="cp-report-desc">{rep.summary}</p>
                        </div>
                        <button
                          type="button"
                          className="cp-row-view-btn"
                          onClick={() => downloadBrief(client, rep)}
                        >
                          <Download size={14} aria-hidden="true" />
                          Export
                        </button>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="cp-panel">
                  <div className="cp-panel-head">
                    <div>
                      <h2>Upcoming Scheduled Calls</h2>
                      <p>Synced live with sessions scheduled in TSM Nexus Booking</p>
                    </div>
                    <Link to="/book?type=client-checkin" className="cp-link-btn">
                      Schedule new call
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  </div>

                  {bookings.length === 0 ? (
                    <div className="cp-empty-state">
                      <p>No upcoming review calls booked yet.</p>
                      <Link to="/book?type=client-checkin" className="cp-topbar-cta">
                        <Calendar size={14} aria-hidden="true" />
                        Book Sprint Review Call
                      </Link>
                    </div>
                  ) : (
                    <div className="cp-call-list">
                      {bookings.map((b) => (
                        <div key={b.id} className="cp-call-row">
                          <div>
                            <div className="cp-call-top">
                              <span className="cp-mono-accent tabular-nums">{b.id}</span>
                              <strong>{b.sessionTitle}</strong>
                            </div>
                            <div className="cp-cell-sub tabular-nums">
                              {b.dateDisplay} · {b.timeDisplay} ({b.duration} min)
                            </div>
                            <div className="cp-cell-sub">{b.meetingUrl}</div>
                          </div>
                          <button
                            type="button"
                            className="cp-row-view-btn"
                            onClick={() => downloadBookingIcs(b)}
                          >
                            <Download size={13} aria-hidden="true" />
                            .ics
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

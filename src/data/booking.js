// TSM Nexus — Booking System Configuration & Local Persistence

export const BOOKING_STORAGE_KEY = "tsm_nexus_bookings_v1";

export const BOOKING_HOST = {
  name: "Monish Prakash",
  initials: "MP",
  role: "Principal Diagnostic Lead · TSM Nexus",
  location: "Google Meet · Link sent automatically",
  responseNote: "Prepared with a preliminary review of your website before we meet.",
};

export const SESSION_TYPES = [
  {
    id: "diagnostic-discovery",
    title: "Diagnostic Discovery Call",
    duration: 30,
    tag: "New enquiries",
    accent: "#12D2FF",
    summary:
      "A focused 30-minute conversation to walk through your storefront or SaaS funnel and pinpoint where commercial leakage starts.",
    agenda: [
      "Five-second positioning and above-the-fold clarity check",
      "Identification of your highest-leverage funnel friction zones",
      "Clear recommendation on whether a full 144-parameter audit fits",
    ],
  },
  {
    id: "full-audit-review",
    title: "13-Layer Audit Scoping",
    duration: 45,
    tag: "Deep dive",
    accent: "#9855FF",
    summary:
      "Structured 45-minute scoping session mapping your revenue model, analytics stack, and priority pages across all 13 diagnostic layers.",
    agenda: [
      "Business context, unit economics, and conversion objective alignment",
      "Walkthrough of deliverables, 72-hour diagnostic cadence, and sprint plan",
      "Access checklist for analytics, storefront, and funnel telemetry",
    ],
  },
  {
    id: "cohort-strategy",
    title: "Founding Cohort Evaluation",
    duration: 60,
    tag: "Limited seats",
    accent: "#3BE0A4",
    summary:
      "Dedicated 60-minute strategy review for founders applying to the 5-company Founding Cohort full implementation cycle.",
    agenda: [
      "End-to-end journey teardown from acquisition to checkout or demo",
      "Prioritized commercial impact model across top 5 leak points",
      "Cohort timeline, accountability milestones, and portal onboarding",
    ],
  },
  {
    id: "client-checkin",
    title: "Client Sprint Review Call",
    duration: 30,
    tag: "Active clients",
    accent: "#38BDF8",
    summary:
      "Weekly working session for active TSM Nexus portal clients to review live KPI movement, approve deliverables, and align next sprint work.",
    agenda: [
      "Week-over-week conversion, LCP speed, and funnel recovery review",
      "Live QA walkthrough of deliverables currently in client review",
      "Scope prioritization for the upcoming implementation sprint",
    ],
  },
];

export const TIMEZONES = [
  { id: "Asia/Kolkata", label: "India Standard Time (IST · UTC+5:30)", offsetMin: 330 },
  { id: "Europe/London", label: "London (GMT · UTC+0:00)", offsetMin: 0 },
  { id: "Europe/Berlin", label: "Central European Time (CET · UTC+1:00)", offsetMin: 60 },
  { id: "America/New_York", label: "Eastern Time (EST · UTC-5:00)", offsetMin: -300 },
  { id: "America/Los_Angeles", label: "Pacific Time (PST · UTC-8:00)", offsetMin: -480 },
  { id: "Asia/Singapore", label: "Singapore (SGT · UTC+8:00)", offsetMin: 480 },
  { id: "UTC", label: "Coordinated Universal Time (UTC)", offsetMin: 0 },
];

export const FOCUS_AREAS = [
  "Conversion & Checkout Friction",
  "Positioning & Above-the-Fold Clarity",
  "Mobile UX & Speed Performance",
  "Full 13-Layer / 144-Parameter Audit",
  "Active Client Sprint & Scope Review",
];

// Base host availability in UTC minutes from midnight (10:00 IST to 19:30 IST => 04:30 UTC to 14:00 UTC)
const BASE_UTC_SLOTS = [
  270, // 04:30 UTC (10:00 IST)
  300, // 05:00 UTC
  330, // 05:30 UTC
  390, // 06:30 UTC
  420, // 07:00 UTC
  480, // 08:00 UTC
  510, // 08:30 UTC
  570, // 09:30 UTC
  600, // 10:00 UTC
  660, // 11:00 UTC
  720, // 12:00 UTC
  780, // 13:00 UTC
  810, // 13:30 UTC
];

export function formatMinutes(totalMinutes, use24Hour = false) {
  const normalized = ((totalMinutes % 1440) + 1440) % 1440;
  const hours24 = Math.floor(normalized / 60);
  const mins = normalized % 60;
  const mm = String(mins).padStart(2, "0");

  if (use24Hour) {
    return `${String(hours24).padStart(2, "0")}:${mm}`;
  }
  const period = hours24 >= 12 ? "PM" : "AM";
  const hours12 = hours24 % 12 || 12;
  return `${hours12}:${mm} ${period}`;
}

export function getSlotsForDate(dateKey, tzOffsetMin, existingBookings = []) {
  // Deterministic realistic daily availability variation per calendar date
  const seed = dateKey
    .split("-")
    .reduce((acc, part) => acc + Number(part || 0), 0);

  const bookedUtcSet = new Set(
    existingBookings
      .filter((b) => b.dateKey === dateKey && b.status !== "cancelled")
      .map((b) => b.utcMinutes),
  );

  return BASE_UTC_SLOTS.filter((_, idx) => (idx + seed) % 5 !== 0).map((utcMinutes) => {
    const localMinutes = utcMinutes + tzOffsetMin;
    const dayShift = localMinutes < 0 ? -1 : localMinutes >= 1440 ? 1 : 0;
    return {
      utcMinutes,
      localMinutes,
      dayShift,
      booked: bookedUtcSet.has(utcMinutes),
    };
  });
}

export function loadStoredBookings() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(BOOKING_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveStoredBookings(bookings) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(BOOKING_STORAGE_KEY, JSON.stringify(bookings));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function buildIcsContent(booking) {
  const [y, m, d] = booking.dateKey.split("-").map(Number);
  const startUtc = new Date(Date.UTC(y, m - 1, d, 0, booking.utcMinutes));
  const endUtc = new Date(startUtc.getTime() + booking.duration * 60000);

  const fmtUtc = (dt) =>
    dt.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//TSM Nexus//Booking Studio//EN",
    "BEGIN:VEVENT",
    `UID:${booking.id}@tsmnexus.com`,
    `DTSTAMP:${fmtUtc(new Date())}`,
    `DTSTART:${fmtUtc(startUtc)}`,
    `DTEND:${fmtUtc(endUtc)}`,
    `SUMMARY:TSM Nexus — ${booking.sessionTitle} (${booking.company || booking.name})`,
    `DESCRIPTION:Host: ${BOOKING_HOST.name}\\nFocus: ${booking.focusArea}\\nWebsite: ${booking.website}\\nMeeting Link: ${booking.meetingUrl}`,
    `LOCATION:${booking.meetingUrl}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

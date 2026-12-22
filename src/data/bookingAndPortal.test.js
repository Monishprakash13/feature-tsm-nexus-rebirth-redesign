import {
  TIMEZONES,
  formatMinutes,
  getSlotsForDate,
  buildIcsContent,
} from "./booking";
import { CLIENT_ACCOUNTS, authenticateClient } from "./clientPortal";
import { getPageMetadata } from "../lib/seo";

describe("Calendly-style booking data utilities", () => {
  it("formats minutes accurately in 12h and 24h modes", () => {
    expect(formatMinutes(570, false)).toBe("9:30 AM");
    expect(formatMinutes(570, true)).toBe("09:30");
    expect(formatMinutes(810, false)).toBe("1:30 PM");
    expect(formatMinutes(810, true)).toBe("13:30");
  });

  it("generates date slots with timezone offsets and flags already-booked slots", () => {
    const dateKey = "2027-01-11";
    const tzOffset = TIMEZONES[0].offsetMin;
    const slots = getSlotsForDate(dateKey, tzOffset, []);
    expect(slots.length).toBeGreaterThan(0);
    expect(slots.every((s) => !s.booked)).toBe(true);

    const existing = [
      {
        dateKey,
        utcMinutes: slots[0].utcMinutes,
        status: "confirmed",
      },
    ];
    const updatedSlots = getSlotsForDate(dateKey, tzOffset, existing);
    expect(updatedSlots[0].booked).toBe(true);
    expect(updatedSlots.filter((s) => !s.booked).length).toBe(slots.length - 1);
  });

  it("generates a valid RFC 5545 .ics calendar file", () => {
    const ics = buildIcsContent({
      id: "bk_test_1",
      sessionTitle: "Website Revenue Diagnostic Discovery",
      duration: 30,
      dateKey: "2027-01-11",
      utcMinutes: 600,
      name: "Elena Vance",
      company: "Brinovelle",
      focusArea: "Checkout drop-off",
      website: "https://brinovelle.ai.studio/",
      meetingUrl: "https://meet.google.com/tsm-nx42-rev",
    });

    expect(ics).toContain("BEGIN:VCALENDAR");
    expect(ics).toContain("BEGIN:VEVENT");
    expect(ics).toContain("SUMMARY:TSM Nexus — Website Revenue Diagnostic Discovery (Brinovelle)");
    expect(ics).toContain("END:VCALENDAR");
  });
});

describe("Client Performance Portal authentication & data", () => {
  it("authenticates valid client credentials and rejects invalid ones", () => {
    expect(authenticateClient("wrong@example.com", "badpass")).toBeNull();
    expect(authenticateClient("elena@brinovelle.com", "wrong")).toBeNull();

    for (const acc of CLIENT_ACCOUNTS) {
      const matched = authenticateClient(acc.email.toUpperCase(), acc.password);
      expect(matched).not.toBeNull();
      expect(matched.id).toBe(acc.id);
      expect(matched.scopeOfWork.length).toBeGreaterThanOrEqual(5);
      expect(Object.keys(matched.layerAudit)).toHaveLength(13);
      expect(matched.series["30D"].length).toBeGreaterThan(0);
      expect(matched.reports.length).toBeGreaterThan(0);
    }
  });

  it("configures SEO metadata properly for /book, /portal, and /dashboard", () => {
    const bookMeta = getPageMetadata("/book");
    expect(bookMeta.canonical).toBe("https://www.tsmnexus.com/book");
    expect(bookMeta.robots).toBeUndefined();

    const portalMeta = getPageMetadata("/portal");
    expect(portalMeta.robots).toBe("noindex, nofollow");
    expect(portalMeta.canonical).toBeNull();

    const dashboardMeta = getPageMetadata("/dashboard");
    expect(dashboardMeta.robots).toBe("noindex, nofollow");
    expect(dashboardMeta.canonical).toBeNull();
  });
});

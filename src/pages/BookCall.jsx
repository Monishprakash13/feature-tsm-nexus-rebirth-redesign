import React, { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  addDays,
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  format,
  isBefore,
  isSameDay,
  isWeekend,
  startOfDay,
  startOfMonth,
  subMonths,
} from "date-fns";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Download,
  Globe,
  RefreshCw,
  Trash2,
  UserPlus,
  Video,
} from "lucide-react";
import { toast } from "sonner";
import BrandLayout from "@/components/brand/BrandLayout";
import {
  BOOKING_HOST,
  FOCUS_AREAS,
  SESSION_TYPES,
  TIMEZONES,
  buildIcsContent,
  formatMinutes,
  getSlotsForDate,
  loadStoredBookings,
  saveStoredBookings,
} from "@/data/booking";
import "./BookCall.css";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function getNextBusinessDay(fromDate) {
  let cursor = startOfDay(addDays(fromDate, 1));
  while (isWeekend(cursor)) {
    cursor = addDays(cursor, 1);
  }
  return cursor;
}

function getMondayOffset(date) {
  const day = date.getDay(); // 0 Sun .. 6 Sat
  return day === 0 ? 6 : day - 1;
}

function downloadIcsFile(booking) {
  const content = buildIcsContent(booking);
  const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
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

export default function BookCall() {
  const [searchParams] = useSearchParams();
  const initialSessionId = useMemo(() => {
    const param = searchParams.get("type");
    return SESSION_TYPES.some((s) => s.id === param)
      ? param
      : SESSION_TYPES[0].id;
  }, [searchParams]);

  const today = useMemo(() => startOfDay(new Date()), []);
  const defaultSelectedDate = useMemo(() => getNextBusinessDay(today), [today]);

  const [sessionId, setSessionId] = useState(initialSessionId);
  const [viewMonth, setViewMonth] = useState(() => startOfMonth(defaultSelectedDate));
  const [selectedDate, setSelectedDate] = useState(defaultSelectedDate);
  const [timezoneId, setTimezoneId] = useState(TIMEZONES[0].id);
  const [use24Hour, setUse24Hour] = useState(false);

  const [selectedSlotUtc, setSelectedSlotUtc] = useState(null);
  const [step, setStep] = useState("select"); // "select" | "details" | "confirmed"
  const [reschedulingId, setReschedulingId] = useState(null);

  const [bookings, setBookings] = useState(() => loadStoredBookings());
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    website: "",
    focusArea: FOCUS_AREAS[0],
    guests: "",
    notes: "",
  });
  const [showGuests, setShowGuests] = useState(false);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    setSessionId(initialSessionId);
  }, [initialSessionId]);

  const activeSession = useMemo(
    () => SESSION_TYPES.find((s) => s.id === sessionId) || SESSION_TYPES[0],
    [sessionId],
  );

  const activeTimezone = useMemo(
    () => TIMEZONES.find((t) => t.id === timezoneId) || TIMEZONES[0],
    [timezoneId],
  );

  const selectedDateKey = format(selectedDate, "yyyy-MM-dd");

  const monthDays = useMemo(() => {
    const start = startOfMonth(viewMonth);
    const end = endOfMonth(viewMonth);
    return eachDayOfInterval({ start, end });
  }, [viewMonth]);

  const leadingBlanks = useMemo(
    () => getMondayOffset(startOfMonth(viewMonth)),
    [viewMonth],
  );

  const activeBookingsForCalendar = useMemo(
    () => bookings.filter((b) => b.id !== reschedulingId && b.status !== "cancelled"),
    [bookings, reschedulingId],
  );

  const daySlots = useMemo(
    () =>
      getSlotsForDate(
        selectedDateKey,
        activeTimezone.offsetMin,
        activeBookingsForCalendar,
      ),
    [selectedDateKey, activeTimezone.offsetMin, activeBookingsForCalendar],
  );

  const availableSlots = useMemo(
    () => daySlots.filter((slot) => !slot.booked),
    [daySlots],
  );

  const activeSlotObj = useMemo(
    () => daySlots.find((s) => s.utcMinutes === selectedSlotUtc) || null,
    [daySlots, selectedSlotUtc],
  );

  const canGoPrevMonth = useMemo(
    () => !isBefore(subMonths(viewMonth, 1), startOfMonth(today)),
    [viewMonth, today],
  );

  const handleSelectDate = (day) => {
    setSelectedDate(day);
    setSelectedSlotUtc(null);
  };

  const handleConfirmSlot = () => {
    if (selectedSlotUtc === null) return;
    setFormError("");
    setStep("details");
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.email.includes("@")) {
      setFormError("Please enter your full name and a valid work email.");
      return;
    }
    if (selectedSlotUtc === null || !activeSlotObj) {
      setFormError("Please pick a valid time slot first.");
      setStep("select");
      return;
    }

    setFormError("");
    const refCode = reschedulingId || `TSM-${Math.floor(1000 + Math.random() * 9000)}`;
    const roomSlug = refCode.toLowerCase().replace(/[^a-z0-9]/g, "");

    const record = {
      id: refCode,
      sessionId: activeSession.id,
      sessionTitle: activeSession.title,
      duration: activeSession.duration,
      dateKey: selectedDateKey,
      dateDisplay: format(selectedDate, "EEEE, MMMM d, yyyy"),
      utcMinutes: selectedSlotUtc,
      timeDisplay: formatMinutes(activeSlotObj.localMinutes, use24Hour),
      timezoneId: activeTimezone.id,
      timezoneLabel: activeTimezone.label,
      name: form.name.trim(),
      email: form.email.trim(),
      company: form.company.trim(),
      website: form.website.trim() || "Not provided",
      focusArea: form.focusArea,
      guests: form.guests.trim(),
      notes: form.notes.trim(),
      meetingUrl: `https://meet.google.com/tsm-${roomSlug}`,
      status: "confirmed",
      createdAt: new Date().toISOString(),
    };

    const nextBookings = reschedulingId
      ? bookings.map((b) => (b.id === reschedulingId ? record : b))
      : [record, ...bookings];

    setBookings(nextBookings);
    saveStoredBookings(nextBookings);
    setConfirmedBooking(record);
    setReschedulingId(null);
    setStep("confirmed");
    toast.success(
      reschedulingId ? "Session rescheduled successfully" : "Booking confirmed",
    );
  };

  const handleStartReschedule = (booking) => {
    setReschedulingId(booking.id);
    setSessionId(booking.sessionId);
    setForm({
      name: booking.name,
      email: booking.email,
      company: booking.company,
      website: booking.website === "Not provided" ? "" : booking.website,
      focusArea: booking.focusArea || FOCUS_AREAS[0],
      guests: booking.guests || "",
      notes: booking.notes || "",
    });
    setSelectedSlotUtc(null);
    setStep("select");
    window.scrollTo({ top: 0, behavior: "smooth" });
    toast.message(`Pick a new date & time for ${booking.id}`);
  };

  const handleCancelBooking = (id) => {
    const next = bookings.filter((b) => b.id !== id);
    setBookings(next);
    saveStoredBookings(next);
    if (confirmedBooking?.id === id) {
      setConfirmedBooking(null);
      setStep("select");
    }
    toast.success("Scheduled session cancelled");
  };

  const handleCopyMeetLink = (url) => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    toast.success("Meeting link copied");
  };

  const resetForNewBooking = () => {
    setReschedulingId(null);
    setSelectedSlotUtc(null);
    setConfirmedBooking(null);
    setStep("select");
  };

  return (
    <BrandLayout>
      <div className="book-page" data-testid="booking-page">
        <section className="book-hero">
          <div className="book-container">
            <div className="book-hero-grid">
              <div>
                <p className="rb-mono">Schedule · Live Consultation Calendar</p>
                <h1 className="book-hero-title">
                  Book your diagnostic session.
                </h1>
              </div>
              <div className="book-hero-side">
                <p>
                  Select a session format, choose an available date in your local
                  timezone, and lock in a live Google Meet review directly on our
                  calendar.
                </p>
                <div className="book-hero-links">
                  <Link to="/portal" className="book-inline-link">
                    Already an active client? Open Client Portal
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="book-main">
          <div className="book-container">
            {/* Session type selector strip */}
            <div
              className="book-session-strip"
              role="tablist"
              aria-label="Consultation session types"
            >
              {SESSION_TYPES.map((s) => {
                const isActive = s.id === sessionId;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    data-testid={`session-type-${s.id}`}
                    className={`book-session-tab${isActive ? " is-active" : ""}`}
                    style={{ "--session-accent": s.accent }}
                    onClick={() => {
                      setSessionId(s.id);
                      setSelectedSlotUtc(null);
                      if (step === "confirmed") setStep("select");
                    }}
                  >
                    <div className="book-session-tab-top">
                      <span className="book-session-dur tabular-nums">
                        {s.duration} min
                      </span>
                      <span className="book-session-tag">{s.tag}</span>
                    </div>
                    <div className="book-session-title">{s.title}</div>
                  </button>
                );
              })}
            </div>

            {reschedulingId && (
              <div className="book-reschedule-banner" role="status">
                <span>
                  Rescheduling booking <strong className="tabular-nums">{reschedulingId}</strong> — pick a new date and time below.
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setReschedulingId(null);
                    setStep("select");
                  }}
                >
                  Cancel reschedule
                </button>
              </div>
            )}

            {/* Main Calendly-style 3-column scheduler studio */}
            <div
              className={`book-studio book-step-${step}`}
              style={{ "--session-accent": activeSession.accent }}
              data-testid="booking-studio"
            >
              {/* LEFT PANE: Host & Session Brief */}
              <aside className="book-pane book-pane-info">
                <div className="book-host-row">
                  <div className="book-host-avatar" aria-hidden="true">
                    {BOOKING_HOST.initials}
                  </div>
                  <div>
                    <div className="book-host-name">{BOOKING_HOST.name}</div>
                    <div className="book-host-role">{BOOKING_HOST.role}</div>
                  </div>
                </div>

                <h2 className="book-active-title">{activeSession.title}</h2>
                <p className="book-active-summary">{activeSession.summary}</p>

                <dl className="book-meta-list">
                  <div>
                    <dt aria-label="Duration">
                      <Clock size={15} aria-hidden="true" />
                    </dt>
                    <dd className="tabular-nums">{activeSession.duration} minutes</dd>
                  </div>
                  <div>
                    <dt aria-label="Location">
                      <Video size={15} aria-hidden="true" />
                    </dt>
                    <dd>{BOOKING_HOST.location}</dd>
                  </div>
                  <div>
                    <dt aria-label="Timezone">
                      <Globe size={15} aria-hidden="true" />
                    </dt>
                    <dd>{activeTimezone.label}</dd>
                  </div>
                  {(step === "details" || step === "confirmed") && activeSlotObj && (
                    <div className="book-meta-highlight">
                      <dt aria-label="Selected slot">
                        <Calendar size={15} aria-hidden="true" />
                      </dt>
                      <dd className="tabular-nums">
                        {formatMinutes(activeSlotObj.localMinutes, use24Hour)} ·{" "}
                        {format(selectedDate, "EEE, MMM d, yyyy")}
                      </dd>
                    </div>
                  )}
                </dl>

                <div className="book-agenda">
                  <div className="book-agenda-label">What we cover</div>
                  <ul>
                    {activeSession.agenda.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>

                <p className="book-prep-note">{BOOKING_HOST.responseNote}</p>
              </aside>

              {/* CENTER + RIGHT PANES: Step 1 (Calendar + Slots) */}
              {step === "select" && (
                <>
                  <div className="book-pane book-pane-calendar">
                    <div className="book-pane-head">
                      <h3>Select a Date</h3>
                      <div className="book-month-nav">
                        <button
                          type="button"
                          onClick={() => canGoPrevMonth && setViewMonth(subMonths(viewMonth, 1))}
                          disabled={!canGoPrevMonth}
                          aria-label="Previous month"
                        >
                          <ChevronLeft size={16} aria-hidden="true" />
                        </button>
                        <span className="book-month-label tabular-nums">
                          {format(viewMonth, "MMMM yyyy")}
                        </span>
                        <button
                          type="button"
                          onClick={() => setViewMonth(addMonths(viewMonth, 1))}
                          aria-label="Next month"
                        >
                          <ChevronRight size={16} aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    <div className="book-cal-weekdays" aria-hidden="true">
                      {WEEKDAYS.map((day) => (
                        <span key={day}>{day}</span>
                      ))}
                    </div>

                    <div className="book-cal-grid" role="grid" aria-label="Available booking dates">
                      {Array.from({ length: leadingBlanks }).map((_, i) => (
                        <span key={`blank-${i}`} className="book-cal-blank" aria-hidden="true" />
                      ))}
                      {monthDays.map((day) => {
                        const isPast = isBefore(day, today) || isSameDay(day, today);
                        const disabled = isPast || isWeekend(day);
                        const isSelected = isSameDay(day, selectedDate);
                        const dateKey = format(day, "yyyy-MM-dd");

                        return (
                          <button
                            key={dateKey}
                            type="button"
                            disabled={disabled}
                            data-testid={`cal-day-${dateKey}`}
                            aria-pressed={isSelected}
                            aria-label={format(day, "EEEE, MMMM d, yyyy")}
                            className={`book-cal-day tabular-nums${
                              isSelected ? " is-selected" : ""
                            }${!disabled ? " is-available" : ""}`}
                            onClick={() => handleSelectDate(day)}
                          >
                            {format(day, "d")}
                          </button>
                        );
                      })}
                    </div>

                    <div className="book-tz-bar">
                      <label htmlFor="booking-timezone" className="book-tz-label">
                        <Globe size={14} aria-hidden="true" />
                        Time zone
                      </label>
                      <div className="book-tz-controls">
                        <select
                          id="booking-timezone"
                          value={timezoneId}
                          onChange={(e) => {
                            setTimezoneId(e.target.value);
                            setSelectedSlotUtc(null);
                          }}
                          className="book-tz-select"
                          data-testid="booking-timezone-select"
                        >
                          {TIMEZONES.map((tz) => (
                            <option key={tz.id} value={tz.id}>
                              {tz.label}
                            </option>
                          ))}
                        </select>

                        <div className="book-format-toggle" role="group" aria-label="Time format">
                          <button
                            type="button"
                            className={!use24Hour ? "is-active" : undefined}
                            onClick={() => setUse24Hour(false)}
                          >
                            12h
                          </button>
                          <button
                            type="button"
                            className={use24Hour ? "is-active" : undefined}
                            onClick={() => setUse24Hour(true)}
                          >
                            24h
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="book-pane book-pane-slots">
                    <div className="book-slots-head">
                      <h3 className="tabular-nums">
                        {format(selectedDate, "EEEE, MMM d")}
                      </h3>
                      <span className="book-slots-count tabular-nums">
                        {availableSlots.length} slots open
                      </span>
                    </div>

                    {availableSlots.length === 0 ? (
                      <div className="book-slots-empty">
                        <p>No remaining openings on this date.</p>
                        <button
                          type="button"
                          className="book-secondary-btn"
                          onClick={() => handleSelectDate(getNextBusinessDay(selectedDate))}
                        >
                          Jump to next available day
                        </button>
                      </div>
                    ) : (
                      <div className="book-slots-list" role="listbox" aria-label="Available time slots">
                        {availableSlots.map((slot) => {
                          const isPicked = selectedSlotUtc === slot.utcMinutes;
                          const label = formatMinutes(slot.localMinutes, use24Hour);
                          return (
                            <div
                              key={slot.utcMinutes}
                              className={`book-slot-row${isPicked ? " is-picked" : ""}`}
                            >
                              <button
                                type="button"
                                role="option"
                                aria-selected={isPicked}
                                data-testid={`slot-${slot.utcMinutes}`}
                                className="book-slot-time tabular-nums"
                                onClick={() => setSelectedSlotUtc(slot.utcMinutes)}
                              >
                                {label}
                                {slot.dayShift !== 0 && (
                                  <small>{slot.dayShift > 0 ? "+1d" : "-1d"}</small>
                                )}
                              </button>

                              {isPicked && (
                                <button
                                  type="button"
                                  data-testid="slot-confirm-next"
                                  className="book-slot-next"
                                  onClick={handleConfirmSlot}
                                >
                                  Next
                                  <ArrowRight size={14} aria-hidden="true" />
                                </button>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </>
              )}

              {/* STEP 2: Attendee Details Form */}
              {step === "details" && (
                <div className="book-pane book-pane-form">
                  <div className="book-form-top">
                    <button
                      type="button"
                      className="book-back-btn"
                      onClick={() => setStep("select")}
                    >
                      <ArrowLeft size={14} aria-hidden="true" />
                      Change date &amp; time
                    </button>
                    <h3>Enter Booking Details</h3>
                  </div>

                  <form className="book-form" onSubmit={handleFormSubmit} noValidate>
                    <div className="book-form-row">
                      <label className="book-field">
                        <span>Full Name *</span>
                        <input
                          type="text"
                          required
                          data-testid="booking-name-input"
                          value={form.name}
                          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                          placeholder="Elena Vance"
                        />
                      </label>

                      <label className="book-field">
                        <span>Work Email *</span>
                        <input
                          type="email"
                          required
                          data-testid="booking-email-input"
                          value={form.email}
                          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                          placeholder="elena@company.com"
                        />
                      </label>
                    </div>

                    <div className="book-form-row">
                      <label className="book-field">
                        <span>Company / Brand</span>
                        <input
                          type="text"
                          data-testid="booking-company-input"
                          value={form.company}
                          onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
                          placeholder="Brinovelle"
                        />
                      </label>

                      <label className="book-field">
                        <span>Website URL</span>
                        <input
                          type="url"
                          data-testid="booking-website-input"
                          value={form.website}
                          onChange={(e) => setForm((f) => ({ ...f, website: e.target.value }))}
                          placeholder="https://yourwebsite.com"
                        />
                      </label>
                    </div>

                    <label className="book-field">
                      <span>Primary Discussion Focus</span>
                      <select
                        value={form.focusArea}
                        onChange={(e) => setForm((f) => ({ ...f, focusArea: e.target.value }))}
                      >
                        {FOCUS_AREAS.map((area) => (
                          <option key={area} value={area}>
                            {area}
                          </option>
                        ))}
                      </select>
                    </label>

                    {!showGuests ? (
                      <button
                        type="button"
                        className="book-add-guests-btn"
                        onClick={() => setShowGuests(true)}
                      >
                        <UserPlus size={14} aria-hidden="true" />
                        Add team guests
                      </button>
                    ) : (
                      <label className="book-field">
                        <span>Guest Emails (comma separated)</span>
                        <input
                          type="text"
                          value={form.guests}
                          onChange={(e) => setForm((f) => ({ ...f, guests: e.target.value }))}
                          placeholder="cofounder@company.com, growth@company.com"
                        />
                      </label>
                    )}

                    <label className="book-field">
                      <span>Context or specific leak to inspect (optional)</span>
                      <textarea
                        rows={3}
                        value={form.notes}
                        onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                        placeholder="Share any conversion drop-offs, upcoming launches, or pages you want us to review beforehand."
                      />
                    </label>

                    {formError && (
                      <p className="book-form-error" role="alert">
                        {formError}
                      </p>
                    )}

                    <div className="book-form-actions">
                      <button
                        type="submit"
                        data-testid="booking-submit-btn"
                        className="book-primary-btn"
                      >
                        {reschedulingId ? "Confirm New Time" : "Schedule Session"}
                        <ArrowRight size={15} aria-hidden="true" />
                      </button>
                      <span className="book-form-hint">
                        Instant calendar invite &amp; Google Meet details provided on next screen.
                      </span>
                    </div>
                  </form>
                </div>
              )}

              {/* STEP 3: Confirmed Receipt */}
              {step === "confirmed" && confirmedBooking && (
                <div className="book-pane book-pane-confirmed" data-testid="booking-confirmed">
                  <div className="book-confirmed-badge">
                    <Check size={18} aria-hidden="true" />
                  </div>
                  <p className="rb-mono">Booking Confirmed · Ref {confirmedBooking.id}</p>
                  <h3>You&rsquo;re scheduled with {BOOKING_HOST.name}.</h3>
                  <p className="book-confirmed-sub">
                    A confirmation summary for <strong>{confirmedBooking.sessionTitle}</strong>{" "}
                    has been prepared for <strong>{confirmedBooking.email}</strong>.
                  </p>

                  <div className="book-receipt-grid">
                    <div>
                      <span>Date &amp; Time</span>
                      <strong className="tabular-nums">
                        {confirmedBooking.dateDisplay} · {confirmedBooking.timeDisplay}
                      </strong>
                    </div>
                    <div>
                      <span>Timezone</span>
                      <strong>{confirmedBooking.timezoneLabel}</strong>
                    </div>
                    <div>
                      <span>Focus Area</span>
                      <strong>{confirmedBooking.focusArea}</strong>
                    </div>
                    <div>
                      <span>Google Meet Room</span>
                      <div className="book-meet-row">
                        <strong className="tabular-nums">{confirmedBooking.meetingUrl}</strong>
                        <button
                          type="button"
                          onClick={() => handleCopyMeetLink(confirmedBooking.meetingUrl)}
                          aria-label="Copy Google Meet link"
                        >
                          <Copy size={13} aria-hidden="true" />
                          Copy
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="book-confirmed-actions">
                    <button
                      type="button"
                      className="book-primary-btn"
                      data-testid="booking-download-ics"
                      onClick={() => downloadIcsFile(confirmedBooking)}
                    >
                      <Download size={15} aria-hidden="true" />
                      Download .ics Invite
                    </button>
                    <button
                      type="button"
                      className="book-secondary-btn"
                      onClick={() => handleStartReschedule(confirmedBooking)}
                    >
                      <RefreshCw size={14} aria-hidden="true" />
                      Reschedule
                    </button>
                    <button
                      type="button"
                      className="book-secondary-btn"
                      onClick={resetForNewBooking}
                    >
                      Book Another
                    </button>
                    <Link to="/portal" className="book-secondary-btn">
                      Open Client Portal
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Upcoming scheduled sessions list (persisted locally & shared with Client Portal) */}
            {bookings.length > 0 && (
              <section className="book-upcoming" data-testid="booking-upcoming-list">
                <div className="book-upcoming-head">
                  <div>
                    <p className="rb-mono">Your Scheduled Sessions</p>
                    <h2>Upcoming bookings on this browser</h2>
                  </div>
                  <span className="book-upcoming-count tabular-nums">
                    {bookings.length} {bookings.length === 1 ? "session" : "sessions"}
                  </span>
                </div>

                <div className="book-upcoming-table-wrap">
                  <table className="book-upcoming-table">
                    <thead>
                      <tr>
                        <th>Ref</th>
                        <th>Session</th>
                        <th>Date &amp; Time</th>
                        <th>Attendee</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bookings.map((b) => (
                        <tr key={b.id}>
                          <td className="book-mono-cell tabular-nums">{b.id}</td>
                          <td>
                            <div className="book-cell-strong">{b.sessionTitle}</div>
                            <div className="book-cell-muted">{b.focusArea}</div>
                          </td>
                          <td className="tabular-nums">
                            <div className="book-cell-strong">
                              {b.dateDisplay} · {b.timeDisplay}
                            </div>
                            <div className="book-cell-muted">{b.timezoneLabel}</div>
                          </td>
                          <td>
                            <div className="book-cell-strong">{b.name}</div>
                            <div className="book-cell-muted">{b.email}</div>
                          </td>
                          <td>
                            <div className="book-row-actions">
                              <button
                                type="button"
                                onClick={() => downloadIcsFile(b)}
                                title="Download .ics"
                              >
                                <Download size={13} aria-hidden="true" />
                                .ics
                              </button>
                              <button
                                type="button"
                                onClick={() => handleStartReschedule(b)}
                              >
                                Reschedule
                              </button>
                              <button
                                type="button"
                                className="is-danger"
                                onClick={() => handleCancelBooking(b.id)}
                                aria-label={`Cancel booking ${b.id}`}
                              >
                                <Trash2 size={13} aria-hidden="true" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}
          </div>
        </section>
      </div>
    </BrandLayout>
  );
}

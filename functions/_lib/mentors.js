// Mentor allocations are private, so they live in storage (R2, key below), never in the
// public repo. Upload the file with PUT /api/admin/mentors; see docs/MENTORS.md.
//
// {
//   "bookingLinks": { "<mentor id>": "https://calendar.google.com/..." },
//   "startups":     { "GSC27-1A2B3C4D": "<mentor id>" },
//   "testers":      { "9876543210": "<mentor id>", "9876543211": "" }
//                   (optional: team mobile numbers that may sign in to test, each shown the given mentor,
//                    or "No mentor allocated" for ""; a plain list of numbers also works and means no mentor)
//   "bookingPages": { "<mentor id>": "GSC Mentor Session | Asha Rao" }
//                   (optional: the title of each mentor's booking page, so booked sessions synced from
//                    Google Calendar can be shown to that mentor's startup; see docs/MENTOR-BOOKINGS.md)
//   "meetings":     { "<mentor id>": { "meet": "https://meet.google.com/abc-defg-hij",
//                                      "sessions": [{ "start": "2026-12-09T19:00:00+05:30", "end": "2026-12-09T19:45:00+05:30" }] } }
//                   (optional: fixed sessions the programme team has already scheduled for that mentor and
//                    their startup, all on one Meet link. When present, the startup sees these and no booking link.)
// }
export const ALLOCATIONS_KEY = "mentors/allocations.json";

const REF = /^GSC27-[0-9A-F]{8}$/;
const ID = /^[a-z0-9][a-z0-9-]{0,63}$/;
const LINK = /^https:\/\/(calendar\.google\.com|calendar\.app\.google)\/\S+$/;

/** Checks an uploaded allocation file. Returns a list of problems (empty when it is fine). */
export function allocationProblems(data) {
  const problems = [];
  if (!data || typeof data !== "object" || Array.isArray(data)) return ["The file must be a JSON object with bookingLinks and startups."];
  const links = data.bookingLinks, startups = data.startups;
  if (!links || typeof links !== "object" || Array.isArray(links)) problems.push("bookingLinks must be an object of mentor id → link.");
  if (!startups || typeof startups !== "object" || Array.isArray(startups)) problems.push("startups must be an object of application number → mentor id.");
  if (problems.length) return problems;
  for (const [id, url] of Object.entries(links)) {
    if (!ID.test(id)) problems.push(`Mentor id "${id}" should be lowercase letters, numbers and dashes.`);
    if (typeof url !== "string" || (url && !LINK.test(url))) problems.push(`Booking link for "${id}" must be a Google Calendar https link, or "".`);
  }
  for (const [ref, id] of Object.entries(startups)) {
    if (!REF.test(ref)) problems.push(`"${ref}" is not an application number like GSC27-1A2B3C4D.`);
    if (typeof id !== "string" || !ID.test(id)) problems.push(`Mentor id for ${ref} is missing or invalid.`);
  }
  if (data.testers !== undefined) {
    const t = data.testers, phone = /^[6-9]\d{9}$/;
    const list = Array.isArray(t) && t.every((n) => typeof n === "string" && phone.test(n));
    const map = t && typeof t === "object" && !Array.isArray(t) && Object.entries(t).every(([n, id]) => phone.test(n) && typeof id === "string" && (id === "" || ID.test(id)));
    if (!list && !map) problems.push("testers must be a list of 10-digit mobile numbers, or an object of mobile number → mentor id (\"\" for no mentor).");
  }
  if (data.bookingPages !== undefined) {
    const b = data.bookingPages;
    if (!b || typeof b !== "object" || Array.isArray(b) || !Object.entries(b).every(([id, title]) => ID.test(id) && typeof title === "string" && title.length <= 200))
      problems.push("bookingPages must be an object of mentor id → the title of that mentor's Google Calendar booking page.");
  }
  if (data.meetings !== undefined) {
    const m = data.meetings, meet = /^https:\/\/meet\.google\.com\/[a-z-]+$/, iso = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/;
    const ok = m && typeof m === "object" && !Array.isArray(m) && Object.entries(m).every(([id, v]) => ID.test(id) && v && typeof v.meet === "string" && meet.test(v.meet)
      && Array.isArray(v.sessions) && v.sessions.length <= 20 && v.sessions.every((x) => x && iso.test(String(x.start)) && iso.test(String(x.end))));
    if (!ok) problems.push("meetings must be an object of mentor id → { meet: Google Meet link, sessions: [{ start, end }] }.");
  }
  return problems;
}

export async function loadAllocations(env) {
  if (!env.DECKS) return null;
  const object = await env.DECKS.get(ALLOCATIONS_KEY);
  if (!object) return null;
  const data = await object.json().catch(() => null);
  return data && allocationProblems(data).length === 0 ? data : null;
}

/** A tester's entry: undefined when the number is not a tester, otherwise their mentor id ("" for none). */
export function testerMentor(allocations, phone) {
  const t = allocations?.testers;
  if (!t) return undefined;
  if (Array.isArray(t)) return t.includes(phone) ? "" : undefined;
  return Object.hasOwn(t, phone) ? t[phone] : undefined;
}

// ── Booked sessions ─────────────────────────────────────────────────────────
// A Google Apps Script on the account that owns the booking pages sends the booked
// sessions here (PUT /api/admin/bookings). They are private, like the allocations.
export const BOOKINGS_KEY = "mentors/bookings.json";
/** Each startup gets this many sessions with its mentor. */
export const MAX_SESSIONS = 3;
/** Sessions can be booked up to and including 24 December 2026 (IST). */
export const BOOKING_CLOSES = Date.parse("2026-12-25T00:00:00+05:30");

const ISO = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/;

/** Checks an uploaded bookings file. Returns a list of problems (empty when it is fine). */
export function bookingProblems(data) {
  if (!data || typeof data !== "object" || !Array.isArray(data.bookings)) return ["The file must be a JSON object with a bookings list."];
  if (data.bookings.length > 2000) return ["Too many bookings."];
  const bad = data.bookings.findIndex((b) => !b || typeof b.title !== "string" || b.title.length > 300 || !ISO.test(String(b.start)) || !ISO.test(String(b.end))
    || (b.meet !== undefined && !(typeof b.meet === "string" && (b.meet === "" || /^https:\/\/meet\.google\.com\/\S+$/.test(b.meet)))));
  return bad === -1 ? [] : [`Booking ${bad + 1} needs a title, start and end (ISO dates) and, if given, a Google Meet link.`];
}

/** The sessions booked on this mentor's booking page, oldest first. Only times and the Meet link are returned. */
export async function sessionsFor(env, allocations, mentorId) {
  const page = String(allocations?.bookingPages?.[mentorId] || "").trim().toLowerCase();
  if (!page || !env.DECKS) return [];
  const data = await env.DECKS.get(BOOKINGS_KEY).then((o) => o?.json()).catch(() => null);
  if (!data || bookingProblems(data).length) return [];
  // A booked event is titled "<booking page title> (<who booked>)".
  return data.bookings
    .filter((b) => { const t = b.title.trim().toLowerCase(); return t === page || t.startsWith(`${page} (`); })
    .map((b) => ({ start: b.start, end: b.end, meet: b.meet || "" }))
    .sort((a, b) => Date.parse(a.start) - Date.parse(b.start));
}

/** What a signed-in founder (or tester) gets about their mentor: the booking link only while booking is open. */
export async function mentorView(env, allocations, mentorId, now = Date.now()) {
  // Sessions already scheduled by the team replace booking altogether.
  const fixed = allocations.meetings?.[mentorId];
  if (fixed) {
    const sessions = fixed.sessions.map((x) => ({ start: x.start, end: x.end, meet: fixed.meet })).sort((a, b) => Date.parse(a.start) - Date.parse(b.start));
    return { mentor: { id: mentorId, bookingUrl: "", bookingState: "scheduled" }, sessions, maxSessions: sessions.length };
  }
  const sessions = await sessionsFor(env, allocations, mentorId);
  const bookingState = now >= BOOKING_CLOSES ? "closed" : sessions.length >= MAX_SESSIONS ? "full" : "open";
  return {
    mentor: { id: mentorId, bookingUrl: bookingState === "open" ? allocations.bookingLinks[mentorId] || "" : "", bookingState },
    sessions, maxSessions: MAX_SESSIONS,
  };
}

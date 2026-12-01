// Mentor allocations are private, so they live in storage (R2, key below), never in the
// public repo. Upload the file with PUT /api/admin/mentors; see docs/MENTORS.md.
//
// {
//   "bookingLinks": { "<mentor id>": "https://calendar.google.com/..." },
//   "startups":     { "GSC27-1A2B3C4D": "<mentor id>" }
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
  return problems;
}

export async function loadAllocations(env) {
  if (!env.DECKS) return null;
  const object = await env.DECKS.get(ALLOCATIONS_KEY);
  if (!object) return null;
  const data = await object.json().catch(() => null);
  return data && allocationProblems(data).length === 0 ? data : null;
}

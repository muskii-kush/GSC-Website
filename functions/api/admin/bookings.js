// GET/PUT /api/admin/bookings: read or replace the private list of booked mentor sessions.
// Sent every few minutes by docs/apps-script/gsc_mentor_site_sync.gs. Needs
// "Authorization: Bearer <MENTOR_SYNC_SECRET>" (or the APPLICATION_ADMIN_SECRET).
import { reply } from "../../_lib/applications";
import { BOOKINGS_KEY, bookingProblems } from "../../_lib/mentors";

async function authorised(request, env) {
  const digest = async (s) => new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));
  const given = await digest(request.headers.get("authorization") || "");
  let ok = false;
  for (const secret of [env.MENTOR_SYNC_SECRET, env.APPLICATION_ADMIN_SECRET]) {
    if (typeof secret !== "string" || !secret) continue;
    const expected = await digest(`Bearer ${secret}`);
    let difference = 0;
    for (let i = 0; i < given.length; i++) difference |= given[i] ^ expected[i];
    if (difference === 0) ok = true;
  }
  return ok;
}

export async function onRequestGet({ request, env }) {
  if (!await authorised(request, env)) return reply(false, "unauthorised", "Not authorised.", 401);
  if (!env.DECKS) return reply(false, "not-configured", "Storage is not configured.", 503);
  const object = await env.DECKS.get(BOOKINGS_KEY);
  return reply(true, "ok", object ? "Current bookings." : "No bookings synced yet.", 200, { data: object ? await object.json() : null });
}

export async function onRequestPut({ request, env }) {
  if (!await authorised(request, env)) return reply(false, "unauthorised", "Not authorised.", 401);
  if (!env.DECKS) return reply(false, "not-configured", "Storage is not configured.", 503);
  const data = await request.json().catch(() => null);
  const problems = bookingProblems(data);
  if (problems.length) return reply(false, "invalid", "The bookings file has problems.", 400, { problems });
  const clean = { syncedAt: new Date().toISOString(), bookings: data.bookings.map((b) => ({ title: b.title, start: b.start, end: b.end, meet: b.meet || "" })) };
  await env.DECKS.put(BOOKINGS_KEY, JSON.stringify(clean), { httpMetadata: { contentType: "application/json" } });
  return reply(true, "ok", "Bookings saved.", 200, { bookings: clean.bookings.length });
}

export const onRequest = () => reply(false, "method-not-allowed", "Use GET or PUT.", 405);

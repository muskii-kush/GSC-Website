// GET/PUT /api/admin/mentors: read or replace the private mentor allocation file.
// Needs the same "Authorization: Bearer <APPLICATION_ADMIN_SECRET>" header as the other admin routes.
import { reply } from "../../_lib/applications";
import { ALLOCATIONS_KEY, allocationProblems } from "../../_lib/mentors";

async function authorised(request, env) {
  if (!env.APPLICATION_ADMIN_SECRET) return false;
  const digest = async (s) => new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));
  const a = await digest(request.headers.get("authorization") || ""), b = await digest(`Bearer ${env.APPLICATION_ADMIN_SECRET}`);
  let difference = 0;
  for (let i = 0; i < a.length; i++) difference |= a[i] ^ b[i];
  return difference === 0;
}

export async function onRequestGet({ request, env }) {
  if (!await authorised(request, env)) return reply(false, "unauthorised", "Not authorised.", 401);
  if (!env.DECKS) return reply(false, "not-configured", "Storage is not configured.", 503);
  const object = await env.DECKS.get(ALLOCATIONS_KEY);
  return reply(true, "ok", object ? "Current allocations." : "No allocations uploaded yet.", 200, { allocations: object ? await object.json() : null });
}

export async function onRequestPut({ request, env }) {
  if (!await authorised(request, env)) return reply(false, "unauthorised", "Not authorised.", 401);
  if (!env.DECKS) return reply(false, "not-configured", "Storage is not configured.", 503);
  const data = await request.json().catch(() => null);
  const problems = allocationProblems(data);
  if (problems.length) return reply(false, "invalid", "The allocation file has problems.", 400, { problems });
  await env.DECKS.put(ALLOCATIONS_KEY, JSON.stringify(data), { httpMetadata: { contentType: "application/json" } });
  return reply(true, "ok", "Allocations saved.", 200, { startups: Object.keys(data.startups).length, mentors: Object.keys(data.bookingLinks).length });
}

export const onRequest = () => reply(false, "method-not-allowed", "Use GET or PUT.", 405);

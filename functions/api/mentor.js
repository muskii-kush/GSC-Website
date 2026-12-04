// GET /api/mentor: the signed-in founder's startup and its assigned mentor.
// Sign-in is the same mobile + OTP session as applications (functions/api/auth/verify.js).
import { applicationKey, reply } from "../_lib/applications";
import { loadAllocations, mentorView, testerMentor } from "../_lib/mentors";
import { sessionPhone, submittedFor } from "../_lib/session";

export async function onRequestGet({ request, env }) {
  const phone = await sessionPhone(request, env);
  if (!phone) return reply(false, "signed-out", "Sign in with your mobile number to see your mentor.", 401);
  const allocations = await loadAllocations(env);
  // Team members listed as testers can sign in without an application.
  const testing = testerMentor(allocations, phone);
  if (testing !== undefined) return reply(true, "ok", "Test sign-in.", 200, {
    startup: { name: "Test sign-in", reference: "" },
    ...(testing ? await mentorView(env, allocations, testing) : { mentor: null, sessions: [], maxSessions: 0 }),
  });
  const done = await submittedFor(phone, env);
  if (!done) return reply(false, "not-applied", "We could not find an application from this mobile number. Sign in with the number you applied with.", 404);
  if (!allocations) return reply(false, "not-ready", "Mentor allocations are not published yet. Please check back soon.", 503);
  const mentorId = allocations.startups[done.reference];
  if (!mentorId) return reply(false, "not-shortlisted", "This page is for shortlisted startups. If you think this is a mistake, write to grandstartupchallenge@cars24.com.", 403);
  const app = await env.DECKS.get(applicationKey(done.applicationId)).then((o) => o?.json()).catch(() => null);
  return reply(true, "ok", "Your mentor.", 200, {
    startup: { name: app?.company || "", reference: done.reference },
    ...await mentorView(env, allocations, mentorId),
  });
}

export const onRequest = () => reply(false, "method-not-allowed", "Use GET.", 405);

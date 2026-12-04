import test from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const dir = await mkdtemp(join(tmpdir(), 'gsc-mentor-test-'));
await writeFile(join(dir, 'entry.js'), `
export * as mentor from ${JSON.stringify(join(process.cwd(), 'functions/api/mentor.js'))};
export * as admin from ${JSON.stringify(join(process.cwd(), 'functions/api/admin/mentors.js'))};
export * as bookings from ${JSON.stringify(join(process.cwd(), 'functions/api/admin/bookings.js'))};
export * as session from ${JSON.stringify(join(process.cwd(), 'functions/_lib/session.js'))};
`);
await build({ entryPoints: [join(dir, 'entry.js')], outfile: join(dir, 'bundle.mjs'), bundle: true, format: 'esm', platform: 'node', logLevel: 'silent' });
const { mentor, admin, bookings, session } = await import(pathToFileURL(join(dir, 'bundle.mjs')));
test.after(() => rm(dir, { recursive: true, force: true }));

const APP_ID = '1a2b3c4d-1111-4111-8111-111111111111';
const REF = 'GSC27-1A2B3C4D';
const PHONE = '9876543210';
const LINK = 'https://calendar.google.com/calendar/appointments/schedules/test';

function bucket(objects = {}) {
  const store = new Map(Object.entries(objects).map(([k, v]) => [k, JSON.stringify(v)]));
  return {
    store,
    async get(k) { return store.has(k) ? { json: async () => JSON.parse(store.get(k)) } : null; },
    async head(k) { return store.has(k) ? {} : null; },
    async put(k, v) { store.set(k, v); },
  };
}
async function env(extra = {}) {
  const e = { SESSION_SECRET: 'test-secret', APPLICATION_ADMIN_SECRET: 'admin-secret', DECKS: bucket() };
  e.DECKS.store.set(await session.phoneKey(PHONE), JSON.stringify({ applicationId: APP_ID }));
  e.DECKS.store.set(`applications/${APP_ID}.json`, JSON.stringify({ applicationId: APP_ID, company: 'Acme Robotics' }));
  return Object.assign(e, extra);
}
async function signedIn(e) {
  const cookie = (await session.sessionCookie(PHONE, e)).split(';')[0];
  return new Request('https://gsc.test/api/mentor', { headers: { cookie } });
}
const allocations = { bookingLinks: { 'monica-jasuja': LINK }, startups: { [REF]: 'monica-jasuja' } };

test('signed-out visitors are asked to sign in', async () => {
  const res = await mentor.onRequestGet({ request: new Request('https://gsc.test/api/mentor'), env: await env() });
  assert.equal(res.status, 401);
});

test('a shortlisted founder gets their startup, mentor and booking link', async () => {
  const e = await env();
  e.DECKS.store.set('mentors/allocations.json', JSON.stringify(allocations));
  const out = await (await mentor.onRequestGet({ request: await signedIn(e), env: e })).json();
  assert.equal(out.ok, true);
  assert.deepEqual(out.startup, { name: 'Acme Robotics', reference: REF });
  assert.deepEqual(out.mentor, { id: 'monica-jasuja', bookingUrl: LINK, bookingState: 'open' });
  assert.deepEqual(out.sessions, []);
});

test('a founder who is not shortlisted gets a clear message and no link', async () => {
  const e = await env();
  e.DECKS.store.set('mentors/allocations.json', JSON.stringify({ bookingLinks: { 'monica-jasuja': LINK }, startups: {} }));
  const res = await mentor.onRequestGet({ request: await signedIn(e), env: e });
  const out = await res.json();
  assert.equal(res.status, 403); assert.equal(out.code, 'not-shortlisted'); assert.equal(out.mentor, undefined);
});

test('a tester number signs in without an application and has no mentor', async () => {
  const e = { SESSION_SECRET: 'test-secret', DECKS: bucket() };
  e.DECKS.store.set('mentors/allocations.json', JSON.stringify({ ...allocations, testers: [PHONE] }));
  const out = await (await mentor.onRequestGet({ request: await signedIn(e), env: e })).json();
  assert.equal(out.ok, true); assert.equal(out.mentor, null);
});

test('a tester number can be given a mentor to preview', async () => {
  const e = { SESSION_SECRET: 'test-secret', DECKS: bucket() };
  e.DECKS.store.set('mentors/allocations.json', JSON.stringify({ ...allocations, testers: { [PHONE]: 'monica-jasuja' } }));
  const out = await (await mentor.onRequestGet({ request: await signedIn(e), env: e })).json();
  assert.deepEqual(out.mentor, { id: 'monica-jasuja', bookingUrl: LINK, bookingState: 'open' });
});

test('before allocations are uploaded the page says they are not ready', async () => {
  const e = await env();
  const res = await mentor.onRequestGet({ request: await signedIn(e), env: e });
  assert.equal(res.status, 503);
});

test('admin upload needs the admin secret and rejects bad files', async () => {
  const e = await env();
  const put = (body, auth) => admin.onRequestPut({ request: new Request('https://gsc.test/api/admin/mentors', { method: 'PUT', headers: auth ? { authorization: `Bearer ${auth}` } : {}, body: JSON.stringify(body) }), env: e });
  assert.equal((await put(allocations)).status, 401);
  const bad = await put({ bookingLinks: { 'monica-jasuja': 'http://evil.test' }, startups: { 'not-a-ref': 'monica-jasuja' } }, 'admin-secret');
  assert.equal(bad.status, 400); assert.equal((await bad.json()).problems.length, 2);
  const ok = await put(allocations, 'admin-secret');
  assert.equal(ok.status, 200);
  assert.deepEqual(JSON.parse(e.DECKS.store.get('mentors/allocations.json')), allocations);
});

test('synced bookings show only on the right startup, and the link goes once three are booked', async () => {
  const e = await env();
  const paged = { ...allocations, bookingPages: { 'monica-jasuja': 'GSC Mentor Session | Monica Jasuja' } };
  e.DECKS.store.set('mentors/allocations.json', JSON.stringify(paged));
  const put = (body, auth) => bookings.onRequestPut({ request: new Request('https://gsc.test/api/admin/bookings', { method: 'PUT', headers: auth ? { authorization: `Bearer ${auth}` } : {}, body: JSON.stringify(body) }), env: e });
  const slot = (title, day) => ({ title, start: `2026-12-${day}T17:00:00+05:30`, end: `2026-12-${day}T17:45:00+05:30`, meet: 'https://meet.google.com/abc-defg-hij' });
  assert.equal((await put({ bookings: [] })).status, 401);
  assert.equal((await put({ bookings: [{ title: 'x' }] }, 'admin-secret')).status, 400);
  const mine = 'GSC Mentor Session | Monica Jasuja (Asha Rao)', other = 'GSC Mentor Session | Someone Else (Ravi)';
  assert.equal((await put({ bookings: [slot(mine, 12), slot(other, 13), slot(mine, '05')] }, 'admin-secret')).status, 200);
  let out = await (await mentor.onRequestGet({ request: await signedIn(e), env: e })).json();
  assert.deepEqual(out.sessions.map((x) => x.start.slice(8, 10)), ['05', '12']);
  assert.equal(JSON.stringify(out).includes('Asha'), false);
  assert.equal(out.mentor.bookingState, 'open'); assert.equal(out.mentor.bookingUrl, LINK);
  await put({ bookings: [slot(mine, '05'), slot(mine, 12), slot(mine, 19)] }, 'admin-secret');
  out = await (await mentor.onRequestGet({ request: await signedIn(e), env: e })).json();
  assert.equal(out.mentor.bookingState, 'full'); assert.equal(out.mentor.bookingUrl, '');
});

test('sessions scheduled by the team replace the booking link', async () => {
  const e = await env();
  const meet = 'https://meet.google.com/abc-defg-hij';
  const day = (d) => ({ start: `2026-12-${d}T17:00:00+05:30`, end: `2026-12-${d}T17:45:00+05:30` });
  e.DECKS.store.set('mentors/allocations.json', JSON.stringify({ ...allocations, meetings: { 'monica-jasuja': { meet, sessions: [day(12), day('05'), day(19)] } } }));
  const out = await (await mentor.onRequestGet({ request: await signedIn(e), env: e })).json();
  assert.deepEqual(out.mentor, { id: 'monica-jasuja', bookingUrl: '', bookingState: 'scheduled' });
  assert.deepEqual(out.sessions.map((x) => x.start.slice(8, 10)), ['05', '12', '19']);
  assert.equal(out.sessions.every((x) => x.meet === meet), true);
  assert.equal(out.maxSessions, 3);
  // A malformed meetings block makes the whole file invalid rather than leaking a bad link.
  e.DECKS.store.set('mentors/allocations.json', JSON.stringify({ ...allocations, meetings: { 'monica-jasuja': { meet: 'http://example.com', sessions: [] } } }));
  assert.equal((await mentor.onRequestGet({ request: await signedIn(e), env: e })).status, 503);
});

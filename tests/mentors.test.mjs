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
export * as session from ${JSON.stringify(join(process.cwd(), 'functions/_lib/session.js'))};
`);
await build({ entryPoints: [join(dir, 'entry.js')], outfile: join(dir, 'bundle.mjs'), bundle: true, format: 'esm', platform: 'node', logLevel: 'silent' });
const { mentor, admin, session } = await import(pathToFileURL(join(dir, 'bundle.mjs')));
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
  assert.deepEqual(out.mentor, { id: 'monica-jasuja', bookingUrl: LINK });
});

test('a founder who is not shortlisted gets a clear message and no link', async () => {
  const e = await env();
  e.DECKS.store.set('mentors/allocations.json', JSON.stringify({ bookingLinks: { 'monica-jasuja': LINK }, startups: {} }));
  const res = await mentor.onRequestGet({ request: await signedIn(e), env: e });
  const out = await res.json();
  assert.equal(res.status, 403); assert.equal(out.code, 'not-shortlisted'); assert.equal(out.mentor, undefined);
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

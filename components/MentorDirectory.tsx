"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { asset } from "@/lib/asset";
import { CONTACT } from "@/lib/content";
import { TRACKS, mentors, type Mentor, type Track } from "@/lib/mentors";
import MentorLogin from "@/components/MentorLogin";

const ALL = "All tracks";
/** Booking is paused: every card shows "Booking coming soon". Set to true to bring back sign-in and booking. */
const BOOKING_OPEN = false;
const Soon_Button = () => <button type="button" className="btn btn-sm mp-book mp-soon" disabled>Booking coming soon</button>;
type Me = { startup: { name: string; reference: string }; mentor: { id: string; bookingUrl: string } };

/** Local preview only: `next dev` has no server functions, so after a real OTP the page
 *  shows the first mentor with the demo calendar. Never used on the live site. */
const DEV_DEMO: Me = {
  startup: { name: "Demo startup (local preview)", reference: "GSC27-00000000" },
  mentor: { id: mentors[0]?.id ?? "", bookingUrl: "https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ3xBnYK7HPnSif-lS-Ek57KKagYpulId-xpvor5KXdg1Wn0kL5r7N5prGCHhVs8PtqplkNnrRIx" },
};

const bookable = (url: string) => /^https:\/\/\S+$/.test(url.trim());
/** "Ramakrishna (RK)" → "R", "Dr. Ravikiran Avvaru" → "RA". */
const initials = (name: string) => name.replace(/\(.*?\)/g, " ").replace(/^\s*dr\.?\s+/i, "")
  .split(/\s+/).map((w) => w.replace(/[^\p{L}]/gu, "")).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join("");

/** Asks the server for this founder's mentor. Returns the result or a message to show. */
async function fetchMe(afterSignIn: boolean): Promise<Me | string | null> {
  let res: Response | null = null;
  try { res = await fetch("/api/mentor", { credentials: "same-origin", cache: "no-store" }); } catch { /* handled below */ }
  const out = await res?.json().catch(() => null);
  if (out?.ok) return { startup: out.startup, mentor: out.mentor };
  if (process.env.NODE_ENV !== "production" && (!res || res.status === 404 || res.status >= 500) && !out?.code) return afterSignIn ? DEV_DEMO : null;
  if (!afterSignIn || out?.code === "signed-out") return afterSignIn ? "Your sign-in did not stick. Please try again." : null;
  return out?.message || `We could not load your mentor. Please write to ${CONTACT}.`;
}

function Photo({ m }: { m: Mentor }) {
  return m.photo
    ? <img className="mp-photo" src={asset(m.photo)} alt={`Photo of ${m.name}`} width={112} height={112} loading="lazy" />
    : <span className="mp-photo mp-photo-empty" role="img" aria-label={`No photo for ${m.name}`}>{initials(m.name)}</span>;
}

const Soon = ({ children }: { children: React.ReactNode }) => <span className="mp-muted">{children}</span>;

/** Everything about a mentor except the booking button: the same template on every card,
 *  with a "coming soon" placeholder wherever a detail is not in lib/mentors.ts yet. */
function Profile({ m }: { m: Mentor }) {
  return (
    <>
      <div className="mp-head">
        <Photo m={m} />
        <div className="mp-id">
          <h3 className="mp-name">{m.name}</h3>
          <p className="mp-role">{m.role || <Soon>Designation coming soon</Soon>}</p>
          {m.company ? <p className="mp-company">{m.company}</p> : <p className="mp-company mp-company-soon">Organisation coming soon</p>}
          {m.linkedin && /^https:\/\/(www\.)?linkedin\.com\//.test(m.linkedin) && (
            <a className="mp-li" href={m.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on LinkedIn (opens in a new tab)`}>LinkedIn <span aria-hidden="true">↗</span></a>
          )}
        </div>
      </div>
      <p className="mp-bio">{m.bio || <Soon>Full profile coming soon.</Soon>}</p>
      <dl className="mp-meta">
        <div><dt className="mp-meta-label">Expertise</dt><dd>
          {m.expertise.length ? <ul className="mp-tags">{m.expertise.map((e) => <li key={e}>{e}</li>)}</ul> : <span className="mp-meta-text"><Soon>Coming soon</Soon></span>}
        </dd></div>
        {(m.previously || !m.bio) && <div><dt className="mp-meta-label">Previously</dt><dd className="mp-meta-text">{m.previously || <Soon>Coming soon</Soon>}</dd></div>}
        {(m.education || !m.bio) && <div><dt className="mp-meta-label">Education</dt><dd className="mp-meta-text">{m.education || <Soon>Coming soon</Soon>}</dd></div>}
        <div><dt className="mp-meta-label">Track</dt><dd><ul className="mp-tags mp-tags-track">{m.tracks.map((t) => <li key={t}>{t}</li>)}</ul></dd></div>
      </dl>
    </>
  );
}

function BookLink({ m, url }: { m: Mentor; url: string }) {
  return BOOKING_OPEN && bookable(url) ? (
    <a className="btn btn-sm mp-book" href={url.trim()} target="_blank" rel="noopener noreferrer"
       aria-label={`Book a slot with ${m.name} (opens Google Calendar in a new tab)`}>
      Book a slot <span aria-hidden="true">↗</span>
    </a>
  ) : (
    <Soon_Button />
  );
}

export default function MentorDirectory() {
  const [track, setTrack] = useState<Track | typeof ALL>(ALL);
  const [me, setMe] = useState<Me | null>(null);
  const [loginOpen, setLoginOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => { fetchMe(false).then((r) => { if (r && typeof r === "object") setMe(r); }); }, []);

  const myMentor = me ? mentors.find((m) => m.id === me.mentor.id) : undefined;
  const shown = useMemo(() => mentors.filter((m) => track === ALL || m.tracks.includes(track)), [track]);

  const toPanel = () => window.setTimeout(() => panel.current?.scrollIntoView({ behavior: "smooth", block: "center" }), 60);

  const onSignedIn = useCallback(async () => {
    const r = await fetchMe(true);
    if (typeof r === "string") return r;
    if (!r) return "We could not load your mentor. Please try again.";
    setMe(r); setLoginOpen(false); toPanel();
    return "";
  }, []);

  const signOut = async () => {
    try { await fetch("/api/auth/logout", { method: "POST" }); } catch { /* the cookie also expires on its own */ }
    setMe(null);
  };

  return (
    <section className="mp-directory" aria-labelledby="mp-dir-title">
      {me && (
        <div ref={panel} className="mp-mine" aria-live="polite">
          <div className="mp-mine-head">
            <p className="label accent">Your mentor</p>
            <p className="mp-mine-startup">{me.startup.name || "Your startup"} <span>· {me.startup.reference}</span></p>
            <button type="button" className="mp-signout" onClick={signOut}>Sign out</button>
          </div>
          {myMentor ? (
            <div className="mp-mine-body">
              <div className="mp-mine-profile"><Profile m={myMentor} /></div>
              <BookLink m={myMentor} url={me.mentor.bookingUrl} />
            </div>
          ) : (
            <p className="mp-bio">Your mentor will appear here soon. Questions? Write to {CONTACT}.</p>
          )}
        </div>
      )}

      <h2 id="mp-dir-title" className="mp-h2">Our mentors</h2>
      <div className="mp-filters">
        <div className="mp-filter" role="group" aria-label="Filter mentors by track">
          <p className="mp-filter-label" aria-hidden="true">Select your track</p>
          <div className="mp-chips">
            {[ALL, ...TRACKS].map((o) => (
              <button key={o} type="button" className="mp-chip" aria-pressed={track === o} onClick={() => setTrack(o as Track | typeof ALL)}>{o}</button>
            ))}
          </div>
        </div>
      </div>
      <p className="mp-count" aria-live="polite">
        {shown.length === 1 ? "1 mentor" : `${shown.length} mentors`}{track !== ALL ? ` in ${track}` : ""}
      </p>

      {shown.length > 0 ? (
        <div className="mp-grid">
          {shown.map((m) => {
            const mine = me?.mentor.id === m.id;
            return (
              <article className={`mp-card${mine ? " is-mine" : ""}`} key={m.id}>
                {mine && <span className="mp-badge">Your mentor</span>}
                <Profile m={m} />
                {!BOOKING_OPEN ? (
                  <Soon_Button />
                ) : !me ? (
                  <button type="button" className="btn btn-sm mp-book" onClick={() => setLoginOpen(true)}>Book a slot</button>
                ) : mine ? (
                  <BookLink m={m} url={me.mentor.bookingUrl} />
                ) : (
                  <button type="button" className="btn btn-sm ghost mp-book" onClick={toPanel}>See your mentor</button>
                )}
              </article>
            );
          })}
        </div>
      ) : (
        <div className="mp-empty">
          <p>Mentors for this track will be announced soon.</p>
          <button type="button" className="btn btn-sm ghost" onClick={() => setTrack(ALL)}>Show all mentors</button>
        </div>
      )}

      <MentorLogin open={loginOpen} onClose={() => setLoginOpen(false)} onSignedIn={onSignedIn} />
    </section>
  );
}

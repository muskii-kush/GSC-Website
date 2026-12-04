"use client";
import { useEffect, useState } from "react";
import { asset } from "@/lib/asset";
import { CONTACT } from "@/lib/content";
import { mentors } from "@/lib/mentors";
import { BookLink, Profile, fetchMe, type Me, type Session } from "@/components/MentorDirectory";

const IST = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit", hour12: true });
const IST_TIME = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit", hour12: true });
/** "Wed, 9 Dec, 7:00 pm – 7:45 pm IST" */
const when = (x: Session) => `${IST.format(new Date(x.start))} – ${IST_TIME.format(new Date(x.end))} IST`;

/** The signed-in founder's own mentor, on its own page. Visitors who are not signed in are sent back to /mentors. */
export default function YourMentor() {
  const [me, setMe] = useState<Me | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "signed-out">("loading");

  useEffect(() => {
    fetchMe(false).then((r) => {
      if (r && typeof r === "object") { setMe(r); setState("ready"); } else setState("signed-out");
    });
  }, []);

  const all = <a className="btn btn-sm ghost" href={asset("/mentors/")}>See all mentors</a>;
  if (state === "loading") return <p className="mp-bio center" aria-live="polite">Loading your mentor…</p>;
  if (state === "signed-out" || !me) return (
    <div className="mp-mine mp-signin">
      <div className="mp-signin-text">
        <p className="label accent">Shortlisted startups</p>
        <p className="mp-mine-startup">Sign in to see your mentor</p>
        <p className="mp-bio">Go to the mentors page and tap Book a slot to sign in with the mobile number you applied with.</p>
      </div>
      <a className="btn btn-sm mp-book" href={asset("/mentors/")}>Go to mentors</a>
    </div>
  );

  const mentor = me.mentor ? mentors.find((m) => m.id === me.mentor!.id) : undefined;
  const sessions = me.sessions ?? [], max = me.maxSessions ?? 0, state_ = me.mentor?.bookingState ?? "open";
  return (
    <>
      <div className="mp-mine" aria-live="polite">
        <div className="mp-mine-head">
          <p className="label accent">Your mentor</p>
          <p className="mp-mine-startup">{me.startup.name || "Your startup"}{me.startup.reference && <span> · {me.startup.reference}</span>}</p>
        </div>
        {mentor ? (
          <div className="mp-mine-body">
            <div className="mp-mine-profile"><Profile m={mentor} /></div>
            {state_ === "scheduled" ? (sessions[0]?.meet ? <a className="btn btn-sm mp-book" href={sessions[0].meet} target="_blank" rel="noopener noreferrer">Join on Google Meet <span aria-hidden="true">↗</span></a> : null)
              : state_ === "full" ? <button type="button" className="btn btn-sm mp-book mp-soon" disabled>All {max} sessions booked</button>
              : state_ === "closed" ? <button type="button" className="btn btn-sm mp-book mp-soon" disabled>Booking closed</button>
              : <BookLink m={mentor} url={me.mentor?.bookingUrl ?? ""} />}
          </div>
        ) : (
          <p className="mp-bio">No mentor allocated. Questions? Write to {CONTACT}.</p>
        )}
        {mentor && (
          <div className="mp-sessions">
            <p className="mp-meta-label">Your sessions{state_ === "scheduled" ? ` · ${sessions.length} scheduled` : max ? ` · ${sessions.length} of ${max} booked` : ""}</p>
            {sessions.length ? (
              <ol className="mp-session-list">
                {sessions.map((x, i) => {
                  const past = Date.parse(x.end) < Date.now();
                  return (
                    <li key={x.start} className={past ? "is-past" : ""}>
                      <span className="mp-session-n">Session {i + 1}</span>
                      <span className="mp-session-when">{when(x)}</span>
                      {past ? <span className="mp-muted">Completed</span>
                        : x.meet ? <a href={x.meet} target="_blank" rel="noopener noreferrer">Join on Google Meet <span aria-hidden="true">↗</span></a>
                        : <span className="mp-muted">Upcoming</span>}
                    </li>
                  );
                })}
              </ol>
            ) : (
              <p className="mp-bio">No sessions booked yet.</p>
            )}
            <p className="mp-bio mp-session-note">
              {state_ === "scheduled"
                ? <>Your sessions are already scheduled and every session uses the same Google Meet link. You also have a Google Calendar invite at the email you applied with. To move a session, agree a new time with your mentor directly (their email is on the calendar invite), at least 24 hours ahead, then copy {CONTACT} so we update the invite.</>
                : <>You can book {max || 3} sessions in all, up to 24 December. A new booking can take about 10 minutes to appear here.
                  To cancel or move a session, use the Google Calendar email you received.</>}
            </p>
          </div>
        )}
      </div>
      <p className="center">{all}</p>
    </>
  );
}

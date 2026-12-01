import { asset } from "@/lib/asset";
import { mentors, type Mentor } from "@/lib/mentors";

const initials = (name: string) => name.replace(/\(.*?\)/g, " ").replace(/^\s*dr\.?\s+/i, "")
  .split(/\s+/).map((w) => w.replace(/[^\p{L}]/gu, "")).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join("");

function Card({ m, hidden }: { m: Mentor; hidden?: boolean }) {
  return (
    <a className="mm-card" href="/mentors" tabIndex={hidden ? -1 : undefined}>
      {m.photo
        ? <img className="mm-photo" src={asset(m.photo)} alt={hidden ? "" : `Photo of ${m.name}`} loading="lazy" width={88} height={88} />
        : <span className="mm-photo mm-photo-empty" aria-hidden="true">{initials(m.name)}</span>}
      <span className="mm-text">
        <span className="mm-name">{m.name}</span>
        {m.role ? <span className="mm-role">{m.role}</span> : <span className="mm-role mm-muted">Designation coming soon</span>}
        {m.company && <span className="mm-company">{m.company}</span>}
        <span className="mm-tracks">{m.tracks.join(" · ")}</span>
      </span>
    </a>
  );
}

/** Home page: the mentors drifting past in a loop, each card leading to /mentors. */
export default function MentorMarquee() {
  return (
    <section className="s-mentors" id="mentors" aria-labelledby="mm-title">
      <div className="mm-head">
        <p className="label accent">Mentors</p>
        <h2 id="mm-title" className="h-center">Meet the GSC mentors</h2>
        <p className="soft center">The people backing our shortlisted startups through the December build month.</p>
      </div>
      <div className="mm-strip">
        <div className="mm-track">
          {[0, 1].map((copy) => (
            <div className="mm-set" key={copy} aria-hidden={copy === 1 ? true : undefined}>
              {mentors.map((m) => <Card key={`${copy}-${m.id}`} m={m} hidden={copy === 1} />)}
            </div>
          ))}
        </div>
      </div>
      <div className="mm-cta">
        <a className="btn" href="/mentors">See all mentors <span aria-hidden="true">→</span></a>
      </div>
    </section>
  );
}

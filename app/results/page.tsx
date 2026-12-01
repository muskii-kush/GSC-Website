import type { Metadata } from "next";
import Nav from "@/components/Nav";
import SmoothScroll from "@/components/SmoothScroll";
import { asset } from "@/lib/asset";
import { CONTACT, footer, gmailLink } from "@/lib/content";
import { TRACKS } from "@/lib/mentors";
import { results } from "@/lib/results";

export const metadata: Metadata = {
  title: "Results · Grand Startup Challenge 2027",
  description: "The startups shortlisted for the Grand Startup Challenge build month and finale.",
};

const initials = (name: string) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join("");

export default function Results() {
  const live = results.published && results.startups.length > 0;
  return (
    <SmoothScroll>
      <Nav base="/" page="results" />
      <main className="more-page results-page">
        <header className="rs-hero">
          <p className="label accent">Results</p>
          <h1 className="h-center">{live ? "The shortlisted startups" : "Results are coming"}</h1>
          <p className="soft center">
            {live
              ? "Congratulations to the startups moving on to the December build month, with a GSC mentor each, and the finale in New Delhi in January 2027."
              : <>We will announce the shortlisted startups here on <strong>{results.announceDate}</strong>. Thank you to every founder who applied.</>}
          </p>
        </header>

        {live ? (
          <>
            {TRACKS.map((track) => {
              const list = results.startups.filter((s) => s.track === track);
              if (!list.length) return null;
              return (
                <section className="rs-track" key={track} aria-labelledby={`rs-${track}`}>
                  <h2 id={`rs-${track}`} className="rs-track-title">{track}</h2>
                  <ul className="rs-grid">
                    {list.map((s) => (
                      <li className="rs-card" key={s.name}>
                        {s.logo
                          ? <img className="rs-logo" src={asset(s.logo)} alt={`${s.name} logo`} loading="lazy" />
                          : <span className="rs-logo rs-logo-empty" aria-hidden="true">{initials(s.name)}</span>}
                        <div>
                          <h3>{s.name}</h3>
                          {s.city && <p className="rs-city">{s.city}</p>}
                          {s.line && <p className="rs-line">{s.line}</p>}
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
            <section className="rs-next" aria-labelledby="rs-next-title">
              <h2 id="rs-next-title" className="rs-track-title">What happens next</h2>
              <ol>
                <li><strong>December: build month.</strong> Each shortlisted startup is paired with a mentor. <a href="/mentors">See the mentors</a>.</li>
                <li><strong>January 2027: finale.</strong> The startups present in New Delhi.</li>
              </ol>
              <p className="rs-mail">Shortlisted and have a question? Write to <a href={gmailLink()} target="_blank" rel="noopener noreferrer">{CONTACT}</a>.</p>
            </section>
          </>
        ) : null}

        <section className="s-closing more-back">
          <a className="btn" href="/">Back to the main page <span aria-hidden="true">←</span></a>
        </section>

        <div className="chapter chapter-two more-foot">
          <p className="giant-mark" aria-hidden="true">GSC&rsquo;27</p>
          <footer className="footer">
            <span>{footer}</span>
            <a href="/">Back to the main page ↑</a>
          </footer>
        </div>
      </main>
    </SmoothScroll>
  );
}

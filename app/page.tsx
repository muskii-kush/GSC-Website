import FloatingDock from "@/components/FloatingDock";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgress from "@/components/ScrollProgress";
import Nav from "@/components/Nav";
import MentorMarquee from "@/components/MentorMarquee";
import Reveal from "@/components/Reveal";
import HeroBanner from "@/components/HeroBanner";
import Aurora from "@/components/Aurora";
import Film from "@/components/Film";
import { ShapeDefs } from "@/components/Shape";
import { ShapeName, shapePath } from "@/lib/trapezoid";
import DetailDrawer from "@/components/DetailDrawer";
import Registration from "@/components/Registration";
import { asset } from "@/lib/asset";
import {
  CONTACT, gmailLink, challenge, faq, hero, ourPartners, timeline, tracks, tracksIntro,
} from "@/lib/content";

const TRACK_SHAPES: ShapeName[] = ["base", "expressive", "motion", "soft"];

// Wrap the given phrases of a sentence in <span className="it-soft"> (lilac accent, like the headings).
function accentPhrases(text: string, phrases: string[]) {
  const parts: (string | JSX.Element)[] = [];
  let rest = text;
  let key = 0;
  while (rest) {
    const hits = phrases.map((p) => ({ p, i: rest.indexOf(p) })).filter((h) => h.i >= 0).sort((a, b) => a.i - b.i);
    if (!hits.length) { parts.push(rest); break; }
    const { p, i } = hits[0];
    if (i > 0) parts.push(rest.slice(0, i));
    parts.push(<span className="it-soft" key={key++}>{p}</span>);
    rest = rest.slice(i + p.length);
  }
  return parts;
}



export default function Page() {
  return (
    <SmoothScroll>
      <ShapeDefs />
      <ScrollProgress />
      <Nav />

      <main id="top">
        {/* 1. Banner: full screen, the promise and the way in. */}
        <HeroBanner />

        {/* 3. What this is, and why it matters. */}
        <section className="s-challenge" id="challenge">
          <Reveal className="h-center" text={challenge.title} accent={["event"]} />
          <p className="statement-sm rise">{accentPhrases(challenge.statement, ["Startup India and the Startup Policy Forum", "real problems", "national recognition"])}</p>
          <div className="about-stats rise">
            {challenge.metrics.map((m) => (
              <div className="about-stat" key={m.label}>
                <p className="about-stat-v">{m.value}</p>
                <p className="about-stat-l">{m.label}</p>
                <p className="about-stat-n">{m.note}</p>
              </div>
            ))}
          </div>
        </section>

        <Film />

        {/* 4. The problems to solve. */}
        <section className="s-tracks" id="tracks">
          <Reveal className="h-center" text={tracksIntro.title} accent={["problem", "tracks"]} />
          <p className="soft center rise">{tracksIntro.lede}</p>
          <div className="track-grid">
            {tracks.map((t, i) => (
              <a className="track" href={`#track/${t.id}`} key={t.id}>
                <div className={`track-img shape-${TRACK_SHAPES[i]}`}>
                  <img src={t.image} alt="" />
                  {t.hoverImage && <img className="track-color" src={t.hoverImage} alt="" />}
                  <svg className="track-line" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true">
                    <path d={shapePath(TRACK_SHAPES[i])} />
                  </svg>
                  <span className="track-go" aria-hidden="true">↗</span>
                </div>
                <p className="label">{t.num}</p>
                <h3>{t.name}</h3>
                <p className="track-sum">{t.summary}</p>
                <span className="track-link">explore the brief ↘</span>
              </a>
            ))}
          </div>
        </section>


        {/* 6. Timeline. Desktop: the section holds while the dates glide past left to right
            (as on gsc.cars24.com). Tablet and phone: the same timeline, read top to bottom. */}
        <section className="s-dates" id="timeline">
          <Aurora variant="band" className="aurora-timeline" />
          <div className="tl-wrap tl-static">
          <div className="tl-pin">
          <div className="dates-head">
            <p className="label rise">Timeline</p>
            <Reveal className="h-dare" text={timeline.title} accent={["finale"]} />
            <p className="soft rise">{timeline.lede}</p>
          </div>
          <div className="tl-viewport">
          <ol className="dates">
            <span className="dates-line" aria-hidden="true" />
            {timeline.items.map((t, i) => (
              <li key={t.title} className={`rise${i === 0 ? " finale" : ""}`}>
                <span className="date">{t.date}</span>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </li>
            ))}
          </ol>
          </div>
          </div>
          </div>
        </section>


        {/* Chapter two: the way in. The page ends in the brand glow. */}
        <div className="chapter chapter-two">
          {/* 8. Our partners: the organisations in the top logo bar. */}
          <section className="s-ourpartners" id="partners">
            <p className="label rise">{ourPartners.eyebrow}</p>
            <Reveal className="h-center" text={ourPartners.title} accent={["behind"]} />
            <div className="op-groups">
              {ourPartners.groups.map((g, gi) => (
                <div className={`op-group op-n${g.items.length}${gi >= 2 ? " op-newrow" : ""}`} key={g.label}>
                  <p className="op-label rise">{g.label}</p>
                  <div className="op-grid">
                    {g.items.map((p) => (
                      <article className="glass op-card rise" key={p.name}>
                        <a className="op-logo" href={p.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true"><img src={asset(p.logo)} alt="" className={p.logoClass} /></a>
                        <h3>{p.name}</h3>
                        <p>{p.text}</p>
                        <a className="op-link" href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} website (opens in a new tab)`}>
                          {p.url.replace(/^https?:\/\/(www\.)?/, "")} <span aria-hidden="true">↗</span>
                        </a>
                      </article>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Mentors, drifting past in a loop */}
          <MentorMarquee />

          {/* 9. Questions. */}
          <section className="s-faq" id="faq">
            <div className="faq-head">
              <p className="label rise">{faq.eyebrow}</p>
              <Reveal className="h-dare faq-title" text={faq.title} accent={["ask", "away"]} />
              <p className="soft rise">Anything else? Write to <a href={gmailLink()} target="_blank" rel="noopener noreferrer">{CONTACT}</a>.</p>
            </div>
            <div className="faq-list">
              {faq.items.map((f) => (
                <details className="faq-item rise" key={f.q}>
                  <summary>
                    <span>{f.q}</span>
                    <span className="faq-plus" aria-hidden="true" />
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          {/* 10. Last call, then the sign-off. */}
          <section className="s-closing">
            <div className="actions rise">
              <a className="btn ghost" href={gmailLink()} target="_blank" rel="noopener noreferrer">talk to the team <span aria-hidden="true">↗</span></a>
            </div>
            <p className="contact rise"><a className="contact-link" href={gmailLink()} target="_blank" rel="noopener noreferrer">{CONTACT}</a></p>
          </section>


          <p className="giant-mark gm-outline" aria-hidden="true" data-text="GSC’27">GSC&rsquo;27</p>
          <section className="incubation" aria-labelledby="incubation-title">
            <p className="incubation-label" id="incubation-title">Our incubation partners</p>
            <div className="foot-logos inc-logos">
              <img src={asset("/media/sine-iitb.webp")} alt="SINE IIT Bombay" className="fl-sine" />
              <span className="fl-div" aria-hidden="true" />
              <img src={asset("/media/arai-amtif.webp")} alt="ARAI-AMTIF" className="fl-arai" />
              <span className="fl-div" aria-hidden="true" />
              <img src={asset("/media/aic-rntu.webp")} alt="AIC-RNTU, Atal Incubation Centre, Rabindranath Tagore University" className="fl-aic" />
              <span className="fl-div" aria-hidden="true" />
              <img src={asset("/media/iima.webp")} alt="IIMA Ventures" className="fl-iima" />
            </div>
          </section>
          <footer className="footer site-foot">
            <div className="foot-logos" aria-label="DPIIT Startup India, MeitY Startup Hub, Cars24, Startup Policy Forum, ElevenLabs, Sarvam AI and HDFC Bank">
              <img src={asset("/media/dpiit.webp")} alt="DPIIT Startup India" className="fl-dpiit" />
              <span className="fl-div" aria-hidden="true" />
              <img src={asset("/media/meity.svg")} alt="MeitY Startup Hub" className="fl-meity" />
              <span className="fl-div" aria-hidden="true" />
              <img src={asset("/media/cars24.webp")} alt="Cars24" className="fl-cars24" />
              <span className="fl-div" aria-hidden="true" />
              <img src={asset("/media/spf.webp")} alt="Startup Policy Forum" className="fl-spf" />
              <span className="fl-div" aria-hidden="true" />
              <img src={asset("/media/elevenlabs.webp")} alt="ElevenLabs" className="fl-elevenlabs" />
              <span className="fl-div" aria-hidden="true" />
              <img src={asset("/media/sarvam.webp")} alt="Sarvam AI" className="fl-sarvam" />
              <span className="fl-div" aria-hidden="true" />
              <img src={asset("/media/hdfc.webp")} alt="HDFC Bank" className="fl-hdfc" />
            </div>
            <span className="foot-copy">© 2026 Grand Startup Challenge</span>
            <a className="foot-top" href="#top">Back to top ↑</a>
          </footer>
        </div>
      </main>

      <DetailDrawer />
      <Registration />
      <FloatingDock />
    </SmoothScroll>
  );
}

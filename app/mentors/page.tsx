import type { Metadata } from "next";
import Nav from "@/components/Nav";
import SmoothScroll from "@/components/SmoothScroll";
import MentorDirectory from "@/components/MentorDirectory";
import { CONTACT, footer, gmailLink } from "@/lib/content";

export const metadata: Metadata = {
  title: "Mentors · Grand Startup Challenge 2027",
  description: "Meet the Grand Startup Challenge mentors. Shortlisted startups sign in to see their mentor and book a slot.",
};

const steps = [
  { title: "Select your track", text: "See the mentors for your track, or browse them all." },
  { title: "Sign in", text: "Tap Book a slot and sign in with the mobile number you applied with. We text you a one-time code." },
  { title: "Book with your mentor", text: "We show the mentor paired with your startup. Pick a free time on their Google Calendar." },
];

const rules = [
  "Each shortlisted startup is paired with one mentor for the build month.",
  "Cancel or reschedule at least 24 hours before the session.",
  "Fill the short prep note when you book so your mentor can prepare.",
  "Mentors do not score teams they have advised at the finale.",
];

export default function Mentors() {
  const mail = <a href={gmailLink()} target="_blank" rel="noopener noreferrer">{CONTACT}</a>;
  const faqs: { q: string; a: React.ReactNode }[] = [
    { q: "Who can book?", a: "The 20 shortlisted startups. Sign in with the mobile number used on your application." },
    { q: "I can't sign in. What should I do?", a: <>Make sure you use the same mobile number you applied with. If that number has changed or you still can&rsquo;t get in, write to {mail}.</> },
    { q: "How do I cancel?", a: "Open the Google Calendar confirmation for your booking and cancel or reschedule from there. Please do it at least 24 hours before the session." },
    { q: "What if my mentor is not free?", a: "Check their calendar for the following days, as new slots open through December. If nothing fits, email us and we will help." },
    { q: "Can we book a different mentor?", a: <>Each startup books with the mentor it is paired with. If you need help in another area, write to {mail} and we will try to connect you.</> },
    { q: "Who do I contact for help?", a: <>Write to {mail} and the programme team will get back to you.</> },
  ];

  return (
    <SmoothScroll>
      <Nav base="/" page="mentors" />
      <main className="more-page mentors-page">
        <header className="mp-hero">
          <p className="label accent">Mentors</p>
          <h1 className="h-center">Meet your GSC mentors</h1>
          <p className="soft center">
            You built something worth backing. Now build it faster, with a mentor who has done it before in your corner all December.
          </p>
        </header>

        <section className="mp-how" aria-labelledby="mp-how-title">
          <h2 id="mp-how-title" className="mp-h2">How it works</h2>
          <ol className="mp-steps">
            {steps.map((s, i) => (
              <li key={s.title} className="mp-step">
                <span className="mp-step-n" aria-hidden="true">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <MentorDirectory />

        <section className="mp-rules" aria-labelledby="mp-rules-title">
          <h2 id="mp-rules-title" className="mp-h2">Good to know</h2>
          <ul>{rules.map((r) => <li key={r}>{r}</li>)}</ul>
        </section>

        <section className="mp-faq" aria-labelledby="mp-faq-title">
          <h2 id="mp-faq-title" className="mp-h2">Questions</h2>
          <div className="faq-list">
            {faqs.map((f) => (
              <details className="faq-item" key={f.q}>
                <summary>
                  <span>{f.q}</span>
                  <span className="faq-plus" aria-hidden="true" />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <p className="mp-note">Sessions are held on Google Meet unless the mentor says otherwise.</p>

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

import type { Metadata } from "next";
import Nav from "@/components/Nav";
import SmoothScroll from "@/components/SmoothScroll";
import YourMentor from "@/components/YourMentor";
import { footer } from "@/lib/content";

export const metadata: Metadata = {
  title: "Your mentor · Grand Startup Challenge 2027",
  description: "Shortlisted startups see their Grand Startup Challenge mentor here and book a slot.",
  robots: { index: false },
};

export default function YourMentorPage() {
  return (
    <SmoothScroll>
      <Nav base="/" page="mentors" />
      <main className="more-page mentors-page">
        <header className="mp-hero">
          <p className="label accent">Mentors</p>
          <h1 className="h-center">Your GSC mentor</h1>
        </header>

        <section className="mp-directory" aria-label="Your mentor">
          <YourMentor />
        </section>

        <div className="chapter chapter-two more-foot">
          <p className="giant-mark" aria-hidden="true">GSC&rsquo;27</p>
          <footer className="footer">
            <span>{footer}</span>
            <a href="/mentors/">Back to all mentors ↑</a>
          </footer>
        </div>
      </main>
    </SmoothScroll>
  );
}

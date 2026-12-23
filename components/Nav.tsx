"use client";
import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";
import { CONTACT, gmailLink } from "@/lib/content";

/** The moving partner ribbon at the top of every page (Cars24 sits on the cover instead). */
const RIBBON = [
  { label: "Government partners", logos: [
    { src: "/media/dpiit.webp", alt: "DPIIT Startup India", cls: "lbm-dpiit" },
    { src: "/media/meity.svg", alt: "MeitY Startup Hub", cls: "lbm-meity" },
  ] },
  { label: "Industry partners", logos: [
    { src: "/media/spf.webp", alt: "Startup Policy Forum", cls: "lbm-spf" },
    { src: "/media/elevenlabs.webp", alt: "ElevenLabs", cls: "lbm-elevenlabs" },
    { src: "/media/sarvam.webp", alt: "Sarvam AI", cls: "lbm-sarvam" },
    { src: "/media/hdfc.webp", alt: "HDFC Bank", cls: "lbm-hdfc" },
  ] },
  { label: "Incubation partners", logos: [
    { src: "/media/sine-iitb.webp", alt: "SINE IIT Bombay", cls: "lbm-sine" },
    { src: "/media/arai-amtif.webp", alt: "ARAI-AMTIF", cls: "lbm-arai" },
    { src: "/media/aic-rntu.webp", alt: "AIC-RNTU, Atal Incubation Centre, Rabindranath Tagore University", cls: "lbm-aic" },
  ] },
  { label: "VC partners", logos: [
    { src: "/media/indigo-ventures.webp", alt: "IndiGo Ventures", cls: "lbm-indigo" },
    { src: "/media/y-point.webp", alt: "Y-Point Venture Capital Fund, SINE IIT Bombay", cls: "lbm-ypoint" },
    { src: "/media/gvfl.webp", alt: "GVFL", cls: "lbm-gvfl" },
    { src: "/media/iima.webp", alt: "IIMA Ventures", cls: "lbm-iima" },
  ] },
];

export default function Nav({ base = "", page }: { base?: string; page?: "more" | "joining" | "mentors" | "results" }) {
  // On the "More" page the section links point back to the main page.
  const h = (hash: string) => `${base}${hash}`;
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  // Lock the page behind the open menu; Esc closes it.
  useEffect(() => {
    document.documentElement.classList.toggle("is-locked", menuOpen);
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);
  // Which section the reader is in, so the menu shows where they are in the story.
  const [current, setCurrent] = useState("#top");
  useEffect(() => {
    const ids = ["#challenge", "#tracks", "#timeline", "#partners", "#faq"];
    const on = () => {
      let at = "#top";
      for (const id of ids) {
        const el = document.querySelector(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) at = id;
      }
      setCurrent(at);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const cls = (id: string) => (!base && current === id ? "is-current" : undefined);
  const links = useRef<HTMLElement>(null);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <>
    <header className={`nav${scrolled ? " scrolled" : ""}`}>
      <div className="logo-bar lbm" role="region" aria-label="Our partners">
        <div className="lbm-track">
          {[0, 1].map((copy) => (
            <div className="lbm-set" key={copy} aria-hidden={copy === 1 ? true : undefined}>
              {RIBBON.map((g) => (
                <span className="lbm-group" key={g.label}>
                  <span className="lbm-cap">{g.label}</span>
                  {g.logos.map((l) => (
                    <img key={l.src} src={asset(l.src)} alt={copy === 1 ? "" : l.alt} className={`lbm-logo ${l.cls}`} />
                  ))}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="link-bar">
        <div className="link-inner">
          {page && (
            <a href="/" className="nav-home">
              <span aria-hidden="true">←</span> Home
            </a>
          )}
          <button
            type="button"
            className={`menu-btn${menuOpen ? " is-open" : ""}`}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="side-menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

    </header>
      {/* Side menu: slides in from the left */}
      <div className={`menu-scrim${menuOpen ? " is-open" : ""}`} onClick={() => setMenuOpen(false)} aria-hidden="true" />
      <nav
        id="side-menu"
        className={`side-menu${menuOpen ? " is-open" : ""}`}
        aria-label="Main navigation"
        aria-hidden={!menuOpen}
        ref={links}
        onClick={(e) => { if ((e.target as HTMLElement).closest("a")) setMenuOpen(false); }}
      >
        <p className="side-menu-label">Menu</p>
        <a href={h("#top")} className={cls("#top")}>Home</a>
        <a href={h("#challenge")} className={cls("#challenge")}>About the event</a>
        <a href={h("#tracks")} className={cls("#tracks")}>Tracks</a>
        <a href={h("#timeline")} className={cls("#timeline")}>Timeline</a>
        <a href={h("#partners")} className={cls("#partners")}>Partners</a>
        <a href="/mentors" className={page === "mentors" ? "is-current" : undefined}>Mentors</a>
        <a href="/results" className={page === "results" ? "is-current" : undefined}>Results</a>
        <a href={h("#faq")} className={cls("#faq")}>FAQ</a>
        <a href="/joining" className={page === "joining" ? "is-current" : undefined}>The room</a>
        <div className="side-menu-foot">
          <a className="side-menu-mail" href={gmailLink()} target="_blank" rel="noopener noreferrer">{CONTACT}</a>
        </div>
      </nav>
    </>
  );
}

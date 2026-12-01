/*
 * ════════════════════════════════════════════════════════════════════════
 *  GSC RESULTS: the shortlisted startups shown on /results.
 * ════════════════════════════════════════════════════════════════════════
 *
 *  While `published` is false, /results shows "Results will be announced on
 *  <announceDate>" and the cover page says the same.
 *
 *  To announce:
 *    1. Add one entry per startup to `startups` below.
 *    2. Set `published: true`.
 *
 *  Each startup:
 *    name     Startup name, e.g. "Acme Robotics"
 *    track    One of: "Lending & Fintech", "Mobility & Road Safety",
 *             "Logistics & Supply Chain", "Sovereign AI"
 *    line     One line on what they are building (optional, "" to leave out)
 *    city     City (optional, "" to leave out)
 *    logo     Path to a logo in /public, e.g. "/media/startups/acme.png",
 *             or "" to show the startup's initials.
 */
import type { Track } from "@/lib/mentors";

export type ShortlistedStartup = { name: string; track: Track; line: string; city: string; logo: string };

export const results: {
  published: boolean;
  announceDate: string;
  startups: ShortlistedStartup[];
} = {
  published: false,
  announceDate: "2 December 2026",
  startups: [
    // { name: "Startup name", track: "Lending & Fintech", line: "What they are building.", city: "Bengaluru", logo: "" },
  ],
};

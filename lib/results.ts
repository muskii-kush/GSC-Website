/*
 * ════════════════════════════════════════════════════════════════════════
 *  GSC RESULTS: the finalists shown on /results.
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
  published: true,
  announceDate: "3 December 2026",
  startups: [
    // Lending & Fintech
    { name: "Timble Technologies Private Limited", track: "Lending & Fintech", line: "", city: "", logo: "/media/startups/timble.webp" },
    { name: "Voxot Solutions Pvt Ltd", track: "Lending & Fintech", line: "", city: "", logo: "/media/startups/voxot.webp" },
    { name: "Fexo GenAI Technologies Private Limited", track: "Lending & Fintech", line: "", city: "", logo: "/media/startups/fexo.webp" },
    { name: "TestAIng Solutions Pvt ltd", track: "Lending & Fintech", line: "", city: "", logo: "/media/startups/testaing.webp" },
    { name: "Pinnacle Technologies And Media Solutions Private Limited", track: "Lending & Fintech", line: "", city: "", logo: "/media/startups/pinnacle.webp" },
    // Mobility & Road Safety
    { name: "Blacksmith Electric two Wheelers Private Limited", track: "Mobility & Road Safety", line: "", city: "", logo: "/media/startups/blacksmith.webp" },
    { name: "Adhyava Research & Technologies Pvt. Ltd", track: "Mobility & Road Safety", line: "", city: "", logo: "/media/startups/adhyava.webp" },
    { name: "Covert Eye Technologies Private Limited", track: "Mobility & Road Safety", line: "", city: "", logo: "/media/startups/covert-eye.webp" },
    { name: "Goparkk Technology Private Limited", track: "Mobility & Road Safety", line: "", city: "", logo: "/media/startups/goparkk.webp" },
    { name: "Zeex AI Pvt. Ltd", track: "Mobility & Road Safety", line: "", city: "", logo: "/media/startups/zeex.webp" },
    // Logistics & Supply Chain
    { name: "Fruvetech Pvt Ltd", track: "Logistics & Supply Chain", line: "", city: "", logo: "/media/startups/fruvetech.webp" },
    { name: "Yotuh Energy Pvt. Ltd.", track: "Logistics & Supply Chain", line: "", city: "", logo: "/media/startups/yotuh.webp" },
    { name: "LW3 Private Limited", track: "Logistics & Supply Chain", line: "", city: "", logo: "/media/startups/lw3.webp" },
    { name: "3R ZeroWaste Pvt Ltd", track: "Logistics & Supply Chain", line: "", city: "", logo: "/media/startups/3r-zerowaste.webp" },
    { name: "LoadMee Logistics Private Limited", track: "Logistics & Supply Chain", line: "", city: "", logo: "/media/startups/loadmee.webp" },
    // Sovereign AI
    { name: "Bigbuddy Technology Solutions Pvt Ltd", track: "Sovereign AI", line: "", city: "", logo: "/media/startups/bigbuddy.webp" },
    { name: "Oculosense Private Limited", track: "Sovereign AI", line: "", city: "", logo: "/media/startups/oculosense.webp" },
    { name: "One Oath Educational Research and Technologies Pvt Ltd", track: "Sovereign AI", line: "", city: "", logo: "/media/startups/one-oath.webp" },
    { name: "Docketrun Tech Private Limited", track: "Sovereign AI", line: "", city: "", logo: "/media/startups/docketrun.webp" },
    { name: "Kuvaka Tech Private Limited", track: "Sovereign AI", line: "", city: "", logo: "/media/startups/kuvaka.webp" },
  ],
};

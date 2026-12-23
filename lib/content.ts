import { asset } from "./asset";
// All copy is carried over from Grand-Startup-Challenge-v5.html.
export const CONTACT = "grandstartupchallenge@cars24.com";
// Opens a Gmail compose window addressed to the team.
export const gmailLink = (subject = "Grand Startup Challenge") =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT)}&su=${encodeURIComponent(subject)}`;
export const APPLICATIONS_OPEN = "2026-10-09T00:00:00+05:30";
// Extended through the end of 20 November in India Standard Time.
export const APPLICATIONS_CLOSE = "2026-11-20T23:59:59.999+05:30";

export const hero = {
  statement: "build what moves India forward",
  lede:
    "A four-month startup challenge for early-stage startups building across lending and fintech, mobility and road safety, logistics and supply chain, and sovereign AI.",
  when: { label: "", date: "Applications closed", venue: "Finale in New Delhi, January 2027" },
};

// Floating chips around the hero statement. Every fact here is repeated elsewhere on the page.
export const heroChips = [
  { value: "₹1 Cr", label: "prize pool" },
  { value: "4", label: "problem tracks" },
  { value: "9 Oct", label: "applications open" },
  { value: "Jan 2027", label: "New Delhi finale" },
];

export const challenge = {
  title: "about the event",
  // From the GSC 2027 concept note (objective, format and outcomes).
  statement:
    "The Grand Startup Challenge, run with Startup India, MeitY Startup Hub and the Startup Policy Forum, puts early-stage startups on real problems, with real deployment, capital, mentorship, investor visibility and national recognition.",
  metrics: [
    { value: "4", label: "Problem tracks", note: "Fintech, mobility and road safety, logistics and supply chain, and sovereign AI" },
    { value: "₹1 Cr", label: "Total prize pool", note: "Shared among the winning startups across all four tracks" },
    { value: "1 month", label: "Build to deploy", note: "For India’s brightest minds to build, test and deploy" },
  ],
};

// Scrolling proof strip under the hero. From the concept note and the partnership deck.
export const proof = [
  "With DPIIT and Startup India, Government of India",
  "₹1 Cr prize pool",
  "4 problem tracks",
  "Funding opportunities",
  "Mentorship support",
  ];

// Why this challenge. Leads with the Government of India collaboration; the host's 2015 roots are the credential.
export const why = {
  eyebrow: "Why this challenge",
  items: [
    { title: "Built with the Government of India", text: "The challenge runs with Startup India, Government of India. It is a national platform for founders, not a company contest." },
    { title: "Hosted by a company born in the startup boom", text: "Cars24 was founded in 2015, the year Startup India began, and scaled with the help of founders and investors. This is that support, passed on." },
    { title: "For the next generation of Indian founders", text: "Real problems, real data, ₹1 crore in prize money and a national stage, open to early-stage startups building for India’s next decade." },
  ],
};

// What shortlisted and winning startups get.
export const gets = {
  eyebrow: "What startups get",
  title: "and the prize is only the beginning",
  lede: "Every startup that makes the shortlist also signs up for all of this.",
  items: [
    { stamp: "₹1,00,00,000", admit: "Prize", title: "Prize Pool", text: "One shared prize pool for the winning startups across all four tracks." },
    { stamp: "Live", admit: "Data", title: "Real problems, real data", text: "Live problem statements drawn from real operations, with real data behind them." },
    { stamp: "1:1", admit: "Mentor", title: "A month with mentors", text: "Shortlisted startups spend December refining their solution with an assigned mentor." },
    { stamp: "Deploy", admit: "Launch", title: "A chance at real deployment", text: "Solutions are built for the context where the problem actually lives, not for a demo day." },
    { stamp: "Network", admit: "Lounge", title: "Investors in the room", text: "Closed-door, invite-only one-on-one sessions with potential investors in the investor lounge." },
    { stamp: "Pitch", admit: "Finale", title: "A national stage", text: "Pitch to the jury, investors and policy makers at the national finale." },
  ],
};

// One quiet line at the end of each section, handing off to the next (see Bridge in page.tsx).
export const bridges = {
  about: { label: "The four problem tracks", target: "#tracks" },
  tracks: { label: "What startups get", target: "#benefits" },
  benefits: { label: "How it works", target: "#timeline" },
  timeline: { label: "Who will be joining", target: "#community" },
  room: { label: "Partner with us", target: "#partners" },
  partners: { label: "Questions", target: "#faq" },
};

export const gallery = [
  { src: asset("/media/band-founders.jpg"), alt: "Founders and operators in conversation", caption: "Access to people who can help the work move." },
  { src: asset("/media/band-inspection.jpg"), alt: "Vehicle inspection in a real operating environment", caption: "Build in the context where the problem actually lives." },
];

export const timeline = {
  eyebrow: "How it works",
  title: "from application to the finale",
  lede: "Four months, from applications and shortlisting to a month of mentorship and a final pitch in New Delhi. All dates are in IST.",
  items: [
    { date: "9 October 2026", title: "Applications open", text: "Problem statements for each track are published on the same day." },
    { date: "20 November 2026", title: "Applications close", text: "11:59 pm IST." },
    { date: "November 2026", title: "Screening and interviews", text: "Applications are read and shortlisted startups are interviewed. You hear back either way." },
    { date: "December 2026", title: "Mentorship month", text: "Shortlisted startups work with an assigned mentor to refine their solution." },
    { date: "Early January 2027", title: "Final refinement", text: "Startups finish the solution they will demo." },
    { date: "January 2027", title: "Finale, New Delhi", text: "Shortlisted startups pitch to the jury in their track room, with a demo. Track winners re-pitch in the main auditorium, followed by felicitation." },
  ],
};

export type TrackId = "fintech" | "mobility" | "logistics" | "sovereign-ai";

export const tracksIntro = {
  title: "the 4 problem tracks",
  lede: "Open a brief to see the problem space, the opportunity and the kind of startup we want to meet.",
};

export const tracks: {
  id: TrackId;
  num: string;
  name: string;
  summary: string;
  image: string;
  /** Optional image for the "explore the brief" drawer; falls back to image. */
  briefImage?: string;
  /** Optional colour photo shown on hover when the card image is already black and white. */
  hoverImage?: string;
  /** Optional aspect ratio for the brief image frame, e.g. "2 / 1", so a wide photo shows in full. */
  briefAspect?: string;
  kicker: string;
  title: string;
  lede: string;
  body: string;
  signals: string;
  why: string;
  stats: [string, string][];
  build: string[];
}[] = [
  {
    id: "fintech",
    num: "Track 1 · Fintech",
    name: "Lending & Fintech",
    summary: "Better credit, underwriting and fraud checks for India’s fast growing base of borrowers.",
    image: asset("/media/track-fintech-card.jpg"),
    briefImage: asset("/media/track-fintech-brief.jpg"),
    kicker: "Track 1 · Fintech & lending",
    title: "Credit that meets people where they are.",
    lede: "Build better ways to judge, price and serve borrowers, including the millions applying for their first loan.",
    body: "We want products that help lenders say yes to the right people: sharper credit models, loans structured around the borrower, early warnings before an EMI is missed, and tools that help vehicle owners manage what they owe.",
    signals: "A clear first use case, responsible use of data, results you can measure against a bureau score, and a real route to lenders.",
    why: "More Indians are asking for credit than lenders can confidently assess.",
    stats: [
      ["₹30 lakh crore", "The credit small businesses need but cannot get from formal lenders (SIDBI and Crisil, 2025)"],
      ["18.3 crore", "Indians now track their own CIBIL score, three in four of them outside the metros (TransUnion CIBIL, 2025)"],
      ["40%", "Year on year rise in the value of new retail loans in the March 2026 quarter (TransUnion CIBIL)"],
    ],
    build: ["Credit intelligence layer for vehicle owners", "AI Underwriter / Credit Decisioning Agent / Co pilot", "Pre-Delinquency Early Warning & Next Best Action"],
  },
  {
    id: "mobility",
    num: "Track 2 · Mobility",
    name: "Mobility & Road Safety",
    summary: "Vehicle health, driver risk and safety systems made for Indian road conditions.",
    image: asset("/media/track-mobility.jpg"),
    briefImage: asset("/media/track-mobility-brief.jpg"),
    hoverImage: asset("/media/track-mobility-brief.jpg"),
    briefAspect: "1052 / 1495",
    kicker: "Track 2 · Mobility & road safety",
    title: "Make every journey safer.",
    lede: "Build for Indian roads, Indian drivers and the vehicles on them, including the move to electric.",
    body: "We are looking for products that catch problems before they cause harm: faster and fairer vehicle inspections, driver risk scoring, safer routes, quicker help after a crash, and trusted data on EV battery health.",
    signals: "A clear grasp of how people actually drive, a safety outcome you can measure, and a product that works at the scale of Indian roads.",
    why: "485 people die on Indian roads every day.",
    stats: [
      ["1,77,175", "Lives lost on Indian roads in 2024 (MoRTH)"],
      ["70.3%", "Of those deaths involved over-speeding (MoRTH, 2024)"],
      ["Oct 2024", "Since then, commercial vehicles can only be certified fit at automated testing stations (MoRTH)"],
    ],
    build: ["Computer Vision Vehicle Inspection", "Safer Route Risk Scoring", "Golden Hour First Responder Network", "Computer Vision Enabled Road Safety Audits", "Gamified Road Hazard Reporting", "Secure Video Intelligence for Road Safety", "Used EV Battery Health Assessment", "Unified Public Transport Journey Planner", "Road Safety Copilot and Safe-Driving Passport", "Car Inspection Co-Pilot for Customers", "Progressive Trust for Seller Listings", "Green Vehicle Passport and Emissions Label", "Reliable EV Charging Trip Planner"],
  },
  {
    id: "logistics",
    num: "Track 3 · Logistics",
    name: "Logistics & Supply Chain",
    summary: "Route, load and hub optimisation across a live fleet and distributed network.",
    image: asset("/media/track-logistics-warehouse.jpg"),
    briefAspect: "2 / 1",
    kicker: "Track 3 · Logistics & supply chain",
    title: "Make the network work harder.",
    lede: "Help a fleet, its hubs and the people running them move more with less.",
    body: "We want tools that cut empty and wasted movement: route and load planning, shared truck space for part loads, hub and yard operations, damage checks at every handover, and fuel use you can measure.",
    signals: "Operational depth, a tight feedback loop, and proof that the product saves time, money or trips.",
    why: "Every hour and every rupee taken out of moving a car comes back in its price.",
    stats: [
      ["₹24 lakh crore", "India’s logistics bill in 2023 to 24, or 7.97% of GDP (DPIIT and NCAER)"],
      ["70%", "Of India’s freight moves by road (NITI Aayog and RMI)"],
      ["~2 lakh", "Cars bought, moved, refurbished and sold in FY26 on the network behind this track"],
    ],
    build: ["Part Truckload Car Carrier Visibility and Consolidation", "Hub Car Slotting and Location Tracking", "Retail Hub Cleaning Scheduler", "Driver Engagement and Communication Platform", "Vehicle Track and Trace Across Hubs", "In Transit Exception Alerts", "Vendor Performance and Risk Scoring", "Refurbishment Spare Parts Forecasting", "Pilot Fleet Routing and Utilisation"],
  },
  {
    id: "sovereign-ai",
    num: "Track 4 · Sovereign AI",
    name: "Sovereign AI",
    summary: "Practical, trusted intelligence for the systems that power a more self-reliant India.",
    image: asset("/media/track-sovereign-ai.jpg"),
    kicker: "Track 4 · Sovereign AI",
    title: "Build intelligence we can trust.",
    lede: "Build AI that understands Indian languages, follows Indian rules and keeps Indian data at home.",
    body: "Most of the AI used in India today runs on models, chips and clouds controlled abroad. We want practical systems that keep sensitive data in the country, work in the languages people speak, and hold up in public services and regulated industries.",
    signals: "Sound technical judgement, careful handling of personal data, and a clear view of where local context gives you an edge.",
    why: "India creates a fifth of the world’s data but stores very little of it at home.",
    stats: [
      ["20% vs 3%", "India’s share of the world’s data, against its share of global data centre capacity"],
      ["₹10,372 crore", "Committed to the IndiaAI Mission to build compute and models in India (Government of India)"],
      ["38,000+", "GPUs made available to Indian startups and researchers under the mission"],
    ],
    build: [
      "Understand Indian language speech: Handle regional accents and mixed-language conversations with locally deployable speech models.",
      "Keep enterprise AI private: Run assistants on India-hosted infrastructure while keeping private data within the organisation's control.",
      "Run AI on devices: Make useful models work on affordable hardware with limited connectivity.",
      "Benchmark AI for India: Test accuracy, safety and reliability on Indian languages and real-world local tasks.",
      "Speech and text data for low-resource languages: Build a community-sourced pipeline to collect, validate and license data for languages like Santali, Bodo and Tulu, with fair pay for contributors.",
      "Indic models that reason natively: Build tokenisers and training approaches that cut the token cost of Indic text, tested on reasoning benchmarks written in Indian languages.",
      "Consent-based data for AI training: Let people consent to their data being used to train models, with DPDP compliance, purpose limits and the right to revoke.",
      "AI for Indian law and regulation: Answer compliance questions with citations to the current version of a rule, tracking amendments from regulators like RBI, SEBI and MoRTH.",
      "Copilots for frontline government workers: A voice-first assistant in local languages that guides ASHA workers, patwaris and RTO clerks through procedures and flags errors.",
      "Provenance for AI-generated media: Watermark and trace AI audio and video across Indian languages, in a way that survives WhatsApp-style compression and forwarding.",
    ],
  },
];

export const room = {
  eyebrow: "The room",
  title: "who will be joining",
  lede: "A high-signal room of people who can make a good idea more useful, more tested and more ready for the real world.",
  people: [
    { title: "Startups and founders", text: "Shortlisted early-stage founders across the four tracks, many DPIIT recognised." },
    { title: "Investors", text: "Venture capital funds, industry leaders and invited investors, with access to the Founders’ Lounge." },
    { title: "Policy makers", text: "DPIIT, Startup India and other government representatives shaping India's next decade." },
    { title: "Students and campus delegates", text: "Students and delegates from participating academic and knowledge partner institutions." },
    { title: "Media and industry press", text: "Media and industry voices covering the founders, solutions and national showcase." },
    { title: "Corporate innovation and CVC teams", text: "Corporate innovation and venture teams exploring solutions with deployment and partnership potential." },
  ],
};

export type InviteId = "academic" | "investor" | "sponsor";

export const invitesIntro = {
  eyebrow: "Invitations",
  title: "choose your way into the room",
  lede: "Academic partners help pick and grow the builders. Investors meet them early. Sponsors put their brand behind them.",
};

export const invites: {
  id: InviteId;
  label: string;
  card: string;
  cardText: string;
  link: string;
  image: string;
  kicker: string;
  title: string;
  lede: string;
  points: string[];
  signals: string;
  action: string;
}[] = [
  {
    // From the Academic & Incubation Partnership deck, generalised beyond IIMA Ventures.
    id: "academic",
    label: "Academic partnership",
    card: "Bring your founders, faculty and students into the challenge",
    cardText: "Join as a Founding Knowledge Partner. Help pick the winners, send your incubated startups and student founders, and put your institution beside Startup India.",
    link: "Open academic partnership",
    image: asset("/media/invite-partner.jpg"),
    kicker: "Academic & incubation partnership",
    title: "Become a Founding Knowledge Partner.",
    lede: "For universities, business schools and incubators that stand with founders at the earliest stage. Help shape the challenge, and meet the strongest applicants while they are still early.",
    points: [
      "Your faculty or incubator leads sit on the jury and the selection committee",
      "Your incubated startups can apply, compete for the ₹1 crore prize pool and pitch to the full jury",
      "Your team joins a panel at the finale on the question you most want India to debate",
      "A seat in the Investor Lounge, alongside every investor invited to the challenge",
      "A stall to meet students and campus delegates from India’s leading institutions",
      "Case studies from the challenge, co-authored with your team",
    ],
    signals: "Founding Knowledge Partners are named on the microsite, the press kit, the stage backdrop and every certificate, alongside DPIIT, Startup India, Cars24 and Startup Policy Forum. We would also love to visit your campus for a session on the problem statements with your founders and students.",
    action: "Discuss an academic partnership",
  },
  {
    id: "investor",
    label: "Investor partnership",
    card: "Meet the next generation of India's builders",
    cardText: "Access a screened pipeline, the Founders’ Lounge, selected pitch decks and the final showcase.",
    link: "Open investor partnership",
    image: asset("/media/invite-investor.jpg"),
    kicker: "Investor access",
    title: "Meet the next generation of India’s builders.",
    lede: "Get close to a screened pipeline of founders working on problems that matter across fintech, mobility, logistics and supply chain, and sovereign AI.",
    points: [
      "Join startup mixers from October to December",
      "Receive the list of shortlisted startups, and meet the ones you choose one on one in the Investor Lounge",
      "Join the final pitch day and the jury alongside DPIIT and industry leaders",
    ],
    signals: "Shortlisted startups across four tracks, with decks, demos, mentorship outcomes and a final pitch.",
    action: "Request investor invitation",
  },
  {
    id: "sponsor",
    label: "Sponsor partnership",
    card: "Put your brand behind meaningful progress",
    cardText: "Support the challenge through a sponsorship package designed around visibility, founder access and the themes shaping India’s next chapter.",
    link: "Open sponsor partnership",
    image: asset("/media/environment.jpg"),
    kicker: "Sponsor access",
    title: "Put your brand behind the builders.",
    lede: "Support the challenge with a sponsorship package that connects your organisation to the founders, ideas and problem spaces shaping India’s next chapter.",
    points: [
      "Support the prize pool",
      "Associate with a problem track",
      "Help make the national showcase possible",
      "Packages shaped around brand visibility, founder access, curated conversations and participation across the programme, from applications to the final showcase",
    ],
    signals: "A clear association with the Grand Startup Challenge, meaningful access to the startup ecosystem and a sponsorship package tailored to your objectives.",
    action: "Discuss sponsorship",
  },
];

// FAQ. Answers only restate what the site and application form already say.
export const faq = {
  eyebrow: "Questions",
  title: "curious? Ask away",
  items: [
    {
      q: "Who can apply?",
      a: "Early-stage startups incorporated in India, as a private limited company or an LLP, with at least one founder working on it full time. If you have raised more than ₹50 crore in funding, the challenge is not for you.",
    },
    {
      q: "When do applications open and close?",
      a: "Applications opened on 9 October 2026. The deadline has been extended to 20 November 2026 at 11:59 pm IST.",
    },
    {
      q: "How are applications scored?",
      a: "Every application first clears eight yes-or-no eligibility checks. It is then read by two independent reviewers and scored on four equally weighted criteria: track fit, product evidence, team and traction.",
    },
    {
      q: "What do I need to apply?",
      a: "Details on your company, every founder, your product, market and traction, your pitch deck as a PDF (up to 50MB), uploaded on the form, and a link to a 2 to 5 minute video of the founders on YouTube, Google Drive or Loom. It takes about thirty minutes, and your answers save in your browser as you go.",
    },
    {
      q: "Which track should I apply to?",
      a: "Pick the one closest to the problem you solve: lending and fintech, mobility and road safety, logistics and supply chain, or sovereign AI. Open a track brief to see what we are looking for.",
    },
    {
      q: "What happens after I apply?",
      a: "Applications are reviewed on a rolling basis, and shortlisted startups are invited to interview. Everyone who applies hears back by email. We may contact you for clarification along the way; that does not mean you have been selected. Shortlisted teams then work with a mentor and refine their solution before the finale.",
    },
    {
      q: "Where and when is the finale?",
      a: "In New Delhi in January 2027. Startups pitch and demo to the jury in their track room, and track winners re-pitch in the main auditorium.",
    },
    {
      q: "What do startups get?",
      a: "A shot at the ₹1 crore shared prize pool, plus real deployment, mentorship, investor visibility and national recognition.",
    },
  ],
};

// The published part of the scoring rubric: the eligibility checks and the screening round.
export const scoring = {
  label: "How applications are scored",
  title: "how we score applications",
  lede: "Every application goes through the same two stages, scored against criteria written down in advance. This is what the reviewers read from, and what you should write your application against.",
  gates: {
    tab: "Eligibility",
    heading: "Eight eligibility checks",
    intro: "Each check is a simple yes or no. Miss any one and the application closes, however strong the rest of it is. Nothing here is scored, so a strong pitch cannot make up for a missed check. They are published so you can confirm them before you spend an evening on the form.",
    items: [
      { title: "Incorporated in India", text: "A private limited company or an LLP registered in India, with a CIN, on the day you apply. Teams that have not yet incorporated cannot apply this year, because the prize is paid to an entity and pilots need one to sign." },
      { title: "The track fits", text: "The application answers one of the four published problem statements, and the track you select matches what the company actually does." },
      { title: "Under ₹50 crore raised", text: "Total funding raised to date is under ₹50 crore." },
      { title: "At least one full-time founder", text: "Named, reachable, and working on this and nothing else." },
      { title: "Something is being built", text: "A product, a prototype, working code, or a technical founder who can build one. Consulting, staffing, reselling and pure systems integration businesses are not eligible." },
      { title: "The deck is uploaded", text: "Your pitch deck is uploaded to the form as a PDF. A deck we cannot open is a deck we cannot score." },
      { title: "Complete and declared", text: "Every required field filled, consent given, and a declaration that the figures you have given are true." },
      { title: "Not a Cars24 employee", text: "A current Cars24 employee cannot apply as a founder. If a founder has immediate family working at Cars24, say so on the form. It is a disclosure, not a disqualification." },
    ],
    note: "Figures are checked for shortlisted startups. A figure overstated by more than 25% against what can be verified, without an explanation the committee accepts, closes the application.",
  },
  screening: {
    tab: "Screening",
    heading: "Screening: four criteria, equal weight",
    intro: "Two independent reviewers read every application that clears eligibility, working from the form and the deck. Each scores four equally weighted criteria from 1 to 5. The two scores are averaged, and the strongest applications move on to the jury round. Here is what the reviewers look for.",
    criteria: [
      {
        title: "Track fit and problem clarity",
        weight: "25%",
        question: "Can a reader tell what you do, who has the problem, and why it belongs in this track?",
        reads: "Your one-sentence description, the problem, the target customer, and whether the track you picked matches the business.",
        look: "We look at whether we can tell what you do and who it is for, whether the problem is specific and quantified in rupees, hours or incidents, whether the customer is identifiable, and whether it answers one of the four track problem statements. Evidence that customers already spend money or time on a worse fix counts strongly.",
      },
      {
        title: "Product evidence",
        weight: "25%",
        question: "Does anything exist outside the deck, and has anyone outside your team used it?",
        reads: "Your product stage, customers, tech stack, any measured quality number, and the demo if there is one.",
        look: "We assess how far the product has come: an idea, a working prototype, something live with users outside the team, or a product customers depend on every day. We look for named customers, real technical choices, a measured result on quality or speed, and anything you own that a competitor cannot easily buy, such as your own data, models, licences or hard-won integrations.",
      },
      {
        title: "Team credibility",
        weight: "25%",
        question: "Is there a person here who can build it and a person who can sell it?",
        reads: "The founders, their roles and what each built before, LinkedIn profiles, who writes the code, team size, and the founder video.",
        look: "We look for at least one full-time founder who can build the product and one who can sell it, relevant experience in the problem area, profiles that match the claims, and a clear split of who owns what. A founder who has worked on this exact problem before, or has built and exited a company, stands out.",
      },
      {
        title: "Traction signal",
        weight: "25%",
        question: "Has anyone paid, or used it enough to count?",
        reads: "Whether anyone uses the product, customer and paying counts, six months of revenue, and whether a reference customer is offered.",
        look: "We look at whether anyone uses or pays for the product: paid pilots, paying customers, active users or transaction volume, and whether revenue has grown over the last six months. Renewals, expanded contracts and a named reference customer all strengthen the case.",
      },
    ],
    note: "Traction is not an eligibility check. A strong idea-stage team can still move forward on the other three criteria.",
  },
};

export const closing = {
  eyebrow: "Still deciding?",
  title: "make the hard problems worth solving",
};

export const footer = "© Grand Startup Challenge · DPIIT, Startup India × Cars24 × Startup Policy Forum";

/** Our partners: the same organisations as the top logo bar, one line each. */
export const ourPartners: {
  eyebrow: string;
  title: string;
  groups: { label: string; items: { name: string; logo: string; logoClass: string; url: string; text: string }[] }[];
} = {
  eyebrow: "Our partners",
  title: "the people behind the challenge",
  groups: [
    {
      label: "Host",
      items: [
        { name: "Cars24", logo: "/media/cars24.webp", logoClass: "op-cars24", url: "https://www.cars24.com", text: "An AI-native autotech company, using AI to make buying, selling and financing cars simple for millions of Indians, and the host of the Grand Startup Challenge." },
      ],
    },
    {
      label: "Government partners",
      items: [
        { name: "DPIIT Startup India", logo: "/media/dpiit.webp", logoClass: "op-dpiit", url: "https://www.startupindia.gov.in", text: "The Department for Promotion of Industry and Internal Trade, Ministry of Commerce and Industry, which runs Startup India, the government’s flagship programme for startups." },
        { name: "MeitY Startup Hub", logo: "/media/meity.svg", logoClass: "op-meity", url: "https://msh.meity.gov.in", text: "The Ministry of Electronics and Information Technology’s national platform for technology startups, incubators and innovation programmes." },
      ],
    },
    {
      label: "Industry partners",
      items: [
        { name: "Startup Policy Forum", logo: "/media/spf.webp", logoClass: "op-spf", url: "https://www.indiaspf.org", text: "An industry body of Indian startups that works with policymakers to shape a better environment for founders." },
        { name: "ElevenLabs", logo: "/media/elevenlabs.webp", logoClass: "op-elevenlabs", url: "https://elevenlabs.io", text: "An AI audio research and deployment company whose voice models power speech, dubbing and voice agents in many languages." },
        { name: "Sarvam AI", logo: "/media/sarvam.webp", logoClass: "op-sarvam", url: "https://www.sarvam.ai", text: "A Bengaluru AI company building full-stack generative AI for India, including models for Indian languages." },
        { name: "HDFC Bank", logo: "/media/hdfc.webp", logoClass: "op-hdfc", url: "https://www.hdfcbank.com", text: "India’s largest private sector bank, serving retail, business and corporate customers across the country." },
      ],
    },
    {
      label: "Incubation partners",
      items: [
        { name: "SINE IIT Bombay", logo: "/media/sine-iitb.webp", logoClass: "op-sine", url: "https://www.sineiitb.org", text: "The Society for Innovation and Entrepreneurship, IIT Bombay’s technology business incubator for deep-tech startups." },
        { name: "ARAI-AMTIF", logo: "/media/arai-amtif.webp", logoClass: "op-arai", url: "https://amtifarai.org", text: "The Automotive Research Association of India’s incubator for mobility startups, giving founders access to ARAI’s testing and engineering expertise." },
        { name: "AIC-RNTU", logo: "/media/aic-rntu.webp", logoClass: "op-aic", url: "https://aicrntu.com", text: "Atal Incubation Centre at Rabindranath Tagore University, supported by the Atal Innovation Mission, NITI Aayog." },
      ],
    },
    {
      label: "VC partners",
      items: [
        { name: "IndiGo Ventures", logo: "/media/indigo-ventures.webp", logoClass: "op-indigo", url: "https://www.goindigo.in", text: "The venture capital arm of IndiGo, India’s largest airline, backing early-stage startups in aviation and allied sectors." },
        { name: "Y-Point", logo: "/media/y-point.webp", logoClass: "op-ypoint", url: "https://sineiitb.org/y-point-fund", text: "The deep-tech venture capital fund started by SINE, IIT Bombay, investing in startups from pre-seed to seed stage." },
        { name: "GVFL", logo: "/media/gvfl.webp", logoClass: "op-gvfl", url: "https://www.gvfl.com", text: "One of India’s first venture capital firms, founded in Ahmedabad in 1990 and backing early-stage technology companies." },
        { name: "IIMA Ventures", logo: "/media/iima.webp", logoClass: "op-iima", url: "https://www.iimaventures.com", text: "The startup incubator and early-stage investor at IIM Ahmedabad, formerly CIIE.CO, supporting founders from idea to scale." },
      ],
    },
  ],
};

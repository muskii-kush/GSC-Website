/*
 * ════════════════════════════════════════════════════════════════════════
 *  GSC MENTORS: the public mentor profiles shown on /mentors.
 * ════════════════════════════════════════════════════════════════════════
 *
 *  One entry per mentor, inside the `mentors` array below:
 *
 *    id       A short unique id: lowercase letters, numbers and dashes,
 *             e.g. "asha-rao". The private allocation file uses this id to
 *             link startups and booking links to the mentor.
 *    name     Full name, e.g. "Asha Rao"
 *    role     Job title, e.g. "Partner" ("" to leave out)
 *    company  Company or organisation ("" to leave out)
 *    bio      One line about the mentor, under ~140 characters ("" to leave out)
 *    expertise  Short tags, e.g. ["Digital lending", "Product management"] ([] to leave out)
 *    previously Earlier organisations, e.g. "Boston Consulting Group" ("" to leave out)
 *    education  e.g. "IIM Calcutta; SRCC" ("" to leave out)
 *    linkedin   Full LinkedIn profile URL ("" to leave out)
 *    photo    Path to a square photo in /public, e.g. "/media/mentors/asha-rao.webp",
 *             or "" to show a plain placeholder with their initials.
 *    tracks   Any of: "Lending & Fintech", "Mobility & Road Safety",
 *             "Logistics & Supply Chain", "Sovereign AI".
 *
 *  Booking links and which startup gets which mentor are NOT kept here:
 *  this repository is public. They go in the private allocation file,
 *  see docs/MENTORS.md.
 */

export const TRACKS = ["Lending & Fintech", "Mobility & Road Safety", "Logistics & Supply Chain", "Sovereign AI"] as const;
export type Track = (typeof TRACKS)[number];

export type Mentor = {
  id: string;
  name: string;
  role: string;
  company: string;
  bio: string;
  expertise: string[];
  previously: string;
  education: string;
  linkedin: string;
  photo: string;
  tracks: Track[];
};

const MENTOR_LIST: Mentor[] = [
  // ── Lending & Fintech ──
  {
    id: "monica-jasuja", name: "Monica Jasuja", role: "Chief Expansion and Innovation Officer", company: "Emerging Payments Association Asia (EPAA)",
    bio: "24 years building payment rails at PayPal, Mastercard and GoTo Financial; now advancing cross-border payments policy and innovation.",
    expertise: ["Digital payments", "Fintech", "Payment infrastructure", "Policy", "Strategic partnerships"],
    previously: "PayPal, Mastercard, GoTo Financial, Comviva, Twid", education: "University of Illinois Urbana-Champaign; Lady Shri Ram College",
    linkedin: "https://www.linkedin.com/in/jasuja/", photo: "/media/mentors/monica-jasuja.webp", tracks: ["Lending & Fintech"],
  },
  {
    id: "ashish-agarwal", name: "Ashish Agarwal", role: "Senior Vice President II and Head, New Economy Business", company: "HDFC Bank",
    bio: "26+ years in banking; leads HDFC Bank’s gig banking, startups and cross-border business.",
    expertise: ["Startup and gig banking", "Investment banking", "Capital markets", "Loan syndication", "Cross-border banking"],
    previously: "ICICI Bank", education: "University of Pune (MBA Finance); Delhi University; SPJIMR; IIM Ahmedabad",
    linkedin: "https://www.linkedin.com/in/ashish-agarwal-70295613/", photo: "/media/mentors/ashish-agarwal.webp", tracks: ["Lending & Fintech"],
  },
  {
    id: "ramakrishna", name: "Ramakrishna D", role: "Builder, Risk & Data Science", company: "Cars24",
    bio: "17+ years in credit risk and data science, building underwriting models and risk strategies across lending.",
    expertise: ["Credit risk", "Machine learning", "Predictive modelling", "Digital lending", "Underwriting"],
    previously: "BCG, Airtel Digital, Bajaj Finserv, eBay, Standard Chartered Bank", education: "Andhra University (M.Sc. Statistics); Nova College",
    linkedin: "https://www.linkedin.com/in/ramakrishna-d-888a2317/", photo: "/media/mentors/ramakrishna.webp", tracks: ["Lending & Fintech"],
  },
  {
    id: "divanshu-saxena", name: "Divanshu Saxena", role: "Builder", company: "Cars24 Lending",
    bio: "Leads Cars24’s AI-driven lending platform for vehicle commerce, with 9+ years across digital lending, banking and consulting.",
    expertise: ["AI-driven lending", "Digital banking", "Business transformation"],
    previously: "Boston Consulting Group (BCG)", education: "IIM Calcutta; SRCC",
    linkedin: "https://www.linkedin.com/in/divanshusaxena/", photo: "/media/mentors/divanshu-saxena.webp", tracks: ["Lending & Fintech"],
  },
  {
    id: "nehal-siroya", name: "Nehal Siroya", role: "Builder", company: "Loans24 by Cars24",
    bio: "Leads product and partnerships at Loans24, bringing AI into credit decisions, customer journeys and collections.",
    expertise: ["Digital lending", "Product management", "Strategic partnerships"],
    previously: "Accenture Strategy; UnitedHealth Group", education: "IIT Kharagpur; IIM Calcutta",
    linkedin: "https://www.linkedin.com/in/nehal-siroya/", photo: "/media/mentors/nehal-siroya.webp", tracks: ["Lending & Fintech"],
  },

  // ── Logistics & Supply Chain ──
  {
    id: "ravikiran-avvaru", name: "Dr. RaviKiran S. Avvaru", role: "Chief Digital & Data Officer (CDDO)", company: "Sundaram Clayton Limited",
    bio: "25+ years leading manufacturing digital transformation; drives Industry 4.0 with Private 5G, robotics, digital twins and AI.",
    expertise: ["Digital transformation", "Industrial AI", "IT-OT convergence", "Cybersecurity"],
    previously: "Apollo Tyres, Toyota Kirloskar Motor, ABB", education: "Andhra University; ISBM; IIM Bangalore and IIT Madras (executive programmes)",
    linkedin: "https://www.linkedin.com/in/ravikiran-s-avvaru-phd-00619617/", photo: "/media/mentors/ravikiran-avvaru.webp", tracks: ["Logistics & Supply Chain"],
  },
  {
    id: "harsh-vardhan", name: "Harsh Vardhan", role: "Global Head of Digital Innovation", company: "Apollo Tyres Ltd.",
    bio: "Two decades in digital transformation; leads AI-first Industry 4.0/5.0 strategy at Apollo Tyres.",
    expertise: ["Digital transformation", "Enterprise AI", "Industry 4.0/5.0", "Manufacturing innovation", "Emerging technologies"],
    previously: "", education: "ESGCI, France (DBA, pursuing); ISB Hyderabad; IIIT Bangalore; NIT",
    linkedin: "https://www.linkedin.com/in/harshvardhan-ai/", photo: "/media/mentors/harsh-vardhan.webp", tracks: ["Logistics & Supply Chain"],
  },
  {
    id: "rajat-sharma", name: "Rajat Sharma", role: "Builder, Expansion and Operations", company: "Cars24",
    bio: "Drives Cars24’s expansion into new regions and runs store, logistics and RTO operations; former Head of Logistics at Bira 91.",
    expertise: ["Retail expansion", "Supply chain", "Logistics", "Operations"],
    previously: "Bira 91, Hindustan Petroleum Corporation Limited (HPCL)", education: "Indian School of Business; Delhi Technological University",
    linkedin: "https://www.linkedin.com/in/rajat-sharma-6a4828aa/", photo: "/media/mentors/rajat-sharma.webp", tracks: ["Logistics & Supply Chain"],
  },
  {
    id: "iv-rao", name: "IV Rao", role: "Distinguished Fellow", company: "The Energy and Resources Institute (TERI)",
    bio: "Four decades in automotive engineering and research, including 36 years at Maruti Suzuki leading R&D, product development and production engineering.",
    expertise: ["Automotive engineering", "Product development", "Research and development", "Production engineering", "Manufacturing"],
    previously: "Maruti Suzuki India Limited", education: "IIT Kanpur (M.Tech.); Osmania University (B.Tech.)",
    linkedin: "https://www.linkedin.com/in/iv-rao-7326a04/", photo: "/media/mentors/iv-rao.webp", tracks: ["Logistics & Supply Chain"],
  },
  {
    id: "archit-somani", name: "Dr. Archit Somani", role: "Managing Director", company: "TraCoMo Automation and Camera System Pvt. Ltd.",
    bio: "Builds AI-powered video analytics, smart camera and IoT systems for traffic management and public safety; mentors startups through Startup India and ARAI-AMTIF.",
    expertise: ["Artificial intelligence", "Computer vision", "Industrial automation", "IoT and embedded systems", "Product development"],
    previously: "Eurosteel; Institute for Fundamental Electrical Engineering and Electromagnetic Compatibility, Germany", education: "Otto von Guericke University Magdeburg (MS); Nagpur University (B.E.)",
    linkedin: "https://www.linkedin.com/in/architsomani/", photo: "/media/mentors/archit-somani.webp", tracks: ["Logistics & Supply Chain"],
  },

  // ── Mobility & Road Safety ──
  {
    id: "raghav-khanna", name: "Raghav Khanna", role: "Builder, Business Finance & Strategy", company: "Cars24",
    bio: "Leads business finance for Cars24's used-car transactions and marketing, with P&L ownership across retail, franchise and dealer businesses.",
    expertise: ["Business finance", "P&L management", "Strategic planning", "Cost management", "IPO readiness"],
    previously: "Comviva, GirnarSoft, American Express", education: "IIM Ahmedabad (Strategic Management Programme); NMIMS (MBA Finance)",
    linkedin: "https://www.linkedin.com/in/raghav-khanna-1037a3a7/", photo: "/media/mentors/raghav-khanna.webp", tracks: ["Mobility & Road Safety"],
  },
  {
    id: "saransh", name: "Saransh Shukla", role: "Builder, Retail Business", company: "Cars24",
    bio: "Building Cars24’s retail business since 2021; former UNESCO Youth Peace Ambassador.",
    expertise: ["Retail business", "Business development", "Marketing", "Programme management", "Leadership"],
    previously: "OYO, Chizel, Cogniz-EDU", education: "IIT (BHU) Varanasi",
    linkedin: "https://www.linkedin.com/in/saransh-shukla1351/", photo: "/media/mentors/saransh.webp", tracks: ["Mobility & Road Safety"],
  },
  {
    id: "siddarth-khandelwal", name: "Siddarth Khandelwal", role: "Builder, Insurance", company: "Cars24",
    bio: "Building Cars24’s insurance business, Insure24; 11+ years in product across insurance, fintech and retail.",
    expertise: ["Product management", "Insurance", "Fintech", "Customer journeys", "Recurring payments", "Data analytics"],
    previously: "Paytm, PolicyBazaar, Myntra Jabong, FabHotels, GirnarSoft", education: "IIT Roorkee",
    linkedin: "https://www.linkedin.com/in/siddarth-khandelwal-9288b396/", photo: "/media/mentors/siddarth-khandelwal.webp", tracks: ["Mobility & Road Safety"],
  },
  {
    id: "prachi", name: "Prachi Sharma", role: "Builder, Brand & Marketing", company: "Cars24",
    bio: "Nearly 9 years in brand strategy, PR and communications; builds consumer trust in the used-car category.",
    expertise: ["Brand building", "Brand strategy", "Marketing", "Public relations", "Creative communications"],
    previously: "apna, Adfactors PR", education: "MICA; NDIM; Delhi University",
    linkedin: "https://www.linkedin.com/in/prachisharmaindia/", photo: "/media/mentors/prachi.webp", tracks: ["Mobility & Road Safety"],
  },
  {
    id: "gajendra-jangid", name: "Gajendra Jangid", role: "Co-founder", company: "Cars24",
    bio: "Co-founded Cars24 in 2015 and champions road safety with Crashfree India.",
    expertise: ["Entrepreneurship", "Brand building", "Automotive commerce", "Operations", "Road safety"],
    previously: "Schlumberger", education: "IIT Bombay",
    linkedin: "https://www.linkedin.com/in/gajendra-jangid-665b3040/", photo: "/media/mentors/gajendra-jangid.webp", tracks: ["Mobility & Road Safety"],
  },
  {
    id: "akhtar", name: "Akhtar Hussain", role: "Mission Lead", company: "Crashfree India",
    bio: "Leads Crashfree India, the Cars24-backed non-profit building data-driven infrastructure for safer roads.",
    expertise: ["Road safety", "Energy transition", "ESG", "Regulatory strategy", "Business consulting"],
    previously: "Bain & Company, Deloitte Consulting, Netscribes", education: "IIT Delhi",
    linkedin: "https://www.linkedin.com/in/akhtaarrr/", photo: "/media/mentors/akhtar.webp", tracks: ["Mobility & Road Safety"],
  },

  // ── Sovereign AI ──
  {
    id: "aquib-usmani", name: "Aquib Ahmed Usmani", role: "Builder", company: "Cars24",
    bio: "Nearly 15 years in software engineering and technology leadership; at MakeMyTrip he pioneered the Myra AI chatbot and led AI-driven CRM and post-sales platforms.",
    expertise: ["Generative AI", "Software architecture", "Microservices", "Workflow automation", "AI-driven CRM", "Engineering leadership"],
    previously: "MakeMyTrip, Tata Consultancy Services", education: "Noida Institute of Engineering & Technology (BTech, Computer Science)",
    linkedin: "https://www.linkedin.com/in/aquib-ahmed-usmani-694a6a47/", photo: "/media/mentors/aquib-usmani.webp", tracks: ["Sovereign AI"],
  },
  {
    id: "himanshu", name: "Himanshu Rathore", role: "Builder, AI & Engineering", company: "Cars24",
    bio: "10+ years in software engineering and technology leadership; spent nine years at Zomato, rising from Software Engineer to AVP of Engineering.",
    expertise: ["Artificial intelligence", "Engineering leadership", "Software development", "Data infrastructure", "Entrepreneurship"],
    previously: "Zomato, The Economic Times, Cleartrip, IBS Private Limited", education: "Rajiv Gandhi Technical University, Bhopal",
    linkedin: "https://www.linkedin.com/in/rathorehimanshu/", photo: "/media/mentors/himanshu.webp", tracks: ["Sovereign AI"],
  },
  {
    id: "sehaj-virk", name: "Sehaj Virk", role: "Head of Strategy & GTM, Model APIs", company: "Sarvam AI",
    bio: "Leads strategy and go-to-market for Sarvam AI’s model APIs; earlier worked in data science at AB InBev across strategy, insights and commercial resource allocation.",
    expertise: ["Go-to-market strategy", "Strategic insights", "Data science", "Marketing analytics", "Commercial resource allocation"],
    previously: "AB InBev", education: "IIT Delhi",
    linkedin: "https://www.linkedin.com/in/sehaj-virk-860375187/", photo: "/media/mentors/sehaj-virk.webp", tracks: ["Sovereign AI"],
  },
  {
    id: "sahil-gupta", name: "Sahil Gupta", role: "Assistant Vice President, Industry Solutions (Aviation)", company: "AIONOS",
    bio: "16+ years across aviation technology, enterprise software and startup ecosystems; leads AI solution strategy for airlines and airports at AIONOS.",
    expertise: ["Enterprise AI", "Aviation technology", "Corporate innovation", "Strategic partnerships", "Go-to-market strategy", "Startup ecosystems"],
    previously: "GMR Group, Supervity, NASSCOM, InterGlobe Technologies, SAP Labs India", education: "University of Rajasthan",
    linkedin: "https://www.linkedin.com/in/sahilgupta1988/", photo: "/media/mentors/sahil-gupta.webp", tracks: ["Sovereign AI"],
  },
  {
    id: "ashok-vishnoi", name: "Ashok Kumar Vishnoi", role: "Senior Solution Architect, Agentic AI", company: "Sarvam AI",
    bio: "13+ years in BFSI technology and AI solutions; designs and deploys enterprise AI for customer service, collections and operations.",
    expertise: ["Agentic AI", "Enterprise AI adoption", "BFSI technology", "Solution consulting", "Digital transformation", "Data governance"],
    previously: "WebEngage, BNY Mellon | Pershing, ReBIT, Virtusa, Infosys", education: "T. A. Pai Management Institute, Manipal; Bhavan’s Vivekananda College",
    linkedin: "https://www.linkedin.com/in/ashokvishnoi/", photo: "/media/mentors/ashok-vishnoi.webp", tracks: ["Sovereign AI"],
  },
];

/** Shown A to Z by first name ("Dr." is ignored), whatever order the list above is in. */
const sortKey = (name: string) => name.replace(/^\s*dr\.?\s+/i, "").toLowerCase();
export const mentors: Mentor[] = [...MENTOR_LIST].sort((a, b) => sortKey(a.name).localeCompare(sortKey(b.name)));


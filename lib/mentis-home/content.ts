/**
 * Mentis-at-home homepage: all copy and structured content in one place.
 * Framework-independent (no React / Next imports) so copy can be reviewed and
 * edited without touching components.
 *
 * Status vocabulary used across the page:
 *   "planned"  — a capability Mentis intends to offer; NOT operational today.
 *   "pending"  — a policy/answer the founder has not confirmed yet.
 *   "provisional" — illustrative content that must be validated before launch.
 */

export type Status = "planned" | "pending" | "provisional";

export const NAV_LINKS = [
  { label: "Experiences", href: "#experiences" },
  { label: "How It Works", href: "#how" },
  { label: "Services", href: "#services" },
  { label: "Our Guides", href: "#guides" },
  { label: "Safety", href: "#safety" },
  { label: "Become a Guide", href: "#careers" },
] as const;

/* ---------------- 2. Everyday situations ---------------- */

export interface Situation {
  id: string;
  quote: string;
  detail: string;
  response: string;
  /** Which little scene the sticky stage draws. */
  scene: "meeting" | "focus" | "me-time" | "out" | "screen" | "project" | "chapter" | "bored";
  status?: Status;
  note?: string;
}

export const SITUATION_INTRO = {
  lead: "Life doesn't always run according to schedule.",
  lines: [
    "Sometimes, you just need a little time.",
    "Sometimes, your child needs a little more attention.",
    "Sometimes, both happen at once.",
  ],
};

export const SITUATIONS: Situation[] = [
  {
    id: "meeting",
    quote: "I have a meeting in 20 minutes.",
    detail: "The call can't move. The child has just announced they're bored.",
    response: "Your meeting. Their next adventure.",
    scene: "meeting",
  },
  {
    id: "focus",
    quote: "I just need an hour to focus.",
    detail: "One uninterrupted hour would change the whole afternoon.",
    response: "Make time for your work. Give them time to create.",
    scene: "focus",
  },
  {
    id: "me-time",
    quote: "Can I have a little time for myself?",
    detail: "Not a big escape. Just a quiet cup of tea and a page of a book.",
    response: "A little time for you. A big adventure for them.",
    scene: "me-time",
  },
  {
    id: "out",
    quote: "I need to step out. Who will stay with my child?",
    detail:
      "This one needs the most care of all, so it is a separate, specialist service. It is planned, and will only be offered once the right safeguards are in place.",
    response: "Responsible supervision. Meaningful engagement.",
    scene: "out",
    status: "planned",
    note: "Planned, not available. An ordinary activity guide does not supervise children without a parent or guardian at home.",
  },
  {
    id: "screen",
    quote: "What can they do besides watching another screen?",
    detail: "Something with their hands, that ends with something real on the table.",
    response: "Less scrolling. More building.",
    scene: "screen",
  },
  {
    id: "project",
    quote: "The school project is due tomorrow.",
    detail:
      "A guide can help your child plan, build and explain their own work. The guide supports; the project stays your child's.",
    response: "From “I don't know how” to “I made this.”",
    scene: "project",
  },
  {
    id: "chapter",
    quote: "They still haven't understood that chapter.",
    detail:
      "Targeted help on one topic, from a suitably qualified tutor. What's possible depends on subject, age and availability.",
    response: "The right help. For the right topic. At the right time.",
    scene: "chapter",
    status: "planned",
    note: "Planned. Tutor qualifications and subjects are still being defined.",
  },
  {
    id: "bored",
    quote: "I'm bored. What should I do?",
    detail: "The best question a child can ask. It just needs somewhere to go.",
    response: "Boredom is where the next invention begins.",
    scene: "bored",
  },
];

export const SITUATION_CLOSE = "Different situations. One place to turn to. Mentis.";

/* ---------------- 3/5. How it works ---------------- */

export interface Step {
  id: string;
  title: string;
  line: string;
  details: string[];
}

export const HOW_STEPS: Step[] = [
  {
    id: "choose",
    title: "Choose",
    line: "Pick what they'll explore.",
    details: [
      "Browse by age, interest, complexity and duration.",
      "Today this page shows example adventures. A full activity catalogue is not live yet.",
    ],
  },
  {
    id: "book",
    title: "Book",
    line: "Pick the time and the kind of help.",
    details: [
      "Service level, duration and arrival, on-demand or scheduled where supported.",
      "Booking is not open yet. Right now you can tell us your area and we'll let you know when it is.",
    ],
  },
  {
    id: "create",
    title: "Create",
    line: "A guide arrives with the kit.",
    details: [
      "The guide brings the materials, sets the challenge and helps your child get unstuck.",
      "The child decides what to try next and does the making.",
    ],
  },
  {
    id: "return",
    title: "Return or continue",
    line: "Kit goes back. Curiosity stays.",
    details: [
      "Reusable equipment is collected after the session.",
      "Next time: book again, continue the project, or order a fresh kit to keep (planned).",
    ],
  },
];

/* ---------------- 4. Service modes ---------------- */

export interface ServiceMode {
  id: string;
  name: string;
  tagline: string;
  body: string;
  facts: string[];
  status?: Status;
  cta: "enquire" | "none";
  ctaLabel?: string;
}

export const SERVICES: ServiceMode[] = [
  {
    id: "kit",
    name: "Kit on Demand",
    tagline: "“Just bring me the kit.”",
    body: "A kit arrives, your child builds, the kit is collected afterwards. There's no guide leading the session.",
    facts: [
      "A parent or guardian stays present and supervises.",
      "Kit is delivered and collected; you don't buy it.",
      "Planned. Not available yet.",
    ],
    status: "planned",
    cta: "enquire",
    ctaLabel: "Ask about Kit on Demand",
  },
  {
    id: "guided",
    name: "Guided Creative Engagement",
    tagline: "“Bring the kit. Bring someone to help.”",
    body: "A guide arrives with the kit and works alongside your child on a hands-on project, while you get on with your own hour.",
    facts: [
      "A responsible adult remains at home.",
      "Guide brings materials, leads the activity, collects reusable equipment.",
      "This is the service Mentis is shaping its first trial around.",
    ],
    cta: "enquire",
    ctaLabel: "Ask for guided sessions near you",
  },
  {
    id: "academic",
    name: "Project and Academic Support",
    tagline: "“Help them understand. Help them make it.”",
    body: "Help with a school project or a topic that hasn't clicked. The guide supports your child's own work; they never complete assessed work for them.",
    facts: [
      "Depends on the expertise you ask for, and on availability.",
      "Academic topics are taught by suitably qualified tutors.",
      "Planned. Subjects and tutor qualifications are still being defined.",
    ],
    status: "planned",
    cta: "enquire",
    ctaLabel: "Tell us what help you need",
  },
  {
    id: "care",
    name: "Qualified Supervised Care",
    tagline: "“Someone responsible, when I need to step away.”",
    body: "A proposed specialist service for when a parent needs to be out. It will only be offered once the right safeguards are in place, and it will be separate from activity guides.",
    facts: [
      "Not offered today.",
      "Will require defined qualifications, screening, emergency procedures and insurance first.",
      "No booking, no promise of dates.",
    ],
    status: "planned",
    cta: "none",
  },
];

/* ---------------- 6. Adventures ---------------- */

export interface Adventure {
  id: "house" | "pet" | "vault" | "plant" | "game";
  title: string;
  tags: string[];
  blurb: string;
  demo: string;
}

export const ADVENTURES: Adventure[] = [
  {
    id: "house",
    title: "The House That Knows You're Home",
    tags: ["Build", "Electronics", "Automation"],
    blurb: "A model house whose lights turn on and door opens when someone walks up.",
    demo: "A sensor notices someone approaching. The light comes on and the door swings open.",
  },
  {
    id: "pet",
    title: "My Robot Pet",
    tags: ["Robotics", "Creativity", "AI-assisted coding"],
    blurb: "Design a small robot companion, then teach it how to react.",
    demo: "Something comes near. The pet blinks twice and waves.",
  },
  {
    id: "vault",
    title: "The Secret Treasure Vault",
    tags: ["Logic", "Puzzles", "Engineering"],
    blurb: "Build a vault that only opens for the right combination of clues.",
    demo: "The right sequence is entered. The lock turns and the lid lifts.",
  },
  {
    id: "plant",
    title: "The Plant With Feelings",
    tags: ["Nature", "Sensors", "Discovery"],
    blurb: "A sensor that tells you when your plant is thirsty.",
    demo: "The soil dries out. The indicator changes from green to amber.",
  },
  {
    id: "game",
    title: "The Challenge Machine",
    tags: ["Games", "Coding", "Experimentation"],
    blurb: "Invent a small game with real buttons and lights, then keep tweaking the rules.",
    demo: "A button is pressed in time. The lights race along and the score lights up.",
  },
];

export const FUTURE_CATEGORIES = [
  "Art & craft",
  "Mechanical building",
  "Science",
  "Paper engineering",
  "Practical projects",
  "School-project support",
  "Academic help",
];

/* ---------------- 7. Match to your time ---------------- */

export interface TimeOption {
  minutes: number | "long";
  label: string;
  fit: string;
  adventures: Adventure["id"][];
  services: ServiceMode["id"][];
}

export const TIME_OPTIONS: TimeOption[] = [
  {
    minutes: 30,
    label: "30 min",
    fit: "A short, finished build: one clear idea from start to a working result.",
    adventures: ["house", "plant"],
    services: ["kit", "guided"],
  },
  {
    minutes: 60,
    label: "60 min",
    fit: "Room to build it, test it and fix what didn't work the first time.",
    adventures: ["pet", "vault", "game"],
    services: ["guided", "kit"],
  },
  {
    minutes: 90,
    label: "90 min",
    fit: "Time to build it and then change it: add a feature, rewrite a rule.",
    adventures: ["pet", "game", "house"],
    services: ["guided", "academic"],
  },
  {
    minutes: 120,
    label: "2 hours",
    fit: "A proper project, from sketch to something to show off.",
    adventures: ["vault", "house", "pet"],
    services: ["guided", "academic"],
  },
  {
    minutes: "long",
    label: "Longer",
    fit: "A project that carries across several sessions, or help with a school project.",
    adventures: ["pet", "game", "plant"],
    services: ["guided", "academic", "care"],
  },
];

export const TIME_DISCLAIMER =
  "Suggestions are provisional. Real activity durations haven't been tested with children yet. This is separate from arrival time: a guide's target arrival of 10–30 minutes (planned, in supported locations, subject to availability) is not part of the session length.";

/* ---------------- 8. Reusable kit ---------------- */

export const KIT_BUILDS = [
  { id: "house", label: "Smart home" },
  { id: "pet", label: "Robot pet" },
  { id: "vault", label: "Treasure vault" },
  { id: "plant", label: "Plant companion" },
  { id: "game", label: "Challenge machine" },
] as const;

/** A-06: the kit's four states, in order. Pictures live in public/mentis/home/A-06-*.webp. */
export const KIT_STATES = [
  { id: "arrives", caption: "It arrives", file: "/mentis/home/A-06-1-arrives.webp", alt: "A closed purple kit box with two fastened latches on a paper scrap." },
  { id: "opens", caption: "It opens", file: "/mentis/home/A-06-2-opens.webp", alt: "The same kit open, with a controller, sensor, motor, buttons and lights in separate foam compartments." },
  { id: "builds", caption: "They build", file: "/mentis/home/A-06-3-builds.webp", alt: "The open kit with most parts gone from the compartments, and a finished purple rover with a lit light beside it." },
  { id: "returns", caption: "It goes back", file: "/mentis/home/A-06-4-returns.webp", alt: "The kit closed again with a small star sticker on the lid, ready to go back." },
] as const;

export const KIT_POINTS = [
  "Access without upfront purchase",
  "Try different activities",
  "No unused kits in a cupboard",
  "Find out what your child really enjoys",
  "The same components, reused",
];

/* ---------------- 10. Learning annotations ---------------- */

export const ANNOTATIONS = [
  { from: "Sketching", to: "Imagination" },
  { from: "Connecting components", to: "Practical understanding" },
  { from: "Testing", to: "Experimentation" },
  { from: "Fixing a mistake", to: "Problem-solving" },
  { from: "Explaining it to you", to: "Communication" },
];

export const SKILLS_LINE = [
  "Creative thinking",
  "Problem-solving",
  "Logical reasoning",
  "Practical construction",
  "Scientific curiosity",
  "Communication",
  "Experimentation",
  "Persistence",
  "Confidence",
  "Familiarity with emerging technology",
];

/* ---------------- 12. Why parents choose ---------------- */

export interface WhyTheme {
  id: string;
  title: string;
  lead: string;
  items: { head: string; body: string }[];
}

export const WHY_THEMES: WhyTheme[] = [
  {
    id: "time",
    title: "Time for you.",
    lead: "An hour that is actually yours.",
    items: [
      { head: "Time", body: "A guide takes the lead on the activity so you can take your meeting, your work or your tea." },
      { head: "Convenience", body: "Materials arrive and leave with the guide. Nothing to shop for, set up or clear away." },
      { head: "Flexibility", body: "The goal is on-demand and scheduled sessions where supported. Neither is live yet." },
    ],
  },
  {
    id: "them",
    title: "Possibilities for them.",
    lead: "Something real to make, and someone to help.",
    items: [
      { head: "Meaningful engagement", body: "Building something that works beats watching something that doesn't need them." },
      { head: "In-person help", body: "A real person at the table to ask, “what if we tried it this way?”" },
      { head: "Screen-light", body: "Hands, parts and problems to solve. Technology is the material, not the entertainment." },
      { head: "Future-facing", body: "Electronics, robotics and AI-assisted invention, kept practical and age-appropriate." },
    ],
  },
  {
    id: "family",
    title: "Convenience for the family.",
    lead: "Try a lot. Buy only what lasts.",
    items: [
      { head: "Access without ownership", body: "Reusable kits mean curiosity doesn't depend on what you own." },
      { head: "Discovery before purchase", body: "Find out what your child loves before you spend on it." },
      { head: "Targeted support", body: "Help with a specific project or topic, when it's needed (planned)." },
    ],
  },
];

/* ---------------- 13. Trust ---------------- */

export interface TrustMeasure {
  label: string;
  status: "developing";
  note: string;
}

export const TRUST_MEASURES: TrustMeasure[] = [
  { label: "Identity and background verification", status: "developing", note: "Process being designed." },
  { label: "Activity competency checks", status: "developing", note: "Process being designed." },
  { label: "Child-safeguarding training", status: "developing", note: "Programme being designed." },
  { label: "Practical assessments", status: "developing", note: "Programme being designed." },
  { label: "Role-specific qualifications", status: "developing", note: "Tutoring and supervised care need their own." },
  { label: "Guide profiles", status: "developing", note: "None published yet." },
  { label: "Parent feedback", status: "developing", note: "No reviews exist yet, so none are shown." },
  { label: "Emergency and incident procedures", status: "developing", note: "Being defined before any session runs." },
];

/* ---------------- 14. Careers ---------------- */

export const CAREER_PATH = [
  { title: "Kit Associate", line: "Prepares, packs and returns kits.", icon: "/mentis/home/A-21-1.webp" },
  { title: "Creative Facilitator", line: "Leads hands-on sessions.", icon: "/mentis/home/A-21-2-v2.webp" },
  { title: "Advanced Invention Guide", line: "Guides robotics, electronics and AI-assisted builds.", icon: "/mentis/home/A-21-3.webp" },
  { title: "Specialist", line: "Deep expertise in a subject or craft.", icon: "/mentis/home/A-21-4-v2.webp" },
  { title: "Lead Mentor", line: "Trains and supports other guides.", icon: "/mentis/home/A-21-5-v2.webp" },
];

export const CAREER_NOTE =
  "This pathway is illustrative and still being designed. Tutoring and qualified childcare need their own role-specific competencies; they are not automatic promotions.";

/* ---------------- 15. FAQ ---------------- */

export interface Faq {
  q: string;
  a: string;
  status: "known" | "pending";
}

const ASK = "Tell us your area and we'll share the latest.";

export const FAQS: Faq[] = [
  {
    q: "What is Mentis?",
    status: "known",
    a: "Mentis is building a service where a guide brings a hands-on activity kit to your home, so your child can create something while you attend to your day. It is in early access: booking is not open yet.",
  },
  {
    q: "What ages is it for?",
    status: "pending",
    a: `Our first trial is exploring ages 6–14. The exact age bands for each activity are still being confirmed. ${ASK}`,
  },
  {
    q: "How quickly can a guide arrive?",
    status: "pending",
    a: `Our target is 10–30 minutes in supported locations, subject to availability. That is an aim for the planned on-demand service, not a promise today. Supported locations haven't been announced. ${ASK}`,
  },
  {
    q: "Can I schedule a session in advance?",
    status: "pending",
    a: `Scheduled sessions are planned alongside on-demand ones. Booking isn't open yet. ${ASK}`,
  },
  {
    q: "Do I need to buy a kit?",
    status: "known",
    a: "No. The idea is that Mentis brings the tools, components and materials for the session and takes the reusable equipment back, so your child can try something without you buying it first.",
  },
  {
    q: "What happens to the kit afterwards?",
    status: "known",
    a: "Reusable equipment is collected after the session. Consumables used up during a build are a pricing and policy detail that is still being confirmed.",
  },
  {
    q: "Can I buy a kit my child loved?",
    status: "pending",
    a: "That is planned: a fresh take-home kit would be a separate purchase, not the equipment used in the session. The purchase option doesn't exist yet.",
  },
  {
    q: "Can I choose how long the session is?",
    status: "pending",
    a: `Choosing a length is planned. Which durations will be offered hasn't been confirmed. ${ASK}`,
  },
  {
    q: "Can a guide help with a school project?",
    status: "known",
    a: "Yes, that's the idea. A guide helps your child plan, build and explain their own project. The guide supports but does not complete assessed work for them.",
  },
  {
    q: "Can you help with a topic for an exam?",
    status: "pending",
    a: `Targeted academic help is planned and would come from suitably qualified tutors, depending on subject, age and availability. Subjects aren't confirmed yet. ${ASK}`,
  },
  {
    q: "How are guides selected and trained?",
    status: "pending",
    a: "Selection, verification, safeguarding training and assessments are being designed. Nothing on this page claims a completed check. We'll publish what each guide has completed before any session runs.",
  },
  {
    q: "Do I have to stay at home?",
    status: "known",
    a: "For activity sessions, yes: a parent or responsible adult stays at home. Supervising a child while a parent is out is a different, specialist service. It is planned and will only be offered once the right safeguards are in place.",
  },
  {
    q: "Can siblings take part together?",
    status: "pending",
    a: `Likely, depending on ages and the activity, but group rules aren't confirmed. ${ASK}`,
  },
  {
    q: "Does my child need coding knowledge?",
    status: "known",
    a: "No. Activities are designed to start from scratch, and the guide helps your child through each step.",
  },
  {
    q: "How is AI used?",
    status: "known",
    a: "As a creative tool, not an entertainer. A child describes what they want a machine to do, a guide helps turn that into simple instructions, and the result happens on a real, physical build. Use is age-appropriate, guide-supervised and limited to approved tools and hardware.",
  },
  {
    q: "What if a session runs over?",
    status: "pending",
    a: `Overrun policy and any extra charge haven't been decided. ${ASK}`,
  },
  {
    q: "What if a component is damaged?",
    status: "pending",
    a: `Our approach to damaged equipment and any charge hasn't been decided. We'll set it out clearly before you book. ${ASK}`,
  },
  {
    q: "Which locations are supported?",
    status: "pending",
    a: `None are confirmed yet. Telling us your area helps us decide where to start. ${ASK}`,
  },
];

/* ---------------- Founder open questions (surfaced in docs, not UI) ------ */

export const SITE = {
  name: "Mentis",
  path: "/mentis/home",
  title: "Mentis: your time back, their time well spent",
  description:
    "Mentis is planning hands-on creative sessions at home: a guide brings a reusable activity kit to your door while your child builds, explores and invents. Early access, booking not open yet.",
};

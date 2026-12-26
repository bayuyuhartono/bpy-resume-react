import laravelLogo from "@/assets/tech/laravel.svg"
import nodejsLogo from "@/assets/tech/nodejs.svg"
import phpLogo from "@/assets/tech/php.svg"
import reactLogo from "@/assets/tech/react.svg"
import typescriptLogo from "@/assets/tech/typescript.svg"
import type {
  Education,
  Experience,
  LabelValue,
  LogoItem,
  NumberedItem,
  Stat,
} from "@/types/content"

/** Isi dua pita marquee di bawah hero. */
export const RIBBONS = {
  stack: [
    "React Native",
    "Flutter",
    "Laravel",
    "Node.js",
    "TypeScript",
    "React",
    "PostgreSQL",
    "Redis",
    "Docker",
  ],
  services: ["Mobile apps", "Web platforms", "Backend & APIs", "Full-stack", "End-to-end delivery"],
}

/** Strip logo tech di bawah hero. SVG dari simple-icons (CC0; PHP CC BY-SA 4.0). */
export const TECH_LOGOS: LogoItem[] = [
  { name: "Node.js", logo: nodejsLogo },
  { name: "TypeScript", logo: typescriptLogo },
  { name: "React Native", logo: reactLogo },
  { name: "PHP", logo: phpLogo },
  { name: "Laravel", logo: laravelLogo },
]

export const ABOUT = {
  label: "About me",
  headingLines: ["Building with purpose,", "shipping with impact"],
  story: [
    "I'm a software engineer with 8+ years of experience building mobile, web and backend systems for fintech, media, education, transportation and construction companies. I usually own delivery end to end — architecture, implementation, release and working directly with clients and product teams.",
    "I'm currently freelancing per project for clients in transportation, construction and education, and looking for a full-time role. I also built Juragan99, a bus-booking app that reached 10,000+ active users within three months of launch.",
  ],
  stack: [
    { label: "Mobile", value: "React Native · Flutter · Swift · Kotlin" },
    { label: "Backend", value: "Laravel · Node.js · REST APIs" },
    { label: "Web", value: "React · TypeScript" },
    { label: "Data & ops", value: "MySQL · PostgreSQL · Redis · Docker" },
  ] satisfies LabelValue[],
  stats: [
    { value: "8", accent: "+", label: "Years" },
    { value: "10K", accent: "+", label: "Users in 3 months" },
    { value: "5", label: "Industries" },
  ] satisfies Stat[],
}

export const PROCESS: NumberedItem[] = [
  {
    title: "Understand",
    description:
      "Get clear on the business goal, the users and the constraints before writing code.",
  },
  {
    title: "Architect",
    description:
      "Choose the stack, data model and API shape so the product can grow without a rewrite.",
  },
  {
    title: "Build & ship",
    description:
      "Deliver in small, tested increments across mobile, web and backend, then release.",
  },
  {
    title: "Maintain",
    description: "Monitor, fix and improve after launch — the part that keeps users coming back.",
  },
]

export const EXPERIENCE: Experience[] = [
  {
    company: "Pesoros Dev",
    period: "Mar 2025 — Now",
    current: true,
    role: "Software Engineer · Freelance, per project · Remote",
    bullets: [
      "Freelance, per-project work for clients in transportation, construction and education.",
      "Built and launched Stagy, an event check-in platform with QR and UHF RFID check-in. First run at Pertamina IIF 2026.",
      "Delivered platforms for Raja Konstruksi and Universitas Tarumanagara.",
      "Handle each project end to end: client communication, architecture, development, deployment and maintenance.",
    ],
  },
  {
    company: "Pintar Ventura Group",
    period: "Aug 2022 — Feb 2025",
    role: "Mobile Developer · South Jakarta",
    bullets: [
      "Rebuilt Klikoo, a PPOB app for bill payments and digital top-ups, from scratch as v2 on a modern React Native architecture.",
      "Fixed the root causes of recurring crashes and made the app noticeably faster and more stable.",
      "Integrated event-tracking and advertising SDKs, and added QA test IDs and unit tests for every component.",
    ],
  },
  {
    company: "Juragan99",
    period: "Apr 2022 — Aug 2022",
    role: "Software Engineer · Freelance project",
    bullets: [
      "Built and shipped a bus-booking platform for Android, iOS and web that reached 10,000+ active users within 3 months of launch.",
      "Delivered seat selection, virtual-account payments and QR boarding passes.",
    ],
  },
  {
    company: "Katadata Indonesia",
    period: "Feb 2020 — Mar 2022",
    role: "Software Engineer · Contract",
    bullets: [
      "Owned end-to-end development of katadata.co.id and databoks.katadata.co.id, two leading data-journalism platforms.",
      "Led a full UI revamp and added a Redis caching layer that keeps high-traffic pages fast during spikes.",
      "Built interactive charts, data-tree visualizations and microsites for editorial events.",
    ],
  },
  {
    company: "Universitas Tarumanagara",
    period: "Jan 2018 — Dec 2019",
    role: "Software Engineer · Contract",
    bullets: [
      "Built and maintained internal web systems for the university foundation and faculties, serving thousands of users.",
      "Built RESTful APIs for the university's mobile apps and introduced a Git-based workflow for the team.",
      "Led an internal data-integration project with Indonesia's Ministry of Education (Kemendikbud).",
    ],
  },
]

export const EDUCATION: Education[] = [
  {
    school: "Universitas Bina Sarana Informatika",
    program: "Diploma (D3), Management Information Systems",
    period: "2014 — 2017",
  },
  {
    school: "Pijar Camp",
    program: "Full-Stack Developer Bootcamp (React, React Native)",
    period: "2019 — 2020",
  },
]

export const LANGUAGES: LabelValue[] = [
  { label: "Indonesian", value: "Native" },
  { label: "English", value: "Professional working" },
]

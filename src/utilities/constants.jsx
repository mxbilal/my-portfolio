import { LuLinkedin, LuGithub } from "react-icons/lu";
import { SiCodewars } from "react-icons/si";
import lyca1 from "../assets/lyca1.webp";
import lyca2 from "../assets/lyca2.webp";
import lyca3 from "../assets/lyca3.webp";
import lycaEngagement from "../assets/engagement.webp";
import plexaar from "../assets/plex.webp";
import traderos1 from "../assets/traderos1.webp";
import traderos2 from "../assets/traderos2.webp";
import traderos3 from "../assets/traderos3.webp";
import traderos4 from "../assets/traderos4.webp";
import eventooz from "../assets/eventooz.webp";

export const navLinks = [
  {
    url: "/#",
    name: "Home",
  },
  {
    url: "/#about",
    name: "About",
  },
  {
    url: "/#experience",
    name: "Experience",
  },
  {
    url: "/#projects",
    name: "Projects",
  },
  {
    url: "/#contact",
    name: "Contact",
  },
];

export const skills = [
  "TypeScript",
  "React / Next.js",
  "Node.js / NestJS",
  "Express.js",
  "GraphQL",
  "PostgreSQL / Supabase",
  "MongoDB",
  "Redux / RTK Query",
  "Tailwind / MUI",
  "AWS / Docker / Vercel",
];

export const social_links = [
  {
    url: "https://github.com/mxbilal/",
    icon: <LuGithub className="w-[22px] h-[22px]" />,
    name: "GitHub",
  },
  {
    url: "https://www.linkedin.com/in/mxbilal0/",
    icon: <LuLinkedin className="w-[22px] h-[22px]" />,
    name: "LinkedIn",
  },
  {
    url: "https://www.codewars.com/users/bilalCode/",
    icon: <SiCodewars className="w-[22px] h-[22px]" />,
    name: "Codewars",
  },
];

export const experience = [
  {
    company: "TraderOS",
    role: "Software Engineer (Contract)",
    location: "Remote · AI-native trading platform",
    period: "Jan 2025 – Dec 2026",
    points: [
      "Owned frontend delivery in React, TypeScript, RTK Query and Tailwind: strategy builder, backtest and agent harness, trade journal and market intelligence dashboards.",
      "Shipped features across the stack with the backend team, on NestJS API endpoints and the Supabase and PostgreSQL data layer.",
      "Integrated real-time market data (Polygon.io, Databento) over WebSockets, and Stripe subscription billing with webhooks for tiered, role-based access.",
      "Worked closely with design on pixel-accurate UI, shipping dozens of reviewed PRs through a fast CI/CD release pipeline.",
    ],
  },
  {
    company: "Irtiqa Business Solutions",
    role: "Full Stack Developer",
    location: "Remote, Saudi Arabia",
    period: "Sep 2023 – Present",
    points: [
      "Built and deployed a microservices backend with NestJS and MongoDB, cutting API response times by about 30% through query tuning and splitting services.",
      "Built SSO with JWT and role-based access control, securing access across 3 enterprise client environments.",
      "Set up a micro-frontend architecture with Module Federation so 4+ frontend teams could deploy independently.",
      "Ran the full stack on AWS (EC2, S3) and Vercel at 99.9% uptime in production.",
    ],
  },
  {
    company: "Xint Solutions",
    role: "Frontend Developer",
    location: "Lahore, Pakistan",
    period: "Mar 2023 – Aug 2023",
    points: [
      "Delivered responsive React and Next.js apps used by 1,000+ people.",
      "Integrated the Google Maps API for real-time location tracking in a service booking platform.",
      "Maintained the production codebase: hotfixes, code reviews and deployment pipelines.",
    ],
  },
  {
    company: "Selteq IT Solutions",
    role: "Full Stack Developer",
    location: "Islamabad, Pakistan",
    period: "Mar 2021 – Mar 2023",
    points: [
      "Built RESTful booking APIs in Node.js for scheduling, availability and provider management.",
      "Built an admin dashboard from scratch that staff use to manage 500+ customers and service providers.",
      "Added reCAPTCHA and ACL-based authorization, cutting spam submissions and tightening access.",
      "Created 20+ reusable React components used across projects, cutting UI build time by about 25%.",
    ],
  },
];

export const education = {
  school: "COMSATS University Islamabad",
  degree: "Bachelor of Science in Computer Science",
  location: "Islamabad, Pakistan",
  period: "Sep 2017 – Jul 2021",
};

export const mainProjects = [
  {
    title: "TraderOS",
    description:
      "An AI trading workspace for chat-driven research, market intelligence, backtesting and a trade journal. I owned frontend delivery and worked with the backend team on NestJS, Supabase and Stripe billing.",
    tags: ["React", "TypeScript", "RTK Query", "Tailwind", "NestJS", "Supabase"],
    github: "",
    demo: "https://beta.traderos.ai",
    images: [traderos1, traderos2, traderos3, traderos4],
  },
  {
    title: "LYCA Audit Tool",
    description:
      "Enterprise audit software for onboarding clients, running audits and assigning auditors. NestJS APIs with a multi-tenant service layer, and a React and RTK Query frontend.",
    tags: ["TypeScript", "React", "NestJS", "MongoDB", "Redux", "RTK Query"],
    github: "",
    demo: "https://devapp-sso.lyca.sa/",
    images: [lyca1, lyca2, lyca3, lycaEngagement],
  },
  {
    title: "Plexaar CRM & Expert Services",
    description:
      "A CRM with VoIP built in. Businesses sign up, manage clients and staff, book meetings and run expert service flows. I built the booking APIs, staff management and a Storybook component library.",
    tags: ["React", "MUI", "Storybook", "Node.js", "MongoDB", "Redux"],
    github: "",
    demo: "https://plexaar.com/",
    images: [plexaar],
  },
  {
    title: "Eventooz",
    description:
      "Event discovery and ticketing for India, with registrations, Razorpay checkout, QR passes and organizer check-in. I built the attendee and organizer web app, the NestJS API and the AWS deployment.",
    tags: ["Next.js", "TypeScript", "NestJS", "Supabase", "Razorpay", "AWS"],
    github: "",
    demo: "https://eventooz.com",
    images: [eventooz],
  },
];

export const otherProjects = [
  {
    title: "Haq",
    description:
      "A source-first explorer for Pakistan's Constitution. Browse and search articles in English and Urdu, and ask questions that come back with cited answers. Next.js frontend with a NestJS and Supabase API.",
    tags: ["Next.js", "NestJS", "Supabase", "TypeScript", "Tailwind"],
    github: "",
    demo: "https://haq-apna.vercel.app/",
  },
  {
    title: "Github Profile Previewer",
    description:
      "Looks up any GitHub user through the GitHub API and shows their profile and repositories in a clean layout. Built with HTML, CSS and JavaScript.",
    tags: ["HTML", "CSS", "JavaScript", "Github API"],
    github: "https://github.com/mxbilal/github-profile-search",
    demo: "https://github-profile-search-eight.vercel.app/",
  },
];

export const resumeUrl = "/Muhammad_Bilal_Full_Stack.pdf";

export const profile = {
  name: "Sameer Faridi",
  role: "Full-Stack Engineer, 4+ years",
  location: "Delhi, India",
  availability: "Open to remote and relocation",
  github: "sameerkali",
};

export const links = {
  call: "https://calendly.com/sameerkali/30min",
  resume: "https://drive.google.com/file/d/1V197d36xDDZ1tDH-_ewopJbyUBabHaUs/view?usp=sharing",
  email: "mailto:work.sameerfaridi@gmail.com",
  github: `https://github.com/${profile.github}`,
  linkedin: "https://www.linkedin.com/in/sameer-faridi",
  x: "https://x.com/faridi_sameer_",
  instagram: "https://www.instagram.com/sameer.faridi_/",
  pullRequests: "https://claude.ai/artifact/JPrYGAmearRPXFWHTcScVq",
};

// Merged pull requests, newest first. To add one, add a line here:
// the hero highlight, the per-repo groups and the counts all follow from this list.
export const pullRequests = [
  { repo: "fuma-nama/fumadocs", name: "Fumadocs", number: 4189, title: "Read SVG viewBox values separated by commas or any whitespace" },
  { repo: "fuma-nama/fumadocs", name: "Fumadocs", number: 4182, title: "Stop schema examples crashing on a $ref with a bare %" },
  { repo: "lodev09/react-native-true-sheet", name: "True Sheet", number: 1136, title: "Export createTrueSheetRouter from the navigation mock" },
  { repo: "assistant-ui/assistant-ui", name: "assistant-ui", number: 11591, title: "Ignore invalid UI state entries in react-langgraph" },
  { repo: "assistant-ui/assistant-ui", name: "assistant-ui", number: 11586, title: "Render reasoning from non-array summaries in react-langchain" },
];

export type Project = {
  name: string;
  href: string;
  icon: string;
  description: string;
  badge?: string;
  stack?: string;
};

export const projectGroups: { title: string; projects: Project[] }[] = [
  {
    title: "What I built at Expendifii",
    projects: [
      {
        name: "BiltyOne",
        href: "https://biltyone.com",
        icon: "truck",
        badge: "10 paying transporters",
        description:
          "Transport management for Indian transporters. Replaces paper goods receipts, Excel sheets and hired data entry with one system.",
      },
      {
        name: "Review",
        href: "https://review.expendifii.com",
        icon: "star",
        badge: "35 paying businesses",
        description:
          "A QR tap at the counter becomes a written Google review, plus feedback data the business keeps.",
      },
      {
        name: "LOL",
        href: "https://lol.expendifii.com",
        icon: "stamp",
        badge: "44 paying businesses",
        description:
          "A digital stamp card for cafés and restaurants. A stamp each visit, a reward at the milestone, nothing to install.",
      },
    ],
  },
  {
    title: "Professional work",
    projects: [
      {
        name: "Blua by Bupa",
        href: "https://www.blua.bupa.com.au/",
        icon: "health",
        description: "Bupa's digital health platform in Australia. Client work at Byte Digital.",
      },
      {
        name: "MathDingo",
        href: "https://mathdingo.com/",
        icon: "math",
        description:
          "Built the B2B portal, B2C site, admin panel and landing page. Daily engagement rose 30% in the first quarter.",
        stack: "React · Tailwind CSS · Lottie",
      },
      {
        name: "Taleem",
        href: "https://taleem.qa/",
        icon: "education",
        description: "A mentorship platform. Client work.",
      },
      {
        name: "Home Maintenances",
        href: "https://homemaintenances.com/",
        icon: "home",
        description:
          "Led the UI and admin panel for a home repair service. Reached a 98% Lighthouse accessibility score and cut first contentful paint by 1.2s.",
        stack: "Next.js",
      },
    ],
  },
  {
    title: "My own",
    projects: [
      {
        name: "Frontend Machine Coding Practice",
        href: "https://github.com/sameerkali/React_coding_round_practice",
        icon: "code",
        badge: "70+ GitHub stars",
        description:
          "A practice platform for frontend machine coding interviews. Grew organically to 120,000+ visits and 1,450 active users.",
        stack: "React · Redux · Tailwind CSS · Webpack",
      },
      {
        name: "Indie Gems Portal",
        href: "https://indie-gems-portal.vercel.app/",
        icon: "game",
        description: "Find games by genre, platform, release date and rating.",
        stack: "TypeScript · React",
      },
      {
        name: "FilmSloth",
        href: "https://filmsloth.netlify.app/",
        icon: "film",
        description: "A film discovery app for browsing popular, top-rated and upcoming releases.",
        stack: "JavaScript · React",
      },
      {
        name: "FitHub",
        href: "https://fithub-kappa.vercel.app/",
        icon: "gym",
        description: "A landing page for gyms and fitness centres.",
        stack: "TypeScript · React",
      },
    ],
  },
];

export const skills = [
  { group: "Languages & Frameworks", items: ["TypeScript", "JavaScript", "React", "Next.js", "React Native", "Node.js", "Express"] },
  { group: "GenAI", items: ["RAG pipelines", "LLM APIs", "AI agents", "Prompt engineering"] },
  { group: "Data & APIs", items: ["MongoDB", "Redis", "REST APIs", "tRPC", "WebSockets"] },
  { group: "Cloud & Tooling", items: ["AWS", "Docker", "Vercel", "Git", "Webpack"] },
  { group: "Frontend & Design", items: ["Tailwind CSS", "Redux", "Responsive UI", "Accessibility", "Web performance"] },
];

export type Job = {
  company: string;
  href?: string;
  role: string;
  period: string;
  place: string;
  current?: boolean;
  stack: string[];
  points: string[];
};

export const jobs: Job[] = [
  {
    company: "Adventure, Inc.",
    href: "https://adventurekk.com/",
    role: "Software Engineer",
    period: "January 2026 - Present",
    place: "Delhi, India",
    current: true,
    stack: ["React", "Next.js", "TypeScript", "tRPC", "Redux", "REST APIs", "Tailwind CSS"],
    points: [
      "Own the frontend architecture of the Insurance module in NAP, a global travel platform in pre-launch: policy selection, pricing and booking.",
      "Built a drag-and-drop preference step that lets people rank what matters to them when comparing cover.",
      "Architected the platform-wide admin panel used by the travel, insurance and internal operations teams.",
      "Wrote and ran full test cases before launch, then worked with backend teams to fix critical defects.",
      "Brought LLM-assisted workflows into debugging, code review and test generation.",
    ],
  },
  {
    company: "Expendifii",
    href: "https://www.expendifii.com/",
    role: "Founder",
    period: "2025 - Present",
    place: "India",
    current: true,
    stack: [],
    points: [
      "Build and run three live products for small Indian businesses, with 89 paying customers between them.",
      "BiltyOne: transport management that replaces handwritten goods receipts, used by 10 transporters.",
      "Review: review collection and customer analytics, used by 35 businesses.",
      "LOL: a digital stamp card, used by 44 cafés and restaurants.",
    ],
  },
  {
    company: "Byte Digital",
    href: "https://byte-digital.com.au/",
    role: "Senior Technology Consultant",
    period: "July 2025 - December 2025",
    place: "Remote, for an Australian company",
    stack: ["React", "TypeScript", "Redux", "WebSockets", "REST APIs", "Tailwind CSS"],
    points: [
      "Led frontend architecture for a real-time fitness booking platform with several user roles and complex scheduling.",
      "Built WebSocket synchronisation and role-based access control for conflict-free bookings.",
      "Delivered with a globally distributed team on tight timelines.",
    ],
  },
  {
    company: "Byte Digital",
    href: "https://byte-digital.com.au/",
    role: "Software Engineer",
    period: "September 2023 - June 2025",
    place: "Remote, for an Australian company",
    stack: ["React", "Next.js", "TypeScript", "Node.js", "Redux", "REST APIs", "Tailwind CSS"],
    points: [
      "Rebuilt the hotel details page of a global online travel agency, taking Lighthouse Performance from 40 to 98 and SEO from 60 to 100.",
      "Led the migration of legacy frontends to Next.js, cutting page load times by 60%.",
      "Shipped 4+ production web apps, including B2B portals, B2C sites and admin dashboards.",
      "Redesigned authentication and onboarding in an app with 500K+ users, reducing drop-off by 15%.",
    ],
  },
  {
    company: "Kurmato",
    role: "Full Stack Developer",
    period: "October 2022 - September 2023",
    place: "Noida, India",
    stack: ["React", "Next.js", "React Native", "Node.js", "Express", "MongoDB", "TypeScript", "WebSockets"],
    points: [
      "Built and scaled a spiritual wellness platform with live streaming and appointment booking, raising user retention by 25%.",
      "Designed booking and consultation flows that handled 5,000+ transactions in their first three months.",
      "Led the frontend of a React Native fantasy cricket app, cutting its crash rate by 40% at peak traffic.",
      "Built backend APIs and admin panels for day-to-day operations.",
    ],
  },
];

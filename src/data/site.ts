export type DisciplineId = "software" | "ai" | "multimedia" | "marketing";

export interface DisciplineItem {
  id: DisciplineId;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  details: string;
  pills: string[];
  deliverables: string[];
  idealFor: string;
  iconSrc: string;
  surfaceTint: string;
  badgeClass: string;
  accentHex: string;
  href: string;
}

export interface CapabilityItem {
  title: string;
  category: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  categoryLabel: string;
  filterCategory: "Web & Hospitality" | "Software & NFC" | "AI Research";
  typeLabel: string;
  subtitle?: string;
  description: string;
  extendedDescription: string;
  tags: string[];
  metrics: { label: string; value: string }[];
  year: string;
  liveUrl: string;
  featured: boolean;
  tintClass: string;
  badgeClass: string;
  ctaLabel: string;
  accentHex: string;
}

export interface PricingTier {
  id: string;
  name: string;
  npr: string;
  usd: string;
  engagement: string;
  tagline: string;
  features: string[];
  featured?: boolean;
  isCustom?: boolean;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  photo: string;
  linkedin?: string;
  instagram?: string;
  facebook?: string;
}

export const BRAND = {
  name: "Levithon Labs",
  wordmarkLead: "Levithon",
  wordmarkTail: "Labs",
  legalName: "Levithonlabs Innovation Private Limited",
  copyright: "Copyright © 2026 Levithonlabs Innovation Private Limited. All Rights Reserved.",
  address: "04, Sardanagar, Janakpurdham, Nepal",
  shortAddress: "Janakpurdham, Nepal",
  hours: "Sunday to Friday, 9:30 AM to 6:30 PM (NPT)",
  email: "info@levithonlabs.com",
  phone: "+977 9824842510",
  phoneHref: "tel:+9779824842510",
  established: "2026",
  socials: [
    { label: "Facebook", href: "https://www.facebook.com/Levithonlabs" },
    { label: "Instagram", href: "https://www.instagram.com/Levithonlabs" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/Levithonlabs" },
  ],
} as const;

export const HERO = {
  eyebrow: "Janakpurdham, Nepal · Est. 2026",
  headline: "Technology meets creativity.",
  subheadline:
    "We design and develop software, build intelligent AI solutions, create compelling visual content and help businesses grow through digital strategy.",
  primaryCta: "Start Your Project",
  secondaryCta: "Explore Our Work",
  showcaseLabel: "Levithon Labs · Selected Work Showcase",
} as const;

export const STATEMENT_TEXT = "Turning Complex Challenges into Digital Solutions";

export const STATS = [
  { value: 14, suffix: "+", label: "Projects Completed" },
  { value: 8, suffix: "", label: "Team Members" },
  { value: 5, suffix: "", label: "Cities" },
] as const;

export const DISCIPLINES: DisciplineItem[] = [
  {
    id: "software",
    number: "01",
    title: "Software & App Development",
    shortTitle: "Software",
    summary:
      "Websites, mobile apps, and custom platforms engineered for speed, reliability, and clear daily workflows.",
    details:
      "From crisp marketing sites and hospitality portals to full-stack web applications and mobile products, we handle architecture, APIs, cloud setup, and clean user interfaces.",
    pills: ["Web", "iOS", "Android", "APIs"],
    deliverables: [
      "Custom websites & landing systems",
      "Full-stack web applications & SaaS",
      "Cross-platform iOS & Android apps",
      "Cloud infrastructure, APIs & databases",
    ],
    idealFor: "Founders launching new products, hospitality brands, and growing organizations.",
    iconSrc: "/assets/icon-code.png",
    surfaceTint: "bg-[#EEF5FF]",
    badgeClass: "bg-blue-100 text-blue-800",
    accentHex: "#2563EB",
    href: "/services#software",
  },
  {
    id: "ai",
    number: "02",
    title: "AI Research & Technology",
    shortTitle: "AI Research",
    summary:
      "Practical AI solutions grounded in research—covering language models, computer vision, and business automation.",
    details:
      "We help organizations identify where AI creates measurable value, then design, evaluate, and ship reliable systems across LLMs, RAG pipelines, biometric vision, and automated workflows.",
    pills: ["LLMs", "RAG", "Vision", "Agents"],
    deliverables: [
      "AI feasibility & benchmark scoping",
      "Custom RAG & LLM assistants",
      "Computer vision & biometric models",
      "Workflow automation & AI agents",
    ],
    idealFor: "Teams automating repetitive operations or building intelligent product features.",
    iconSrc: "/assets/icon-brain.png",
    surfaceTint: "bg-[#F4F0FF]",
    badgeClass: "bg-violet-100 text-violet-800",
    accentHex: "#6D28D9",
    href: "/services#ai",
  },
  {
    id: "multimedia",
    number: "03",
    title: "Multimedia Production",
    shortTitle: "Multimedia",
    summary:
      "Films, photography, motion graphics, and cohesive brand identities built to tell your story clearly.",
    details:
      "Engineering lands stronger when visual storytelling matches its craft. Our creative team delivers brand films, commercial photography, motion reels, and distinctive visual systems.",
    pills: ["Film", "Photo", "Motion", "Brand"],
    deliverables: [
      "Brand films & launch visuals",
      "Commercial & hospitality photography",
      "Motion graphics & UI reveal reels",
      "Brand identity & visual systems",
    ],
    idealFor: "Destinations, consumer brands, campuses, and software launches.",
    iconSrc: "/assets/icon-camera.png",
    surfaceTint: "bg-[#FFF5EC]",
    badgeClass: "bg-amber-100 text-amber-800",
    accentHex: "#D97706",
    href: "/services#multimedia",
  },
  {
    id: "marketing",
    number: "04",
    title: "Digital Marketing & Strategy",
    shortTitle: "Strategy",
    summary:
      "Clear positioning, content, search, and paid campaigns supported by analytics so you see what works.",
    details:
      "We connect product craft to real audiences through structured channel strategy, technical SEO, content calendars, targeted advertising, and clean performance tracking.",
    pills: ["Strategy", "Content", "Paid", "SEO"],
    deliverables: [
      "Go-to-market & positioning strategy",
      "Technical SEO & organic content",
      "Targeted search & social campaigns",
      "Analytics & conversion reporting",
    ],
    idealFor: "Businesses turning strong digital products into consistent inquiries and growth.",
    iconSrc: "/assets/icon-chart.png",
    surfaceTint: "bg-[#EEF9F1]",
    badgeClass: "bg-emerald-100 text-emerald-800",
    accentHex: "#5E9E4A",
    href: "/services#marketing",
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    title: "Website Development",
    category: "Software",
    description: "Responsive marketing, hospitality, and corporate websites built for clarity and speed.",
  },
  {
    title: "Mobile App Development",
    category: "Software",
    description: "Smooth iOS and Android apps connected to reliable backend systems.",
  },
  {
    title: "Custom Software",
    category: "Software",
    description: "Tailored internal tools, booking flows, and SaaS platforms built around your operations.",
  },
  {
    title: "Artificial Intelligence",
    category: "AI & ML",
    description: "Applied machine learning, language models, and computer vision pipelines.",
  },
  {
    title: "Business Automation",
    category: "AI & ML",
    description: "Smart workflows that reduce manual work across support, intake, and reporting.",
  },
  {
    title: "Cloud & API Development",
    category: "Cloud",
    description: "Clean REST/GraphQL APIs, structured databases, and dependable deployments.",
  },
  {
    title: "Brand Identity",
    category: "Creative",
    description: "Logos, typography, color systems, and visual guidelines that stay consistent.",
  },
  {
    title: "Multimedia Production",
    category: "Creative",
    description: "Video production, photography, and motion design tailored for digital channels.",
  },
  {
    title: "Digital Marketing",
    category: "Strategy",
    description: "Search, content, paid media, and analytics built for measurable growth.",
  },
];

export const TECH_STACK_CHIPS = [
  "Frontend",
  "Backend",
  "Mobile",
  "AI & ML",
  "Databases",
  "Cloud",
  "Multimedia",
  "Analytics",
  "Next.js",
  "React",
  "TypeScript",
  "Python",
  "TensorFlow",
  "Node.js",
] as const;

export const CAPABILITY_CHIPS = [
  "Website Development",
  "Mobile App Development",
  "Custom Software",
  "Artificial Intelligence",
  "Business Automation",
  "Cloud & API Development",
  "Brand Identity",
  "Multimedia Production",
  "Digital Marketing",
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "im-cultural-village",
    title: "IM Cultural Village",
    client: "Incredible Mithila Culture Village · Nepal",
    categoryLabel: "SOFTWARE DEVELOPMENT",
    filterCategory: "Web & Hospitality",
    typeLabel: "Hospitality Website",
    subtitle: "Hospitality & Heritage",
    description:
      "A place for a heritage retreat to share its rooms, surroundings, and connection to Mithila culture.",
    extendedDescription:
      "Designed and developed for Incredible Mithila Culture Village in Nepal, bringing together traditional Mithila architecture, accommodation showcases, cultural experiences, and direct guest discovery flows.",
    tags: ["Web Design", "Hospitality", "Tourism", "Heritage"],
    metrics: [
      { label: "Type", value: "Hospitality Site" },
      { label: "Sector", value: "Tourism & Culture" },
      { label: "Location", value: "Nepal" },
    ],
    year: "2025",
    liveUrl: "https://imculturalvillage.com/",
    featured: true,
    tintClass: "from-[#FFF3E0] via-[#FDE6CE] to-[#F7D7C4]",
    badgeClass: "bg-amber-900/10 text-amber-900",
    ctaLabel: "Visit live site",
    accentHex: "#D97706",
  },
  {
    id: "zexolt",
    title: "Zexolt",
    client: "Zexolt",
    categoryLabel: "SOFTWARE DEVELOPMENT",
    filterCategory: "Software & NFC",
    typeLabel: "Web Platform / SaaS",
    subtitle: "NFC & Digital Identity",
    description:
      "Software for NFC visiting cards. Personal, business, corporate, and education cards, managed from one place.",
    extendedDescription:
      "A full-stack digital identity and NFC card management platform built to simplify how individuals, businesses, and campuses create, update, and share smart contact profiles with a single tap.",
    tags: ["NFC", "SaaS", "Digital Identity", "Card Management"],
    metrics: [
      { label: "Type", value: "Web Platform" },
      { label: "Sector", value: "NFC & Identity" },
      { label: "Model", value: "Cloud SaaS" },
    ],
    year: "2025",
    liveUrl: "https://zexolt.com/",
    featured: true,
    tintClass: "from-[#E6F1FF] via-[#D6E7FF] to-[#DFDCFF]",
    badgeClass: "bg-blue-900/10 text-blue-900",
    ctaLabel: "Visit Zexolt",
    accentHex: "#2563EB",
  },
  {
    id: "lash-with-me",
    title: "Lash With Me",
    client: "Lash With Me · Lidcombe, Sydney, Australia",
    categoryLabel: "SOFTWARE DEVELOPMENT",
    filterCategory: "Web & Hospitality",
    typeLabel: "Service Website & Booking",
    subtitle: "Beauty & Personal Care",
    description:
      "Service website and booking experience crafted for a modern beauty studio in Lidcombe, Sydney.",
    extendedDescription:
      "Built for an international client in Australia, pairing refined visual branding with clear service listings, pricing clarity, and mobile-first booking flows for everyday salon clients.",
    tags: ["Web Development", "Booking System", "Branding"],
    metrics: [
      { label: "Type", value: "Service & Booking" },
      { label: "Location", value: "Sydney, AU" },
      { label: "Sector", value: "Beauty Studio" },
    ],
    year: "2025",
    liveUrl: "https://lashwithme1.com/",
    featured: true,
    tintClass: "from-[#FBEAF2] via-[#F7DCE9] to-[#EAE2F9]",
    badgeClass: "bg-pink-900/10 text-pink-900",
    ctaLabel: "Visit Lash With Me",
    accentHex: "#DB2777",
  },
  {
    id: "gfs-group",
    title: "GFS Group",
    client: "Gorkhali Facilities Services · Australia",
    categoryLabel: "SOFTWARE DEVELOPMENT",
    filterCategory: "Software & NFC",
    typeLabel: "Corporate Multi-Brand Website",
    subtitle: "Cleaning & Workforce Services",
    description:
      "Corporate multi-brand web presence built for Gorkhali Facilities Services operating across Australia.",
    extendedDescription:
      "Structured corporate platform presenting multiple service divisions, workforce capabilities, compliance details, and inquiry pathways in one clear, dependable experience.",
    tags: ["Corporate Website", "Web Development", "Multi-Brand"],
    metrics: [
      { label: "Type", value: "Multi-Brand Site" },
      { label: "Location", value: "Australia" },
      { label: "Sector", value: "Facilities" },
    ],
    year: "2025",
    liveUrl: "https://gfsgroup.au/",
    featured: false,
    tintClass: "from-[#E8F6EE] via-[#D9F0E3] to-[#E2EFFA]",
    badgeClass: "bg-emerald-900/10 text-emerald-900",
    ctaLabel: "Visit GFS Group",
    accentHex: "#5E9E4A",
  },
  {
    id: "ear-biometric-identification",
    title: "Ear Biometric Identification via Transfer Learning",
    client: "Levithon Labs Research · Bhubaneswar, India",
    categoryLabel: "ARTIFICIAL INTELLIGENCE & RESEARCH",
    filterCategory: "AI Research",
    typeLabel: "Research Publication",
    subtitle: "Published in IEEE Xplore",
    description:
      "An artificial intelligence research study evaluating pretrained convolutional neural networks for identifying individuals using ear biometrics.",
    extendedDescription:
      "Systematically evaluated pretrained convolutional neural network architectures under a structured transfer learning methodology and documented the findings in a peer-reviewed conference paper presented at IEEE IC-CGU 2025.",
    tags: ["Computer Vision", "CNN", "Transfer Learning", "Biometrics", "IEEE"],
    metrics: [
      { label: "Venue", value: "IEEE IC-CGU 2025" },
      { label: "Index", value: "IEEE Xplore" },
      { label: "Year", value: "2025" },
    ],
    year: "2025",
    liveUrl: "https://doi.org/10.1109/IC-CGU67042.2025.11338087",
    featured: true,
    tintClass: "from-[#EFEAFF] via-[#E4E8FF] to-[#D9F0FA]",
    badgeClass: "bg-violet-900/10 text-violet-900",
    ctaLabel: "Read IEEE paper",
    accentHex: "#6D28D9",
  },
];

export const RESEARCH_PAPER = {
  eyebrow: "Published Research · IEEE IC-CGU 2025",
  title: "Ear Biometric Identification via Transfer Learning",
  summary:
    "An artificial intelligence research study evaluating pretrained convolutional neural networks for identifying individuals using ear biometrics.",
  venue: "Presented at IEEE IC-CGU 2025, Bhubaneswar, India · Published in IEEE Xplore",
  doiUrl: "https://doi.org/10.1109/IC-CGU67042.2025.11338087",
  features: [
    "Pretrained CNN evaluation",
    "Transfer learning workflow",
    "Published in IEEE Xplore",
    "IEEE IC-CGU 2025, Bhubaneswar",
  ],
} as const;

export const FOUNDER_STORY = {
  eyebrow: "Founder & Leadership",
  heading: "Different Disciplines. One Shared Vision.",
  founderName: "Chandan Thakur",
  founderRole: "Chairman & Founder · Levithon Labs",
  founderPhoto: "/images/team/chandan.png",
  bio: "Levithon Labs was established in Janakpurdham, Nepal in 2026 as a technology lab and creative studio bringing together software engineers, AI researchers, designers and marketing professionals under one roof.",
  secondParagraph:
    "Instead of treating engineering, research and visual storytelling as separate vendor silos, the team collaborates across disciplines to solve real business problems — delivering dependable software, practical AI solutions, strong brand identities and clear digital strategies.",
} as const;

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Karan Veer Thakur",
    role: "CEO & Founder",
    bio: "Company leadership, business direction and strategic decisions.",
    photo: "/images/team/karan.jpg",
    linkedin: "https://www.linkedin.com/in/karanveerthakur1122",
    instagram: "https://www.instagram.com/karanveerthakur1122",
    facebook: "https://www.facebook.com/karanveerthakur1122",
  },
  {
    name: "Chandan Thakur",
    role: "Chairman & Founder",
    bio: "Governance, partnerships and long-term strategy.",
    photo: "/images/team/chandan.png",
    linkedin: "https://www.linkedin.com/in/chandanthakur4562/",
    instagram: "https://www.instagram.com/chandanthakur93/",
    facebook: "https://www.facebook.com/chandanthakur4562",
  },
  {
    name: "Aadarsh Mishra",
    role: "Market Analyst",
    bio: "Competitive analysis, market research and positioning.",
    photo: "/images/team/aadarsh.png",
    instagram: "https://www.instagram.com/__aadarsh.mishra/",
    facebook: "https://www.facebook.com/aadarsh.mishra11",
  },
  {
    name: "Niraj Pajiyar",
    role: "Legal Advisor",
    bio: "Contracts, regulatory matters and intellectual property.",
    photo: "/images/team/niraj.jpeg",
    instagram: "https://www.instagram.com/niraj.pajiyar_517/",
    facebook: "https://www.facebook.com/niraj.pajiyar.120059",
  },
  {
    name: "Raj Sah",
    role: "Graphics Designer",
    bio: "Visual communication, branding and graphic design.",
    photo: "/images/team/raj.jpeg",
    instagram: "https://www.instagram.com/mr.raj_sah/",
    facebook: "https://www.facebook.com/mrraj139",
  },
  {
    name: "Kavya Kumar Thakur",
    role: "Software Engineer",
    bio: "Full-stack software development and digital product engineering.",
    photo: "/images/team/kavya.jpg",
    linkedin: "https://www.linkedin.com/in/kavya-kumar-thakur/",
    instagram: "https://www.instagram.com/falgun._.02/",
    facebook: "https://www.facebook.com/kavya.kumar.thakur",
  },
  {
    name: "Sanjana Thakur",
    role: "Software Engineer",
    bio: "Software development, deployment and engineering.",
    photo: "/images/team/sanjana.jpg",
    linkedin: "https://www.linkedin.com/in/sanjana-thakur-92128b269",
    instagram: "https://www.instagram.com/sanjanathakur941",
    facebook: "https://www.facebook.com/share/1KZWV2dUte/",
  },
  {
    name: "Nistha Kumari Panjiyar",
    role: "Software Engineer",
    bio: "Software development and product engineering.",
    photo: "/images/team/nistha.jpeg",
    linkedin: "https://www.linkedin.com/in/nistha-panjiyar/",
    facebook: "https://www.facebook.com/profile.php?id=61559505081864",
  },
];

export const THREE_STEPS = [
  {
    id: "discover-plan",
    stepNumber: "01",
    title: "Discover & Plan",
    subtitle: "We start by listening carefully and mapping out the right direction.",
    bullets: [
      "Clarify goals, users, constraints, and existing tools",
      "Decide where software, AI, media, or strategy fit best",
      "Agree on milestones, scope, and indicative investment",
    ],
    cards: [
      { label: "Goals & Audience", status: "Aligned", tint: "bg-[#EEF5FF]" },
      { label: "Scope Breakdown", status: "Scoped", tint: "bg-[#FFF5EC]" },
      { label: "Tech & AI Fit", status: "Reviewed", tint: "bg-[#F4F0FF]" },
      { label: "Timeline & Budget", status: "Clear", tint: "bg-[#EEF9F1]" },
    ],
  },
  {
    id: "design-build",
    stepNumber: "02",
    title: "Design & Build",
    subtitle: "Engineering, AI, design, and storytelling move forward together.",
    bullets: [
      "Iterative interface prototypes and visual systems",
      "Full-stack engineering, APIs, and model integration",
      "Regular checkpoints so you review work as it takes shape",
    ],
    cards: [
      { label: "UI & Brand System", status: "Crafted", tint: "bg-[#FFF5EC]" },
      { label: "Core Engineering", status: "In Build", tint: "bg-[#EEF5FF]" },
      { label: "AI & Automations", status: "Integrated", tint: "bg-[#F4F0FF]" },
      { label: "Weekly Demos", status: "Shared", tint: "bg-[#EEF9F1]" },
    ],
  },
  {
    id: "test-launch",
    stepNumber: "03",
    title: "Test & Launch",
    subtitle: "Careful QA across devices, then a smooth handover and support.",
    bullets: [
      "Responsive checks on mobile, tablet, and desktop",
      "Performance, SEO, and deployment verification",
      "Analytics setup and long-term technical support",
    ],
    cards: [
      { label: "Device QA", status: "Verified", tint: "bg-[#EEF9F1]" },
      { label: "Performance", status: "Checked", tint: "bg-[#EEF5FF]" },
      { label: "Launch & Deploy", status: "Live", tint: "bg-[#F4F0FF]" },
      { label: "Ongoing Care", status: "Ready", tint: "bg-[#FFF5EC]" },
    ],
  },
] as const;

export const TRANSFORMATION_STEPS = [
  { step: "01", title: "UNDERSTAND", desc: "Listen to your goals, customers, and bottlenecks." },
  { step: "02", title: "DESIGN", desc: "Shape clear interfaces, visual direction, and architecture." },
  { step: "03", title: "DEVELOP", desc: "Build dependable software, AI systems, and creative assets." },
  { step: "04", title: "LAUNCH", desc: "Test thoroughly across devices and ship with confidence." },
  { step: "05", title: "IMPROVE", desc: "Measure performance and iterate with long-term support." },
] as const;

export const WHY_US = [
  {
    title: "Coordinated Project Planning",
    desc: "One shared roadmap uniting engineering, AI, media, and strategy from day one.",
  },
  {
    title: "Software & Creative Collaboration",
    desc: "Engineers and designers sit side by side—no handoff friction between brand and code.",
  },
  {
    title: "Consistent Brand Experience",
    desc: "Websites, apps, films, and campaigns feel like one cohesive company.",
  },
  {
    title: "Clear Communication",
    desc: "Direct access to the people doing the work during regular working hours.",
  },
  {
    title: "Long-Term Technical Support",
    desc: "Post-launch care, updates, and improvements as your business evolves.",
  },
] as const;

export const CLIENTS = [
  "Mithila Wildlife Trust",
  "Incredible Mithila Culture Village",
  "Mithila Institute of Technology Campus",
  "Sahaj Niraman Sewa",
  "Gorkhali Facilities Services",
  "Lash With Me",
] as const;

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "static-landing",
    name: "Static / Landing Website",
    npr: "NPR 15,000",
    usd: "USD 100",
    engagement: "Fixed Proposal",
    tagline: "Clean, fast single-page or lightweight marketing site to establish a clear online presence.",
    features: [
      "Single-page or lightweight layout",
      "Mobile-first responsive design",
      "Contact links & inquiry CTA",
      "Core SEO metadata setup",
    ],
  },
  {
    id: "business-corporate",
    name: "Business / Corporate Website",
    npr: "NPR 50,000",
    usd: "USD 340",
    engagement: "Fixed Proposal",
    tagline: "Structured multi-page website for companies, studios, hospitality brands and organizations.",
    featured: true,
    features: [
      "Multi-page architecture",
      "Custom visual hierarchy & sections",
      "Forms, maps & analytics readiness",
      "Responsive QA across screen sizes",
    ],
  },
  {
    id: "ecommerce",
    name: "E-commerce Website",
    npr: "NPR 100,000",
    usd: "USD 680",
    engagement: "Scoped Quote",
    tagline: "Online storefront built for clear product browsing, cart flows and order management.",
    features: [
      "Catalog & product detail views",
      "Cart & checkout workflows",
      "Order management dashboard",
      "Mobile shopping optimization",
    ],
  },
  {
    id: "custom-coded",
    name: "Custom-Coded Website",
    npr: "NPR 150,000",
    usd: "USD 1,020",
    engagement: "Scoped Quote",
    tagline: "Bespoke engineered web experience with tailored interactions, APIs and CMS/database integration.",
    features: [
      "Bespoke frontend engineering",
      "Tailored motion & interactions",
      "API & CMS/database integration",
      "Performance & accessibility tuning",
    ],
  },
  {
    id: "web-app-saas",
    name: "Web Application / SaaS",
    npr: "NPR 500,000",
    usd: "USD 3,400",
    engagement: "Milestone-Based",
    tagline: "Full-stack software platform with authentication, database architecture, dashboards and APIs.",
    features: [
      "Authentication & role permissions",
      "Database architecture & APIs",
      "Admin & user dashboards",
      "Cloud deployment & monitoring",
    ],
  },
  {
    id: "ai-multimedia-strategy",
    name: "AI, Multimedia & Strategy",
    npr: "Custom",
    usd: "Custom",
    engagement: "Tailored Proposal",
    tagline: "Tailored proposals for AI research, LLM/vision systems, brand films, photography and digital campaigns.",
    isCustom: true,
    features: [
      "LLMs, RAG, computer vision & agents",
      "Brand films, photo & motion design",
      "SEO, content & paid growth plans",
      "Custom discovery-led scope",
    ],
  },
];

export const PRICING_DISCLAIMER =
  "All figures shown are indicative minimum starting prices, not guaranteed fixed quotes. Final pricing depends on exact scope, features, integrations, content readiness and third-party costs (domains, hosting, licenses or ad spend). AI, multimedia and marketing engagements are quoted individually.";

export const FAQS = [
  {
    q: "What types of projects does Levithon Labs work on?",
    a: "We work across four connected disciplines: software and app development (websites, mobile apps, SaaS platforms), AI research and technology (LLMs, RAG, computer vision, automation), multimedia production (films, photography, motion, branding), and digital marketing and strategy.",
  },
  {
    q: "Are the listed prices fixed quotes?",
    a: "No. All figures shown are indicative minimum starting prices, not guaranteed fixed quotes. Final pricing depends on exact scope, features, integrations, content readiness and third-party costs such as domains, hosting, licenses or ad spend.",
  },
  {
    q: "How do we start a project with you?",
    a: "Share a brief note through our Contact page, email info@levithonlabs.com, or call +977 9824842510. We start with a short discovery conversation to align on goals, scope, timeline and budget before beginning work.",
  },
  {
    q: "Do you work with international clients outside Nepal?",
    a: "Yes. While our studio is based in Janakpurdham, Nepal, we collaborate remotely across cities and international time zones — including delivered work for clients in Australia such as Lash With Me and Gorkhali Facilities Services.",
  },
  {
    q: "What are your working hours?",
    a: "Our regular working hours are Sunday to Friday, 9:30 AM to 6:30 PM (NPT).",
  },
] as const;

export const HUB_ICONS = [
  { label: "Software", src: "/assets/icon-code.png" },
  { label: "AI Research", src: "/assets/icon-brain.png" },
  { label: "Multimedia", src: "/assets/icon-camera.png" },
  { label: "Strategy", src: "/assets/icon-chart.png" },
  { label: "Support", src: "/assets/icon-chat.png" },
  { label: "Launch", src: "/assets/icon-rocket.png" },
] as const;

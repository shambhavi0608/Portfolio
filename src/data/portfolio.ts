export type CrystalShape =
  | "torus"
  | "molecule"
  | "globe"
  | "icosahedron"
  | "octahedron"
  | "knot"
  | "gem"
  | "prism";

export interface HighlightCard {
  id: string;
  monoLabel: string;
  value: string;
  title: string;
  sublabel: string;
  crystal: CrystalShape;
  tint: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface SkillCardItem {
  id: string;
  monoLabel: string;
  index: string;
  title: string;
  crystal: CrystalShape;
  tint: string;
  groups: SkillGroup[];
  totalCount: number;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  period: string;
  typeLabel: string;
  category: string;
  accentColor: string;
  summary: string;
  highlights: string[];
  stack: string[];
  githubUrl?: string;
  githubTodo?: string;
  liveUrl?: string;
  liveTodo: string;
  defaultTilt: number;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location?: string;
  period: string;
  description: string;
  accentColor: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  badge?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  detail?: string;
}

export const PORTFOLIO = {
  profile: {
    name: "Shambhavi Trivedi",
    firstName: "Shambhavi",
    lastName: "Trivedi",
    initials: "ST",
    photo: "/images/shambhavi.jpg",
    title: "Full-Stack Developer | Data Analytics | AI/ML Enthusiast",
    titleParts: [
      "Full-Stack Developer",
      "Data Analytics",
      "AI/ML Enthusiast",
    ],
    heroHeadline: "Building intelligent software, from data to deployment.",
    tagline:
      "Final-year B.Tech CSE student building full-stack apps, analytics dashboards and AI-powered tools.",
    location: "Lucknow, Uttar Pradesh, India",
    email: "st2392@srmist.edu.in",
    phone: "+91 8874332516",
    phoneHref: "tel:+918874332516",
    github: "https://github.com/shambhavi0608",
    githubLabel: "github.com/shambhavi0608",
    linkedin: "https://www.linkedin.com/in/shambhavi-trivedi0608/",
    linkedinLabel: "linkedin.com/in/shambhavi-trivedi0608",
    linkedinTodo: "",
    resumePath: "/resume.pdf",
    formspreeEndpoint: "",
    formspreeTodo:
      "TODO: add Formspree endpoint URL (e.g., https://formspree.io/f/your-id)",
    siteUrl: "https://TODO-add-deployed-domain.vercel.app",
  },

  nav: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Credentials", href: "#credentials" },
    { label: "Contact", href: "#contact" },
  ],

  about: {
    eyebrow: "01 // about",
    heading: "Grounded in fundamentals. Built for production.",
    bio: "Final-year B.Tech Computer Science and Engineering student at SRM IST, Ghaziabad (CGPA 9.69/10, expected 2027). Strong foundations in Java, OOP, SQL and DBMS, with hands-on experience building full-stack web applications, REST APIs, database-driven systems, data analytics dashboards and a computer-vision ML project. Open-source contributor, campus ambassador and community mentor.",
    highlights: [
      {
        id: "cgpa",
        monoLabel: "cgpa",
        value: "9.69",
        title: "Academic Standing",
        sublabel: "out of 10 · SRM IST, 2027",
        crystal: "gem",
        tint: "#B9A4E8",
      },
      {
        id: "projects",
        monoLabel: "projects",
        value: "05",
        title: "Featured Builds",
        sublabel: "full-stack, data & AI",
        crystal: "torus",
        tint: "#C98BAF",
      },
      {
        id: "certifications",
        monoLabel: "certifications",
        value: "06",
        title: "Verified Credentials",
        sublabel: "Oracle, IIT Kgp, IBM, AICTE",
        crystal: "globe",
        tint: "#93C5FD",
      },
      {
        id: "mentored",
        monoLabel: "mentorship",
        value: "50+",
        title: "Students Mentored",
        sublabel: "Java OOP & GUI at ISTE",
        crystal: "molecule",
        tint: "#B9A4E8",
      },
    ] as HighlightCard[],
  },

  skillCards: [
    {
      id: "languages",
      monoLabel: "languages",
      index: "01",
      title: "Core Languages",
      crystal: "icosahedron",
      tint: "#B9A4E8",
      totalCount: 8,
      groups: [
        {
          label: "Languages",
          items: [
            "Java",
            "Python",
            "JavaScript",
            "TypeScript",
            "C++",
            "SQL",
            "HTML",
            "CSS",
          ],
        },
      ],
    },
    {
      id: "data-analytics",
      monoLabel: "analytics",
      index: "02",
      title: "Data & Analytics",
      crystal: "torus",
      tint: "#78B7E8",
      totalCount: 5,
      groups: [
        {
          label: "Data & Analytics",
          items: [
            "Python (Pandas)",
            "SQL",
            "Power BI",
            "MS Excel",
            "analytics dashboards",
          ],
        },
      ],
    },
    {
      id: "ml-ai",
      monoLabel: "ml / ai",
      index: "03",
      title: "Machine Learning & AI",
      crystal: "molecule",
      tint: "#C98BAF",
      totalCount: 3,
      groups: [
        {
          label: "ML & AI",
          items: [
            "Computer Vision (YOLOv8, OpenCV)",
            "NLP and ML fundamentals",
            "Google Gemini API integration",
          ],
        },
      ],
    },
    {
      id: "databases",
      monoLabel: "databases",
      index: "04",
      title: "Databases & ORMs",
      crystal: "globe",
      tint: "#4aa3f5",
      totalCount: 8,
      groups: [
        {
          label: "Databases",
          items: [
            "MySQL",
            "PostgreSQL",
            "Oracle Database",
            "MongoDB",
            "JDBC",
            "JPA/Hibernate",
            "Mongoose",
            "Prisma",
          ],
        },
      ],
    },
    {
      id: "full-stack",
      monoLabel: "engineering",
      index: "05",
      title: "Backend & Frontend",
      crystal: "knot",
      tint: "#B9A4E8",
      totalCount: 18,
      groups: [
        {
          label: "Backend & Frameworks",
          items: [
            "Spring Boot",
            "Spring Security",
            "Node.js",
            "Express.js",
            "Flask",
            "REST APIs",
            "Swagger/OpenAPI",
            "WebSockets",
            "JWT",
            "Passport.js",
          ],
        },
        {
          label: "Frontend",
          items: [
            "React.js",
            "Next.js",
            "Tailwind CSS",
            "Bootstrap",
            "EJS",
            "Shopify Liquid",
            "Java Swing",
            "JavaFX",
          ],
        },
      ],
    },
    {
      id: "tools",
      monoLabel: "toolchain",
      index: "06",
      title: "Tools & Cloud",
      crystal: "octahedron",
      tint: "#78B7E8",
      totalCount: 9,
      groups: [
        {
          label: "Tools",
          items: [
            "Git",
            "GitHub",
            "GitHub Actions (CI/CD)",
            "Docker",
            "AWS",
            "Maven",
            "JUnit 5",
            "Figma",
            "Canva",
          ],
        },
      ],
    },
  ] as SkillCardItem[],

  projects: [
    {
      id: "xeno-crm",
      index: "01",
      title: "Xeno CRM",
      subtitle: "AI-Powered CRM Platform",
      period: "Jun 2026 - Present",
      typeLabel: "Personal",
      category: "Full-Stack & AI",
      accentColor: "#C98BAF",
      summary:
        "Customer and campaign management platform with audience segmentation, analytics dashboards, and AI-powered campaign generation.",
      highlights: [
        "Customer and campaign management, audience segmentation, analytics dashboards, AI-powered campaign generation.",
        "REST APIs with search, filtering, pagination.",
      ],
      stack: [
        "Java 21",
        "Spring Boot 3",
        "Spring Security",
        "JPA/Hibernate",
        "React",
        "Vite",
        "Tailwind",
        "Oracle DB/PostgreSQL",
        "JWT",
        "Gemini API",
        "Swagger/OpenAPI",
      ],
      githubUrl: "https://github.com/shambhavi0608/Xeno-CRM",
      liveTodo: "Live demo coming soon",
      defaultTilt: -1.4,
    },
    {
      id: "retail-analytics",
      index: "02",
      title: "Retail Customer Intelligence & Sales Analytics",
      subtitle: "End-to-End Shopping Data & BI Dashboard",
      period: "Apr - May 2026",
      typeLabel: "Personal",
      category: "Data Analytics",
      accentColor: "#B9A4E8",
      summary:
        "Cleaned customer shopping data, answered SQL revenue and retention questions, and built an interactive Power BI KPI and segment dashboard.",
      highlights: [
        "Analyzed customer shopping data for sales, purchasing and segment trends.",
        "Cleaned and transformed data (missing values, feature engineering) for segmentation and purchase-frequency analysis.",
        "Used SQL for revenue, discounts, subscriptions, product performance and repeat-customer questions.",
        "Built an interactive Power BI KPI and segment dashboard.",
      ],
      stack: ["Python", "Pandas", "SQL", "Power BI"],
      githubTodo: "Repository available on request",
      liveTodo: "Dashboard preview coming soon",
      defaultTilt: 1.5,
    },
    {
      id: "wanderlust",
      index: "03",
      title: "WanderLust",
      subtitle: "Vacation Rental Management Platform",
      period: "Jan 2026 - Present",
      typeLabel: "College group project",
      category: "Full-Stack Web",
      accentColor: "#78B7E8",
      summary:
        "Listing management platform with session auth, owner-based authorization, Cloudinary media, Mapbox location data, reviews, and reservations.",
      highlights: [
        "Browse, create, update and manage listings.",
        "Authentication and session-based access control with owner-based authorization.",
        "Cloudinary image storage and Mapbox location data.",
        "Search, category filtering, reviews and reservation workflows.",
      ],
      stack: [
        "Node.js",
        "Express.js",
        "MongoDB",
        "Mongoose",
        "EJS",
        "Passport.js",
        "Cloudinary",
        "Mapbox",
      ],
      githubTodo: "Repository available on request",
      liveTodo: "Live demo coming soon",
      defaultTilt: -1.3,
    },
    {
      id: "careflow",
      index: "04",
      title: "CareFlow",
      subtitle: "Hospital Operations Management System",
      period: "Jan - Mar 2025",
      typeLabel: "University team project",
      category: "Java Desktop & SQL",
      accentColor: "#C98BAF",
      summary:
        "Role-based desktop system for admissions, room allocation, staff management, live operations stats, occupancy analytics, and budget recommendations.",
      highlights: [
        "Desktop system for patient admission, updates, discharge, room allocation and staff information.",
        "Role-based access for Admin, Doctor, Nurse and Patient.",
        "Live operations dashboard with patient/room statistics, occupancy analytics and budget-based room recommendations.",
      ],
      stack: ["Java Swing", "MySQL", "JDBC"],
      githubUrl:
        "https://github.com/shambhavi0608/Hospital-Management-System--by-Shambhavi",
      liveTodo: "Demo walkthrough coming soon",
      defaultTilt: 1.2,
    },
    {
      id: "upi-mesh",
      index: "05",
      title: "UPI Offline Mesh Network",
      subtitle: "Offline-First Encrypted Payment System",
      period: "May 2024 - Present",
      typeLabel: "Personal",
      category: "Systems & Security",
      accentColor: "#B9A4E8",
      summary:
        "Peer-to-peer payment system using encrypted transaction validation, Bluetooth LE Mesh, wallet management, and WebSocket reconciliation.",
      highlights: [
        "Offline-first peer-to-peer payment system with encrypted transaction validation, wallet management, WebSocket reconciliation and monitoring dashboards.",
      ],
      stack: [
        "Java 17",
        "Spring Boot 3.3",
        "RSA-2048",
        "AES-256-GCM",
        "H2",
        "JPA",
        "Bluetooth LE Mesh",
        "JUnit 5",
      ],
      githubTodo: "Repository available on request",
      liveTodo: "Live demo coming soon",
      defaultTilt: -1.1,
    },
  ] as ProjectItem[],

  experience: [
    {
      id: "zeefinds",
      role: "Shopify Developer Intern",
      organization: "ZeeFinds",
      location: "Remote",
      period: "Jun - Aug 2025",
      description:
        "Built and customized Shopify storefronts with Liquid, HTML, CSS, JS; responsive themes increased user engagement by 30%.",
      accentColor: "#C98BAF",
    },
    {
      id: "gssoc",
      role: "Open Source Contributor & Campus Ambassador",
      organization: "GirlScript Summer of Code",
      period: "May - Sep 2025",
      description:
        "Resolved issues, merged pull requests, and promoted open-source on campus.",
      accentColor: "#B9A4E8",
    },
    {
      id: "iste",
      role: "Core Member",
      organization: "ISTE SRM NCR",
      period: "Sep 2024 - Present",
      description:
        "Led Java workshops and mentored 50+ students on OOP and GUI.",
      accentColor: "#C98BAF",
    },
    {
      id: "internship-studio",
      role: "UI/UX Intern",
      organization: "Internship Studio",
      period: "Jan - Mar 2024",
      description: "Created grocery app wireframes and Figma prototypes.",
      accentColor: "#78B7E8",
    },
    {
      id: "younity",
      role: "Business Development Intern",
      organization: "Younity.in",
      period: "Jun - Jul 2023",
      description:
        "Client outreach, 25% growth, \"Star Performer\" award.",
      accentColor: "#B9A4E8",
    },
  ] as ExperienceItem[],

  certifications: [
    {
      id: "oca-java",
      title: "Oracle Certified Associate, Java SE 8 Programmer",
      issuer: "Oracle",
      date: "May 2026",
    },
    {
      id: "nptel-nlp",
      title: "NPTEL Natural Language Processing",
      issuer: "IIT Kharagpur",
      date: "Apr 2026",
      badge: "Elite",
    },
    {
      id: "nptel-dbms",
      title: "NPTEL Database Management System",
      issuer: "IIT Kharagpur",
      date: "Mar 2026",
      badge: "Elite",
    },
    {
      id: "ibm-ai",
      title: "IBM SkillsBuild Applied Artificial Intelligence",
      issuer: "IBM SkillsBuild",
      date: "Dec 2025",
    },
    {
      id: "aicte-aiml",
      title: "AICTE/EduSkills AI-ML Virtual Internship",
      issuer: "AICTE / EduSkills",
      date: "Jun 2024",
    },
    {
      id: "nptel-java",
      title: "NPTEL Programming in Java",
      issuer: "NPTEL",
      date: "Apr 2024",
    },
  ] as CertificationItem[],

  achievements: [
    {
      id: "debugging-showdown",
      title: "First Runner Up, Debugging Showdown",
      organization: "SRM IST Delhi-NCR",
      date: "Feb 2025",
    },
    {
      id: "academic-excellence",
      title: "Academic Excellence Scholarship",
      organization: "SRM IST",
      date: "Jan 2026",
      detail: "Perfect 10.0 SGPA for two consecutive semesters",
    },
  ] as AchievementItem[],
} as const;

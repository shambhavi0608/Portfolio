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

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location?: string;
  duration: string;
  score: string;
  details?: string;
}

export interface SpokenLanguageItem {
  name: string;
  proficiency: string;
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
  problemStatement?: string;
  architecture?: string;
  testingNote?: string;
  scopeNote?: string;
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
  employmentType?: string;
  period: string;
  description: string;
  bullets?: string[];
  tools?: string[];
  accentColor: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  validUntil?: string;
  credentialId?: string;
  score?: string;
  detail?: string;
  skills?: string[];
  verifyUrl?: string;
  badge?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  detail?: string;
  category?: "Award" | "Competition" | "Scholarship";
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
    formspreeTodo: "",
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "",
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
    bio: "Final-year B.Tech Computer Science and Engineering student at SRM Institute of Science and Technology, Ghaziabad (CGPA 9.69/10, expected 2027). My core strengths sit in Java, OOP, SQL, and DBMS, applied across full-stack web platforms (Node.js, Express, MongoDB, React), Spring Boot backend systems, desktop operations software, and end-to-end data analytics pipelines using Python, Pandas, SQL, and Power BI. Alongside coursework, I contribute to open source, mentor peers in Java at ISTE SRM NCR, and continue building foundations in AI and NLP.",
    education: [
      {
        id: "srm-btech",
        degree: "B.Tech — Computer Science and Engineering",
        institution: "SRM Institute of Science and Technology",
        location: "Ghaziabad",
        duration: "Expected 2027",
        score: "CGPA 9.69 / 10",
        details: "Academic Excellence Scholarship recipient (10.0 SGPA for two consecutive semesters)",
      },
      {
        id: "cms-xii",
        degree: "Class XII (CISCE) — PCM with Computer Science",
        institution: "City Montessori School",
        location: "Rajendra Nagar, Lucknow",
        duration: "2023",
        score: "94.2%",
      },
      {
        id: "cms-x",
        degree: "Class X (ICSE) — Science",
        institution: "City Montessori School",
        location: "Rajendra Nagar, Lucknow",
        duration: "2021",
        score: "97.16%",
      },
    ] as EducationItem[],
    spokenLanguages: [
      { name: "English", proficiency: "Professional Working" },
      { name: "Hindi", proficiency: "Native" },
      { name: "French", proficiency: "Fundamental" },
    ] as SpokenLanguageItem[],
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
        value: "04",
        title: "Featured Builds",
        sublabel: "full-stack, data & systems",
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
            "Analytics Dashboards",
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
      id: "retail-analytics",
      index: "01",
      title: "Retail Customer Intelligence & Sales Analytics",
      subtitle: "End-to-End Shopping Data & BI Dashboard",
      period: "Apr - May 2026",
      typeLabel: "Personal",
      category: "Data Analytics",
      accentColor: "#B9A4E8",
      summary:
        "End-to-end BI pipeline from raw retail CSV to an interactive Power BI dashboard analyzing demographics, spending patterns, discounts, and subscription trends.",
      problemStatement:
        "Retail businesses generate large volumes of transaction data; turning raw records into structured answers on customer segments, revenue drivers, and retention requires clean pipelines and repeatable analysis.",
      architecture:
        "Excel quality checks (duplicates, missing ratings, outliers) -> Python (Pandas, SQLAlchemy) cleaning & feature engineering -> MySQL structured analysis (10 business questions via CTEs, subqueries, CASE, and window functions) -> Power BI ODBC dashboard with DAX measures and slicers.",
      highlights: [
        "Audited raw dataset in Excel for duplicate Customer IDs, missing Review Ratings, and Purchase Amount outliers.",
        "Cleaned column names, imputed missing values category-wise, and engineered Age Group and Purchase Frequency features in Python (Pandas).",
        "Loaded cleaned data into MySQL via SQLAlchemy and answered 10 business questions covering revenue, discounts, subscriptions, and repeat customers.",
        "Built an interactive Power BI dashboard with KPI cards, category/age-group revenue charts, subscription breakdown, and cross-filtering slicers.",
      ],
      stack: ["Python", "Pandas", "SQLAlchemy", "MySQL", "SQL", "MS Excel", "Power BI", "DAX"],
      githubUrl:
        "https://github.com/shambhavi0608/customer-behavior-analysis-dashboard",
      liveTodo: "Interactive PBIX included in GitHub repo",
      defaultTilt: -1.3,
    },
    {
      id: "wanderlust",
      index: "02",
      title: "WanderLust",
      subtitle: "Vacation Rental Management Platform",
      period: "Jan 2026 - Present",
      typeLabel: "College group project",
      category: "Full-Stack Web",
      accentColor: "#78B7E8",
      summary:
        "MVC full-stack property listing and rental platform with session auth, owner-based authorization, Cloudinary media, Mapbox maps, Joi validation, and reviews.",
      problemStatement:
        "Demonstrates a complete backend-driven property rental workflow covering relational-style references, secure session authentication, media storage, geolocation, and strict ownership controls.",
      architecture:
        "Model-View-Controller (MVC) architecture using Node.js, Express.js, EJS templates, and MongoDB Atlas via Mongoose, with Passport.js session auth, Joi server-side validation, connect-flash feedback, Cloudinary uploads, and Mapbox geocoding/maps.",
      highlights: [
        "Full property listing CRUD (browse, create, edit, delete) with search and category filtering.",
        "Authentication and session-based access control using Passport.js and Express Session, plus owner-only authorization for edits, deletes, and reviews.",
        "Integrated Cloudinary for hosted image uploads and Mapbox for interactive listing locations.",
        "Added Joi server-side validation, connect-flash status alerts, star-rating reviews, and reservation workflows.",
      ],
      stack: [
        "Node.js",
        "Express.js",
        "MongoDB",
        "Mongoose",
        "EJS",
        "Passport.js",
        "Joi",
        "Cloudinary",
        "Mapbox",
      ],
      githubUrl: "https://github.com/shambhavi0608/Wanderlust",
      liveTodo: "Render deployment link pending rate-limit check",
      defaultTilt: 1.3,
    },
    {
      id: "careflow",
      index: "03",
      title: "CareFlow",
      subtitle: "Hospital Operations Management System",
      period: "Jan - Mar 2025",
      typeLabel: "University team project",
      category: "Java Desktop & SQL",
      accentColor: "#C98BAF",
      summary:
        "Desktop hospital operations system built with Java Swing, MySQL, and JDBC covering admissions, room allocation, staff management, role-based access, and occupancy analytics.",
      problemStatement:
        "Streamlines core hospital desk workflows—patient records, room assignment, ambulance/staff tracking, and budget-aware room selection—inside one database-backed desktop interface.",
      architecture:
        "Java Swing desktop client organized into login, registration, rooms, ambulance, and db modules, connected to MySQL over JDBC with role-based operational views.",
      highlights: [
        "Patient admission, updates, discharge, room allocation, ambulance tracking, and staff information workflows.",
        "Role-based access views for Admin, Doctor, Nurse, and Patient with input validation and error feedback.",
        "Live operations dashboard displaying patient/room statistics, occupancy analytics, and budget-based room recommendations.",
      ],
      stack: ["Java Swing", "MySQL", "JDBC", "Core Java"],
      githubUrl:
        "https://github.com/shambhavi0608/Hospital-Management-System--by-Shambhavi",
      scopeNote:
        "Repository includes ER diagram, SQL screenshots, and setup instructions; please confirm whether newer CareFlow dashboard modules are pushed to this repo or a separate branch/repo.",
      liveTodo: "Desktop app — screenshots available in GitHub repo",
      defaultTilt: 1.2,
    },
    {
      id: "upi-mesh",
      index: "04",
      title: "UPI Offline Mesh Network",
      subtitle: "Offline-First Encrypted Payment System (Demo)",
      period: "May 2024 - Present",
      typeLabel: "Personal",
      category: "Systems & Security",
      accentColor: "#B9A4E8",
      summary:
        "Spring Boot backend and software mesh simulator demonstrating encrypted offline UPI-style payments hopped across untrusted devices with idempotent server settlement.",
      problemStatement:
        "Explores how payment instructions can traverse untrusted offline intermediaries without leaking contents, getting tampered with, or double-settling when multiple bridge nodes upload the same packet simultaneously.",
      architecture:
        "Spring Boot 3.3 backend with hybrid RSA-2048 + AES-256-GCM encryption, TTL-bounded gossip simulator, atomic compare-and-set deduplication on ciphertext hash, nonce/timestamp replay rejection, H2/JPA ledger, and WebSocket reconciliation dashboard.",
      testingNote:
        "Includes IdempotencyConcurrencyTest (JUnit 5), firing three concurrent threads delivering the same encrypted packet and asserting exact-once settlement.",
      scopeNote:
        "This repository is the server-side settlement engine plus a software simulator of Bluetooth-style mesh hops — no physical Bluetooth LE hardware is claimed.",
      highlights: [
        "Hybrid RSA-2048 + AES-256-GCM encryption keeps payment instructions unreadable and tamper-evident across intermediary hops.",
        "Idempotent settlement via atomic compare-and-set on the ciphertext hash ensures duplicate uploads from multiple bridge nodes settle exactly once.",
        "Nonce and timestamp validation rejects tampered or replayed packets before they reach the ledger.",
        "Includes an interactive local demo dashboard to inject payments, step gossip rounds, upload via bridge nodes, and inspect settlement state.",
      ],
      stack: [
        "Java 17",
        "Spring Boot 3.3",
        "RSA-2048",
        "AES-256-GCM",
        "H2",
        "JPA",
        "WebSockets",
        "JUnit 5",
      ],
      githubUrl: "https://github.com/shambhavi0608/OfflineUPIMesh",
      liveTodo: "Run locally with mvnw spring-boot:run",
      defaultTilt: -1.1,
    },
  ] as ProjectItem[],

  experience: [
    {
      id: "iste",
      role: "Core Member",
      organization: "ISTE SRM NCR",
      employmentType: "Student Leadership",
      period: "Sep 2024 - Present",
      description:
        "Spearheaded Java workshops and mentored 50+ students on OOP and GUI development with Java.",
      bullets: [
        "Led hands-on Java programming workshops for campus peers.",
        "Mentored 50+ students on Object-Oriented Programming and GUI design with Java.",
      ],
      tools: ["Java", "OOP", "Java Swing"],
      accentColor: "#C98BAF",
    },
    {
      id: "zeefinds",
      role: "Shopify Developer Intern",
      organization: "ZeeFinds",
      location: "Remote",
      employmentType: "Full-Time Internship",
      period: "Jun - Aug 2025",
      description:
        "Developed and customized Shopify storefronts with responsive, interactive themes that increased user engagement by 30%.",
      bullets: [
        "Developed and customized Shopify storefronts using Liquid, HTML, CSS, and JavaScript.",
        "Built responsive, interactive themes that increased user engagement by 30%.",
      ],
      tools: ["Shopify Liquid", "HTML", "CSS", "JavaScript"],
      accentColor: "#B9A4E8",
    },
    {
      id: "gssoc",
      role: "Open Source Contributor & Campus Ambassador",
      organization: "GirlScript Summer of Code (GSSoC)",
      location: "Remote",
      employmentType: "Program-based",
      period: "May - Sep 2025",
      description:
        "Contributed merged pull requests to open-source repositories and led campus awareness initiatives.",
      bullets: [
        "Resolved issues and submitted merged pull requests across open-source projects using Git/GitHub.",
        "Promoted open-source culture on campus by driving participation and conducting technical awareness sessions.",
      ],
      tools: ["Git", "GitHub", "Open Source"],
      accentColor: "#78B7E8",
    },
    {
      id: "internship-studio",
      role: "UI/UX Intern",
      organization: "Internship Studio",
      location: "Remote",
      employmentType: "Internship",
      period: "Jan - Mar 2024",
      description: "Designed grocery app wireframes and interactive prototypes in Figma.",
      tools: ["Figma", "Wireframing", "Prototyping"],
      accentColor: "#78B7E8",
    },
    {
      id: "younity",
      role: "Business Development Intern",
      organization: "Younity.in",
      employmentType: "Marketing Internship",
      period: "Jun - Jul 2023",
      description:
        "Led client outreach initiatives, achieving 25% growth and earning the \"Star Performer\" award.",
      bullets: [
        "Executed client outreach and engagement initiatives, achieving 25% growth.",
        "Recognized as \"Star Performer\" for exceeding targets and demonstrating team leadership.",
      ],
      accentColor: "#B9A4E8",
    },
  ] as ExperienceItem[],

  certifications: [
    {
      id: "oca-java",
      title: "Oracle Certified Associate, Java SE 8 Programmer (OCA)",
      issuer: "Oracle Corporation",
      date: "May 2026",
      validUntil: "Jan 2028",
      detail:
        "Validated Core Java, OOP, Collections, Exception Handling, and Java fundamentals.",
      skills: ["Core Java", "OOP", "Collections"],
    },
    {
      id: "nptel-nlp",
      title: "NPTEL Natural Language Processing",
      issuer: "IIT Kharagpur",
      date: "Apr 2026",
      badge: "Elite",
      skills: ["NLP", "ML Fundamentals"],
    },
    {
      id: "nptel-dbms",
      title: "NPTEL Database Management System",
      issuer: "IIT Kharagpur",
      date: "Mar 2026",
      credentialId: "NPTEL26CS39S656000365",
      score: "72% Consolidated",
      detail:
        "8-week course covering SQL, ER modeling, normalization, transactions, concurrency control, indexing, and optimization.",
      skills: ["SQL", "DBMS", "Normalization"],
      badge: "Elite",
    },
    {
      id: "ibm-ai",
      title: "IBM SkillsBuild Applied Artificial Intelligence",
      issuer: "IBM SkillsBuild",
      date: "Dec 2025",
      skills: ["Applied AI"],
    },
    {
      id: "aicte-aiml",
      title: "AICTE/EduSkills AI-ML Virtual Internship",
      issuer: "AICTE / EduSkills",
      date: "Jun 2024",
      skills: ["AI/ML"],
    },
    {
      id: "nptel-java",
      title: "NPTEL Programming in Java",
      issuer: "NPTEL (Ministry of Education)",
      date: "Apr 2024",
      credentialId: "NPTEL24CS43S955900394",
      score: "Distinction",
      detail:
        "8-week intensive course covering OOP, exception handling, JDBC, and GUI design using Swing.",
      skills: ["Java", "JDBC", "Swing"],
      verifyUrl:
        "https://drive.google.com/file/d/11uVxNe7VjVt5TlgWzm8RYglEM1AOg2ZC/view?usp=sharing",
    },
  ] as CertificationItem[],

  achievements: [
    {
      id: "academic-excellence",
      category: "Scholarship",
      title: "Academic Excellence Scholarship",
      organization: "SRM Institute of Science and Technology",
      date: "Jan 2026",
      detail:
        "Awarded a ₹75,000 scholarship in recognition of maintaining a perfect 10.0 SGPA across two consecutive semesters.",
    },
    {
      id: "debugging-showdown",
      category: "Competition",
      title: "First Runner Up, Debugging Showdown",
      organization: "SRM IST Delhi-NCR",
      date: "Feb 2025",
      detail:
        "Secured second place in a live competitive debugging event diagnosing logical, syntactical, and runtime errors under time pressure.",
    },
    {
      id: "star-performer",
      category: "Award",
      title: "Star Performer Award",
      organization: "Younity.in · Business Development Internship",
      date: "Jun 2023",
      detail:
        "Recognized for exceeding outreach targets, driving engagement, and demonstrating team leadership.",
    },
  ] as AchievementItem[],
} as const;

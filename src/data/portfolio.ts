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
  note?: string;
}

export interface ProjectScreenshot {
  src: string;
  label: string;
  caption: string;
}

export interface ProjectKpi {
  value: string;
  label: string;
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
  previewImage?: string;
  previewAlt?: string;
  screenshots?: ProjectScreenshot[];
  kpis?: ProjectKpi[];
  insights?: string[];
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
    email: "trivedishambhavi5@gmail.com",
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
    bio: "Final-year B.Tech Computer Science and Engineering student at SRM Institute of Science and Technology, Ghaziabad (CGPA 9.69/10, expected 2027). My core strengths sit in Java, OOP, SQL, and DBMS, applied across full-stack web platforms (Node.js, Express, MongoDB, React), REST APIs, database-driven desktop systems, and end-to-end data analytics pipelines using Python, Pandas, SQL, and Power BI. Alongside coursework, I contribute to open source, mentor peers in Java at ISTE SRM NCR, and continue building foundations in AI, ML, and NLP.",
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
        value: "03",
        title: "Featured Builds",
        sublabel: "data, full-stack & Java desktop",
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
      totalCount: 7,
      groups: [
        {
          label: "Programming & Web Languages",
          items: [
            "Java",
            "Python",
            "JavaScript",
            "TypeScript",
            "C++",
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
      totalCount: 53,
      note: "Combines practical project tools with analytical & statistical foundations.",
      groups: [
        {
          label: "Data Analysis Fundamentals",
          items: [
            "Data Analysis",
            "Data Cleaning",
            "Data Preprocessing",
            "Data Wrangling",
            "Exploratory Data Analysis (EDA)",
            "Data Transformation",
            "Data Visualization",
            "Data Interpretation",
          ],
        },
        {
          label: "Statistics & Mathematics",
          items: [
            "Descriptive Statistics",
            "Inferential Statistics",
            "Probability",
            "Probability Distributions",
            "Normal Distribution",
            "Sampling Techniques",
            "Hypothesis Testing",
            "Correlation Analysis",
            "Regression Analysis",
            "Variance",
            "Standard Deviation",
            "Statistical Significance",
          ],
        },
        {
          label: "Business & Advanced Analytics",
          items: [
            "Business Intelligence",
            "KPI Analysis",
            "Trend Analysis",
            "Comparative Analysis",
            "Diagnostic Analytics",
            "Predictive Analytics",
            "Prescriptive Analytics",
            "Customer Segmentation",
            "Cohort Analysis",
            "Sales Analysis",
            "Customer Behaviour Analysis",
          ],
        },
        {
          label: "Python for Analytics",
          items: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
        },
        {
          label: "SQL",
          items: [
            "SQL Queries",
            "Joins",
            "Subqueries",
            "Aggregate Functions",
            "GROUP BY",
            "HAVING",
            "Window Functions",
            "CTEs",
            "Data Filtering",
          ],
        },
        {
          label: "Excel & Power BI",
          items: [
            "Advanced Excel",
            "Pivot Tables",
            "Lookup Functions",
            "Conditional Formatting",
            "Power Query",
            "DAX",
            "Power BI Dashboards",
            "Interactive Reporting",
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
      totalCount: 16,
      note: "Coursework & foundational knowledge (IBM SkillsBuild, NPTEL NLP, AICTE AI-ML).",
      groups: [
        {
          label: "Foundations",
          items: [
            "Artificial Intelligence Fundamentals",
            "Machine Learning Fundamentals",
          ],
        },
        {
          label: "Learning Paradigms",
          items: [
            "Supervised Learning",
            "Unsupervised Learning",
            "Classification",
            "Regression",
            "Clustering",
          ],
        },
        {
          label: "Workflow & Modeling",
          items: [
            "Data Preprocessing",
            "Feature Engineering",
            "Model Training",
            "Model Evaluation",
            "Model Validation",
          ],
        },
        {
          label: "Applied & Neural Concepts",
          items: [
            "Neural Networks",
            "Deep Learning Fundamentals",
            "Computer Vision",
            "Predictive Modelling",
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
      totalCount: 16,
      groups: [
        {
          label: "Backend & APIs",
          items: [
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
          label: "Frontend & Desktop",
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
      subtitle: "End-to-End Shopping Data & Power BI Dashboard",
      period: "Apr - May 2026",
      typeLabel: "Personal",
      category: "Data Analytics",
      accentColor: "#B9A4E8",
      previewImage: "/images/analytics/customer-behavior-overview.jpg",
      previewAlt: "Power BI Customer Behavior Dashboard showing 3.9K customers, 3.75 average rating, $59.76 average purchase amount, and interactive slicers",
      kpis: [
        { value: "3.9K", label: "Customers (Unfiltered)" },
        { value: "3.75", label: "Avg Review Rating" },
        { value: "$59.76", label: "Avg Purchase Amount" },
        { value: "27%", label: "Subscribed Share" },
      ],
      screenshots: [
        {
          src: "/images/analytics/customer-behavior-overview.jpg",
          label: "Overview",
          caption: "Unfiltered Customer Behavior Dashboard: 3.9K customers, 3.75 average rating, $59.76 average purchase amount, Yes 27% / No 73% subscription split.",
        },
        {
          src: "/images/analytics/customer-behavior-express.jpg",
          label: "2-Day + Express",
          caption: "Cross-filtered by 2-Day Shipping & Express: 1.273K customers, 3.77 average rating, $60.60 average purchase amount (26.94% subscribed).",
        },
        {
          src: "/images/analytics/customer-behavior-clothing.jpg",
          label: "Clothing",
          caption: "Category highlight (Clothing, 2-Day & Express): 571 customers, 3.74 average rating, $60.58 average purchase amount.",
        },
        {
          src: "/images/analytics/customer-behavior-accessories.jpg",
          label: "Accessories",
          caption: "Category highlight (Accessories, 2-Day & Express): 409 customers, 3.78 average rating, $61.59 average purchase amount.",
        },
        {
          src: "/images/analytics/customer-behavior-subscribed.jpg",
          label: "Subscribed",
          caption: "Filtered to Subscription Status = Yes (Male, 2-Day & Express): 343 customers, 3.74 average rating, $59.33 average purchase amount.",
        },
      ],
      summary:
        "End-to-end BI pipeline transforming raw retail CSV data into an interactive Power BI dashboard analyzing 3.9K customers across demographics, categories, shipping, and subscriptions.",
      problemStatement:
        "Retail businesses generate large volumes of transaction data; turning raw records into clear answers on customer segments, revenue drivers, rating trends, and subscription behavior requires repeatable data cleaning, SQL analysis, and interactive reporting.",
      architecture:
        "Microsoft Excel (duplicate, missing rating & outlier checks) -> Python (Pandas & SQLAlchemy cleaning, imputation, feature engineering) -> MySQL (10 business queries using CTEs, subqueries, CASE, and window functions) -> Power BI via ODBC with DAX measures and cross-filtering slicers.",
      highlights: [
        "Audited raw dataset in Excel for duplicate Customer IDs, missing Review Ratings, and Purchase Amount outliers.",
        "Cleaned column names, imputed missing values category-wise, and engineered Age Group and Purchase Frequency features in Python (Pandas).",
        "Loaded cleaned data into MySQL via SQLAlchemy and answered 10 business questions covering revenue, discounts, subscriptions, and repeat customers.",
        "Built an interactive Power BI dashboard with KPI cards, subscription donut chart, Revenue/Sales by Category & Age Group bar charts, and 4 slicers (Subscription Status, Gender, Category, Shipping Type).",
      ],
      insights: [
        "Unfiltered overview tracks 3.9K customers with a 3.75 average review rating and $59.76 average purchase amount; 27% are subscribed vs. 73% non-subscribed.",
        "Clothing generates the highest total revenue and sales volume among the four categories, followed by Accessories, Footwear, and Outerwear.",
        "Customers aged 46–55 lead total revenue and sales closely ahead of 56–65, 26–35, and 36–45, while 65+ represents the smallest share.",
        "Under the 2-Day Shipping & Express slice (1.273K customers), average purchase rises slightly to $60.60 and average rating to 3.77; Accessories records $61.59 avg purchase.",
      ],
      stack: ["Python", "Pandas", "SQLAlchemy", "MySQL", "SQL", "MS Excel", "Power BI", "DAX"],
      githubUrl:
        "https://github.com/shambhavi0608/customer-behavior-analysis-dashboard",
      liveTodo: "Interactive PBIX & screenshots in GitHub repo",
      defaultTilt: -1.3,
    },
    {
      id: "wanderlust",
      index: "02",
      title: "WanderLust",
      subtitle: "Holiday Rentals & Property Listing Platform",
      period: "Jan 2026 - Present",
      typeLabel: "College group project",
      category: "Full-Stack Web",
      accentColor: "#78B7E8",
      previewImage: "/images/projects/wanderlust-listings.jpg",
      previewAlt: "WanderLust listings page showing property cards, category filters, and search bar",
      screenshots: [
        {
          src: "/images/projects/wanderlust-listings.jpg",
          label: "Listings",
          caption: "Main listings grid with category filter bar, search input (location, title, price), tax toggle, and property cards.",
        },
        {
          src: "/images/projects/wanderlust-filter.jpg",
          label: "Category Filter",
          caption: "Filtered view (/listings/filter/Rooms) showing matching results with confirmation flash alert.",
        },
        {
          src: "/images/projects/wanderlust-detail.jpg",
          label: "Listing Detail",
          caption: "Property detail page featuring full-width photo, host label, description, nightly cost, and category.",
        },
      ],
      summary:
        "Live MVC full-stack property listing platform with 20+ category filters, multi-field search, Passport.js session auth, owner authorization, Cloudinary media, Mapbox maps, and reviews.",
      problemStatement:
        "Provides a complete web platform for browsing, publishing, discovering, and reviewing holiday stays with secure session-based accounts, geolocation mapping, and strict owner-only editing controls.",
      architecture:
        "Model-View-Controller (MVC) Express.js server rendering EJS templates (`ejs-mate`), backed by MongoDB Atlas via Mongoose (`Listing`, `Review`, `User` models) and persistent Mongo session storage (`connect-mongo`), with Passport.js Local auth, Joi validation, Multer + Cloudinary image storage, and Mapbox forward geocoding.",
      highlights: [
        "Full listing CRUD (create, browse, view, edit, delete) protected by authentication and `isOwner` authorization middleware.",
        "20+ category filters (Rooms, Iconic Cities, Mountains, Castles, Amazing Pools, Camping, Beach, Lake, Cabins, Countryside, and more) via `/listings/filter/:id`.",
        "Multi-field search (`/listings/search`) matching title, category, country, location, or maximum price, plus star-rating reviews with author-only delete controls.",
        "Cloudinary media uploads with live edit preview thumbnails, Mapbox geocoding for listing coordinates, and Joi server-side schema validation with `connect-flash` alerts.",
      ],
      scopeNote:
        "Live deployment verified on Render (`HTTP 200`). Note: the `/:id/reservelisting` route currently triggers a confirmation flash alert rather than persisting bookings in a separate reservations database table.",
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
      liveUrl: "https://wanderlust-1-lzc6.onrender.com/listings",
      liveTodo: "",
      defaultTilt: 0,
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
      previewImage: "/images/projects/careflow-add-patient.jpg",
      previewAlt: "CareFlow Java Swing hospital operations dashboard showing New Patient Form and confirmation dialog",
      screenshots: [
        {
          src: "/images/projects/careflow-add-patient.jpg",
          label: "Add Patient Form",
          caption: "Java Swing New Patient registration form with navigation controls (Room, Patient Info, Ambulance, Department, Discharge, Search Room) and MySQL confirmation dialog.",
        },
      ],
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
        "Dashboard & analytics modules (`AnalyticsDAO.java`, `DashboardDAO.java`, `MainDashboard.java`, `AnalyticsPanel.java`, `RoomRecommendationPanel.java`) are present inside the repository's `src/hospital/management/system/` folder; the repo README reflects an earlier version.",
      liveTodo: "Desktop app — screenshots available in GitHub repo",
      defaultTilt: 1.4,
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

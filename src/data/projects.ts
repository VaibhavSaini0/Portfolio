export const PROFILE = {
  name: "Vaibhav Saini",
  title: "Full Stack Developer",
  subtitle:
    "Frontend & Backend Engineer building scalable production-grade applications",
  description:
    "Full Stack Developer with hands-on experience building scalable, production-grade web applications through internships and real-world projects. Specialized in Next.js, React.js, TypeScript, Node.js, PostgreSQL, MongoDB, GraphQL, and modern full-stack architectures. Passionate about scalable systems, real-time applications, AI-integrated workflows, backend architecture, performance optimization, and solving complex engineering problems in fast-moving startup environments.",
  location: "Uttar Pradesh, India",
  email: "vaibhavsaini77786@gmail.com",
  phone: "+91-9389996780",
  education: "B.Tech in Computer Science & Engineering (Data Science)",
  university: "Dr. A.P.J. Abdul Kalam Technical University",
  portfolioTagline:
    "Building scalable products, real-time systems, and performance-focused digital experiences.",
  availability:
    "Open to Full Stack, Frontend, Backend, and Software Engineering Opportunities",
  socialLinks: {
    github: "https://github.com/VaibhavSaini0",
    linkedin: "https://linkedin.com/in/vaibhav-saini",
    portfolio: "https://portfolio-production-c269.up.railway.app/",
  },
};

export const EXPERIENCE = [
  {
    company: "TechBuzz Ideas LLP",
    role: "Full Stack Developer Intern",
    duration: "April 2026 - Present",
    description:
      "Worked on scalable production-grade full-stack applications using Next.js, TypeScript, PostgreSQL, and REST APIs while collaborating in agile sprint environments.",
    achievements: [
      "Developed 3+ production-grade full-stack applications serving real client workloads",
      "Reduced API response time by approximately 30% through optimized data pipelines and backend architecture",
      "Improved deployment reliability with CI/CD-aligned workflows and structured debugging practices",
      "Built reusable React component systems with authentication and role-based access control",
    ],
    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "JWT",
      "REST APIs",
    ],
  },
  {
    company: "Explorin",
    role: "Full Stack Developer Intern",
    duration: "July 2025 - August 2025",
    description:
      "Contributed to scalable application workflows, frontend optimization, backend integrations, authentication systems, and SEO-focused improvements.",
    achievements: [
      "Improved API latency and frontend responsiveness through optimized data-fetching strategies",
      "Implemented React Query caching and memoization to reduce unnecessary re-renders",
      "Integrated OAuth authentication and secure role-based route protection",
      "Enhanced application SEO and metadata structure for better search visibility",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "JavaScript",
      "REST APIs",
      "OAuth",
      "React Query",
    ],
  },
];

export const SKILLS = {
  frontend: [
    "React.js",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    "Redux",
    "Zustand",
    "HTML5",
    "CSS3",
    "Radix UI",
    "Shadcn/UI",
  ],
  backend: [
    "Node.js",
    "Express.js",
    "GraphQL",
    "REST APIs",
    "JWT Authentication",
    "OAuth",
    "Prisma ORM",
  ],
  databases: ["PostgreSQL", "MongoDB", "MySQL", "SQLite", "Supabase"],
  cloudAndTools: [
    "AWS S3",
    "Cloudinary",
    "Git",
    "GitHub",
    "Postman",
    "Vercel",
    "Render",
  ],
  concepts: [
    "System Design",
    "Real-time Systems",
    "Scalable Architecture",
    "Performance Optimization",
    "Authentication & Authorization",
    "Responsive UI/UX",
    "Agile Development",
    "CI/CD Basics",
  ],
};

export const ACHIEVEMENTS = [
  "Solved 600+ DSA problems across LeetCode, GeeksforGeeks, and HackerRank",
  "Built and deployed 4+ production-grade full-stack applications",
  "Worked on real-time systems with GraphQL subscriptions and WebSocket synchronization",
  "Implemented scalable authentication and authorization architectures",
  "Optimized API and dashboard performance across multiple production projects",
  "Hands-on experience with AI-assisted development workflows and scalable engineering systems",
];

export const PROJECTS = [
  {
    id: "task-management",
    icon: "📋",
    gradient: ["#ec4899", "#8b5cf6"],
    name: "Team Task Management System",
    tagline:
      "Scalable collaborative workflow platform with role-based architecture",
    role: "Full Stack Developer",
    duration: "4 weeks",
    status: "Production",
    shortDesc:
      "Production-grade collaborative task management platform enabling admins to create projects, assign tasks, track productivity, and manage workflows through centralized dashboards.",
    fullDesc:
      "A scalable task management platform designed for collaborative team environments where admins can create projects, assign tasks, monitor team productivity, and manage workflows efficiently. The system includes JWT-based authentication, role-based access control, dynamic task pipelines, analytics dashboards, and responsive real-time user experiences optimized for production usage.",
    problem:
      "Teams often struggle with fragmented workflows, poor visibility into project progress, and inefficient task delegation systems that reduce collaboration and productivity.",
    solution:
      "Built a scalable full-stack workflow platform using Next.js and MongoDB where admins can manage projects and assign tasks while members update progress through interactive dashboards. Implemented role-based access control, analytics, and centralized workflow visibility to improve operational efficiency.",
    architecture: [
      "Next.js API Routes power secure REST APIs with structured error handling and middleware validation",
      "MongoDB stores users, projects, task relationships, and workflow metadata efficiently",
      "JWT-based authentication secures protected routes and session validation",
      "Role-based access control separates Admin and Member workflows securely",
      "Tailwind CSS ensures a responsive, modern, and mobile-friendly UI architecture",
    ],
    challenges: [
      {
        problem: "Preventing orphaned tasks when deleting projects",
        solution:
          "Implemented backend relationship validation to block project deletion when dependent tasks exist",
      },
      {
        problem: "Managing dashboard state across multiple project views",
        solution:
          "Used optimized React state management and route-aware filtering to maintain workspace continuity",
      },
    ],
    metrics: [
      { label: "User Roles", value: "2", color: "#8b5cf6" },
      { label: "Dashboard Analytics", value: "Live", color: "#ec4899" },
      { label: "Auth Mechanism", value: "JWT", color: "#10b981" },
      { label: "Responsive", value: "100%", color: "#06b6d4" },
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "MongoDB",
      "Mongoose",
      "JWT",
      "bcryptjs",
    ],
    techByCategory: {
      Frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      Backend: ["Next.js API Routes", "REST APIs"],
      Database: ["MongoDB", "Mongoose"],
      "Auth & Security": ["JWT", "bcryptjs"],
    },
    learnings: [
      "Role-based systems significantly improve collaborative workflow management",
      "Dashboard analytics provide actionable visibility into team productivity",
      "Well-structured NoSQL modeling prevents data inconsistencies at scale",
    ],
    github: "https://github.com/VaibhavSaini0/Team-Task-Management-System",
    live: "https://team-task-management-system-production-d1c5.up.railway.app/",
  },
  {
    id: "pdf-viewer",
    icon: "📄",
    gradient: ["#8b5cf6", "#06b6d4"],
    name: "PDF Viewer Application",
    tagline: "Secure enterprise-grade document sharing and access management",
    role: "Solo Developer",
    duration: "6 weeks",
    status: "Production",
    shortDesc:
      "Security-focused document management platform with protected AWS S3 storage, ownership-based access control, and multi-layer secure sharing architecture.",
    fullDesc:
      "A production-grade secure document management platform engineered for enterprise-level file sharing and access control. The application eliminates direct file exposure by routing all document access through authenticated backend services while supporting public, password-protected, and one-time-use secure sharing systems.",
    problem:
      "Traditional document sharing systems expose direct storage URLs, creating security risks and unauthorized redistribution of sensitive files.",
    solution:
      "Developed a layered secure-access architecture where every document request is validated through authenticated server-side authorization before file streaming. Added multiple protected sharing tiers and encrypted access workflows.",
    architecture: [
      "GraphQL API layer handles document operations with strict ownership validation",
      "AWS S3 securely stores files without exposing direct object URLs to clients",
      "Supabase Postgres manages share tokens, permissions, and expiry metadata",
      "Clerk authentication secures every user request before document evaluation",
      "bcrypt-based password protection secures private share links",
      "Lazy loading and async rendering improved large document loading performance",
    ],
    challenges: [
      {
        problem:
          "Preventing one-time share links from being reused during concurrent requests",
        solution:
          "Implemented atomic database transactions that invalidate tokens before streaming starts",
      },
      {
        problem: "Large PDF files slowing down rendering performance",
        solution:
          "Integrated lazy page rendering and chunk-based loading to reduce initial render delays",
      },
      {
        problem: "Distributed access-control logic across multiple handlers",
        solution:
          "Centralized permission middleware for consistent security enforcement across all endpoints",
      },
    ],
    metrics: [
      { label: "Load Time Reduction", value: "40%", color: "#8b5cf6" },
      { label: "Access Tiers Supported", value: "3", color: "#06b6d4" },
      { label: "Unauthorized Access Events", value: "0", color: "#10b981" },
      { label: "Share Events Protected", value: "100%", color: "#ec4899" },
    ],
    tech: [
      "Next.js 14",
      "TypeScript",
      "GraphQL",
      "Supabase",
      "Clerk",
      "AWS S3",
      "bcrypt",
      "Tailwind CSS",
    ],
    techByCategory: {
      Frontend: ["Next.js 14", "TypeScript", "Tailwind CSS"],
      "API Layer": ["GraphQL", "Apollo Server"],
      "Auth & Security": ["Clerk", "bcrypt", "JWT"],
      Storage: ["AWS S3", "Supabase Storage"],
      Database: ["Supabase Postgres"],
    },
    learnings: [
      "Secure proxy-based file delivery is essential for protected document systems",
      "Atomic transactions are critical for security-sensitive workflows",
      "Scalable GraphQL schema design directly improves query performance",
    ],
    github: "https://github.com/VaibhavSaini0/Pdf-Viewer",
    live: "https://pdf-viewer-ivory.vercel.app/",
  },
  {
    id: "auctionary",
    icon: "🔨",
    gradient: ["#06b6d4", "#ec4899"],
    name: "Auctionary",
    tagline:
      "High-concurrency real-time auction platform with transactional bid integrity",
    role: "Solo Developer",
    duration: "5 weeks",
    status: "Production",
    shortDesc:
      "Real-time auction platform supporting concurrent bidding with GraphQL subscriptions, transactional bid handling, and sub-100ms live state synchronization.",
    fullDesc:
      "A production-grade real-time auction engine designed to handle high-frequency concurrent bidding scenarios without race conditions or inconsistent auction states. The system ensures transactional bid integrity using database-level locking while broadcasting authoritative auction updates through GraphQL subscriptions and WebSocket-based synchronization.",
    problem:
      "Concurrent bidding systems often suffer from race conditions, stale state synchronization, and inconsistent winner resolution when multiple users place bids simultaneously.",
    solution:
      "Implemented transactional bid processing with row-level locking and authoritative real-time state synchronization. Every bid is validated and committed atomically before being broadcast to connected clients.",
    architecture: [
      "WebSocket-based communication delivers sub-100ms live bid synchronization",
      "GraphQL subscriptions broadcast authoritative post-transaction auction state",
      "Prisma ORM transactions with row-level locking prevent concurrent bid corruption",
      "Optimized composite indexing accelerates auction winner and bid-history queries",
      "Cloudinary CDN handles optimized media delivery and compression",
      "Supabase Realtime powers auxiliary live engagement features",
    ],
    challenges: [
      {
        problem:
          "Handling simultaneous bid submissions without duplicate winners",
        solution:
          "Implemented transactional database locking using SELECT FOR UPDATE to serialize bid execution safely",
      },
      {
        problem:
          "Client-side state desynchronization during rapid bidding activity",
        solution:
          "Enforced server-authoritative synchronization through GraphQL subscription broadcasts",
      },
      {
        problem: "Maintaining low-latency updates under concurrent load",
        solution:
          "Optimized WebSocket event pipelines and reduced unnecessary payload synchronization",
      },
    ],
    metrics: [
      { label: "State Sync Latency", value: "<100ms", color: "#06b6d4" },
      { label: "Concurrent Bidders", value: "50+", color: "#8b5cf6" },
      { label: "Race Conditions", value: "Zero", color: "#10b981" },
      { label: "Bid Integrity", value: "100%", color: "#ec4899" },
    ],
    tech: [
      "Next.js 14",
      "TypeScript",
      "Supabase",
      "Prisma ORM",
      "GraphQL",
      "WebSocket",
      "Cloudinary",
      "Tailwind CSS",
    ],
    techByCategory: {
      Frontend: ["Next.js 14", "TypeScript", "Tailwind CSS"],
      "Real-time": ["GraphQL Subscriptions", "WebSocket", "Supabase Realtime"],
      Database: ["Supabase Postgres", "Prisma ORM"],
      Media: ["Cloudinary CDN"],
    },
    learnings: [
      "Transactional consistency is critical in real-time financial-style systems",
      "Authoritative server synchronization prevents frontend state corruption",
      "Database locking strategies are essential for high-concurrency workflows",
    ],
    github:
      "https://github.com/VaibhavSaini0/Auctionary",
    live: "https://auctionary-alpha.vercel.app/",
  },
  {
    id: "jobzz",
    icon: "💼",
    gradient: ["#10b981", "#8b5cf6"],
    name: "Jobzz",
    tagline:
      "Scalable recruitment workflow platform with multi-role architecture",
    role: "Solo Developer",
    duration: "7 weeks",
    status: "Production",
    shortDesc:
      "Production recruitment platform supporting applicants, employers, and admins with real-time application tracking and optimized dashboard performance.",
    fullDesc:
      "A scalable recruitment management platform engineered to handle the complete hiring lifecycle through structured role-based workflows. The system supports applicants, employers, and administrators with optimized dashboards, live application tracking, state-based hiring pipelines, and performance-focused query architectures.",
    problem:
      "Recruitment platforms often become difficult to scale because different user roles require entirely different views, permissions, and query structures over the same dataset.",
    solution:
      "Designed a role-based recruitment system with optimized database queries, real-time synchronization, and server-side rendering to ensure fast dashboard performance and seamless workflow visibility.",
    architecture: [
      "Structured job lifecycle modeled through explicit state-machine architecture",
      "GraphQL subscriptions synchronize live application state across dashboards",
      "Composite database indexing optimizes high-frequency query operations",
      "Server-side rendering eliminates first-load dashboard delays",
      "Prisma ORM query optimization improves data-fetching efficiency",
      "Radix UI components ensure accessible and scalable frontend architecture",
    ],
    challenges: [
      {
        problem:
          "High dashboard latency when jobs accumulated large applicant counts",
        solution:
          "Implemented query pruning and optimized indexing strategies for high-frequency filters",
      },
      {
        problem:
          "Real-time application state inconsistencies between user roles",
        solution:
          "Added post-commit subscription broadcasts for synchronized state updates",
      },
      {
        problem:
          "Enforcing secure role-based access across nested API resolvers",
        solution:
          "Centralized permission middleware validates role access before query execution",
      },
    ],
    metrics: [
      { label: "Dashboard Improvement", value: "35%", color: "#10b981" },
      { label: "Job States Modeled", value: "10+", color: "#8b5cf6" },
      { label: "User Roles", value: "3", color: "#06b6d4" },
      { label: "Real-time Sessions", value: "Live", color: "#f59e0b" },
    ],
    tech: [
      "Next.js 14",
      "TypeScript",
      "Prisma ORM",
      "GraphQL",
      "Radix UI",
      "Tailwind CSS",
      "Supabase",
    ],
    techByCategory: {
      Frontend: ["Next.js 14", "TypeScript", "Tailwind CSS", "Radix UI"],
      "API Layer": ["GraphQL", "Apollo"],
      Database: ["Supabase Postgres", "Prisma ORM"],
      "Real-time": ["GraphQL Subscriptions"],
    },
    learnings: [
      "State-machine architecture simplifies complex workflow management",
      "Role-based data access should always be enforced at backend level",
      "SSR improves perceived performance for dashboard-heavy applications",
    ],
    github:
      "https://github.com/VaibhavSaini0/jobzz",
    live: "https://jobzz-vaibhav-1529s-projects.vercel.app/",
  },
  {
    id: "sql-sandbox",
    icon: "🧪",
    gradient: ["#f59e0b", "#ef4444"],
    name: "SQL Sandbox",
    tagline:
      "Secure multi-user SQL execution engine with isolated environments",
    role: "Solo Developer",
    duration: "4 weeks",
    status: "Production",
    shortDesc:
      "Multi-user SQL execution platform with isolated PostgreSQL schemas, verdict classification engine, and secure session-based query environments.",
    fullDesc:
      "A production-style SQL execution and evaluation platform designed for competitive programming and database-learning environments. The platform dynamically provisions isolated PostgreSQL schemas per session, ensuring secure execution without cross-user data contamination while supporting automated query evaluation and verdict classification.",
    problem:
      "Traditional shared SQL execution environments create serious security and data-isolation risks where one user can accidentally or maliciously affect another user's data.",
    solution:
      "Implemented dynamic schema-level isolation where every user session receives an isolated PostgreSQL schema with automated cleanup and protected execution pipelines.",
    architecture: [
      "Dynamic PostgreSQL schema provisioning isolates every user session securely",
      "Normalized result-comparison engine powers deterministic verdict evaluation",
      "Express.js execution service runs queries in isolated database connections",
      "MongoDB stores execution history, analytics, and submission metadata",
      "Debounced draft synchronization preserves editor state automatically",
      "TTL cleanup jobs automatically remove expired schemas and stale sessions",
    ],
    challenges: [
      {
        problem:
          "Cleaning abandoned database schemas after unexpected browser exits",
        solution:
          "Implemented TTL-based cleanup services that automatically remove stale schemas",
      },
      {
        problem: "Result inconsistency caused by unordered query outputs",
        solution: "Normalized and sorted result sets before verdict comparison",
      },
      {
        problem: "Long-running queries blocking execution pipelines",
        solution:
          "Applied PostgreSQL statement timeout restrictions for controlled query execution",
      },
    ],
    metrics: [
      { label: "Concurrent Users", value: "20+", color: "#f59e0b" },
      { label: "Verdict Types", value: "5", color: "#ef4444" },
      { label: "Session Recovery Rate", value: "100%", color: "#10b981" },
      { label: "Cross-session Leaks", value: "Zero", color: "#8b5cf6" },
    ],
    tech: [
      "React.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "MongoDB",
      "Clerk",
      "Tailwind CSS",
    ],
    techByCategory: {
      Frontend: ["React.js", "TypeScript", "Tailwind CSS"],
      Backend: ["Node.js", "Express.js"],
      Database: ["PostgreSQL (execution)", "MongoDB (storage)"],
      Auth: ["Clerk"],
      Infra: ["Dynamic Schema Provisioning", "TTL Cleanup Jobs"],
    },
    learnings: [
      "Schema-level isolation provides an ideal balance between security and performance",
      "Deterministic result normalization improves evaluation consistency",
      "Automatic persistence patterns significantly enhance user experience",
    ],
    github:
      "https://github.com/VaibhavSaini0/SQL-Sandbox",
    live: "https://sql-sandbox-plum.vercel.app/",
  },
];

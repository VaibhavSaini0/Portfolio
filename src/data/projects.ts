export const PROJECTS = [
  {
    id: "task-management",
    icon: "📋",
    gradient: ["#ec4899", "#8b5cf6"],
    name: "Team Task Management System",
    tagline: "Collaborative task platform with role-based access",
    role: "Full Stack Developer",
    duration: "4 weeks",
    status: "Production",
    shortDesc: "A full-stack collaborative task management platform enabling admins to create projects, assign tasks, and monitor workflow progress from a centralized dashboard.",
    fullDesc: "A collaborative task management system where admins can manage projects, assign tasks to members, and monitor workflow progress. Includes JWT authentication, role-based access control, dynamic task cards, status filtering, and dashboard analytics.",
    problem: "Teams lack a centralized platform to manage projects, delegate tasks, and track workflow progress transparently without over-complicating the user experience.",
    solution: "Developed a Next.js platform with role-based access control where admins create projects and assign tasks, while members update their progress. Real-time dashboard analytics provide a birds-eye view of team productivity.",
    architecture: [
      "Next.js API Routes power the REST APIs with robust error handling",
      "MongoDB stores users, projects, and task relationships",
      "JWT Token Based Authentication secures protected routes",
      "Role Based Access Control separates Admin and Member functionalities",
      "Tailwind CSS ensures a fully responsive and clean UI"
    ],
    challenges: [
      { problem: "Ensuring tasks are not orphaned when projects are deleted", solution: "Implemented deletion prevention logic on the backend to block project deletion if linked tasks exist" },
      { problem: "State management across dashboard views", solution: "Utilized React state and Next.js routing to maintain active project workspaces and task filters" }
    ],
    metrics: [
      { label: "User Roles", value: "2", color: "#8b5cf6" },
      { label: "Dashboard Analytics", value: "Live", color: "#ec4899" },
      { label: "Auth Mechanism", value: "JWT", color: "#10b981" },
      { label: "Responsive", value: "100%", color: "#06b6d4" }
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "MongoDB", "Mongoose", "JWT", "bcryptjs"],
    techByCategory: {
      "Frontend": ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      "Backend": ["Next.js API Routes", "REST APIs"],
      "Database": ["MongoDB", "Mongoose"],
      "Auth & Security": ["JWT", "bcryptjs"]
    },
    learnings: [
      "Role-based access control is essential for collaborative environments",
      "Centralized dashboard analytics greatly improve team workflow visibility",
      "Robust relational modeling in NoSQL (MongoDB) prevents orphaned documents"
    ],
    github: "https://github.com/vaibhav-saini/team-task-management-system",
    live: "https://team-task-management-system-production-d1c5.up.railway.app/"
  },
  {
    id: "pdf-viewer",
    icon: "📄",
    gradient: ["#8b5cf6", "#06b6d4"],
    name: "PDF Viewer Application",
    tagline: "Enterprise-grade secure document sharing at scale",
    role: "Solo Developer",
    duration: "6 weeks",
    status: "Production",
    shortDesc: "Secure document management with ownership-based access control, authenticated AWS S3 uploads, and three-tier link-sharing architecture.",
    fullDesc: "A comprehensive document management platform engineered for security-first document sharing. The system was built to eliminate direct file URL exposure and provide granular access control — from fully public documents to password-protected and cryptographically time-limited one-time-use links.",
    problem: "Traditional file sharing exposes direct object URLs, allowing unauthorized redistribution. Teams needed fine-grained control — some documents public, some behind passwords, some shareable exactly once before self-destructing.",
    solution: "Designed a layered access architecture where S3 URLs are never exposed directly. All file access is proxied through authenticated server endpoints that evaluate ownership, share-link validity, and expiry state before streaming bytes.",
    architecture: [
      "GraphQL API layer handles all document operations with strict ownership guards",
      "AWS S3 stores encrypted payloads — zero direct URL access to clients",
      "Supabase Postgres persists access tiers, share tokens, and expiry metadata",
      "Clerk manages identity — every request is authenticated before document evaluation",
      "bcrypt hashes protect password-gated links — never stored in plaintext",
      "Async processing pipeline + lazy loading for 40% faster document retrieval"
    ],
    challenges: [
      { problem: "One-time-use links being re-used via race conditions", solution: "Atomic DB transaction marks token as consumed before streaming begins — concurrent access to same token is rejected at DB level" },
      { problem: "Large PDF load times causing user drop-off", solution: "Implemented lazy page rendering + async chunk loading, reducing first-paint by 40% on 50MB+ documents" },
      { problem: "Access control logic scattered across components", solution: "Centralized middleware that computes effective permissions before ANY handler runs — 100% coverage guarantee" }
    ],
    metrics: [
      { label: "Load Time Reduction", value: "40%", color: "#8b5cf6" },
      { label: "Access Tiers Supported", value: "3", color: "#06b6d4" },
      { label: "Unauthorized Access Events", value: "0", color: "#10b981" },
      { label: "Share Events Protected", value: "100%", color: "#ec4899" }
    ],
    tech: ["Next.js 14", "TypeScript", "GraphQL", "Supabase", "Clerk", "AWS S3", "bcrypt", "Tailwind CSS"],
    techByCategory: {
      "Frontend": ["Next.js 14", "TypeScript", "Tailwind CSS"],
      "API Layer": ["GraphQL", "Apollo Server"],
      "Auth & Security": ["Clerk", "bcrypt", "JWT"],
      "Storage": ["AWS S3", "Supabase Storage"],
      "Database": ["Supabase Postgres"]
    },
    learnings: [
      "Atomic transactions are non-negotiable for security-critical state mutations",
      "Proxy-based file serving is the correct architecture when access control matters",
      "GraphQL schema design directly impacts query efficiency at scale"
    ],
    github: "https://github.com/vaibhav-saini",
    live: "#"
  },
  {
    id: "auctionary",
    icon: "🔨",
    gradient: ["#06b6d4", "#ec4899"],
    name: "Auctionary",
    tagline: "Real-time auction engine for 50+ concurrent bidders",
    role: "Solo Developer",
    duration: "5 weeks",
    status: "Production",
    shortDesc: "Real-time bidding platform with GraphQL subscriptions, WebSocket state sync under 100ms, and zero race conditions on concurrent bids.",
    fullDesc: "A high-concurrency online auction system where every millisecond matters. Built to handle explosive bid activity — multiple users hitting 'Bid Now' at the exact same timestamp — without data corruption, ghost wins, or stale prices.",
    problem: "Real-time auctions are deceptively complex. When 50 users bid simultaneously, naive implementations cause race conditions: two users 'win' the same auction, bids applied out of order, or stale prices displayed as authoritative.",
    solution: "Transactional bid-handling with database-level row locking ensures only one bid is processed atomically. GraphQL subscriptions broadcast the canonical state to all clients post-commit — never pre-commit.",
    architecture: [
      "WebSocket connections maintained per client for sub-100ms push updates",
      "GraphQL subscriptions broadcast authoritative state post-transaction",
      "Prisma ORM transactions with row-level locking for concurrent bid safety",
      "Composite indexes on auction_id + bid_amount for O(log n) winner queries",
      "Cloudinary handles media with automatic optimization and CDN delivery",
      "Supabase Realtime for auxiliary live features (view counts, watchers)"
    ],
    challenges: [
      { problem: "Race conditions when multiple bids arrive simultaneously", solution: "Database transaction + SELECT FOR UPDATE locks the auction row — subsequent concurrent bids queue and see the committed winning bid" },
      { problem: "Client state divergence during high bid frequency", solution: "Clients subscribe to server-pushed canonical state — never reconcile from local optimistic updates" },
      { problem: "Winner determination in distributed scenario", solution: "Single deterministic Prisma transaction defines winner — idempotent resolution, verified with stress tests at 50 RPS" }
    ],
    metrics: [
      { label: "State Sync Latency", value: "<100ms", color: "#06b6d4" },
      { label: "Concurrent Bidders", value: "50+", color: "#8b5cf6" },
      { label: "Race Conditions", value: "Zero", color: "#10b981" },
      { label: "Bid Integrity", value: "100%", color: "#ec4899" }
    ],
    tech: ["Next.js 14", "TypeScript", "Supabase", "Prisma ORM", "GraphQL", "WebSocket", "Cloudinary", "Tailwind CSS"],
    techByCategory: {
      "Frontend": ["Next.js 14", "TypeScript", "Tailwind CSS"],
      "Real-time": ["GraphQL Subscriptions", "WebSocket", "Supabase Realtime"],
      "Database": ["Supabase Postgres", "Prisma ORM"],
      "Media": ["Cloudinary CDN"]
    },
    learnings: [
      "Optimistic UI updates must never be the source of truth for financial operations",
      "Database-level locking is the only correct solution to auction race conditions",
      "Real-time systems require explicit contracts between server authority and client display"
    ],
    github: "https://github.com/vaibhav-saini",
    live: "#"
  },
  {
    id: "jobzz",
    icon: "💼",
    gradient: ["#10b981", "#8b5cf6"],
    name: "Jobzz",
    tagline: "Multi-role recruitment platform with live job state machine",
    role: "Solo Developer",
    duration: "7 weeks",
    status: "Production",
    shortDesc: "3-role recruitment platform (applicant/employer/admin) with 10+ job states, real-time tracking, and 35% dashboard performance improvement.",
    fullDesc: "A production recruitment platform that models the full hiring lifecycle as a state machine — from job posting to offer acceptance — with live synchronization across all three role types: applicants tracking applications, employers managing pipelines, admins overseeing the platform.",
    problem: "Recruitment platforms handle complex role-based views of the same data. An employer sees 200 applicants; an applicant sees their status; an admin sees everything. Query performance degrades fast without deliberate optimization.",
    solution: "Role-based query routing: each role hits purpose-built Prisma queries with optimal JOIN strategies and composite indexes. Server-side rendering pre-fetches role-specific data, eliminating client-side loading states on first paint.",
    architecture: [
      "Job lifecycle modeled as explicit state machine with 10+ valid states",
      "GraphQL subscriptions keep all role dashboards synchronized in real-time",
      "Composite database indexes on (employer_id, status) and (applicant_id, job_id)",
      "Server-side rendering for initial data — zero loading spinner on first paint",
      "Prisma ORM query tuning reduced p99 dashboard queries by 35%",
      "Radix UI primitives ensure accessible, consistent UI across all role views"
    ],
    challenges: [
      { problem: "Dashboard p99 latency spiking at 200+ applicants per job", solution: "Composite indexing on hot query patterns + Prisma select pruning — only fetch columns the view actually renders" },
      { problem: "Real-time state desync when employer advances application status", solution: "GraphQL subscription triggered post-commit broadcasts to all subscribers of that job's feed" },
      { problem: "Role permission enforcement across deeply nested resolvers", solution: "Context-injected auth middleware validates role on every resolver — impossible to access cross-role data regardless of query shape" }
    ],
    metrics: [
      { label: "Dashboard Improvement", value: "35%", color: "#10b981" },
      { label: "Job States Modeled", value: "10+", color: "#8b5cf6" },
      { label: "User Roles", value: "3", color: "#06b6d4" },
      { label: "Real-time Sessions", value: "Live", color: "#f59e0b" }
    ],
    tech: ["Next.js 14", "TypeScript", "Prisma ORM", "GraphQL", "Radix UI", "Tailwind CSS", "Supabase"],
    techByCategory: {
      "Frontend": ["Next.js 14", "TypeScript", "Tailwind CSS", "Radix UI"],
      "API Layer": ["GraphQL", "Apollo"],
      "Database": ["Supabase Postgres", "Prisma ORM"],
      "Real-time": ["GraphQL Subscriptions"]
    },
    learnings: [
      "State machines reduce bug surface in complex lifecycle features by making invalid transitions impossible",
      "Role-based data access must be enforced at the data layer, not just the UI",
      "SSR + selective hydration delivers better perceived performance than SPA loading patterns"
    ],
    github: "https://github.com/vaibhav-saini",
    live: "#"
  },
  {
    id: "sql-sandbox",
    icon: "🧪",
    gradient: ["#f59e0b", "#ef4444"],
    name: "SQL Sandbox",
    tagline: "Isolated multi-user SQL execution engine with verdict classification",
    role: "Solo Developer",
    duration: "4 weeks",
    status: "Production",
    shortDesc: "Isolated PostgreSQL execution environments per session, supporting 20+ concurrent users with 5-verdict classification and 100% session recovery.",
    fullDesc: "A competitive-programming-style SQL evaluation environment where each user gets a fresh, isolated PostgreSQL schema per session. Users write queries, hit run, and get instant classified verdicts — without ever touching another user's data.",
    problem: "Shared SQL execution environments are a security nightmare. One malicious DROP TABLE CASCADE can wipe other users' data. Traditional sandboxes use full database isolation (too slow to spin up) or shared schemas with filtering (too dangerous).",
    solution: "Dynamic temporary schema provisioning: each session gets a uniquely named schema, isolated by PostgreSQL's schema-level namespace. On session end, schema is dropped. No shared tables, no cross-contamination.",
    architecture: [
      "Per-session dynamic schema generation: CREATE SCHEMA session_{uuid} at login",
      "Normalized result-set comparison engine for accurate verdict classification",
      "5 verdict types: Accepted, Wrong Answer, Runtime Error, Time Limit, Compile Error",
      "MongoDB stores submission history, execution metadata, and user analytics",
      "Debounced draft sync (500ms) preserves work across page refreshes",
      "Express.js execution service runs queries in isolated DB connections with statement_timeout"
    ],
    challenges: [
      { problem: "Schema cleanup on browser close without server notification", solution: "TTL-based cleanup job scans for stale schemas older than session window — cleans up even crashed sessions" },
      { problem: "Users submitting identical queries getting different verdicts due to row-order sensitivity", solution: "Normalize result sets by sorting before comparison — ORDER BY is explicit, not assumed" },
      { problem: "Long-running queries blocking the execution thread", solution: "PostgreSQL statement_timeout set per connection — queries auto-killed at threshold, verdict classified as TLE" }
    ],
    metrics: [
      { label: "Concurrent Users", value: "20+", color: "#f59e0b" },
      { label: "Verdict Types", value: "5", color: "#ef4444" },
      { label: "Session Recovery Rate", value: "100%", color: "#10b981" },
      { label: "Cross-session Leaks", value: "Zero", color: "#8b5cf6" }
    ],
    tech: ["React.js", "TypeScript", "Node.js", "Express.js", "PostgreSQL", "MongoDB", "Clerk", "Tailwind CSS"],
    techByCategory: {
      "Frontend": ["React.js", "TypeScript", "Tailwind CSS"],
      "Backend": ["Node.js", "Express.js"],
      "Database": ["PostgreSQL (execution)", "MongoDB (storage)"],
      "Auth": ["Clerk"],
      "Infra": ["Dynamic Schema Provisioning", "TTL Cleanup Jobs"]
    },
    learnings: [
      "Schema-level isolation is the sweet spot between speed and security for multi-user SQL environments",
      "Result normalization is essential — deterministic comparison requires deterministic inputs",
      "Debounced persistence patterns dramatically improve user experience at zero cost to performance"
    ],
    github: "https://github.com/vaibhav-saini",
    live: "#"
  }
];

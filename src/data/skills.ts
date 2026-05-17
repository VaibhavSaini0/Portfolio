import { Binary, Globe, Server, Database, Package, Shield } from "lucide-react";

export const SKILLS_DATA = {
  Languages: { icon: Binary, items: ["JavaScript (ES6+)", "TypeScript", "Python", "SQL", "C++", "C"], accent: "#8b5cf6" },
  Frontend:  { icon: Globe,  items: ["React.js", "Next.js 14", "Tailwind CSS", "Shadcn/UI", "Radix UI", "Framer Motion"], accent: "#06b6d4" },
  Backend:   { icon: Server, items: ["Node.js", "Express.js", "GraphQL", "Apollo Server", "REST APIs", "WebSockets"], accent: "#10b981" },
  Database:  { icon: Database, items: ["PostgreSQL", "MongoDB", "MySQL", "Supabase", "Prisma ORM", "SQLite"], accent: "#f59e0b" },
  DevOps:    { icon: Package, items: ["Git", "GitHub", "AWS S3", "Cloudinary", "Vercel", "Render", "Postman"], accent: "#ec4899" },
  Auth:      { icon: Shield, items: ["Clerk", "JWT", "OAuth 2.0", "bcrypt", "Role-based Access Control"], accent: "#a78bfa" }
};

export const PROFICIENCY = [
  { skill: "TypeScript / JavaScript", level: 92, note: "Daily driver across all projects" },
  { skill: "React.js / Next.js", level: 90, note: "4 production applications shipped" },
  { skill: "Node.js / Express", level: 85, note: "REST & GraphQL API design" },
  { skill: "PostgreSQL / Prisma", level: 84, note: "Complex queries, indexing, transactions" },
  { skill: "GraphQL / Apollo", level: 82, note: "Subscriptions, mutations, schema design" },
  { skill: "System Design", level: 78, note: "Concurrency, caching, real-time architecture" },
];

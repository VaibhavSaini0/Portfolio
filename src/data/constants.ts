import { Shield, Gauge, Layers, Activity, BookOpen, Target, Rocket, Code2, Trophy, Users, TrendingUp, Sparkles } from "lucide-react";

export const PHILOSOPHY_CARDS = [
  { icon: Shield, title: "Security by Design", desc: "Access control is never bolted on. Every system I build treats authorization as a first-class architectural concern — designed in, not added later.", color: "#8b5cf6" },
  { icon: Gauge, title: "Performance Obsession", desc: "I instrument before I optimize. p99 latency matters. I've reduced API response times by 25–35% by profiling, indexing, and eliminating redundant computations.", color: "#06b6d4" },
  { icon: Layers, title: "Composable Architecture", desc: "Components, resolvers, and services built small and composable. Systems that can evolve without a full rewrite — that's the goal.", color: "#10b981" },
  { icon: Activity, title: "Real-time Native", desc: "I've shipped WebSocket and GraphQL subscription systems in production. Real-time isn't an afterthought — it's a first-class design constraint.", color: "#ec4899" },
  { icon: BookOpen, title: "Documentation Mindset", desc: "Clean code is its own documentation. I name variables like I'll read them at 2AM during an incident. Comments explain *why*, not *what*.", color: "#f59e0b" },
  { icon: Target, title: "User-Centric Metrics", desc: "Every optimization is tied to a user-visible outcome: load time, interaction latency, session recovery. Speed is a feature — not a bonus.", color: "#a78bfa" }
];

export const VALUE_PROPS = [
  { icon: Rocket, title: "Ships to Production", desc: "4 fully deployed applications on Vercel with real users, live data, and sub-200ms API targets. I don't build for demos — I build for production.", stat: "4 Live Apps", color: "#8b5cf6" },
  { icon: Code2, title: "Full Stack Depth", desc: "Frontend finesse to backend architecture — React, Next.js, Node.js, GraphQL, PostgreSQL. I own the entire stack and move fast across it.", stat: "End-to-End", color: "#06b6d4" },
  { icon: Trophy, title: "DSA Foundation", desc: "600+ problems across LeetCode, GFG, HackerRank. Arrays, trees, graphs, DP, and system design fundamentals sharp enough to whiteboard on demand.", stat: "600+ Problems", color: "#10b981" },
  { icon: Users, title: "Team-Ready", desc: "Mentored 5+ junior devs, worked in agile sprints, delivered >95% on-time. I collaborate, communicate, and document like a senior.", stat: "5+ Mentored", color: "#f59e0b" },
  { icon: TrendingUp, title: "Measurable Impact", desc: "Every project ships with performance deltas: 25–40% latency improvements, 35% dashboard speedups, 100% session recovery rates. I measure what I ship.", stat: "Proven Metrics", color: "#ec4899" },
  { icon: Sparkles, title: "Learning Velocity", desc: "From zero to GraphQL subscriptions in production in under a year. I pick up new technologies fast because I understand the underlying patterns.", stat: "Rapid Growth", color: "#a78bfa" }
];

export const DSA_BREAKDOWN = [
  { category: "Arrays & Hashing", solved: 120, total: 130, color: "#8b5cf6" },
  { category: "Dynamic Programming", solved: 95, total: 110, color: "#06b6d4" },
  { category: "Trees & Graphs", solved: 110, total: 125, color: "#10b981" },
  { category: "Sliding Window", solved: 60, total: 65, color: "#f59e0b" },
  { category: "Two Pointers", solved: 55, total: 60, color: "#ec4899" },
  { category: "Binary Search", solved: 50, total: 55, color: "#a78bfa" },
  { category: "Stack & Queue", solved: 70, total: 80, color: "#06b6d4" },
  { category: "System Design", solved: 40, total: 50, color: "#f59e0b" },
];

export const PLATFORMS = [
  { name: "LeetCode", handle: "vaibhav_saini", solved: 280, rating: "~1700", badge: "Knight", color: "#f59e0b" },
  { name: "GeeksforGeeks", handle: "vaibhav_s", solved: 200, rating: "Intermediate", badge: "4★", color: "#10b981" },
  { name: "HackerRank", handle: "vaibhav_saini", solved: 120, rating: "5★ Problem Solving", badge: "Gold", color: "#06b6d4" },
];

export const NAV_LINKS = ["about", "skills", "experience", "projects", "dsa", "contact"];

export const TERM_LINES = [
  { cls: "comment", text: "# ═══ Vaibhav Saini — Full Stack Developer ═══" },
  { cls: "cmd",     text: "$ node --version && npm --version" },
  { cls: "out",     text: "  v20.11.0 / 10.2.4" },
  { cls: "cmd",     text: "$ cat profile.json" },
  { cls: "key",     text: '  { "role": "Full Stack Developer",' },
  { cls: "key",     text: '    "stack": ["Next.js","TypeScript","PostgreSQL"],' },
  { cls: "key",     text: '    "experience": ["TechBuzz","Explorin"],' },
  { cls: "key",     text: '    "dsaSolved": 600, "projects": 4 }' },
  { cls: "cmd",     text: "$ git log --oneline -4" },
  { cls: "num",     text: "  a3f9e12  feat: real-time auction with sub-100ms sync" },
  { cls: "num",     text: "  b7c245a  feat: isolated SQL sandboxes per session" },
  { cls: "num",     text: "  c1e8f09  feat: secure PDF sharing — zero URL exposure" },
  { cls: "num",     text: "  d9a3b21  feat: multi-role recruitment state machine" },
  { cls: "cmd",     text: "$ echo $STATUS" },
  { cls: "str",     text: '  "Open to full-time roles & internships 🚀"' },
];

export const ROTATING = ["Full Stack Engineer", "Next.js Developer", "React Craftsman", "API Architect", "Problem Solver", "Backend Engineer"];

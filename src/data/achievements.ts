import { Trophy, Rocket, Code2, CheckCircle, Users, Zap } from "lucide-react";

export const ACHIEVEMENTS = [
  { id: "dsa", label: "DSA Problems Solved", sub: "LeetCode · GFG · HackerRank", target: 600, suffix: "+", icon: Trophy, color: "#f59e0b" },
  { id: "proj", label: "Production Projects", sub: "Live on Vercel with real users", target: 4, suffix: "", icon: Rocket, color: "#8b5cf6" },
  { id: "loc", label: "Lines of Code", sub: "Across production systems", target: 10, suffix: "K+", icon: Code2, color: "#06b6d4" },
  { id: "sprint", label: "On-Time Sprint Delivery", sub: "Across all agile cycles", target: 95, suffix: "%", icon: CheckCircle, color: "#10b981" },
  { id: "mentor", label: "Developers Mentored", sub: "Debugging & agile workflows", target: 5, suffix: "+", icon: Users, color: "#ec4899" },
  { id: "latency", label: "API Latency Reduced", sub: "Average across modules", target: 30, suffix: "%", icon: Zap, color: "#a78bfa" },
];

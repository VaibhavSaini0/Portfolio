"use client";
import { ArrowRight, MessageSquare } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";
import { Section, SectionLabel, SectionTitle } from "../shared/Section";
import { GlowBorder } from "../shared/GlowBorder";

export function About() {
  useReveal();
  return (
    <Section id="about" alt>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.35fr", gap: "4rem", alignItems: "center" }}>
        <div className="reveal-left">
          <GlowBorder style={{ borderRadius: 16 }}>
            <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 16, padding: "2.5rem", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg,var(--accent),var(--cyan))" }} />
              <div style={{ width: 80, height: 80, borderRadius: "50%", background: "linear-gradient(135deg,#8b5cf6,#06b6d4)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Syne',sans-serif", fontSize: "2rem", fontWeight: 800, color: "#fff", marginBottom: "1.5rem" }}>V</div>
              <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "1.35rem", fontWeight: 700, color: "var(--text)", marginBottom: ".25rem" }}>Vaibhav Saini</div>
              <div style={{ fontFamily: "'Space Mono',monospace", fontSize: ".72rem", color: "var(--accent)", letterSpacing: "1px", marginBottom: "1.5rem" }}>Full Stack Developer</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: ".75rem", marginBottom: "1.5rem" }}>
                {[
                  { l: "Degree", v: "B.Tech CSE" },
                  { l: "Focus", v: "Data Science" },
                  { l: "CGPA", v: "7.5 / 10" },
                  { l: "Grad", v: "Dec 2026" }
                ].map(({ l, v }) => (
                  <div key={l} style={{ background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: 8, padding: ".85rem" }}>
                    <div style={{ fontFamily: "'Space Mono',monospace", fontSize: ".58rem", color: "var(--text3)", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: ".2rem" }}>{l}</div>
                    <div style={{ fontWeight: 600, color: "var(--text)", fontSize: ".85rem" }}>{v}</div>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: ".4rem" }}>
                {["🔥 Open to Work", "📍 Moradabad, UP", "⚡ Full Stack", "🎯 Production-Ready"].map(tag => (
                  <span key={tag} style={{ background: "var(--surface2)", border: "1px solid var(--border)", padding: ".3rem .75rem", borderRadius: 20, fontSize: ".75rem", color: "var(--text2)", fontFamily: "'Space Mono',monospace" }}>{tag}</span>
                ))}
              </div>
            </div>
          </GlowBorder>
        </div>

        <div className="reveal-right">
          <SectionLabel text="about me" />
          <SectionTitle>Crafting digital systems, one commit at a time</SectionTitle>
          <p style={{ color: "var(--text2)", marginBottom: "1rem", lineHeight: 1.85 }}>
            I'm a Full Stack Developer who builds things that work — not just things that look good in demos. My applications are deployed to production, serving real users, handling real concurrency, and meeting real performance targets.
          </p>
          <div style={{ borderLeft: "2px solid var(--accent)", paddingLeft: "1.25rem", margin: "1.5rem 0", fontStyle: "italic", color: "var(--text)", fontSize: "1rem", lineHeight: 1.7 }}>
            "I write code that scales, design systems that breathe, and build products that users actually want to use."
          </div>
          <p style={{ color: "var(--text2)", marginBottom: "1rem", lineHeight: 1.85 }}>
            My foundation is deep: 600+ DSA problems across multiple platforms, strong system design fundamentals, and hands-on experience with everything from isolated SQL execution engines to real-time bidding systems with zero race conditions.
          </p>
          <p style={{ color: "var(--text2)", lineHeight: 1.85 }}>
            I've interned at two startups, contributed to production agile sprints, reduced API latency by up to 40%, and mentored 5+ junior developers. I'm not just building a portfolio — I'm building a career with measurable impact.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: ".75rem", marginTop: "1.75rem" }}>
            <a href="#projects" style={{ background: "var(--accent)", color: "#fff", padding: ".65rem 1.4rem", borderRadius: 7, textDecoration: "none", fontWeight: 600, fontSize: ".85rem", display: "inline-flex", alignItems: "center", gap: ".4rem" }}>
              See My Work <ArrowRight size={13} />
            </a>
            <a href="#contact" style={{ background: "transparent", color: "var(--text)", padding: ".65rem 1.4rem", borderRadius: 7, border: "1px solid var(--border)", textDecoration: "none", fontWeight: 500, fontSize: ".85rem", display: "inline-flex", alignItems: "center", gap: ".4rem" }}>
              Let's Talk <MessageSquare size={13} />
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}

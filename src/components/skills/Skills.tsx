"use client";
import { useReveal } from "@/hooks/useReveal";
import { Section, SectionLabel, SectionTitle } from "../shared/Section";
import { SKILLS_DATA, PROFICIENCY } from "@/data/skills";

export function Skills() {
  useReveal();
  return (
    <Section id="skills">
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(var(--border) 1px,transparent 1px),linear-gradient(90deg,var(--border) 1px,transparent 1px)", backgroundSize: "80px 80px", opacity: .15, pointerEvents: "none" }} />
      <span style={{ position: "absolute", fontFamily: "'Syne',sans-serif", fontSize: "8rem", fontWeight: 900, opacity: .025, left: "2%", bottom: "5%", pointerEvents: "none", userSelect: "none", color: "var(--text)" }}>技術</span>
      <div className="reveal" style={{ textAlign: "center", maxWidth: 580, margin: "0 auto 3.5rem" }}>
        <SectionLabel text="tech stack" />
        <SectionTitle center>Tools of the Trade</SectionTitle>
        <p style={{ color: "var(--text2)", textAlign: "center" }}>Technologies I use to turn ideas into production-grade systems</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "1.25rem", marginBottom: "3rem" }} className="reveal">
        {Object.entries(SKILLS_DATA).map(([cat, { icon: Icon, items, accent }]) => (
          <div key={cat} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: "1.5rem", transition: "all .3s", cursor: "default" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = accent + "55"; e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 20px 40px rgba(0,0,0,.3)`; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}>
            <div style={{ display: "flex", alignItems: "center", gap: ".6rem", marginBottom: "1rem" }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: accent + "20", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon size={16} style={{ color: accent }} />
              </div>
              <span style={{ fontFamily: "'Space Mono',monospace", fontSize: ".68rem", color: accent, letterSpacing: "2px", textTransform: "uppercase" }}>{cat}</span>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: ".4rem" }}>
              {items.map(item => (
                <span key={item} style={{ background: "var(--bg3)", border: "1px solid var(--border)", padding: ".3rem .75rem", borderRadius: 6, fontSize: ".76rem", color: "var(--text2)", fontFamily: "'Space Mono',monospace", transition: "all .2s", cursor: "default" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = accent; e.currentTarget.style.color = accent; e.currentTarget.style.background = accent + "12"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--text2)"; e.currentTarget.style.background = "var(--bg3)"; }}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="reveal" style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 14, padding: "2rem" }}>
        <div style={{ fontFamily: "'Space Mono',monospace", fontSize: ".7rem", color: "var(--accent)", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "1.5rem" }}>// Proficiency Levels</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: "1.25rem" }}>
          {PROFICIENCY.map(({ skill, level, note }) => (
            <div key={skill}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: ".4rem" }}>
                <span style={{ fontSize: ".85rem", fontWeight: 600, color: "var(--text)" }}>{skill}</span>
                <span style={{ fontFamily: "'Space Mono',monospace", fontSize: ".72rem", color: "var(--accent)" }}>{level}%</span>
              </div>
              <div style={{ height: 5, background: "var(--surface3)", borderRadius: 3, overflow: "hidden", marginBottom: ".3rem" }}>
                <div style={{ height: "100%", width: `${level}%`, background: "linear-gradient(90deg,var(--accent),var(--cyan))", borderRadius: 3, transition: "width 1.2s ease" }} />
              </div>
              <div style={{ fontFamily: "'Space Mono',monospace", fontSize: ".62rem", color: "var(--text3)" }}>{note}</div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

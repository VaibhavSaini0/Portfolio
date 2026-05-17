"use client";
import { useReveal } from "@/hooks/useReveal";
import { Section, SectionLabel, SectionTitle } from "../shared/Section";
import { EXPERIENCE_DATA } from "@/data/experience";

export function Experience() {
  useReveal();
  return (
    <Section id="experience" alt>
      <div className="reveal" style={{ marginBottom: "3rem" }}>
        <SectionLabel text="experience" />
        <SectionTitle>Where I've Worked</SectionTitle>
        <p style={{ color: "var(--text2)", maxWidth: 520 }}>Shipped production features, reduced latency, and delivered under real agile constraints</p>
      </div>
      <div style={{ position: "relative", paddingLeft: "1.5rem" }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 1, background: "linear-gradient(180deg,transparent,var(--accent),var(--cyan),transparent)" }} />
        {EXPERIENCE_DATA.map((exp, i) => (
          <div key={exp.company} className="reveal" style={{ position: "relative", marginBottom: "2.5rem", paddingLeft: "2rem", transitionDelay: `${i * .12}s` }}>
            <div style={{ position: "absolute", left: -1.5 * 16 - 6, top: ".35rem", width: 12, height: 12, borderRadius: "50%", background: exp.badgeColor, border: "2px solid var(--bg)", boxShadow: `0 0 16px ${exp.badgeColor}99` }} />
            <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 14, padding: "2rem", transition: "all .3s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = exp.badgeColor + "44"; e.currentTarget.style.boxShadow = `0 12px 40px rgba(0,0,0,.3)`; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.boxShadow = "none"; }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: ".6rem", flexWrap: "wrap", gap: ".5rem" }}>
                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "1.3rem", fontWeight: 700, color: "var(--text)" }}>{exp.company}</div>
                <span style={{ background: exp.badgeColor + "22", border: `1px solid ${exp.badgeColor}44`, color: exp.badgeColor, padding: ".2rem .7rem", borderRadius: 20, fontSize: ".7rem", fontFamily: "'Space Mono',monospace" }}>{exp.badge}</span>
              </div>
              <div style={{ color: "var(--cyan)", fontWeight: 600, marginBottom: ".25rem", fontSize: ".95rem" }}>{exp.role}</div>
              <div style={{ fontFamily: "'Space Mono',monospace", fontSize: ".72rem", color: "var(--text3)", marginBottom: "1rem" }}>📅 {exp.period} · {exp.location}</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: ".4rem", marginBottom: "1.25rem" }}>
                {exp.highlights.map(h => <span key={h} style={{ background: "rgba(139,92,246,.12)", border: "1px solid rgba(139,92,246,.25)", color: "var(--accent2)", padding: ".25rem .7rem", borderRadius: 6, fontSize: ".72rem", fontFamily: "'Space Mono',monospace" }}>✦ {h}</span>)}
              </div>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: ".65rem" }}>
                {exp.points.map((pt, j) => (
                  <li key={j} style={{ color: "var(--text2)", fontSize: ".88rem", paddingLeft: "1.25rem", position: "relative", lineHeight: 1.65 }}>
                    <span style={{ position: "absolute", left: 0, color: "var(--accent)", fontSize: ".7rem" }}>▸</span>
                    {pt}
                  </li>
                ))}
              </ul>
              <div style={{ display: "flex", flexWrap: "wrap", gap: ".4rem", marginTop: "1.25rem" }}>
                {exp.stack.map(s => <span key={s} style={{ background: "var(--bg3)", border: "1px solid var(--border)", padding: ".2rem .6rem", borderRadius: 5, fontSize: ".7rem", fontFamily: "'Space Mono',monospace", color: "var(--text3)" }}>{s}</span>)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

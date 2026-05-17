"use client";
import { useReveal } from "@/hooks/useReveal";
import { Section, SectionLabel, SectionTitle } from "../shared/Section";
import { VALUE_PROPS } from "@/data/constants";

export function ValueProp() {
  useReveal();
  return (
    <Section id="value">
      <div className="reveal" style={{ textAlign: "center", maxWidth: 580, margin: "0 auto 3.5rem" }}>
        <SectionLabel text="why hire me" />
        <SectionTitle center>What I Bring to Your Team</SectionTitle>
        <p style={{ color: "var(--text2)", textAlign: "center" }}>Concrete reasons — backed by shipped code, measured metrics, and real production experience</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "1.25rem" }}>
        {VALUE_PROPS.map((vp, i) => (
          <div key={vp.title} className="reveal" style={{ transitionDelay: `${i * .08}s` }}>
            <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 14, padding: "1.75rem", height: "100%", position: "relative", overflow: "hidden", transition: "all .3s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = vp.color + "44"; e.currentTarget.style.transform = "translateY(-4px)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.transform = "none"; }}>
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: vp.color }} />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
                <div style={{ width: 44, height: 44, borderRadius: 10, background: vp.color + "18", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <vp.icon size={20} style={{ color: vp.color }} />
                </div>
                <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: ".95rem", color: vp.color }}>{vp.stat}</span>
              </div>
              <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: "1.05rem", color: "var(--text)", marginBottom: ".65rem" }}>{vp.title}</div>
              <p style={{ color: "var(--text2)", fontSize: ".87rem", lineHeight: 1.75 }}>{vp.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

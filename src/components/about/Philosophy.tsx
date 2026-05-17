"use client";
import { useReveal } from "@/hooks/useReveal";
import { Section, SectionLabel, SectionTitle } from "../shared/Section";
import { PHILOSOPHY_CARDS } from "@/data/constants";

export function Philosophy() {
  useReveal();
  return (
    <Section id="philosophy">
      <div className="reveal" style={{ textAlign: "center", maxWidth: 580, margin: "0 auto 3.5rem" }}>
        <SectionLabel text="how I think" />
        <SectionTitle center>Developer Philosophy</SectionTitle>
        <p style={{ color: "var(--text2)", textAlign: "center" }}>The principles that guide every architectural decision, code review, and pull request</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "1.25rem" }}>
        {PHILOSOPHY_CARDS.map((card, i) => (
          <div key={card.title} className="reveal" style={{ transitionDelay: `${i * .08}s` }}>
            <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 14, padding: "1.75rem", height: "100%", transition: "all .3s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = card.color + "44"; e.currentTarget.style.transform = "translateY(-4px)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.transform = "none"; }}>
              <div style={{ width: 46, height: 46, borderRadius: 12, background: card.color + "18", border: `1px solid ${card.color}30`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.25rem" }}>
                <card.icon size={20} style={{ color: card.color }} />
              </div>
              <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: "1.05rem", color: "var(--text)", marginBottom: ".6rem" }}>{card.title}</div>
              <p style={{ color: "var(--text2)", fontSize: ".87rem", lineHeight: 1.75 }}>{card.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

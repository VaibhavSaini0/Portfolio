"use client";
import { useReveal } from "@/hooks/useReveal";
import { Section, SectionLabel, SectionTitle } from "../shared/Section";
import { DSA_BREAKDOWN, PLATFORMS } from "@/data/constants";

export function DSASection() {
  useReveal();
  return (
    <Section id="dsa" alt>
      <div className="reveal" style={{ marginBottom: "3rem" }}>
        <SectionLabel text="problem solving" />
        <SectionTitle>600+ Problems. Sharp Foundations.</SectionTitle>
        <p style={{ color: "var(--text2)", maxWidth: 560 }}>Consistent problem solving across platforms — arrays to graphs, sliding window to dynamic programming</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: "2.5rem", alignItems: "start" }}>
        <div className="reveal-left">
          <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 14, padding: "2rem" }}>
            <div style={{ fontFamily: "'Space Mono',monospace", fontSize: ".68rem", color: "var(--accent)", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "1.5rem" }}>// Category Breakdown</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
              {DSA_BREAKDOWN.map(({ category, solved, total, color }) => (
                <div key={category}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: ".4rem" }}>
                    <span style={{ fontSize: ".85rem", color: "var(--text)", fontWeight: 500 }}>{category}</span>
                    <span style={{ fontFamily: "'Space Mono',monospace", fontSize: ".72rem", color: color }}>{solved}/{total}</span>
                  </div>
                  <div style={{ height: 6, background: "var(--surface3)", borderRadius: 4, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${(solved / total) * 100}%`, background: color, borderRadius: 4, transition: "width 1s ease" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="reveal-right" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {PLATFORMS.map(({ name, handle, solved, rating, badge, color }) => (
            <div key={name} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: "1.5rem", transition: "all .3s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = color + "44"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: ".75rem" }}>
                <div>
                  <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, color: "var(--text)", fontSize: "1rem" }}>{name}</div>
                  <div style={{ fontFamily: "'Space Mono',monospace", fontSize: ".65rem", color: "var(--text3)" }}>@{handle}</div>
                </div>
                <span style={{ background: color + "22", border: `1px solid ${color}44`, color, padding: ".2rem .6rem", borderRadius: 6, fontSize: ".68rem", fontFamily: "'Space Mono',monospace" }}>{badge}</span>
              </div>
              <div style={{ display: "flex", gap: "1.5rem" }}>
                <div>
                  <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "1.4rem", color }}>{solved}</div>
                  <div style={{ fontFamily: "'Space Mono',monospace", fontSize: ".6rem", color: "var(--text3)" }}>Problems</div>
                </div>
                <div>
                  <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: "1rem", color: "var(--text)" }}>{rating}</div>
                  <div style={{ fontFamily: "'Space Mono',monospace", fontSize: ".6rem", color: "var(--text3)" }}>Rating/Level</div>
                </div>
              </div>
            </div>
          ))}
          <div style={{ background: "linear-gradient(135deg,rgba(139,92,246,.1),rgba(6,182,212,.07))", border: "1px solid var(--border2)", borderRadius: 12, padding: "1.5rem", textAlign: "center" }}>
            <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "2.5rem", background: "linear-gradient(135deg,var(--accent),var(--cyan))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>600+</div>
            <div style={{ color: "var(--text2)", fontSize: ".9rem" }}>Total Problems Solved</div>
            <div style={{ fontFamily: "'Space Mono',monospace", fontSize: ".68rem", color: "var(--text3)", marginTop: ".4rem" }}>Arrays · DP · Graphs · Trees · System Design</div>
          </div>
        </div>
      </div>
    </Section>
  );
}

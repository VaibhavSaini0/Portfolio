"use client";
import { useState } from "react";
import { ExternalLink, ChevronRight } from "lucide-react";
import { GithubIcon } from "../shared/Icons";

export function ProjectCard({ project, onOpen }: { project: any, onOpen: (p: any) => void }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div style={{
      background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 16,
      overflow: "hidden", transition: "all .3s", cursor: "pointer",
      transform: hovered ? "translateY(-6px)" : "none",
      boxShadow: hovered ? "var(--card-glow)" : "none",
      borderColor: hovered ? "var(--border2)" : "var(--border)",
      display: "flex", flexDirection: "column", height: "100%"
    }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onOpen(project)}>
      <div style={{ height: 5, flexShrink: 0, background: `linear-gradient(90deg,${project.gradient[0]},${project.gradient[1]})` }} />
      <div style={{ padding: "1.75rem", display: "flex", flexDirection: "column", flexGrow: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
          <div style={{ width: 46, height: 46, borderRadius: 12, background: `linear-gradient(135deg,${project.gradient[0]},${project.gradient[1]})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.3rem", flexShrink: 0 }}>{project.icon}</div>
          <div style={{ display: "flex", gap: ".4rem" }}>
            {[{ icon: GithubIcon, href: project.github }, { icon: ExternalLink, href: project.live }].map(({ icon: Icon, href }, i) => (
              <a key={i} href={href} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()} style={{
                width: 32, height: 32, borderRadius: 8, background: "var(--surface2)", border: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text3)", textDecoration: "none", transition: "all .2s"
              }}><Icon size={13} /></a>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: ".5rem", marginBottom: ".4rem" }}>
          <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "1.15rem", fontWeight: 700, color: "var(--text)" }}>{project.name}</div>
          <span style={{ background: "#10b98122", border: "1px solid #10b98144", color: "#10b981", padding: ".1rem .5rem", borderRadius: 4, fontSize: ".63rem", fontFamily: "'Space Mono',monospace", flexShrink: 0 }}>{project.status}</span>
        </div>
        <div style={{ fontFamily: "'Space Mono',monospace", fontSize: ".68rem", color: project.gradient[0], marginBottom: ".85rem", letterSpacing: ".5px" }}>{project.tagline}</div>
        <p style={{ color: "var(--text2)", fontSize: ".86rem", lineHeight: 1.7, marginBottom: "1.25rem", flexGrow: 1 }}>{project.shortDesc}</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: ".5rem", marginBottom: "1.25rem" }}>
          {project.metrics.slice(0, 2).map((m: any) => (
            <div key={m.label} style={{ background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: 8, padding: ".75rem", textAlign: "center" }}>
              <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "1.1rem", color: m.color }}>{m.value}</div>
              <div style={{ fontFamily: "'Space Mono',monospace", fontSize: ".6rem", color: "var(--text3)", marginTop: ".15rem" }}>{m.label}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: ".35rem", marginBottom: "1.25rem" }}>
          {project.tech.slice(0, 5).map((t: string) => <span key={t} style={{ background: "var(--bg3)", border: "1px solid var(--border)", padding: ".2rem .6rem", borderRadius: 5, fontSize: ".68rem", fontFamily: "'Space Mono',monospace", color: "var(--text3)" }}>{t}</span>)}
          {project.tech.length > 5 && <span style={{ background: "var(--surface2)", border: "1px solid var(--border)", padding: ".2rem .6rem", borderRadius: 5, fontSize: ".68rem", fontFamily: "'Space Mono',monospace", color: "var(--text3)" }}>+{project.tech.length - 5}</span>}
        </div>
        <button style={{ marginTop: "auto", width: "100%", background: `linear-gradient(135deg,${project.gradient[0]}22,${project.gradient[1]}22)`, border: `1px solid ${project.gradient[0]}44`, color: project.gradient[0], padding: ".6rem", borderRadius: 8, cursor: "pointer", fontFamily: "'Space Mono',monospace", fontSize: ".72rem", letterSpacing: "1px", display: "flex", alignItems: "center", justifyContent: "center", gap: ".4rem", transition: "all .2s" }}>
          VIEW FULL BREAKDOWN <ChevronRight size={12} />
        </button>
      </div>
    </div>
  );
}

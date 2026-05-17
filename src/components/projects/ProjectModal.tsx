"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X, ExternalLink, CheckCircle } from "lucide-react";
import { GithubIcon } from "../shared/Icons";

export function ProjectModal({ project, onClose }: { project: any, onClose: () => void }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    document.body.style.overflow = "hidden";
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", esc);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", esc); };
  }, [onClose]);

  if (!mounted || !project) return null;
  const [g0, g1] = project.gradient;

  return createPortal(
    <div style={{ position: "fixed", inset: 0, zIndex: 999999, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", padding: "1rem" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.85)", backdropFilter: "blur(8px)" }} onClick={onClose} />
      <div style={{
        position: "relative", zIndex: 1, width: "100%", maxWidth: 900, height: "auto", maxHeight: "90vh",
        background: "var(--bg)", border: "1px solid var(--border)", borderRadius: 16,
        overflowY: "auto", animation: "fadeIn .35s ease", margin: "auto"
      }}>
        {/* Header Banner */}
        <div style={{ background: `linear-gradient(135deg,${g0}22,${g1}15)`, borderBottom: `1px solid ${g0}33`, padding: "2rem 2.5rem 1.75rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.5rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <div style={{ width: 56, height: 56, borderRadius: 14, background: `linear-gradient(135deg,${g0},${g1})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.6rem" }}>{project.icon}</div>
              <div>
                <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: "1.6rem", fontWeight: 800, color: "var(--text)", marginBottom: ".2rem" }}>{project.name}</h2>
                <div style={{ fontFamily: "'Space Mono',monospace", fontSize: ".7rem", color: g0, letterSpacing: ".5px" }}>{project.tagline}</div>
              </div>
            </div>
            <button onClick={onClose} style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--text2)", width: 36, height: 36, borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><X size={15} /></button>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: ".6rem" }}>
            {[
              { label: "Role", val: project.role },
              { label: "Duration", val: project.duration },
              { label: "Status", val: project.status }
            ].map(({ label, val }) => (
              <div key={label} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 8, padding: ".4rem .9rem" }}>
                <span style={{ fontFamily: "'Space Mono',monospace", fontSize: ".6rem", color: "var(--text3)", textTransform: "uppercase", letterSpacing: "1.5px" }}>{label}: </span>
                <span style={{ fontFamily: "'Space Mono',monospace", fontSize: ".6rem", color: "var(--text)" }}>{val}</span>
              </div>
            ))}
            <a href={project.github} target="_blank" rel="noreferrer" style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 8, padding: ".4rem .9rem", textDecoration: "none", display: "flex", alignItems: "center", gap: ".4rem" }}>
              <GithubIcon size={12} style={{ color: "var(--text3)" }} />
              <span style={{ fontFamily: "'Space Mono',monospace", fontSize: ".6rem", color: "var(--text3)" }}>GitHub</span>
            </a>
            <a href={project.live} target="_blank" rel="noreferrer" style={{ background: g0 + "22", border: `1px solid ${g0}44`, borderRadius: 8, padding: ".4rem .9rem", textDecoration: "none", display: "flex", alignItems: "center", gap: ".4rem" }}>
              <ExternalLink size={12} style={{ color: g0 }} />
              <span style={{ fontFamily: "'Space Mono',monospace", fontSize: ".6rem", color: g0 }}>Live Demo</span>
            </a>
          </div>
        </div>

        <div style={{ padding: "2rem 2.5rem" }}>
          {/* Metrics */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: ".75rem", marginBottom: "2rem" }}>
            {project.metrics.map((m: any) => (
              <div key={m.label} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 10, padding: "1.1rem", textAlign: "center" }}>
                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "1.4rem", fontWeight: 800, color: m.color, lineHeight: 1 }}>{m.value}</div>
                <div style={{ fontFamily: "'Space Mono',monospace", fontSize: ".6rem", color: "var(--text3)", marginTop: ".35rem", lineHeight: 1.4 }}>{m.label}</div>
              </div>
            ))}
          </div>

          {/* Problem + Solution */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem", marginBottom: "2rem" }}>
            <div style={{ background: "rgba(239,68,68,.06)", border: "1px solid rgba(239,68,68,.2)", borderRadius: 12, padding: "1.5rem" }}>
              <div style={{ fontFamily: "'Space Mono',monospace", fontSize: ".65rem", color: "#ef4444", letterSpacing: "2px", textTransform: "uppercase", marginBottom: ".85rem" }}>// THE PROBLEM</div>
              <p style={{ color: "var(--text2)", fontSize: ".86rem", lineHeight: 1.75 }}>{project.problem}</p>
            </div>
            <div style={{ background: "rgba(16,185,129,.06)", border: "1px solid rgba(16,185,129,.2)", borderRadius: 12, padding: "1.5rem" }}>
              <div style={{ fontFamily: "'Space Mono',monospace", fontSize: ".65rem", color: "#10b981", letterSpacing: "2px", textTransform: "uppercase", marginBottom: ".85rem" }}>// THE SOLUTION</div>
              <p style={{ color: "var(--text2)", fontSize: ".86rem", lineHeight: 1.75 }}>{project.solution}</p>
            </div>
          </div>

          {/* Architecture */}
          <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: "1.5rem", marginBottom: "2rem" }}>
            <div style={{ fontFamily: "'Space Mono',monospace", fontSize: ".65rem", color: "var(--accent)", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "1rem" }}>// SYSTEM ARCHITECTURE</div>
            <div style={{ display: "flex", flexDirection: "column", gap: ".65rem" }}>
              {project.architecture.map((item: string, i: number) => (
                <div key={i} style={{ display: "flex", gap: ".75rem", alignItems: "flex-start" }}>
                  <div style={{ width: 22, height: 22, borderRadius: 6, background: `${g0}22`, border: `1px solid ${g0}44`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Space Mono',monospace", fontSize: ".6rem", color: g0, flexShrink: 0 }}>{String(i + 1).padStart(2, "0")}</div>
                  <span style={{ color: "var(--text2)", fontSize: ".86rem", lineHeight: 1.6 }}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Challenges */}
          <div style={{ marginBottom: "2rem" }}>
            <div style={{ fontFamily: "'Space Mono',monospace", fontSize: ".65rem", color: "var(--cyan)", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "1rem" }}>// TECHNICAL CHALLENGES & SOLUTIONS</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {project.challenges.map((ch: any, i: number) => (
                <div key={i} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 10, padding: "1.25rem" }}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: ".75rem", marginBottom: ".6rem" }}>
                    <span style={{ fontSize: ".8rem" }}>⚡</span>
                    <div style={{ fontWeight: 600, color: "var(--text)", fontSize: ".88rem" }}>{ch.problem}</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: ".75rem", paddingLeft: "1.6rem" }}>
                    <span style={{ fontSize: ".8rem" }}>✓</span>
                    <div style={{ color: "var(--text2)", fontSize: ".84rem", lineHeight: 1.65 }}>{ch.solution}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack by Category */}
          <div style={{ marginBottom: "2rem" }}>
            <div style={{ fontFamily: "'Space Mono',monospace", fontSize: ".65rem", color: "var(--text3)", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "1rem" }}>// TECH STACK BREAKDOWN</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: ".75rem" }}>
              {Object.entries(project.techByCategory).map(([cat, items]: [string, any]) => (
                <div key={cat} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 9, padding: "1rem" }}>
                  <div style={{ fontFamily: "'Space Mono',monospace", fontSize: ".62rem", color: g0, letterSpacing: "1px", marginBottom: ".6rem" }}>{cat}</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: ".3rem" }}>
                    {items.map((item: string) => <span key={item} style={{ fontSize: ".78rem", color: "var(--text2)" }}>— {item}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Learnings */}
          <div style={{ background: `linear-gradient(135deg,${g0}10,${g1}08)`, border: `1px solid ${g0}25`, borderRadius: 12, padding: "1.5rem" }}>
            <div style={{ fontFamily: "'Space Mono',monospace", fontSize: ".65rem", color: g0, letterSpacing: "2px", textTransform: "uppercase", marginBottom: "1rem" }}>// KEY LEARNINGS</div>
            <div style={{ display: "flex", flexDirection: "column", gap: ".6rem" }}>
              {project.learnings.map((l: string, i: number) => (
                <div key={i} style={{ display: "flex", gap: ".6rem", alignItems: "flex-start" }}>
                  <CheckCircle size={14} style={{ color: "#10b981", marginTop: ".15rem", flexShrink: 0 }} />
                  <span style={{ color: "var(--text2)", fontSize: ".86rem", lineHeight: 1.6 }}>{l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

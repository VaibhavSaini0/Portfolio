import React from "react";

interface SectionProps {
  id: string;
  children: React.ReactNode;
  alt?: boolean;
  style?: React.CSSProperties;
}

export function Section({ id, children, alt, style: extraStyle }: SectionProps) {
  return (
    <section id={id} style={{
      position: "relative", zIndex: 1, padding: "6.5rem 2rem",
      background: alt ? "var(--bg2)" : "var(--bg)", ...extraStyle
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>{children}</div>
    </section>
  );
}

export function SectionLabel({ text }: { text: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: ".75rem", marginBottom: ".85rem" }}>
      <div style={{ width: 28, height: 1, background: "var(--accent)" }} />
      <span style={{ fontFamily: "'Space Mono',monospace", fontSize: ".65rem", color: "var(--accent)", letterSpacing: "3px", textTransform: "uppercase" }}>{text}</span>
    </div>
  );
}

export function SectionTitle({ children, center }: { children: React.ReactNode; center?: boolean }) {
  return (
    <h2 style={{
      fontFamily: "'Syne',sans-serif", fontSize: "clamp(2rem,3.5vw,2.8rem)", fontWeight: 800,
      color: "var(--text)", lineHeight: 1.12, marginBottom: ".75rem",
      textAlign: center ? "center" : "left"
    }}>{children}</h2>
  );
}

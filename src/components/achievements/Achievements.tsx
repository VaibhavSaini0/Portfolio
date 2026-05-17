"use client";
import { useEffect, useState, useRef } from "react";
import { useReveal } from "@/hooks/useReveal";
import { useCounter } from "@/hooks/useCounter";
import { Section } from "../shared/Section";
import { ACHIEVEMENTS } from "@/data/achievements";

function StatCounter({ target, label, suffix = "", delay = 0, inView }: { target: number, label: string, suffix?: string, delay?: number, inView: boolean }) {
  const [trig, setTrig] = useState(false);
  useEffect(() => { if (inView) { const t = setTimeout(() => setTrig(true), delay); return () => clearTimeout(t); } }, [inView, delay]);
  const val = useCounter(target, 2000, trig);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: ".5rem" }}>
      <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "3.5rem", fontWeight: 800, background: "linear-gradient(135deg,var(--accent),var(--cyan))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
        {val}{suffix}
      </div>
      <div style={{ fontFamily: "'Space Mono',monospace", fontSize: ".85rem", color: "var(--text3)", textTransform: "uppercase", letterSpacing: "2px" }}>{label}</div>
    </div>
  );
}

export function Achievements() {
  useReveal();
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.2 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <Section id="achievements" alt>
      <div ref={ref} className="reveal" style={{ background: "linear-gradient(135deg,rgba(139,92,246,.08),rgba(6,182,212,.05))", border: "1px solid var(--border)", borderRadius: 20, padding: "4rem 2rem", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: 2, background: "linear-gradient(90deg,var(--accent),var(--cyan),var(--pink))" }} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: "3rem" }}>
          {ACHIEVEMENTS.map((a, i) => (
            <StatCounter key={a.label} target={a.target} suffix={a.suffix} label={a.label} delay={i * 200} inView={inView} />
          ))}
        </div>
      </div>
    </Section>
  );
}

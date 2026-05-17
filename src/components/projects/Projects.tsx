"use client";
import { useState } from "react";
import { useReveal } from "@/hooks/useReveal";
import { Section, SectionLabel, SectionTitle } from "../shared/Section";
import { PROJECTS } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";

export function Projects() {
  useReveal();
  const [selected, setSelected] = useState<any>(null);
  return (
    <Section id="projects" alt>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(var(--border) 1px,transparent 1px),linear-gradient(90deg,var(--border) 1px,transparent 1px)", backgroundSize: "80px 80px", opacity: .12, pointerEvents: "none" }} />
      <span style={{ position: "absolute", fontFamily: "'Syne',sans-serif", fontSize: "8rem", fontWeight: 900, opacity: .025, right: "2%", top: "8%", pointerEvents: "none", userSelect: "none", color: "var(--text)" }}>構築</span>
      <div className="reveal" style={{ marginBottom: "3rem" }}>
        <SectionLabel text="projects" />
        <SectionTitle>Things I've Built</SectionTitle>
        <p style={{ color: "var(--text2)", maxWidth: 520 }}>Production-grade applications with real users, live data, and measurable performance metrics. Click any card to view the full engineering breakdown.</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))", gap: "1.5rem" }}>
        {PROJECTS.map((p, i) => (
          <div key={p.id} className="reveal" style={{ transitionDelay: `${i * .1}s` }}>
            <ProjectCard project={p} onOpen={setSelected} />
          </div>
        ))}
      </div>
      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </Section>
  );
}

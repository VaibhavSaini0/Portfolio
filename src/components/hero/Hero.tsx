"use client";
import { useState, useEffect } from "react";
import { Eye, Download, MessageSquare, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../shared/Icons";
import { TerminalWidget } from "./TerminalWidget";
import { ROTATING } from "@/data/constants";

export function Hero() {
  const [wordIdx, setWordIdx] = useState(0);
  const [display, setDisplay] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [charI, setCharI] = useState(0);

  useEffect(() => {
    const word = ROTATING[wordIdx];
    const t = setTimeout(() => {
      if (!deleting) {
        setDisplay(word.slice(0, charI + 1));
        if (charI + 1 === word.length) setTimeout(() => setDeleting(true), 1800);
        else setCharI(c => c + 1);
      } else {
        setDisplay(word.slice(0, charI - 1));
        if (charI - 1 === 0) { setDeleting(false); setWordIdx(w => (w + 1) % ROTATING.length); setCharI(0); }
        else setCharI(c => c - 1);
      }
    }, deleting ? 55 : 100);
    return () => clearTimeout(t);
  }, [charI, deleting, wordIdx]);

  return (
    <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "8rem 2rem 4rem", position: "relative", zIndex: 1 }}>
      <div style={{
        position: "absolute", top: "15%", right: "5%", width: 500, height: 500,
        borderRadius: "50%", background: "radial-gradient(circle,rgba(139,92,246,.1) 0%,transparent 70%)", pointerEvents: "none"
      }} />
      <div style={{
        position: "absolute", bottom: "10%", left: "5%", width: 300, height: 300,
        borderRadius: "50%", background: "radial-gradient(circle,rgba(6,182,212,.07) 0%,transparent 70%)", pointerEvents: "none"
      }} />
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(var(--border) 1px,transparent 1px),linear-gradient(90deg,var(--border) 1px,transparent 1px)", backgroundSize: "80px 80px", opacity: .25, pointerEvents: "none" }} />
      <span style={{ position: "absolute", fontFamily: "'Syne',sans-serif", fontSize: "9rem", fontWeight: 900, opacity: .025, right: "8%", top: "20%", pointerEvents: "none", userSelect: "none", color: "var(--text)" }}>開発</span>

      <div style={{ maxWidth: 1200, margin: "0 auto", width: "100%", display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: "4rem", alignItems: "center" }}>
        <div style={{ animation: "fadeUp .8s .3s both" }}>
          <div style={{ fontFamily: "'Space Mono',monospace", fontSize: ".72rem", color: "var(--cyan)", letterSpacing: "3px", marginBottom: "1.5rem" }}>
            // full_stack_developer.init() ▮
          </div>
          <h1 style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(3rem,6vw,5.2rem)", fontWeight: 800, lineHeight: 1.04, marginBottom: ".5rem", color: "var(--text)" }}>
            Vaibhav<br />
            <span style={{ background: "linear-gradient(135deg,var(--accent),var(--cyan))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Saini</span>
          </h1>
          <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(1.1rem,2.2vw,1.6rem)", fontWeight: 600, color: "var(--text2)", marginBottom: "1.75rem", minHeight: "2rem" }}>
            I build <span style={{ color: "var(--accent)" }}>{display}</span>
            <span style={{ display: "inline-block", width: 2, height: "1.1em", background: "var(--accent)", marginLeft: 2, verticalAlign: "middle", animation: "blink 1s step-end infinite" }} />
          </div>
          <p style={{ color: "var(--text2)", maxWidth: 480, marginBottom: "2.25rem", lineHeight: 1.85, fontSize: ".95rem" }}>
            B.Tech CSE student (Data Science) at MIT Moradabad. I ship production-grade full stack applications with real users, real metrics, and real impact. <span style={{ color: "var(--text)", fontWeight: 600 }}>600+ DSA problems. 4 live projects. 2 internships.</span>
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: ".85rem", marginBottom: "2.25rem" }}>
            <a href="#projects" style={{ background: "var(--accent)", color: "#fff", padding: ".7rem 1.6rem", borderRadius: 7, textDecoration: "none", fontWeight: 600, fontSize: ".88rem", display: "inline-flex", alignItems: "center", gap: ".4rem", transition: "all .2s", boxShadow: "0 4px 20px rgba(139,92,246,.4)" }}>
              <Eye size={14} /> View Projects
            </a>
            <a href="/Resume.pdf" download="Resume.pdf" style={{ background: "transparent", color: "var(--text)", padding: ".7rem 1.6rem", borderRadius: 7, border: "1px solid var(--border2)", textDecoration: "none", fontWeight: 500, fontSize: ".88rem", display: "inline-flex", alignItems: "center", gap: ".4rem", transition: "all .2s" }}>
              <Download size={14} /> Download Resume
            </a>
            <a href="#contact" style={{ background: "transparent", color: "var(--text)", padding: ".7rem 1.6rem", borderRadius: 7, border: "1px solid var(--border)", textDecoration: "none", fontWeight: 500, fontSize: ".88rem", display: "inline-flex", alignItems: "center", gap: ".4rem", transition: "all .2s" }}>
              <MessageSquare size={14} /> Contact Me
            </a>
          </div>
          <div style={{ display: "flex", gap: ".75rem" }}>
            {[
              { href: "https://github.com/vaibhav-saini", icon: GithubIcon, label: "GitHub" },
              { href: "https://linkedin.com/in/vaibhav-saini", icon: LinkedinIcon, label: "LinkedIn" },
              { href: "mailto:vaibhavsaini77786@gmail.com", icon: Mail, label: "Email" }
            ].map(({ href, icon: Icon, label }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" title={label} style={{
                width: 40, height: 40, borderRadius: "50%", border: "1px solid var(--border)", display: "flex",
                alignItems: "center", justifyContent: "center", color: "var(--text3)", textDecoration: "none", transition: "all .2s"
              }}><Icon size={15} /></a>
            ))}
          </div>
        </div>

        <div style={{ animation: "fadeUp .8s .5s both" }}>
          <TerminalWidget />
          <div style={{ marginTop: "1.25rem", display: "grid", gridTemplateColumns: "1fr 1fr", gap: ".75rem" }}>
            {[
              { label: "Available for", val: "Full-time / Internship", color: "#10b981" },
              { label: "Location", val: "Remote / Moradabad, UP", color: "#06b6d4" },
              { label: "Graduation", val: "Dec 2026 · CGPA 7.5", color: "#8b5cf6" },
              { label: "Response time", val: "Within 24 hours", color: "#f59e0b" }
            ].map(item => (
              <div key={item.label} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 9, padding: ".85rem 1rem" }}>
                <div style={{ fontFamily: "'Space Mono',monospace", fontSize: ".6rem", color: "var(--text3)", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: ".2rem" }}>{item.label}</div>
                <div style={{ fontWeight: 600, color: item.color, fontSize: ".82rem" }}>{item.val}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

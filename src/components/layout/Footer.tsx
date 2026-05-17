"use client";
import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { NAV_LINKS } from "@/data/constants";

export function Footer() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const h = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <>
      <footer style={{ borderTop: "1px solid var(--border)", padding: "3rem 2rem", position: "relative", zIndex: 1, background: "var(--bg2)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", textAlign: "center" }}>
          <div style={{ width: "100%", height: 1, background: "linear-gradient(90deg,transparent,var(--accent),var(--cyan),transparent)", marginBottom: "2rem", opacity: .4 }} />
          <div style={{ fontFamily: "'Space Mono',monospace", fontSize: ".8rem", color: "var(--text3)", marginBottom: "1.5rem" }}>
            // <span style={{ color: "var(--accent)" }}>"Code is poetry. Systems are architecture. Products are art."</span>
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: "1.5rem", marginBottom: "1.5rem", flexWrap: "wrap" }}>
            {NAV_LINKS.map(id => (
              <a key={id} href={`#${id}`} style={{ color: "var(--text3)", fontSize: ".85rem", textDecoration: "none", transition: "color .2s" }}
                onMouseEnter={e => e.currentTarget.style.color = "var(--accent)"}
                onMouseLeave={e => e.currentTarget.style.color = "var(--text3)"}>{id}</a>
            ))}
          </div>
          <div style={{ color: "var(--text3)", fontSize: ".78rem", fontFamily: "'Space Mono',monospace" }}>
            © 2026 Vaibhav Saini · Built with React + DM Sans + Space Mono · All rights reserved
          </div>
        </div>
      </footer>
      <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{
        position: "fixed", bottom: "2rem", right: "2rem", width: 44, height: 44,
        background: "var(--accent)", borderRadius: "50%", border: "none", cursor: "pointer",
        display: "flex", alignItems: "center", justifyContent: "center", color: "#fff",
        boxShadow: "0 4px 20px rgba(139,92,246,.45)", transition: "all .3s", zIndex: 100,
        opacity: show ? 1 : 0, transform: show ? "none" : "translateY(10px)"
      }}>
        <ArrowUp size={16} />
      </button>
    </>
  );
}

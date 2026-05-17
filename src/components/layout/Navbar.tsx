"use client";
import { useState, useEffect } from "react";
import { ThemeToggle } from "../shared/ThemeToggle";
import { NAV_LINKS } from "@/data/constants";

export function Navbar({ theme, toggleTheme }: { theme: string, toggleTheme: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      let cur = "";
      NAV_LINKS.forEach(id => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 200) cur = id;
      });
      setActive(cur);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navStyle = {
    position: "fixed" as const, top: 0, width: "100%", zIndex: 1000, transition: "all .3s",
    background: scrolled ? (theme === "dark" ? "rgba(4,4,10,.88)" : "rgba(244,241,232,.9)") : "transparent",
    backdropFilter: scrolled ? "blur(24px)" : "none",
    borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent"
  };

  return (
    <>
      <nav style={navStyle}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "1.1rem 2rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: "'Space Mono',monospace", fontSize: "1.05rem", color: "var(--accent)", letterSpacing: "2px", cursor: "pointer" }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            VS<span style={{ color: "var(--text)" }}>.</span>
          </span>
          <div style={{ display: "flex", gap: "1.75rem", listStyle: "none" }}>
            {NAV_LINKS.map(id => (
              <a key={id} href={`#${id}`} style={{
                color: active === id ? "var(--accent)" : "var(--text3)",
                textDecoration: "none", fontSize: ".8rem", fontFamily: "'Space Mono',monospace",
                letterSpacing: ".5px", transition: "color .2s",
                borderBottom: active === id ? "1px solid var(--accent)" : "1px solid transparent",
                paddingBottom: "2px"
              }}>{id}</a>
            ))}
          </div>
          <div style={{ display: "flex", gap: ".75rem", alignItems: "center" }}>
            <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          </div>
        </div>
      </nav>
      {menuOpen && (
        <div style={{ position: "fixed", inset: 0, background: "var(--bg)", zIndex: 999, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "2rem" }}>
          <button onClick={() => setMenuOpen(false)} style={{ position: "absolute", top: "1.5rem", right: "1.5rem", background: "none", border: "none", color: "var(--text2)", cursor: "pointer", fontSize: "1.5rem" }}>✕</button>
          {NAV_LINKS.map(id => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)} style={{ fontFamily: "'Syne',sans-serif", fontSize: "1.8rem", fontWeight: 700, color: "var(--text2)", textDecoration: "none" }}>{id}</a>)}
        </div>
      )}
    </>
  );
}

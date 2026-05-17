"use client";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle({ theme, toggleTheme }: { theme: string, toggleTheme: () => void }) {
  return (
    <button onClick={toggleTheme} style={{
      background: "var(--surface)", border: "1px solid var(--border)", color: "var(--text2)",
      width: 36, height: 36, borderRadius: "50%", cursor: "pointer", fontSize: ".9rem",
      display: "flex", alignItems: "center", justifyContent: "center", transition: "all .2s"
    }}>
      {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
    </button>
  );
}

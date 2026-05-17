"use client";
import { useState, useEffect, useRef } from "react";
import { GlowBorder } from "../shared/GlowBorder";
import { TERM_LINES } from "@/data/constants";

function TerminalLine({ cls, text }: { cls: string, text: string }) {
  const colors: Record<string, string> = {
    comment: "var(--text3)", cmd: "var(--cyan)", str: "#86efac",
    key: "var(--accent2)", num: "#fb923c", out: "var(--text2)"
  };
  return <div style={{ color: colors[cls] || "var(--text2)", lineHeight: 1.7 }}>{text}</div>;
}

export function TerminalWidget() {
  const [lines, setLines] = useState<{ cls: string, text: string }[]>([]);
  const [charIdx, setCharIdx] = useState(0);
  const [lineIdx, setLineIdx] = useState(0);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (lineIdx >= TERM_LINES.length) return;
    const line = TERM_LINES[lineIdx];
    if (charIdx < line.text.length) {
      const t = setTimeout(() => {
        const updated = [...lines];
        if (!updated[lineIdx]) updated[lineIdx] = { ...line, text: "" };
        updated[lineIdx] = { ...line, text: line.text.slice(0, charIdx + 1) };
        setLines(updated);
        setCharIdx(c => c + 1);
      }, line.cls === "comment" ? 18 : line.cls === "cmd" ? 40 : 12);
      return () => clearTimeout(t);
    } else {
      const delay = lineIdx % 4 === 0 ? 350 : 60;
      const t = setTimeout(() => { setLineIdx(l => l + 1); setCharIdx(0); }, delay);
      return () => clearTimeout(t);
    }
  }, [lineIdx, charIdx, lines]);

  useEffect(() => { if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight; }, [lines]);

  return (
    <GlowBorder style={{ borderRadius: 14 }}>
      <div style={{ background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: 14, overflow: "hidden", boxShadow: "0 40px 80px rgba(0,0,0,.5)" }}>
        <div style={{ background: "var(--bg4)", padding: ".75rem 1rem", display: "flex", alignItems: "center", gap: ".5rem", borderBottom: "1px solid var(--border)" }}>
          {["#ff5f56", "#ffbd2e", "#27c93f"].map(c => <div key={c} style={{ width: 11, height: 11, borderRadius: "50%", background: c }} />)}
          <span style={{ fontFamily: "'Space Mono',monospace", fontSize: ".65rem", color: "var(--text3)", margin: "0 auto" }}>vaibhav@dev ~/portfolio</span>
        </div>
        <div ref={bodyRef} style={{ padding: "1.5rem", fontFamily: "'Space Mono',monospace", fontSize: ".78rem", lineHeight: 1.8, minHeight: 340, maxHeight: 380, overflowY: "auto" }}>
          {lines.map((line, i) => line && <TerminalLine key={i} cls={line.cls} text={line.text} />)}
          {lineIdx < TERM_LINES.length && <span style={{ display: "inline-block", width: 7, height: 14, background: "var(--accent)", animation: "blink 1s step-end infinite", verticalAlign: "middle" }} />}
        </div>
      </div>
    </GlowBorder>
  );
}

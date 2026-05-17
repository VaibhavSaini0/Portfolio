"use client";
import { useState, useEffect } from "react";

export function ScrollProgress() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const h = () => setPct(window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <div style={{ position: "fixed", top: 0, left: 0, width: `${pct}%`, height: 2, background: "linear-gradient(90deg,#8b5cf6,#06b6d4,#ec4899)", zIndex: 9999, transition: "width .1s" }} />
  );
}

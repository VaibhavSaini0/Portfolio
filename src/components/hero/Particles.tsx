"use client";

import { useEffect, useState } from "react";

export function Particles() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
      {Array.from({ length: 25 }).map((_, i) => (
        <div key={i} style={{
          position: "absolute", width: `${1 + Math.random() * 2}px`, height: `${1 + Math.random() * 2}px`,
          background: i % 3 === 0 ? "#8b5cf6" : i % 3 === 1 ? "#06b6d4" : "#ec4899",
          borderRadius: "50%", left: `${Math.random() * 100}%`,
          animation: `particleDrift ${10 + Math.random() * 14}s linear infinite`,
          animationDelay: `${Math.random() * 12}s`,
          "--dx": `${(Math.random() - .5) * 180}px`,
          opacity: 0
        } as React.CSSProperties} />
      ))}
    </div>
  );
}

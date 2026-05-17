import React from "react";

export function GlowBorder({ children, style: s }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{ position: "relative", ...s }}>
      <div style={{
        position: "absolute", inset: -1, borderRadius: "inherit", padding: 1,
        background: "linear-gradient(135deg,var(--accent),var(--cyan),var(--pink),var(--accent))",
        backgroundSize: "300% 300%", animation: "gradientShift 5s ease infinite",
        WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
        WebkitMaskComposite: "xor", maskComposite: "exclude", zIndex: 0
      }} />
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </div>
  );
}

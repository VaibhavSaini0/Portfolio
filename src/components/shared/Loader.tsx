export function Loader({ done }: { done: boolean }) {
  return (
    <div style={{
      position: "fixed", inset: 0, background: "#04040a", zIndex: 99999,
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      transition: "opacity .7s, visibility .7s",
      opacity: done ? 0 : 1, visibility: done ? "hidden" : "visible"
    }}>
      <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "3rem", fontWeight: 800, color: "#eeeaff", letterSpacing: "8px", animation: "fadeIn .6s" }}>VS</div>
      <div style={{ width: 220, height: 2, background: "rgba(255,255,255,.08)", marginTop: "2rem", borderRadius: 2, overflow: "hidden" }}>
        <div style={{ height: "100%", background: "linear-gradient(90deg,#8b5cf6,#06b6d4)", animation: "shimmer 2s linear forwards", backgroundSize: "200% 100%", width: done ? "100%" : "0%", transition: "width 2s ease-out" }} />
      </div>
      <div style={{ fontFamily: "'Space Mono',monospace", fontSize: ".7rem", color: "#55526e", marginTop: "1.25rem", letterSpacing: "3px" }}>// LOADING PORTFOLIO</div>
    </div>
  );
}

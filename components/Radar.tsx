/** Concentric "signal" rings from the OakVera deck. Decorative only. */
export function Radar({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`radar ${className}`} style={style} aria-hidden>
      <span /><span /><span /><span />
      <i style={{ left: "38%", top: "8%" }} />
      <i style={{ right: "6%", top: "52%" }} />
      <i style={{ left: "12%", top: "70%" }} />
    </div>
  );
}

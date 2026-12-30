/** The Nazzil mark: a downward arrow over a tray line. `glass="white"` draws it in white (for the
 *  orange tile and dark surfaces), `"indigo"` in the tile's orange, which reads on any surface. */
export function LogoMark({ size = 22, glass = "white" }: { size?: number; glass?: "white" | "indigo" }) {
  const ink = glass === "white" ? "#fff" : "#f97316";
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true" className="logo-mark">
      <path d="M32 13v27M19.5 29.5L32 42l12.5-12.5" stroke={ink} strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18 52h28" stroke={ink} strokeWidth="6.5" strokeLinecap="round" />
    </svg>
  );
}

/** Mark on the rounded orange brand tile (reads the same in both themes). */
export function BrandTile({ size = 28 }: { size?: number }) {
  return (
    <span className="brand-tile" style={{ width: size, height: size, borderRadius: size * 0.24, background: "linear-gradient(160deg, #fb923c, #ea580c)" }}>
      <LogoMark size={Math.round(size * 0.74)} />
    </span>
  );
}

const BADGE_COLORS = [
  { bg: "#3b82f6", fg: "#93c5fd" },
  { bg: "#22c55e", fg: "#86efac" },
  { bg: "#f59e0b", fg: "#fcd34d" },
  { bg: "#ef4444", fg: "#fca5a5" },
  { bg: "#8b5cf6", fg: "#c4b5fd" },
  { bg: "#06b6d4", fg: "#67e8f9" },
  { bg: "#ec4899", fg: "#f9a8d4" },
  { bg: "#64748b", fg: "#e2e8f0" },
];

// Couleur stable dérivée du nom, pour qu'un joueur garde la même couleur.
function colorFor(name: string) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h + name.charCodeAt(i) * 17) % 997;
  return BADGE_COLORS[h % BADGE_COLORS.length];
}

function withAlpha(hex: string, alpha: number) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

/** Pastilles des joueurs ; celle du joueur dont c'est le tour est en gras. */
export function PlayerBadges({
  players,
  turn,
}: {
  players: string[];
  turn: number | null;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {players.map((p, i) => {
        const c = colorFor(p);
        return (
          <span
            key={`${p}-${i}`}
            className={`rounded-full px-3 py-1 text-sm font-medium ${turn === i ? "font-semibold" : ""}`}
            style={{ background: withAlpha(c.bg, 0.3), color: c.fg }}
          >
            {p}
          </span>
        );
      })}
    </div>
  );
}

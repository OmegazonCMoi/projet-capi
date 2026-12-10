/** Carte de Planning Poker : bouton cliquable si `onClick` est fourni, sinon simple affichage. */
export function PlayingCard({
  value,
  onClick,
  size = "md",
}: {
  value: string;
  onClick?: () => void;
  size?: "sm" | "md";
}) {
  const box =
    size === "sm"
      ? "h-20 w-[3.4rem] text-[11px]"
      : "h-28 w-[4.6rem] text-xs sm:h-32 sm:w-[5.2rem] sm:text-sm";
  const center = size === "sm" ? "text-lg" : "text-2xl sm:text-3xl";
  const Tag = onClick ? "button" : "div";
  return (
    <Tag
      type={onClick ? "button" : undefined}
      onClick={onClick}
      aria-label={onClick ? `Carte ${value}` : undefined}
      className={`relative shrink-0 rounded-xl border border-zinc-300/80 bg-[#fffdf8] font-semibold text-zinc-900 shadow-[0_1px_0_rgba(0,0,0,0.04),0_8px_20px_rgba(0,0,0,0.12)] ${box} ${onClick ? "transition hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(0,0,0,0.16)] active:translate-y-0" : ""}`}
    >
      <span className="absolute top-1.5 left-2 leading-none">{value}</span>
      <span
        className={`flex h-full items-center justify-center font-bold ${center}`}
      >
        {value}
      </span>
      <span className="absolute right-2 bottom-1.5 rotate-180 leading-none">
        {value}
      </span>
    </Tag>
  );
}

/**
 * The studio's signature motif: an architectural dimension line with end
 * ticks and a measurement label, as on a construction drawing.
 */
interface DimensionProps {
  value: string;
  label?: string;
  className?: string;
  tone?: "dark" | "light" | "copper";
  /** Draw the line in from the left on load. */
  animate?: boolean;
}

const toneClass = { dark: "text-charcoal", light: "text-ivory", copper: "text-copper" } as const;

export function Dimension({ value, label, className = "", tone = "copper", animate }: DimensionProps) {
  return (
    <div className={`flex items-center gap-3 ${toneClass[tone]} ${className}`}>
      <div className={`relative h-3 flex-1 ${animate ? "anim-draw" : ""}`} aria-hidden="true">
        <span className="absolute inset-x-0 top-1/2 h-px bg-current opacity-70" />
        <span className="absolute left-0 top-0 h-full w-px bg-current" />
        <span className="absolute right-0 top-0 h-full w-px bg-current" />
        <span className="absolute left-0 top-1/2 h-px w-2.5 -translate-y-1/2 -rotate-45 bg-current" />
        <span className="absolute right-0 top-1/2 h-px w-2.5 -translate-y-1/2 -rotate-45 bg-current" />
      </div>
      <p className="meta shrink-0 whitespace-nowrap">
        {label ? <span className="opacity-70">{label} </span> : null}
        <span className="font-semibold">{value}</span>
      </p>
    </div>
  );
}

/**
 * Quiet wordmark: "Zero" in the serif, "mm" set small in the sans like a
 * unit on a drawing, and "Interior" as a descriptor.
 */
export function Wordmark({ className = "", descriptor = true }: { className?: string; descriptor?: boolean }) {
  return (
    <span className={`inline-flex items-baseline gap-[0.18em] leading-none ${className}`}>
      <span className="font-serif text-[1.65em] tracking-[-0.02em]">Zero</span>
      <span className="font-sans text-[0.78em] font-semibold tracking-[0.04em]">mm</span>
      {descriptor ? (
        <span className="ml-2 hidden font-sans text-[0.68em] font-medium tracking-[0.14em] uppercase opacity-70 sm:inline">
          Interior
        </span>
      ) : null}
    </span>
  );
}

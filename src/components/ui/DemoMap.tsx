/**
 * Stylised location drawing in place of an embedded map. Clearly marked
 * as a demo location; swap for a Google Maps embed when a real address exists.
 */
export function DemoMap({ className = "" }: { className?: string }) {
  return (
    <figure className={className}>
      <div className="relative aspect-[4/3] overflow-hidden bg-sand">
        <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full text-taupe" aria-hidden="true">
          {/* Lake */}
          <path
            d="M-10 210 C 60 190, 90 240, 150 225 S 250 260, 300 300 L -10 310 Z"
            fill="var(--color-stone)"
            opacity="0.7"
          />
          <path d="M300 -10 C 320 40, 370 60, 410 70 L 410 -10 Z" fill="var(--color-stone)" opacity="0.7" />
          {/* Roads */}
          <g stroke="currentColor" fill="none">
            <path d="M0 120 L400 95" strokeWidth="6" opacity="0.35" />
            <path d="M175 0 L210 300" strokeWidth="6" opacity="0.35" />
            <path d="M0 60 L400 40 M0 180 L400 160 M80 0 L105 300 M285 0 L310 300" strokeWidth="2" opacity="0.4" />
            <path d="M0 150 L400 128 M130 0 L155 300 M240 0 L262 300 M345 0 L365 300" strokeWidth="1" opacity="0.4" />
          </g>
          {/* Marker */}
          <circle cx="226" cy="132" r="22" fill="var(--color-copper)" opacity="0.15" />
          <circle cx="226" cy="132" r="6" fill="var(--color-copper)" />
          <text x="240" y="122" fontSize="11" fill="var(--color-charcoal)" fontFamily="var(--font-sans)" fontWeight="600">
            Studio (demo)
          </text>
          <text x="20" y="276" fontSize="10" fill="var(--color-charcoal)" fontFamily="var(--font-sans)" opacity="0.6">
            Gulshan Lake
          </text>
        </svg>
      </div>
      <figcaption className="meta mt-3 text-grey">
        Map placeholder showing a demo location in Gulshan 2, Dhaka. Not a real office.
      </figcaption>
    </figure>
  );
}

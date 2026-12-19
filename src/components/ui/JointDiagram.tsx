/**
 * Line drawing of a zero-millimetre reveal: lime plaster meeting a timber
 * panel flush, with no trim. Drawn as a construction detail.
 */
export function JointDiagram({ className = "" }: { className?: string }) {
  return (
    <figure className={className}>
      <svg viewBox="0 0 480 360" className="h-auto w-full text-charcoal" role="img" aria-labelledby="joint-title">
        <title id="joint-title">Section drawing of a flush joint between plaster wall and timber panel</title>
        <defs>
          <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="currentColor" strokeWidth="0.6" opacity="0.45" />
          </pattern>
        </defs>
        {/* Masonry wall */}
        <rect x="40" y="40" width="170" height="280" fill="url(#hatch)" stroke="currentColor" strokeWidth="1" />
        {/* Plaster skin */}
        <rect x="210" y="40" width="14" height="140" fill="var(--color-sand)" stroke="currentColor" strokeWidth="1" />
        {/* Timber panel, flush with plaster face */}
        <rect x="210" y="180" width="14" height="140" fill="var(--color-stone)" stroke="currentColor" strokeWidth="1" />
        {[194, 214, 236, 262, 290].map((y) => (
          <path key={y} d={`M212 ${y} q5 6 10 0`} fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.6" />
        ))}
        {/* Face line */}
        <line x1="224" y1="20" x2="224" y2="340" stroke="var(--color-copper)" strokeWidth="0.8" strokeDasharray="4 4" />
        {/* Callout to the joint */}
        <circle cx="224" cy="180" r="16" fill="none" stroke="var(--color-copper)" strokeWidth="1" />
        <line x1="238" y1="172" x2="330" y2="120" stroke="var(--color-copper)" strokeWidth="0.8" />
        <line x1="330" y1="120" x2="440" y2="120" stroke="var(--color-copper)" strokeWidth="0.8" />
        <text x="334" y="112" fontSize="13" fill="var(--color-copper)" fontFamily="var(--font-sans)" fontWeight="600">
          Joint: 0 mm
        </text>
        <text x="334" y="140" fontSize="11" fill="currentColor" fontFamily="var(--font-sans)">
          No trim, no bead, no filler
        </text>
        {/* Labels */}
        <line x1="217" y1="100" x2="300" y2="60" stroke="currentColor" strokeWidth="0.6" />
        <text x="304" y="58" fontSize="11" fill="currentColor" fontFamily="var(--font-sans)">
          Lime plaster, 14 mm
        </text>
        <line x1="217" y1="260" x2="300" y2="280" stroke="currentColor" strokeWidth="0.6" />
        <text x="304" y="284" fontSize="11" fill="currentColor" fontFamily="var(--font-sans)">
          Teak panel, oiled
        </text>
        <text x="48" y="336" fontSize="11" fill="currentColor" fontFamily="var(--font-sans)" opacity="0.7">
          Detail 1:2
        </text>
      </svg>
    </figure>
  );
}

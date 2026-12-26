interface ServiceVisualProps {
  variant: 'maintenance' | 'tires';
}

/**
 * Minimalistinė techninė iliustracija paslaugų kortelėms be nuotraukų,
 * deranti prie tamsaus grafito, metalo sidabro ir oranžinio akcento estetikos.
 */
export function ServiceVisual({ variant }: ServiceVisualProps) {
  if (variant === 'maintenance') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#1A1D23] via-[#121418] to-[#0C0D0F] p-6">
        <svg
          viewBox="0 0 280 180"
          className="h-full w-full max-w-[260px] text-[#C8CDD6]"
          fill="none"
          aria-hidden="true"
        >
          {/* Subtle coordinate grid */}
          <path
            d="M20 45H260M20 90H260M20 135H260M70 15V165M140 15V165M210 15V165"
            stroke="currentColor"
            strokeOpacity="0.06"
            strokeWidth="1"
          />
          {/* Brake rotor schematic */}
          <circle cx="140" cy="90" r="62" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" />
          <circle cx="140" cy="90" r="46" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="140" cy="90" r="24" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
          <circle cx="140" cy="90" r="8" stroke="#E86A28" strokeWidth="1.75" />
          {/* Lug bolts */}
          {[0, 72, 144, 216, 288].map((angle) => {
            const rad = (angle * Math.PI) / 180;
            const cx = 140 + Math.cos(rad) * 16;
            const cy = 90 + Math.sin(rad) * 16;
            return <circle key={angle} cx={cx} cy={cy} r="2.5" fill="currentColor" fillOpacity="0.55" />;
          })}
          {/* Rotor ventilation slots */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => {
            const rad = (angle * Math.PI) / 180;
            const x1 = 140 + Math.cos(rad) * 32;
            const y1 = 90 + Math.sin(rad) * 32;
            const x2 = 140 + Math.cos(rad + 0.14) * 56;
            const y2 = 90 + Math.sin(rad + 0.14) * 56;
            return (
              <line
                key={angle}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="currentColor"
                strokeOpacity="0.22"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            );
          })}
          {/* Caliper silhouette */}
          <path
            d="M174 36C198 48 212 70 212 90C212 110 198 132 174 144L162 124C178 116 188 103 188 90C188 77 178 64 162 56L174 36Z"
            fill="#14161A"
            stroke="#E86A28"
            strokeWidth="1.5"
          />
          <line x1="176" y1="74" x2="196" y2="74" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.2" />
          <line x1="176" y1="106" x2="196" y2="106" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.2" />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#1A1D23] via-[#121418] to-[#0C0D0F] p-6">
      <svg
        viewBox="0 0 280 180"
        className="h-full w-full max-w-[260px] text-[#C8CDD6]"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M20 45H260M20 90H260M20 135H260M70 15V165M140 15V165M210 15V165"
          stroke="currentColor"
          strokeOpacity="0.06"
          strokeWidth="1"
        />
        {/* Tire outer & rim profile */}
        <circle cx="140" cy="90" r="64" stroke="currentColor" strokeOpacity="0.45" strokeWidth="2" />
        <circle cx="140" cy="90" r="56" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="6 4" />
        <circle cx="140" cy="90" r="44" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.5" />
        <circle cx="140" cy="90" r="39" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" />
        {/* Multi-spoke alloy wheel */}
        {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((angle) => {
          const rad = (angle * Math.PI) / 180;
          const x1 = 140 + Math.cos(rad) * 14;
          const y1 = 90 + Math.sin(rad) * 14;
          const x2 = 140 + Math.cos(rad + 0.04) * 43;
          const y2 = 90 + Math.sin(rad + 0.04) * 43;
          return (
            <line
              key={angle}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="currentColor"
              strokeOpacity="0.5"
              strokeWidth="1.75"
            />
          );
        })}
        {/* Balancing measurement arc */}
        <path
          d="M90 30 A72 72 0 0 1 190 30"
          stroke="#E86A28"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <circle cx="140" cy="18" r="3" fill="#E86A28" />
        {/* Center cap */}
        <circle cx="140" cy="90" r="14" fill="#14161A" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.5" />
        <circle cx="140" cy="90" r="5" stroke="#E86A28" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

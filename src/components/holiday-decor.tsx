import type { CSSProperties } from "react";

export function HolidayCrystal({ className = "" }: { className?: string }) {
  return <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true" focusable="false">
    {[0, 60, 120].map(angle => <g key={angle} transform={`rotate(${angle} 16 16)`}>
      <path d="M16 2v28M11 6l5 4 5-4M11 26l5-4 5 4" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
    </g>)}
    <circle cx="16" cy="16" r="2.4" fill="currentColor" />
  </svg>;
}

// Las demoras negativas distribuyen los copos por toda la pantalla desde el inicio.
const snow = Array.from({ length: 112 }, (_, i) => {
  const duration = 10 + (i * 7 % 15);
  return {
    x: ((i * 0.61803398875 + 0.11) % 1) * 100,
    size: i % 4 === 0 ? 18 + (i % 5) * 3 : 4 + (i * 3 % 6),
    duration,
    delay: -((i * 0.61803398875 % 1) * duration),
    drift: (i % 2 ? 1 : -1) * (15 + i * 13 % 42),
    crystal: i % 4 === 0,
  };
});

export function HolidayAtmosphere() {
  return <div className="holiday-atmosphere" aria-hidden="true">
    {snow.map((flake, i) => <span key={i} className={`holiday-snowflake${flake.crystal ? " is-crystal" : ""}${i % 3 === 0 ? " is-light" : ""}`}
      style={{ "--snow-x": `${flake.x}%`, "--snow-size": `${flake.size}px`, "--snow-time": `${flake.duration}s`,
        "--snow-delay": `${flake.delay}s`, "--snow-drift": `${flake.drift}px` } as CSSProperties}>
      {flake.crystal && <HolidayCrystal />}
    </span>)}
  </div>;
}

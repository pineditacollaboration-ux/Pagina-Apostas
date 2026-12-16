import type { CSSProperties } from "react";

export function HolidayCrystal({ className = "" }: { className?: string }) {
  return <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true" focusable="false">
    {[0, 60, 120].map(angle => <g key={angle} transform={`rotate(${angle} 16 16)`}>
      <path d="M16 2v28M11 6l5 4 5-4M11 26l5-4 5 4" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
    </g>)}
    <circle cx="16" cy="16" r="2.4" fill="currentColor" />
  </svg>;
}

// Una semilla fija mantiene la misma distribución al renderizar en servidor y cliente.
const snow = (() => {
  let seed = 0x72a4b19d;
  const random = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let n = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    n = (n + Math.imul(n ^ (n >>> 7), 61 | n)) ^ n;
    return ((n ^ (n >>> 14)) >>> 0) / 4294967296;
  };
  return Array.from({ length: 88 }, (_, i) => {
    const depth = random();
    const crystal = i % 7 === 0 || (depth > .82 && random() > .55);
    const duration = depth < .48 ? 23 + random() * 13 : depth < .84 ? 16 + random() * 9 : 12 + random() * 6;
    const phase = random();
    return {
      x: ((i + random()) / 88) * 100,
      size: crystal ? 13 + random() * 12 : depth < .48 ? 2 + random() * 3 : 4 + random() * 5,
      depth, crystal, variant: Math.floor(random() * 3),
      duration, delay: -phase * duration, reducedDelay: -phase * 42,
      sway: 12 + random() * 28, swayTime: 3 + random() * 5,
      rotation: (random() - .5) * 110,
      opacity: depth < .48 ? .25 + random() * .18 : .46 + random() * .25,
    };
  });
})();

const crystalBranches = [
  "M16 1.5v29M11 5l5 5 5-5M12 10l4 3 4-3M11 27l5-5 5 5M12 22l4-3 4 3",
  "M16 1v30M10 5l6 5 6-5M10 26l6-5 6 5M13 2l3 3 3-3M13 30l3-3 3 3",
  "M16 2v28M11 7l5 4 5-4M11 25l5-4 5 4M13 3l3 3 3-3M13 29l3-3 3 3",
];

export function HolidayAtmosphere() {
  return <div className="holiday-atmosphere" aria-hidden="true">
    <svg className="snow-symbols" width="0" height="0" focusable="false"><defs>
      {crystalBranches.map((branch, index) => <symbol key={branch} id={`sx-crystal-${index}`} viewBox="0 0 32 32">
        {[0, 60, 120].map(angle => <path key={angle} d={branch} transform={`rotate(${angle} 16 16)`} fill="none" stroke="currentColor" strokeWidth={index === 0 ? "1.15" : "1.5"} strokeLinecap="round" strokeLinejoin="round" />)}
        <circle cx="16" cy="16" r="2.1" fill="currentColor" />
      </symbol>)}
    </defs></svg>
    {snow.map((flake, i) => <span key={i} className={`holiday-snowflake ${flake.crystal ? "is-crystal" : "is-grain"} ${flake.depth < .48 ? "is-distant" : ""}`}
      style={{ "--snow-x": `${flake.x}%`, "--snow-size": `${flake.size}px`, "--snow-time": `${flake.duration}s`,
        "--snow-delay": `${flake.delay}s`, "--snow-reduced-delay": `${flake.reducedDelay}s`,
        "--snow-sway": `${flake.sway}px`, "--snow-sway-time": `${flake.swayTime}s`,
        "--snow-rotation": `${flake.rotation}deg`, "--snow-opacity": flake.opacity } as CSSProperties}>
      <span className="snow-drift">
        {flake.crystal ? <svg viewBox="0 0 32 32" focusable="false"><use href={`#sx-crystal-${flake.variant}`} /></svg> : <i />}
      </span>
    </span>)}
  </div>;
}

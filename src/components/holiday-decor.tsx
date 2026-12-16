import { useEffect, useState, type CSSProperties } from "react";

// Ilustraciones vectoriales propias, reutilizadas en las distintas páginas.
export function SantaHat({ id, className = "" }: { id: string; className?: string }) {
  return <svg className={className} viewBox="0 0 100 72" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id={`${id}-red`} x1="0" y1="0" x2=".8" y2="1">
        <stop stopColor="#ff7766" /><stop offset=".4" stopColor="#d52b36" /><stop offset="1" stopColor="#791a2d" />
      </linearGradient>
      <linearGradient id={`${id}-fur`} x1="0" y1="0" x2="0" y2="1">
        <stop stopColor="#fffdf1" /><stop offset=".55" stopColor="#f6eee0" /><stop offset="1" stopColor="#bdcbd2" />
      </linearGradient>
    </defs>
    <path d="M13 49C20 31 33 10 55 8c17-2 30 11 32 28-8-8-17-12-25-11 3 8 5 17 4 26Z"
      fill={`url(#${id}-red)`} stroke="#751c28" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M23 42C33 24 43 14 57 13c10 0 17 5 22 12M47 40c4-8 7-13 14-17" fill="none" stroke="#ff9b81" strokeOpacity=".55" strokeWidth="2" strokeLinecap="round" />
    <path d="M14 45c4-3 8-3 12-1 4-3 8-3 12-1 5-3 10-2 14 0 6-2 12-1 16 2 5-1 9 2 9 7l-2 8c-1 4-5 6-10 5L15 62c-6-1-9-5-7-10 1-3 3-5 6-7Z"
      fill={`url(#${id}-fur)`} stroke="#b4c0c4" strokeWidth="1.5" />
    <path d="M15 52c14-2 36-1 53 3" stroke="#fff" strokeOpacity=".7" strokeWidth="2" strokeLinecap="round" fill="none" />
    <path d="M87 32c3-1 5 1 6 3 4 1 5 4 4 7 1 4-2 7-6 8-4 3-9 1-11-2-4-2-5-7-2-10 1-4 5-6 9-6Z"
      fill={`url(#${id}-fur)`} stroke="#b4c0c4" strokeWidth="1.4" />
  </svg>;
}

export function HolidayCrystal({ className = "" }: { className?: string }) {
  return <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true" focusable="false">
    {[0, 60, 120].map(angle => <g key={angle} transform={`rotate(${angle} 16 16)`}>
      <path d="M16 2v28M11 6l5 4 5-4M11 26l5-4 5 4" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
    </g>)}
    <circle cx="16" cy="16" r="2.4" fill="currentColor" />
  </svg>;
}

type Twig = [number, number, number, number, number, number];
const twigs: Twig[] = [
  [225, 11, 202, 4, 184, 2], [215, 15, 203, 38, 191, 57],
  [191, 27, 162, 18, 140, 15], [181, 32, 173, 57, 151, 78],
  [155, 47, 129, 38, 103, 36], [145, 53, 132, 80, 110, 100],
  [116, 70, 88, 64, 67, 64], [105, 76, 93, 100, 72, 118],
  [76, 91, 52, 89, 32, 91], [63, 100, 51, 118, 31, 132],
];
const needles = (() => {
  const colors = ["#174b3e", "#21634c", "#318166", "#4c9a75", "#77ae84"];
  const paths = colors.map(() => "");
  for (const [j, [x, y, cx, cy, ex, ey]] of twigs.entries()) {
    for (let i = 1; i <= 12; i++) {
      const t = i / 13, u = 1 - t;
      const px = u * u * x + 2 * u * t * cx + t * t * ex;
      const py = u * u * y + 2 * u * t * cy + t * t * ey;
      const angle = Math.atan2(2 * u * (cy - y) + 2 * t * (ey - cy), 2 * u * (cx - x) + 2 * t * (ex - cx));
      for (const side of [-1, 1]) {
        const length = (8 + 9 * Math.sin(Math.PI * t)) * (.85 + ((i * 7 + j * 3) % 5) * .06);
        const a = angle + side * (.65 + (i % 3) * .12);
        const nx = px + Math.cos(a) * length, ny = py + Math.sin(a) * length;
        const color = (i + j * 2 + (side > 0 ? 1 : 0)) % colors.length;
        paths[color] += `M${px.toFixed(1)} ${py.toFixed(1)}L${nx.toFixed(1)} ${ny.toFixed(1)}`;
      }
    }
  }
  return colors.map((color, i) => ({ color, path: paths[i] }));
})();

export function HolidaySprig({ id, className = "" }: { id: string; className?: string }) {
  return <svg className={className} viewBox="0 0 250 165" aria-hidden="true" focusable="false">
    <defs>
      <radialGradient id={`${id}-bauble`} cx="32%" cy="25%" r="75%">
        <stop stopColor="#ffb38b" /><stop offset=".24" stopColor="#e85542" /><stop offset=".65" stopColor="#a51e30" /><stop offset="1" stopColor="#5b1927" />
      </radialGradient>
      <linearGradient id={`${id}-metal`} x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#fff0ad" /><stop offset=".5" stopColor="#e6ac4b" /><stop offset="1" stopColor="#92602d" />
      </linearGradient>
    </defs>
    <g fill="none" strokeLinecap="round">
      <path d="M248 3C174 17 111 77 20 122" stroke="#805f39" strokeWidth="3" />
      {twigs.map(([x, y, cx, cy, ex, ey], i) => <path key={i} d={`M${x} ${y}Q${cx} ${cy} ${ex} ${ey}`} stroke="#456443" strokeWidth="1.8" />)}
      {needles.map(({ color, path }) => <path key={color} d={path} stroke={color} strokeWidth="1.5" />)}
    </g>
    <g fill="#bc2735" stroke="#6e1b28" strokeWidth="1">
      <circle cx="190" cy="31" r="5" /><circle cx="199" cy="35" r="4.5" /><circle cx="184" cy="39" r="4.7" />
    </g>
    <g fill="#ffad80" opacity=".7"><circle cx="188.5" cy="29.5" r="1.3" /><circle cx="197.5" cy="33.5" r="1.1" /></g>
    <path d="M146 55v39" stroke="#e7bd72" strokeWidth="1.4" />
    <path d="M141 94h10l2 6h-14Z" fill={`url(#${id}-metal)`} stroke="#9a6936" />
    <circle cx="146" cy="115" r="16" fill={`url(#${id}-bauble)`} stroke="#782233" />
    <path d="M132 110q14 7 28 0m-27 9q13 7 26 0" stroke="#f8bd71" strokeOpacity=".75" fill="none" strokeWidth="1.5" />
    <ellipse cx="140" cy="107" rx="4" ry="2.5" fill="#fff1d1" opacity=".65" transform="rotate(-28 140 107)" />
    <path d="M105 27l2.5 6.5 6.5 2.5-6.5 2.5-2.5 6.5-2.5-6.5-6.5-2.5 6.5-2.5Z" fill="#ffe0a0" opacity=".9" />
  </svg>;
}

export function HolidayLights() {
  const colors = ["#f35d54", "#ffc86b", "#68c5a0", "#ffc86b", "#f35d54", "#91dce7"];
  return <svg className="holiday-lights" height="30" width="100%" aria-hidden="true" focusable="false">
    <defs>
      <pattern id="holiday-light-pattern" width="360" height="30" patternUnits="userSpaceOnUse">
        <path d="M0 5Q45 15 90 7T180 6t90 1 90-2" stroke="#365b49" strokeWidth="2.3" fill="none" />
        <path d="M0 3Q45 13 90 5T180 4t90 1 90-2" stroke="#c7d9cf" strokeOpacity=".7" strokeWidth="1.5" fill="none" />
        {colors.map((color, i) => {
          const x = 28 + i * 60, y = [9, 13, 7, 10, 11, 6][i];
          return <g key={i} transform={`translate(${x} ${y})`}>
            <circle cy="8" r="12" fill={color} opacity=".14" />
            <rect x="-2.6" y="0" width="5.2" height="4.5" rx="1.2" fill="#826b46" />
            <path d="M0 3c-4 3-4.5 7 0 11 4.5-4 4-8 0-11Z" fill={color} />
            <ellipse cx="-.8" cy="7" rx="1.1" ry="2.3" fill="#fff9e9" opacity=".78" />
          </g>;
        })}
      </pattern>
    </defs>
    <rect width="100%" height="30" fill="url(#holiday-light-pattern)" />
  </svg>;
}

const snow = Array.from({ length: 90 }, (_, i) => ({
  x: (i * 37 + 11) % 101,
  size: i % 5 === 0 ? 19 + (i % 4) * 4 : i % 3 === 0 ? 7 + (i % 4) : 3 + (i % 3),
  duration: 10 + (i * 7 % 15),
  delay: -(i * 11 % 25),
  drift: (i % 2 ? 1 : -1) * (18 + (i * 13 % 62)),
  crystal: i % 5 === 0,
}));

export function HolidayAtmosphere() {
  const [paused, setPaused] = useState(false);
  const [forced, setForced] = useState(false);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    try {
      const saved = localStorage.getItem("savagex-snow-paused");
      setPaused(saved === null ? reduced : saved === "true");
      setForced(saved === "false");
    } catch { setPaused(reduced); }
  }, []);
  function toggle() {
    setForced(true);
    setPaused(value => {
      try { localStorage.setItem("savagex-snow-paused", String(!value)); } catch { /* Almacenamiento opcional. */ }
      return !value;
    });
  }
  return <>
    <div className={`holiday-atmosphere${paused ? " is-paused" : ""}${forced ? " is-forced" : ""}`} aria-hidden="true">
      <svg className="holiday-sprite" width="0" height="0" focusable="false"><defs>
        <symbol id="holiday-snow-crystal" viewBox="0 0 32 32" fill="none">
          {[0, 60, 120].map(angle => <g key={angle} transform={`rotate(${angle} 16 16)`}>
            <path d="M16 1v30M10 5l6 5 6-5M10 27l6-5 6 5M13 2l3 3 3-3M13 30l3-3 3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>)}
          <circle cx="16" cy="16" r="2.2" fill="currentColor" />
        </symbol>
      </defs></svg>
      {snow.map((flake, i) => <span key={i} className={`holiday-snowflake${flake.crystal ? " is-crystal" : ""}${i % 7 === 0 ? " is-distant" : ""}`}
        style={{ "--snow-x": `${flake.x}%`, "--snow-size": `${flake.size}px`, "--snow-time": `${flake.duration}s`,
          "--snow-delay": `${flake.delay}s`, "--snow-drift": `${flake.drift}px` } as CSSProperties}>
        {flake.crystal && <svg viewBox="0 0 32 32" focusable="false"><use href="#holiday-snow-crystal" /></svg>}
      </span>)}
      <HolidaySprig id="snow-corner-left" className="holiday-corner holiday-corner-left" />
      <HolidaySprig id="snow-corner-right" className="holiday-corner holiday-corner-right" />
      <svg className="holiday-snow-bank" viewBox="0 0 1200 38" preserveAspectRatio="none" focusable="false">
        <defs><linearGradient id="holiday-bank-fill" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#b5dce4" stopOpacity=".8" /><stop offset="1" stopColor="#739eae" stopOpacity=".28" /></linearGradient></defs>
        <path d="M0 14Q45 1 94 13T195 16q56-12 111 0t103-1q48-9 96 2t107-2q59-11 116 2t110-2q46-8 91 2t104-1q50-10 91 0t86-2q47-10 90 0v24H0Z" fill="url(#holiday-bank-fill)" />
      </svg>
    </div>
    <button className="holiday-snow-toggle" type="button" onClick={toggle} aria-pressed={paused}
      title={paused ? "Activar nieve" : "Pausar nieve"} aria-label={paused ? "Activar nieve" : "Pausar nieve"}>
      <HolidayCrystal /><span>{paused ? "Activar nieve" : "Pausar nieve"}</span>
    </button>
  </>;
}

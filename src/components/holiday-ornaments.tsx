import { useId } from "react";

function useArtId(prefix: string) {
  return `${prefix}-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
}

// El dibujo comparte el espacio de la imagen de la mascota para seguir su tamaño.
export function MascotSnowHat() {
  const id = useArtId("hat");
  return <svg className="mascot-snow-hat" viewBox="0 0 384 690" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id={`${id}-cloth`} x1=".12" y1="0" x2=".8" y2="1">
        <stop stopColor="#ff9b69" /><stop offset=".25" stopColor="#db4437" /><stop offset=".65" stopColor="#a51d2a" /><stop offset="1" stopColor="#5b1721" />
      </linearGradient>
      <linearGradient id={`${id}-fur`} x1="0" y1="0" x2=".2" y2="1">
        <stop stopColor="#fffdf2" /><stop offset=".4" stopColor="#f5ede0" /><stop offset=".78" stopColor="#d1d6d5" /><stop offset="1" stopColor="#8e9aa2" />
      </linearGradient>
      <radialGradient id={`${id}-pom`} cx=".3" cy=".25" r=".8">
        <stop stopColor="#fffef2" /><stop offset=".6" stopColor="#e8e8dc" /><stop offset="1" stopColor="#a3aeb0" />
      </radialGradient>
    </defs>
    <g transform="rotate(-7 167 131)">
      <path d="M119 126c3-17 13-35 22-51 10-19 23-32 40-33 24-2 48 19 57 48 3 10 4 19 3 28-8-13-19-23-34-27-7-2-14-2-21 0 12 11 20 25 23 42Z"
        fill={`url(#${id}-cloth)`} stroke="#641a22" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M131 113c12-30 28-59 50-63 14-2 28 6 39 19M145 104c9-20 20-35 33-41M176 88c13-7 27-8 39-1"
        fill="none" stroke="#ffb284" strokeOpacity=".55" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M185 91c-8 5-12 13-13 22 8-9 15-14 26-15M202 96c14 4 25 13 33 26"
        fill="none" stroke="#681923" strokeOpacity=".7" strokeWidth="3" strokeLinecap="round" />
      <path d="M116 122c5-5 11-5 17-3 5-4 11-4 17-2 5-3 12-3 18-1 6-3 12-2 17 0 7-2 14 0 19 3 7 0 12 3 14 7l-2 13c-2 5-7 7-13 5-23-4-55-2-79 3-7 1-12-2-14-7l1-10c0-4 2-6 5-8Z"
        fill={`url(#${id}-fur)`} stroke="#a3aaab" strokeWidth="2" />
      <path d="M120 130c22-7 57-8 83-4" fill="none" stroke="#fffef4" strokeOpacity=".85" strokeWidth="3" strokeLinecap="round" />
      <path d="M238 111c3-3 8-2 10 1 5-1 9 2 10 6 4 4 3 9 0 12-1 5-5 8-10 8-4 3-10 2-13-2-5-1-8-5-8-10-2-4 1-10 5-12 2-2 4-3 6-3Z"
        fill={`url(#${id}-pom)`} stroke="#a3aaab" strokeWidth="1.8" />
      <path d="M235 119c3-4 8-5 13-4" fill="none" stroke="#fffdf0" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  </svg>;
}

export function HolidayBow({ className = "" }: { className?: string }) {
  const id = useArtId("bow");
  return <svg className={className} viewBox="0 0 100 76" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id={`${id}-satin`} x1="0" y1="0" x2=".8" y2="1">
        <stop stopColor="#ffb570" /><stop offset=".22" stopColor="#ee593b" /><stop offset=".48" stopColor="#b5252b" /><stop offset=".68" stopColor="#ed4935" /><stop offset="1" stopColor="#761928" />
      </linearGradient>
      <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#ffe9a7" /><stop offset=".48" stopColor="#e8a748" /><stop offset="1" stopColor="#875127" />
      </linearGradient>
    </defs>
    <g stroke="#761c26" strokeWidth="1.8" strokeLinejoin="round">
      <path d="M44 33c-7 12-11 23-16 38l-7-9-11 3c7-15 18-29 32-36Z" fill={`url(#${id}-satin)`} />
      <path d="M55 33c7 12 13 24 18 38l8-10 10 3c-6-14-18-28-34-35Z" fill={`url(#${id}-satin)`} />
      <path d="M46 28C35 12 21 5 9 7 1 13 7 31 19 37c10 5 22 1 29-5Z" fill={`url(#${id}-satin)`} />
      <path d="M54 28C65 12 79 5 91 7c8 6 2 24-10 30-10 5-22 1-29-5Z" fill={`url(#${id}-satin)`} />
    </g>
    <g fill="none" stroke="#ffd29a" strokeOpacity=".72" strokeLinecap="round">
      <path d="M12 11c10 0 22 7 30 15M88 11c-10 0-22 7-30 15" strokeWidth="2" />
      <path d="M40 38c-8 9-13 18-17 27M60 38c8 9 14 18 17 27" strokeWidth="1.4" />
    </g>
    <path d="M43 25q7-4 14 0l2 12q-9 6-18 0Z" fill={`url(#${id}-gold)`} stroke="#94602d" strokeWidth="1.6" />
    <path d="M46 27q4-2 8 0" fill="none" stroke="#fff2c3" strokeWidth="1.6" strokeLinecap="round" />
  </svg>;
}

export function HolidayTrim() {
  const id = useArtId("lights");
  const colors = ["#ff724b", "#ffc568", "#6fd2a0", "#ffb354", "#ef5d4c"];
  return <div className="holiday-trim" aria-hidden="true">
    <svg className="holiday-light-string" width="100%" height="29" focusable="false">
      <defs>
        {colors.map((color, i) => <radialGradient id={`${id}-glow-${i}`} key={color}>
          <stop stopColor={color} stopOpacity=".42" /><stop offset="1" stopColor={color} stopOpacity="0" />
        </radialGradient>)}
        <pattern id={`${id}-pattern`} width="330" height="29" patternUnits="userSpaceOnUse">
          <path d="M0 3Q33 13 66 7T132 5t66 2 66-1 66-3" fill="none" stroke="#483b26" strokeWidth="3" />
          <path d="M0 2Q33 12 66 6T132 4t66 2 66-1 66-3" fill="none" stroke="#b99559" strokeOpacity=".65" strokeWidth="1.2" />
          {colors.map((color, i) => <g key={color} transform={`translate(${28 + i * 66} ${[8, 7, 6, 8, 7][i]})`}>
            <circle cy="8" r="13" fill={`url(#${id}-glow-${i})`} />
            <rect x="-2.5" y="-1" width="5" height="5" rx="1" fill="#a48c60" />
            <path d="M0 3c-5 3-5 8 0 12 5-4 5-9 0-12Z" fill={color} stroke="#fff1cf" strokeOpacity=".45" strokeWidth=".7" />
            <ellipse cx="-1" cy="7" rx="1.1" ry="2.2" fill="#fff6d5" opacity=".85" />
          </g>)}
        </pattern>
      </defs>
      <rect width="100%" height="29" fill={`url(#${id}-pattern)`} />
    </svg>
    <HolidayBow className="trim-bow trim-bow-left" />
    <HolidayBow className="trim-bow trim-bow-right" />
  </div>;
}

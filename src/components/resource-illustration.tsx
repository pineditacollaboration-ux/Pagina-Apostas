import { useId } from "react";
import type { ResourceId } from "@/components/resource-data";

export function ResourceIllustration({ id }: { id: ResourceId }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const metal = `url(#${uid}-metal)`;
  const glass = `url(#${uid}-glass)`;
  const glow = `url(#${uid}-glow)`;
  return (
    <svg className={`resource-illustration illustration-${id}`} viewBox="0 0 320 240" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-metal`} x1="60" y1="20" x2="260" y2="220" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffdb9b" /><stop offset=".46" stopColor="#ff9348" /><stop offset="1" stopColor="#9b442b" />
        </linearGradient>
        <linearGradient id={`${uid}-glass`} x1="90" y1="38" x2="235" y2="198" gradientUnits="userSpaceOnUse">
          <stop stopColor="#543426" /><stop offset="1" stopColor="#211713" />
        </linearGradient>
        <radialGradient id={`${uid}-glow`}>
          <stop stopColor="#fc783b" stopOpacity=".26" /><stop offset="1" stopColor="#fc783b" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="165" cy="125" rx="150" ry="110" fill={glow} />
      <g stroke="#e89b62" strokeOpacity=".22" strokeWidth="1">
        <path d="M20 48h28m-14-14v28M274 182h24m-12-12v24M36 198l32-18m191-121 29-17" />
        <circle cx="48" cy="147" r="2" /><circle cx="275" cy="86" r="2" />
        <path d="M58 213h55m100-187h45" />
      </g>
      <g transform="rotate(-8 160 120)">
        <rect x="69" y="47" width="183" height="151" rx="20" fill="#140e0b" stroke="#78442c" />
        <rect x="64" y="39" width="183" height="151" rx="20" fill={glass} stroke={metal} strokeWidth="1.5" />
        <path d="M82 54h28m-28 5h15m116 116h16" stroke="#e7a36e" strokeOpacity=".6" strokeLinecap="round" />
        {id === "scanner" && <g stroke={metal} strokeWidth="2.5" strokeLinecap="round">
          <circle cx="155" cy="115" r="37" strokeOpacity=".28" />
          <circle cx="155" cy="115" r="27" strokeOpacity=".5" />
          <path d="M155 78a37 37 0 0 1 37 37m-37 37a37 37 0 0 1-37-37M155 91v48m-24-24h48" />
          <circle cx="155" cy="115" r="8" fill="#ffb86b" stroke="none" />
          <path d="M101 87V76h12m83 0h12v11m0 57v11h-12m-83 0h-12v-11" />
        </g>}
        {id === "anticheat" && <g stroke={metal} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
          <path d="M155 73c12 9 24 12 37 15v24c0 24-15 38-37 48-22-10-37-24-37-48V88c13-3 25-6 37-15Z" fill="#522d20" />
          <path d="M155 84c9 6 18 9 27 11v17c0 18-11 30-27 38-16-8-27-20-27-38V95c9-2 18-5 27-11Z" strokeOpacity=".5" />
          <path d="m141 115 10 10 20-23" strokeWidth="4" />
        </g>}
        {id === "servicios" && <g stroke={metal} strokeWidth="2.5" strokeLinecap="round">
          <path d="M102 89h107m-107 25h107m-107 25h107" strokeOpacity=".55" />
          <circle cx="137" cy="89" r="7" fill="#ffad64" /><circle cx="177" cy="114" r="7" fill="#ffad64" />
          <circle cx="148" cy="139" r="7" fill="#ffad64" />
        </g>}
      </g>
      <g fill="#ffbf79"><circle cx="59" cy="65" r="2" /><circle cx="260" cy="154" r="2.5" /></g>
    </svg>
  );
}

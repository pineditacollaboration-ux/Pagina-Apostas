import { useState } from "react";

export function PlayerAvatar({ name, src, className = "" }: { name: string; src: string | null; className?: string }) {
  const [failed, setFailed] = useState(false);
  const initials = name.trim().split(/\s+/).slice(0, 2).map(part => Array.from(part)[0] || "").join("").toLocaleUpperCase("es");
  return <span className={`player-avatar ${className}`} aria-hidden>
    <span>{initials || "SX"}</span>
    {src && !failed && <img src={src} alt="" onError={() => setFailed(true)} />}
  </span>;
}

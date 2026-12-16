import { useId } from "react";

export type TranscriptIconName = "archive" | "link" | "swords" | "trophy" | "messages" | "users" | "search" | "filter" | "image" | "clock" | "shield" | "check" | "hourglass" | "close" | "refresh" | "gamepad" | "wallet" | "coins" | "file" | "up" | "down" | "left" | "right" | "phone" | "monitor" | "mixed" | "list" | "medal" | "lock" | "info" | "warning" | "spark" | "bolt" | "settings" | "play" | "user" | "logout" | "target";

const emojiNames: Record<string, TranscriptIconName> = {
  trofeo: "trophy", siguiente: "right", anterior: "left", salir: "logout", partida: "swords",
  movil: "phone", mixto: "mixed", mediador: "shield", mediador_ocupado: "lock",
  mediador_fuera: "logout", mediador_disponible: "check", jugar: "play", inicio: "archive",
  herramientas: "settings", fila: "list", estadisticas: "medal", esperando: "hourglass",
  emulador: "monitor", confirmado: "check", configuracion: "settings", cancelar: "close",
  alerta: "warning", actualizar: "refresh",
};
const unicodeNames: Record<string, TranscriptIconName> = {
  "🏆": "trophy", "⚔": "swords", "🛡": "shield", "⏳": "hourglass", "⌛": "hourglass",
  "✅": "check", "✔": "check", "❌": "close", "✖": "close", "⚠": "warning",
  "🎮": "gamepad", "💰": "coins", "💵": "wallet", "💳": "wallet", "👥": "users",
  "👤": "user", "📋": "file", "📄": "file", "🔒": "lock", "🔄": "refresh",
  "📱": "phone", "🖥": "monitor", "💻": "monitor", "🔥": "bolt", "✨": "spark",
  "🎖": "medal", "🥇": "medal", "⚙": "settings", "🎯": "target", "💬": "messages",
  "📊": "medal", "🔁": "refresh", "🔔": "info", "ℹ": "info", "🧰": "settings",
};
export function namedTranscriptEmoji(name: string): TranscriptIconName | undefined {
  return emojiNames[name.toLowerCase()];
}
export function unicodeTranscriptEmoji(value: string): TranscriptIconName | undefined {
  return unicodeNames[value.replace(/[\uFE0E\uFE0F]/g, "")];
}

export function TranscriptIcon({ name, size = 20, label, className = "" }: {
  name: TranscriptIconName; size?: number; label?: string; className?: string;
}) {
  const id = useId().replace(/:/g, "");
  const fill = `url(#${id})`;
  const shapes: Record<TranscriptIconName, React.ReactNode> = {
    archive: <><path d="M3 7.5 5.5 4h13L21 7.5v12H3z" fill={fill}/><path d="M3 8h18M9 12h6"/></>,
    link: <><path d="m10 14 4-4M8.5 16.5l-1 1a4 4 0 0 1-5.7-5.7l4-4a4 4 0 0 1 5.7 0M15.5 7.5l1-1a4 4 0 0 1 5.7 5.7l-4 4a4 4 0 0 1-5.7 0" transform="translate(0 -1)"/></>,
    swords: <><path d="m3 3 8 3 9 12-2 2L6 11zM21 3l-8 3-3 4 3 3 5-2z" fill={fill}/><path d="m3 21 5-5m-4-2 6 6m8-4 3 5m-7-2 6-6"/></>,
    trophy: <><path d="M6 3h12l-1 7a5 5 0 0 1-10 0z" fill={fill}/><path d="M6 5H3v2a5 5 0 0 0 4 5m11-7h3v2a5 5 0 0 1-4 5m-5 3v4m-5 2h10m-8-2h6"/><path d="m12 6 1 2 2 .4-1.5 1.4.4 2-1.9-1-1.9 1 .4-2L9 8.4l2-.4z" strokeWidth="1"/></>,
    messages: <><path d="M4 4h16v12H9l-5 4z" fill={fill}/><path d="M8 8h8m-8 4h5"/></>,
    users: <><circle cx="9" cy="8" r="3" fill={fill}/><path d="M3 19v-2a6 6 0 0 1 12 0v2z" fill={fill}/><path d="M16 5a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5"/></>,
    search: <><circle cx="10.5" cy="10.5" r="6.5" fill={fill}/><path d="m15 15 5 5"/></>,
    filter: <><path d="M3 6h18M3 12h18M3 18h18"/><path d="M7 4v4m9 2v4m-6 2v4" strokeWidth="3"/></>,
    image: <><rect x="3" y="4" width="18" height="16" rx="3" fill={fill}/><circle cx="8" cy="9" r="1.5"/><path d="m4 17 5-5 3 3 3-4 5 6"/></>,
    clock: <><circle cx="12" cy="12" r="9" fill={fill}/><path d="M12 7v5l4 2"/></>,
    shield: <><path d="m12 2 8 4v6c0 5-4 8-8 10-4-2-8-5-8-10V6z" fill={fill}/><path d="m8 12 3 3 5-6"/></>,
    check: <><circle cx="12" cy="12" r="9" fill={fill}/><path d="m7.5 12 3 3 6-6"/></>,
    hourglass: <><path d="M6 3h12v3c0 3-3 4-5 6 2 2 5 3 5 6v3H6v-3c0-3 3-4 5-6-2-2-5-3-5-6z" fill={fill}/><path d="M6 3h12M6 21h12m-9-4h6M9 7h6"/></>,
    close: <><path d="m6 6 12 12M18 6 6 18" strokeWidth="2.5"/></>,
    refresh: <><path d="M20 9a8 8 0 0 0-14-3L3 9m0-5v5h5m-4 6a8 8 0 0 0 14 3l3-3m0 5v-5h-5"/></>,
    gamepad: <><path d="M7 7h10c3 0 4 3 5 9s-4 5-7 1H9c-3 4-8 5-7-1s2-9 5-9z" fill={fill}/><path d="M6 11v5m-2-2.5h4m7-1h.1m3 2h.1" strokeWidth="2"/></>,
    wallet: <><path d="M4 6h15v14H4zM4 6l13-3v3" fill={fill}/><path d="M15 11h6v5h-6z"/><path d="M17.5 13.5h.1" strokeWidth="2"/></>,
    coins: <><ellipse cx="9" cy="7" rx="6" ry="3" fill={fill}/><path d="M3 7v4c0 2 3 3 6 3m-6-3v4c0 2 3 3 6 3"/><ellipse cx="16" cy="14" rx="5" ry="3" fill={fill}/><path d="M11 14v4c0 4 10 4 10 0v-4"/></>,
    file: <><path d="M6 2h8l5 5v15H6z" fill={fill}/><path d="M14 2v6h5M9 12h7m-7 4h7"/></>,
    up: <path d="m5 15 7-7 7 7"/>,
    down: <path d="m5 9 7 7 7-7"/>,
    left: <path d="m15 5-7 7 7 7"/>,
    right: <path d="m9 5 7 7-7 7"/>,
    phone: <><rect x="7" y="2" width="10" height="20" rx="2" fill={fill}/><path d="M10 5h4m-3 14h2"/></>,
    monitor: <><rect x="2" y="3" width="20" height="14" rx="2" fill={fill}/><path d="M12 17v4m-5 0h10"/></>,
    mixed: <><path d="M2 4h15v11H2z" fill={fill}/><path d="M8 15v4m-4 0h8"/><rect x="15" y="9" width="7" height="13" rx="1.5" fill={fill}/><path d="M18 19h1"/></>,
    list: <><rect x="3" y="3" width="18" height="18" rx="3" fill={fill}/><path d="M7 8h2m3 0h5m-10 4h2m3 0h5m-10 4h2m3 0h5"/></>,
    medal: <><path d="m6 2 5 7m7-7-5 7M9 2l4 6" /><circle cx="12" cy="15" r="6" fill={fill}/><path d="m12 11 1 2 2 .4-1.5 1.4.4 2-1.9-1-1.9 1 .4-2L9 13.4l2-.4z" strokeWidth="1"/></>,
    lock: <><rect x="4" y="10" width="16" height="12" rx="2" fill={fill}/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v3"/></>,
    info: <><circle cx="12" cy="12" r="9" fill={fill}/><path d="M12 11v6m0-10h.1" strokeWidth="2.5"/></>,
    warning: <><path d="m12 3 10 18H2z" fill={fill}/><path d="M12 9v5m0 3h.1" strokeWidth="2"/></>,
    spark: <><path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z" fill={fill}/><path d="M19 3v4m-2-2h4"/></>,
    bolt: <path d="m13 2-9 12h7l-1 8 10-13h-7z" fill={fill}/>,
    settings: <><path d="m9 3 1-1h4l1 3 3 1 3 1v4l-2 2 1 4-3 3-3-1-3 2-3-2-3 1-3-3 1-4-2-2V7l3-1 3-1z" fill={fill}/><circle cx="12" cy="12" r="3"/></>,
    play: <path d="m7 3 14 9-14 9z" fill={fill}/>,
    user: <><circle cx="12" cy="7" r="4" fill={fill}/><path d="M4 21v-2a8 8 0 0 1 16 0v2z" fill={fill}/></>,
    logout: <><path d="M10 4H4v16h6m4-13 5 5-5 5m-6-5h11"/></>,
    target: <><circle cx="12" cy="12" r="9" fill={fill}/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></>,
  };
  return <svg className={`tr-svg-icon tr-icon-${name} ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" role={label ? "img" : undefined}
    aria-label={label} aria-hidden={label ? undefined : true}>
    <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox">
      <stop stopColor="#fff1d4" stopOpacity=".72"/><stop offset=".4" stopColor="currentColor" stopOpacity=".62"/><stop offset="1" stopColor="currentColor" stopOpacity=".16"/>
    </linearGradient></defs>{shapes[name]}
  </svg>;
}

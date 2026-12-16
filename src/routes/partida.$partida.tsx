import { createFileRoute } from "@tanstack/react-router";
import { Fragment, useMemo, useState, type ReactNode } from "react";
import { TranscriptIcon, namedTranscriptEmoji, unicodeTranscriptEmoji, type TranscriptIconName } from "@/components/transcript-icon";
import { getTranscript } from "@/data/transcript.functions";
import { HolidayLights, HolidaySprig, SantaHat } from "@/components/holiday-decor";
import type { DiscordComponent, DiscordEmbed, TranscriptMessage } from "@/data/transcript";
import { previewTranscript } from "@/data/transcript-preview";
import mascot from "@/assets/savagex-mascota.webp";
import novaAvatar from "@/assets/preview-nova.svg";
import ravenAvatar from "@/assets/preview-raven.svg";
import atlasAvatar from "@/assets/preview-atlas.svg";
import "./transcript.css";

export const Route = createFileRoute("/partida/$partida")({
  validateSearch: (search: Record<string, unknown>): { t: string } =>
    ({ t: typeof search.t === "string" && /^[A-Za-z0-9_-]{43}$/.test(search.t) ? search.t : "" }),
  loaderDeps: ({ search }) => ({ token: search.t }),
  loader: async ({ params, deps }) => {
    if (import.meta.env.DEV && params.partida === "vista-previa") {
      return { transcript: previewTranscript, preview: true, unavailable: false };
    }
    return { ...await getTranscript({ data: { ref: params.partida, token: deps.token } }), preview: false };
  },
  head: () => ({ meta: [
    { title: "Transcripción de la fila — SavageX Apostas" },
    { name: "robots", content: "noindex, nofollow, noarchive" },
    { name: "referrer", content: "no-referrer" },
  ] }),
  component: TranscriptPage,
});

function safeUrl(value?: string | null) {
  if (!value) return undefined;
  try { const url = new URL(value); return url.protocol === "https:" && !url.username && !url.password ? url.href : undefined; }
  catch { return undefined; }
}
function avatarUrl(value?: string | null) {
  if (import.meta.env.DEV && value) {
    const previews: Record<string, string> = { "preview:mascot": mascot, "preview:nova": novaAvatar,
      "preview:raven": ravenAvatar, "preview:atlas": atlasAvatar };
    if (previews[value]) return previews[value];
  }
  const safe = safeUrl(value);
  if (!safe) return undefined;
  const url = new URL(safe);
  return url.protocol === "https:" && url.hostname === "cdn.discordapp.com"
    && /^\/(?:avatars\/|embed\/avatars\/|icons\/|guilds\/\d+\/users\/\d+\/avatars\/)/.test(url.pathname) ? safe : undefined;
}
function Avatar({ name, url, userId, small = false }: { name: string; url?: string | null; userId?: string; small?: boolean }) {
  const [failed, setFailed] = useState<string[]>([]);
  const defaultImage = userId && /^\d{17,20}$/.test(userId)
    ? `https://cdn.discordapp.com/embed/avatars/${Number((BigInt(userId) >> 22n) % 6n)}.png` : undefined;
  const image = [avatarUrl(url), defaultImage].find(candidate => candidate && !failed.includes(candidate));
  return <span className={`tr-avatar ${small ? "small" : ""}`} aria-hidden>
    {image ? <img src={image} alt="" referrerPolicy="no-referrer" onError={() => setFailed(previous => [...previous, image])} />
      : userId ? <TranscriptIcon name="user" size={small ? 20 : 25} /> : name.slice(0, 1).toUpperCase()}
  </span>;
}
function dateLabel(value: string, full = false) {
  const normalized = value.includes("T") ? value : value.replace(" ", "T");
  const date = new Date(/(?:Z|[+-]\d\d:?\d\d)$/.test(normalized) ? normalized : normalized + "Z");
  if (Number.isNaN(date.getTime())) return "Fecha desconocida";
  return new Intl.DateTimeFormat("es", full
    ? { dateStyle: "full", timeStyle: "medium" }
    : { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit" }).format(date);
}
function messageTime(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : new Intl.DateTimeFormat("es", { hour: "2-digit", minute: "2-digit" }).format(date);
}
function messageDay(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Fecha desconocida" :
    new Intl.DateTimeFormat("es", { day: "numeric", month: "long", year: "numeric" }).format(date);
}
function colorHex(color?: number | null) {
  if (color == null || color === 0xffffff || color === 0) return "var(--tr-accent)";
  return color >= 0 && color <= 0xffffff ? `#${color.toString(16).padStart(6, "0")}` : "var(--tr-accent)";
}
function PlainText({ value }: { value: string }) {
  const pieces = value.split(/(\p{Extended_Pictographic}[\uFE0E\uFE0F]?(?:\p{Emoji_Modifier})?(?:\u200D\p{Extended_Pictographic}[\uFE0E\uFE0F]?(?:\p{Emoji_Modifier})?)*)/u);
  return <>{pieces.map((piece, i) => {
    const icon = unicodeTranscriptEmoji(piece);
    return icon ? <TranscriptIcon key={i} name={icon} size={21} label={piece} className="tr-inline-icon" /> : piece;
  })}</>;
}
function DiscordText({ value, message }: { value: string; message: TranscriptMessage }) {
  function inline(text: string, depth = 0): ReactNode[] {
    if (depth > 3) return [text];
    const pattern = /(<a?:[\w]+:\d+>|<@!?\d+>|<@&\d+>|<#\d+>|\*\*[^*\n]+\*\*|__[^_\n]+__|~~[^~\n]+~~|`[^`\n]+`|\[[^\]\n]+\]\(https?:\/\/[^\s)]+\)|https?:\/\/[^\s<>]+)/g;
    const parts: ReactNode[] = [];
    let last = 0;
    for (const match of text.matchAll(pattern)) {
      const token = match[0], index = match.index ?? 0;
      if (index > last) parts.push(<PlainText key={`text-${depth}-${last}`} value={text.slice(last, index)} />);
      const key = `${depth}-${index}`;
      const emoji = /^<(a?):(\w+):(\d+)>$/.exec(token);
      const mention = /^<@(!?)(\d+)>$/.exec(token);
      const role = /^<@&(\d+)>$/.exec(token);
      const channel = /^<#(\d+)>$/.exec(token);
      const link = /^\[([^\]]+)\]\((.+)\)$/.exec(token);
      if (emoji) {
        const icon = namedTranscriptEmoji(emoji[2]);
        parts.push(icon ? <TranscriptIcon key={key} name={icon} size={21} label={emoji[2]} className="tr-inline-icon" />
          : <img key={key} className="tr-emoji" alt={`:${emoji[2]}:`} src={`https://cdn.discordapp.com/emojis/${emoji[3]}.${emoji[1] ? "gif" : "png"}?size=32`} referrerPolicy="no-referrer" />);
      }
      else if (mention) parts.push(<span key={key} className="tr-mention">@{message.mentions.users[mention[2]] || "usuario"}</span>);
      else if (role) { const r = message.mentions.roles[role[1]]; parts.push(<span key={key} className="tr-mention" style={r?.color && r.color !== "#000000" ? { color: r.color } : undefined}>@{r?.name || "rol"}</span>); }
      else if (channel) parts.push(<span key={key} className="tr-mention">#{message.mentions.channels[channel[1]] || "canal"}</span>);
      else if (token.startsWith("**")) parts.push(<strong key={key}>{inline(token.slice(2, -2), depth + 1)}</strong>);
      else if (token.startsWith("__")) parts.push(<u key={key}>{inline(token.slice(2, -2), depth + 1)}</u>);
      else if (token.startsWith("~~")) parts.push(<s key={key}>{inline(token.slice(2, -2), depth + 1)}</s>);
      else if (token.startsWith("`")) parts.push(<code key={key}>{token.slice(1, -1)}</code>);
      else { const href = safeUrl(link ? link[2] : token); parts.push(href
        ? <a key={key} href={href} target="_blank" rel="noreferrer noopener">{link ? link[1] : token}</a> : token); }
      last = index + token.length;
    }
    if (last < text.length) parts.push(<PlainText key={`text-${depth}-${last}`} value={text.slice(last)} />);
    return parts;
  }
  const chunks = value.split("```");
  return <div className="tr-text">{chunks.map((chunk, index) => index % 2
    ? <pre key={index}><code>{chunk.replace(/^\w*\n/, "")}</code></pre>
    : <div key={index}>{chunk.split("\n").map((line, n) => {
      const quote = /^> ?/.test(line), heading = /^(#{1,3}) /.exec(line);
      return <div key={n} className={quote ? "tr-quote" : heading ? "tr-heading" : "tr-line"}>
        {inline(quote ? line.replace(/^> ?/, "") : heading ? line.slice(heading[0].length) : line) || "\u00a0"}
      </div>;
    })}</div>)}</div>;
}

type RenderProps = { message: TranscriptMessage; assetUrl: (value?: string | null) => string | undefined };
function EmbedCard({ embed, message, assetUrl }: RenderProps & { embed: DiscordEmbed }) {
  const image = assetUrl(embed.image?.url), thumb = assetUrl(embed.thumbnail?.url), video = assetUrl(embed.video?.url);
  const href = safeUrl(embed.url);
  return <div className="tr-embed" style={{ borderLeftColor: colorHex(embed.color) }}>
    <div className="tr-embed-body">
      <div className="tr-embed-main">
        {embed.author?.name && <div className="tr-embed-author">{embed.author.name}</div>}
        {embed.title && <div className="tr-embed-title">{href ? <a href={href} target="_blank" rel="noreferrer noopener"><PlainText value={embed.title} /></a> : <PlainText value={embed.title} />}</div>}
        {embed.description && <DiscordText value={embed.description} message={message} />}
        {!!embed.fields?.length && <div className="tr-fields">{embed.fields.map((field, i) =>
          <div key={i} className={field.inline ? "inline" : ""}><strong>{field.name}</strong><DiscordText value={field.value} message={message} /></div>)}</div>}
      </div>
      {thumb && <img className="tr-embed-thumb" src={thumb} alt="" loading="lazy" />}
    </div>
    {image && <img className="tr-embed-image" src={image} alt="Imagen del embed" loading="lazy" />}
    {video && <video className="tr-embed-image" src={video} controls preload="metadata" />}
    {embed.footer?.text && <div className="tr-embed-footer">{embed.footer.text}</div>}
  </div>;
}
function ComponentView({ component: c, message, assetUrl }: RenderProps & { component: DiscordComponent }) {
  const image = assetUrl(c.media?.url);
  if (c.type === 10) return <DiscordText value={c.content || ""} message={message} />;
  if (c.type === 11) return image ? <img className="tr-component-thumb" src={image} alt="" loading="lazy" /> : null;
  if (c.type === 12) return <div className="tr-gallery">{c.items?.map((item, i) => {
    const src = assetUrl(item.media?.url); return src ? <img key={i} src={src} alt="Archivo multimedia" loading="lazy" /> : null;
  })}</div>;
  if (c.type === 14) return <hr className="tr-separator" />;
  if (c.type === 2 || c.type === 3) return <span className="tr-discord-button">{c.label || c.placeholder || "Control de Discord"}</span>;
  const children = c.components?.map((child, i) => <ComponentView key={i} component={child} message={message} assetUrl={assetUrl} />);
  if (c.type === 9) return <div className="tr-component-section"><div>{children}</div>{c.accessory && <ComponentView component={c.accessory} message={message} assetUrl={assetUrl} />}</div>;
  if (c.type === 17) return <div className="tr-component-container" style={{ borderLeftColor: colorHex(c.accent_color) }}>{children}</div>;
  if (c.type === 1) return <div className="tr-discord-row">{children}</div>;
  return <>{children}</>;
}
function Message({ message: m, assetUrl }: RenderProps) {
  return <article className={`tr-message ${m.author.bot ? "bot" : ""} ${m.deleted ? "deleted" : ""}`}>
    <div className="tr-message-rail"><Avatar name={m.author.name} url={m.author.avatar} userId={m.author.id} /></div>
    <div className="tr-message-body">
      <div className="tr-message-meta"><strong style={m.author.color ? { color: m.author.color } : undefined}>{m.author.name}</strong>
        {m.author.bot && <span className="tr-app"><TranscriptIcon name="bolt" size={12} /> BOT</span>}<time dateTime={m.createdAt} title={dateLabel(m.createdAt)}>{messageTime(m.createdAt)}</time>
        {m.edited && <span className="tr-state">Editado</span>}{m.deleted && <span className="tr-state danger">Eliminado</span>}
      </div>
      {m.content && <DiscordText value={m.content} message={m} />}
      {m.embeds.map((embed, i) => <EmbedCard key={i} embed={embed} message={m} assetUrl={assetUrl} />)}
      {m.components.map((component, i) => <ComponentView key={i} component={component} message={m} assetUrl={assetUrl} />)}
      {m.attachments.map((file, i) => {
        const src = file.asset ? assetUrl(`asset:${file.asset}`) : undefined;
        if (!src) return <div className="tr-file" key={i}><TranscriptIcon name="file" size={16} /> {file.name} · Archivo no disponible</div>;
        if (file.mime?.startsWith("video/")) return <video className="tr-embed-image" key={i} src={src} controls preload="metadata" />;
        if (file.mime?.startsWith("audio/")) return <audio key={i} src={src} controls preload="metadata" />;
        return <img className="tr-embed-image" key={i} src={src} alt={file.name} loading="lazy" />;
      })}
    </div>
  </article>;
}

function ArchiveArtwork() {
  return <svg className="tr-artwork" viewBox="0 0 530 240" fill="none" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="tr-trace" x1="0" y1="0" x2="530" y2="0" gradientUnits="userSpaceOnUse">
        <stop stopColor="#ff7027" stopOpacity="0"/><stop offset="1" stopColor="#ff9e3d" stopOpacity=".8"/>
      </linearGradient>
    </defs>
    <g stroke="url(#tr-trace)" strokeWidth="1.1">
      <path d="M0 206 198 8h54L51 209M43 240 284 0h37L83 240M119 240 360 0M181 240 422 0M247 240 488 0M319 240 530 29M391 240l139-139"/>
      <path d="M35 191h78l55-55m146-83h68l43-43M289 203h94l67-67" strokeDasharray="3 5"/>
      <path d="M150 228 378 0h14L164 228z" fill="#ff7226" fillOpacity=".14" stroke="none"/>
    </g>
    <path d="M241 214h234" stroke="url(#tr-trace)" strokeWidth="1.5"/>
  </svg>;
}

function TranscriptPage() {
  const { transcript, unavailable, preview } = Route.useLoaderData();
  const { partida } = Route.useParams();
  const { t } = Route.useSearch();
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [person, setPerson] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const visible = useMemo(() => (transcript?.messages || []).filter(m => {
    if (person && m.author.id !== person) return false;
    if (filter === "deleted" && !m.deleted || filter === "edited" && !m.edited ||
      filter === "media" && !m.attachments.length && !JSON.stringify([m.embeds, m.components]).includes("asset:") ||
      filter === "human" && m.author.bot) return false;
    const needle = query.trim().toLocaleLowerCase("es");
    return !needle || JSON.stringify([m.content, m.author.name, m.embeds, m.components]).toLocaleLowerCase("es").includes(needle);
  }), [transcript, filter, query, person]);
  if (!transcript) return <div className="tr-page tr-error"><TranscriptIcon name="shield" size={42} /><h1>{unavailable ? "Transcripción no disponible" : "Enlace no válido"}</h1>
    <p>{unavailable ? "No se pudo conectar con el archivo de partidas. Inténtalo de nuevo más tarde." : "La transcripción no existe o el enlace está incompleto."}</p><a href="/">Volver a SavageX</a></div>;
  const m = transcript.metadata;
  const winners = m.teams[m.winnerTeam - 1] || [];
  const players = m.teams.flat();
  const individual = m.teams.length > 0 && m.teams.every(team => team.length === 1);
  const playerNumber = (id: string) => players.indexOf(id) + 1;
  const assetUrl = (value?: string | null) => preview && value === "asset:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" ? mascot : value && /^asset:[a-f0-9]{32}$/.test(value)
    ? `/partida-media/${encodeURIComponent(partida)}/${value.slice(6)}?t=${encodeURIComponent(t)}` : undefined;
  const copy = async () => {
    try { await navigator.clipboard.writeText(window.location.href); setCopied(true); window.setTimeout(() => setCopied(false), 2500); }
    catch { window.prompt("Copia el enlace de la transcripción", window.location.href); }
  };
  const filters: { id: string; label: string; icon: TranscriptIconName }[] = [
    { id: "all", label: "Todos", icon: "messages" }, { id: "deleted", label: "Eliminados", icon: "close" },
    { id: "edited", label: "Editados", icon: "file" }, { id: "media", label: "Multimedia", icon: "image" },
    { id: "human", label: "Sin bot", icon: "user" },
  ];
  return <div className="tr-page">
    {preview && <div className="tr-preview-banner">VISTA PREVIA · DATOS DE EJEMPLO</div>}
    <header className="tr-top"><HolidayLights /><div className="tr-top-inner">
      <div className="tr-brand"><Avatar name={m.guildName} url={m.guildIcon} /><SantaHat id="transcript-hat" className="tr-hat" /><div>
        <strong>SAVAGEX <span>APOSTAS</span></strong><p>Archivo de partidas</p></div></div>
      <button className="tr-copy" onClick={copy}><TranscriptIcon name={copied ? "check" : "link"} size={18} /> {copied ? "Copiado" : "Copiar enlace"}</button>
    </div></header>
    <section className="tr-hero" aria-label="Resumen de partida">
      <div className="tr-hero-main">
        <HolidaySprig id="transcript-sprig" className="tr-sprig" />
        <ArchiveArtwork />
        <div className="tr-hero-content">
          <div className="tr-eyebrow"><TranscriptIcon name="archive" size={17} /> TRANSCRIPCIÓN DE FILA</div>
          <h1>Partida <span>#{m.number}</span></h1>
          <p className="tr-hero-date"><TranscriptIcon name="clock" size={17} /> {dateLabel(m.endedAt, true)}</p>
        </div>
        {winners.length > 0 && <div className="tr-result"><div className="tr-result-icon"><TranscriptIcon name="trophy" size={29} /></div>
          <div><span>RESULTADO FINAL</span><strong>{individual ? `Jugador ${playerNumber(winners[0])}` : `Equipo ${m.winnerTeam}`}</strong>
            <small>{winners.map(id => m.people[id]?.name || "Usuario").join(" · ")}</small></div></div>}
        <img className="tr-hero-mascot" src={mascot} alt="Mascota de SavageX" />
      </div>
      <div className="tr-facts">
        <div><TranscriptIcon name="swords" size={22} /><span><small>Modalidad</small><strong>{m.format}</strong></span></div>
        <div><TranscriptIcon name="monitor" size={22} /><span><small>Plataforma</small><strong>{m.platform}</strong></span></div>
        <div><TranscriptIcon name="coins" size={22} /><span><small>Apuesta por jugador</small><strong>{new Intl.NumberFormat("es", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(m.stakeCents / 100)} US$</strong></span></div>
        <div><TranscriptIcon name="messages" size={22} /><span><small>Registro</small><strong>{transcript.messages.length} mensajes</strong></span></div>
      </div>
    </section>
    <div className="tr-layout">
      <aside className="tr-sidebar"><div className="tr-side-header"><div className="tr-side-title"><span className="tr-section-icon"><TranscriptIcon name="users" size={21} /></span><div><small>FICHA DE PARTIDA</small><strong>Participantes</strong></div></div>
        <p className="tr-side-hint">Selecciona un nombre para filtrar.</p>
        {person && <button type="button" className="tr-clear-person" onClick={() => setPerson(null)}>Mostrar todos</button>}
        </div><div className="tr-roster">
        {m.teams.map((team, i) => <section className="tr-team" key={i}>
          <h2 className={i === 1 ? "red" : ""}>{individual ? `Jugador ${i + 1}` : `Equipo ${i + 1}`} {m.winnerTeam === i + 1 && <span><TranscriptIcon name="trophy" size={13} /> Ganador</span>}</h2>
          {team.map(id => <button key={id} aria-pressed={person === id} className={person === id ? "selected" : ""} onClick={() => setPerson(person === id ? null : id)}>
            <Avatar name={m.people[id]?.name || "Usuario"} url={m.people[id]?.avatar || transcript.messages.find(message => message.author.id === id)?.author.avatar} userId={id} small />
            <span>{m.people[id]?.name || "Usuario"}{!individual && <small>Jugador {playerNumber(id)}</small>}</span>
          </button>)}
        </section>)}
        {m.mediatorId && <section className="tr-team tr-mediator"><h2><TranscriptIcon name="shield" size={15} /> Mediador</h2><button aria-pressed={person === m.mediatorId} className={person === m.mediatorId ? "selected" : ""}
          onClick={() => setPerson(person === m.mediatorId ? null : m.mediatorId)}>
          <Avatar name={m.people[m.mediatorId]?.name || "Mediador"} url={m.people[m.mediatorId]?.avatar || transcript.messages.find(message => message.author.id === m.mediatorId)?.author.avatar} userId={m.mediatorId} small />
          <span>{m.people[m.mediatorId]?.name || "Mediador"}</span></button></section>}
        </div>
      </aside>
      <section className="tr-feed" aria-label="Historial de la partida">
        <div className="tr-feed-head"><div className="tr-feed-title"><span className="tr-section-icon"><TranscriptIcon name="messages" size={22} /></span><div>
          <small>SECUENCIA DEL CANAL</small><strong>Registro de actividad</strong></div></div>
          <label className="tr-search"><TranscriptIcon name="search" size={18} /><input aria-label="Buscar mensajes" value={query} onChange={e => setQuery(e.target.value)} placeholder="Buscar mensajes..." /></label>
          <div className="tr-channel-name"><span>#</span> {m.channelName}</div>
          <div className="tr-filters">{filters.map(({ id, label, icon }) => <button key={id} aria-pressed={filter === id} className={filter === id ? "active" : ""} onClick={() => setFilter(id)}>
            <TranscriptIcon name={icon} size={16} />{label}</button>)}</div></div>
        <div className="tr-messages">
          {visible.length ? visible.map((message, index) => <Fragment key={message.id}>
            {(index === 0 || messageDay(visible[index - 1].createdAt) !== messageDay(message.createdAt)) &&
              <div className="tr-date-divider"><TranscriptIcon name="clock" size={14} /> {messageDay(message.createdAt)}</div>}
            <Message message={message} assetUrl={assetUrl} /></Fragment>)
            : <div className="tr-empty">No hay mensajes que coincidan con estos filtros.</div>}
        </div>
      </section>
    </div>
    <div className="tr-scroll"><button aria-label="Subir" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}><TranscriptIcon name="up" /></button>
      <button aria-label="Bajar" onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" })}><TranscriptIcon name="down" /></button></div>
  </div>;
}

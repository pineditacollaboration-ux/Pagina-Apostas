import { Link } from "@tanstack/react-router";
import { ArrowDownToLine, ArrowRight, Check, CircleAlert, ExternalLink, FileCheck2, Monitor, ShieldCheck } from "lucide-react";
import { useId } from "react";
import { DISCORD_URL } from "@/config/community";
import { resourceItems, type ResourceId } from "@/components/resource-data";
import { HolidayCrystal, HolidaySprig } from "@/components/holiday-decor";

function InterfacePreview({ id, product }: { id: ResourceId; product: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const shield = id === "anticheat";
  const services = id === "servicios";
  const accent = services ? "#d8ae69" : shield ? "#f08272" : "#9ae2ce";
  return <svg className="resource-preview-svg" viewBox="0 0 560 290" role="img" aria-label={`Ilustración de la interfaz de ${product}`}>
    <defs>
      <linearGradient id={`${uid}-panel`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#26343a" /><stop offset="1" stopColor="#10191e" /></linearGradient>
      <radialGradient id={`${uid}-glow`}><stop stopColor={accent} stopOpacity=".25" /><stop offset="1" stopColor={accent} stopOpacity="0" /></radialGradient>
      <pattern id={`${uid}-grid`} width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0v24" fill="none" stroke="#8db7b3" strokeOpacity=".14" /></pattern>
    </defs>
    <rect width="560" height="290" fill="#101b20" /><rect width="560" height="290" fill={`url(#${uid}-grid)`} />
    <ellipse cx="282" cy="143" rx="245" ry="146" fill={`url(#${uid}-glow)`} />
    <g transform="translate(43 29)">
      <rect x="4" y="8" width="474" height="224" rx="15" fill="#050b0e" opacity=".7" />
      <rect width="474" height="224" rx="15" fill={`url(#${uid}-panel)`} stroke="#658078" strokeOpacity=".65" />
      <path d="M0 34h474" stroke="#6e8882" strokeOpacity=".35" />
      {[0, 1, 2].map((n) => <circle key={n} cx={17 + n * 10} cy="17" r="2.8" fill={["#ed796c", "#e8b774", "#87cbb2"][n]} />)}
      <text x="53" y="21" fill="#c1d4cf" fontSize="10" fontFamily="system-ui" letterSpacing="1.2">{product.toUpperCase()}</text>
      <g transform="translate(26 53)">
        <rect width="144" height="145" rx="12" fill="#142126" stroke="#50716b" strokeOpacity=".6" />
        {services ? <g stroke={accent} fill="none" strokeWidth="2.4" strokeLinecap="round">
          {[0, 1, 2].map(n => <g key={n} transform={`translate(25 ${37 + n * 29})`}><path d="M0 0h94" strokeOpacity=".55" /><rect x={n === 1 ? 48 : 15 + n * 13} y="-6" width="15" height="12" rx="5" fill="#273a38" /><circle cx={n === 1 ? 56 : 23 + n * 13} cy="0" r="3" fill={accent} /></g>)}
        </g> : <g transform="translate(72 69)" stroke={accent} fill="none">
          {[30, 41, 52].map(r => <circle key={r} r={r} strokeOpacity={r === 41 ? ".65" : ".26"} strokeDasharray={r === 41 ? "9 5" : undefined} />)}
          {shield ? <><path d="M0-25 20-17v17c0 15-10 23-20 28C-10 23-20 15-20 0v-17Z" strokeWidth="2.5" /><path d="m-9 0 6 7 13-15" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" /></>
            : <><path d="M-37 0h74M0-37v74" strokeOpacity=".35" /><circle r="16" strokeWidth="2.5" /><path d="m11 11 13 13" strokeWidth="3" strokeLinecap="round" /><path d="M0 0 27-28" strokeWidth="2" /></>}
        </g>}
        <text x="72" y="132" textAnchor="middle" fill={accent} fontSize="8" fontFamily="system-ui" letterSpacing="1.5">{services ? "SERVICIOS" : shield ? "PROTECCIÓN" : "ANÁLISIS"}</text>
      </g>
      <g transform="translate(184 55)">
        <text x="0" y="10" fill="#e3ece8" fontSize="12" fontWeight="600" fontFamily="system-ui">{services ? "Estado del sistema" : shield ? "Monitor de sesión" : "Panel de análisis"}</text>
        <path d="M0 22h257" stroke="#536a64" strokeOpacity=".6" />
        {[0, 1, 2].map(n => <g key={n} transform={`translate(0 ${36 + n * 30})`}>
          <rect width="255" height="23" rx="5" fill="#1c2b2e" stroke="#3d554f" strokeOpacity=".6" />
          <circle cx="12" cy="11.5" r="3" fill={accent} /><rect x="23" y="9" width={67 + n * 17} height="4" rx="2" fill="#86a89d" opacity=".7" />
          <path d="m235 12 3 3 6-7" fill="none" stroke={accent} strokeWidth="1.6" strokeLinecap="round" />
        </g>)}
        <path d="M0 139h255" stroke={accent} strokeOpacity=".5" strokeDasharray="3 4" />
      </g>
    </g>
  </svg>;
}

export function ResourcePage({ id, available }: { id: ResourceId; available: boolean }) {
  const item = resourceItems.find((entry) => entry.id === id)!;
  const next = resourceItems[(resourceItems.indexOf(item) + 1) % resourceItems.length];
  const Icon = item.icon;
  return <div className={`resource-page resource-${id}`}>
    <div className="site-container resource-wrap">
      <nav className="resource-tabs" aria-label="Categorías de recursos">
        <Link to="/">Inicio</Link>
        {resourceItems.map(({ path, label, icon: TabIcon }) => <Link key={path} to={path} activeOptions={{ exact: true }}><TabIcon size={19} aria-hidden />{label}</Link>)}
      </nav>
      <section className="resource-heading">
        <HolidaySprig id={`resource-${id}-sprig`} className="resource-sprig" />
        <div className="resource-kicker"><HolidayCrystal /> {item.eyebrow}</div>
        <h1>{item.title}</h1>
        <p>{item.description}</p>
        <div className="resource-tags">{item.tags.map(tag => <span key={tag}><Check size={15} aria-hidden />{tag}</span>)}</div>
      </section>
      <div className="resource-grid">
        <section className="resource-card resource-visual">
          <div className="resource-card-top"><span><Icon size={21} aria-hidden /> Herramienta</span><span className="resource-platform"><Monitor size={15} aria-hidden /> Windows</span></div>
          <InterfacePreview id={id} product={item.product} />
          <div className="resource-caption"><div><h2>{item.product}</h2><p>{item.caption} · Vista ilustrativa</p></div><FileCheck2 size={25} aria-hidden /></div>
        </section>
        <section className="resource-card resource-steps">
          <div className="resource-steps-heading"><span className="resource-heading-icon"><Icon size={23} aria-hidden /></span><div><p>Guía rápida</p><h2>Pasos a seguir</h2></div></div>
          <ol>{item.steps.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, "0")}</span><p>{step}</p></li>)}</ol>
          <div className="resource-note"><ShieldCheck size={21} aria-hidden /><p>Descarga solo desde una fuente de confianza y revisa los permisos antes de ejecutar.</p></div>
        </section>
      </div>
      <div className="resource-actions">
        {available ? <a className="resource-primary" href={`/descarga/${id}`} rel="noreferrer"><ArrowDownToLine size={20} aria-hidden /> Descargar {id === "servicios" ? "activador" : item.label.toLowerCase()}</a>
          : <span className="resource-unavailable" role="status"><CircleAlert size={19} aria-hidden /> Descarga aún no disponible</span>}
        <a className="resource-secondary" href={DISCORD_URL} target="_blank" rel="noreferrer">Abrir Discord <ExternalLink size={17} aria-hidden /></a>
        <Link className="resource-next" to={next.path}>Ir a {next.label} <ArrowRight size={17} aria-hidden /></Link>
      </div>
    </div>
  </div>;
}

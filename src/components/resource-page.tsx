import { Link } from "@tanstack/react-router";
import { ArrowDownToLine, ArrowRight, ExternalLink, FileImage, Monitor, ShieldCheck } from "lucide-react";
import { useEffect } from "react";
import { DISCORD_URL } from "@/config/community";
import { resourceItems, type ResourceId } from "@/components/resource-data";
import { ResourceIllustration } from "@/components/resource-illustration";
import { preloadResourcePreview, resourcePreviews } from "@/components/resource-previews";

export function ResourcePage({ id }: { id: ResourceId }) {
  const item = resourceItems.find((entry) => entry.id === id)!;
  const next = resourceItems[(resourceItems.indexOf(item) + 1) % resourceItems.length];
  const Icon = item.icon;
  const preview = resourcePreviews[id];
  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData) return;
    const preloadOthers = () => resourceItems.forEach(resource => {
      if (resource.id !== id) preloadResourcePreview(resource.id);
    });
    if (typeof window.requestIdleCallback === "function") {
      const task = window.requestIdleCallback(preloadOthers, { timeout: 2000 });
      return () => window.cancelIdleCallback(task);
    }
    const task = window.setTimeout(preloadOthers, 500);
    return () => window.clearTimeout(task);
  }, [id]);
  return <div className={`resource-page resource-${id}`}>
    <div className="site-container resource-wrap">
      <nav className="resource-tabs" aria-label="Categorías de recursos">
        <Link to="/">Inicio</Link>
        {resourceItems.map(({ id: resourceId, path, label, icon: TabIcon }) => <Link key={path} to={path} activeOptions={{ exact: true }} onPointerEnter={() => preloadResourcePreview(resourceId)} onFocus={() => preloadResourcePreview(resourceId)}><TabIcon size={19} aria-hidden />{label}</Link>)}
      </nav>
      <section className="resource-heading">
        <div className="resource-heading-copy">
          <div className="resource-kicker"><Icon size={18} aria-hidden /> {item.eyebrow}</div>
          <h1>{item.title}</h1>
          <p>{item.description}</p>
          <div className="resource-tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        </div>
        <div className="resource-heading-art"><ResourceIllustration id={id} /></div>
      </section>
      <div className="resource-grid">
        <section className="resource-card resource-visual">
          <div className="resource-card-top"><span><FileImage size={20} aria-hidden /> Vista de la herramienta</span><span className="resource-platform"><Monitor size={15} aria-hidden /> Windows</span></div>
          <div className="resource-image-frame"><img className="resource-preview-image" src={preview.src} alt={`Captura de ${item.product}`} width={preview.width} height={preview.height} decoding="async" fetchPriority="high" /></div>
          <div className="resource-caption"><div><h2>{item.product}</h2><p>{item.caption}</p></div></div>
        </section>
        <section className="resource-card resource-steps">
          <div className="resource-steps-heading"><span className="resource-heading-icon"><Icon size={23} aria-hidden /></span><div><p>Guía rápida</p><h2>Pasos a seguir</h2></div></div>
          <ol>{item.steps.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, "0")}</span><p>{step}</p></li>)}</ol>
          {"systemItems" in item && <div className="resource-system-items">
            <h3>Elementos del sistema</h3>
            <div>{item.systemItems.map(name => <span key={name}>{name}</span>)}</div>
          </div>}
          <div className="resource-note"><ShieldCheck size={20} aria-hidden /><p>Verifica la fuente y los permisos antes de ejecutar cualquier archivo.</p></div>
        </section>
      </div>
      <div className="resource-actions">
        <a className="resource-primary" href={`/descarga/${id}`} rel="noreferrer"><ArrowDownToLine size={20} aria-hidden /> Descargar {id === "servicios" ? "activador" : item.label.toLowerCase()}</a>
        <a className="resource-secondary" href={DISCORD_URL} target="_blank" rel="noreferrer">Abrir Discord <ExternalLink size={17} aria-hidden /></a>
        <Link className="resource-next" to={next.path}>Ir a {next.label} <ArrowRight size={17} aria-hidden /></Link>
      </div>
    </div>
  </div>;
}

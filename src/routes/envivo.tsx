import { createFileRoute } from "@tanstack/react-router";
import { Activity, ListOrdered, Radio, Swords, WifiOff } from "lucide-react";
import { MatchCard } from "@/components/competition/match-card";
import { competitionQuery, formatStake, useCompetition } from "@/data/competition";
import { HolidayCrystal, HolidaySprig } from "@/components/holiday-decor";

export const Route = createFileRoute("/envivo")({
  head: () => ({ meta: [
    { title: "Filas en vivo — SavageX Apostas" },
    { name: "description", content: "Consulta las partidas activas y las filas de SavageX Apostas." },
    { property: "og:title", content: "Filas en vivo — SavageX Apostas" },
    { property: "og:description", content: "Partidas activas y filas de SavageX." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  loader: ({ context }) => context.queryClient.ensureQueryData({ ...competitionQuery, revalidateIfStale: true }),
  component: Live,
});

function Live() {
  const { data } = useCompetition(Route.useLoaderData());
  const matches = data.connected ? data.matches : [];
  const queues = data.connected ? data.queues : [];
  const waiting = queues.reduce((total, queue) => total + queue.count, 0);
  return (
    <div className="live-page">
      <section className="live-hero">
        <HolidaySprig id="live-sprig" className="live-sprig" />
        <div className="site-container live-hero-inner">
          <div>
            <div className={`live-connection ${data.connected ? "is-connected" : ""}`}>
              <span aria-hidden /> {data.connected ? "Bot conectado" : "Bot desconectado"}
            </div>
            <h1>Filas <em>en vivo</em></h1>
            <p>Consulta las partidas y las filas de SavageX en tiempo real.</p>
          </div>
          <div className="live-summary" role="group" aria-label="Resumen de actividad">
            <div><span className="live-summary-icon"><Swords aria-hidden /></span><strong>{data.connected ? matches.length : "—"}</strong><span className="live-summary-label">Partidas activas</span></div>
            <div><span className="live-summary-icon"><ListOrdered aria-hidden /></span><strong>{data.connected ? waiting : "—"}</strong><span className="live-summary-label">Jugadores en fila</span></div>
          </div>
        </div>
      </section>
      <div className="site-container live-content">
        <section aria-labelledby="active-title" className="live-section">
          <div className="live-section-heading"><div className="live-section-icon"><Swords aria-hidden /></div>
            <div><p><HolidayCrystal className="section-crystal" /> Actividad actual</p><h2 id="active-title">Partidas activas</h2></div>
            <span className="live-count">{data.connected ? matches.length : "—"}</span>
          </div>
          {matches.length ? <div className="cards-grid">{matches.map((m, i) => <MatchCard key={m.id} m={m} i={i} />)}</div>
            : <LiveEmpty connected={data.connected} kind="matches" />}
        </section>
        <section aria-labelledby="queues-title" className="live-section">
          <div className="live-section-heading"><div className="live-section-icon"><ListOrdered aria-hidden /></div>
            <div><p><HolidayCrystal className="section-crystal" /> Jugadores en espera</p><h2 id="queues-title">Filas abiertas</h2></div>
            <span className="live-count">{data.connected ? queues.length : "—"}</span>
          </div>
          {queues.length ? <div className="cards-grid">{queues.map(q => <article key={q.id} className="match-card live-queue-card">
            <div className="match-mode">{q.format} · {q.platform}</div>
            <h3>Fila {q.fila} <span>{q.count}/2</span></h3>
            <p>{formatStake(q.stakeCents)} por jugador</p>
          </article>)}</div> : <LiveEmpty connected={data.connected} kind="queues" />}
        </section>
      </div>
    </div>
  );
}

function LiveEmpty({ connected, kind }: { connected: boolean; kind: "matches" | "queues" }) {
  const Icon = !connected ? WifiOff : kind === "matches" ? Swords : Radio;
  return <div className="live-empty" role="status">
    <div className="live-empty-icon"><Icon size={32} strokeWidth={1.6} aria-hidden /></div>
    <div><h3>{!connected ? "Conexión interrumpida" : kind === "matches" ? "Sin partidas activas" : "Sin jugadores en fila"}</h3>
      <p>{!connected ? "La página volverá a consultar al bot automáticamente." : kind === "matches"
        ? "Las partidas aparecerán aquí cuando se creen en Discord."
        : "Las filas se mostrarán aquí cuando los jugadores se unan."}</p></div>
    <Activity className="live-empty-decoration" size={88} strokeWidth={0.8} aria-hidden />
  </div>;
}

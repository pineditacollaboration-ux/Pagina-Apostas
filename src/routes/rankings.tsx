import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, CalendarDays, Clock3, Flame, Medal, Trophy } from "lucide-react";
import { competitionQuery, useCompetition, type RankingPeriod } from "@/data/competition";
import { HolidayCrystal, HolidaySprig, SantaHat } from "@/components/holiday-decor";

export const Route = createFileRoute("/rankings")({
  head: () => ({ meta: [
    { title: "Rankings — SavageX Apostas" },
    { name: "description", content: "Clasificación de jugadores por victorias, partidas y racha." },
    { property: "og:title", content: "Rankings — SavageX Apostas" },
    { property: "og:description", content: "Clasificación de jugadores de SavageX." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  loader: ({ context }) => context.queryClient.ensureQueryData({ ...competitionQuery, revalidateIfStale: true }),
  component: Rankings,
});

const periods = [
  { key: "week", label: "Semana", title: "Clasificación semanal", icon: CalendarDays },
  { key: "month", label: "Mes", title: "Clasificación mensual", icon: CalendarDays },
  { key: "all", label: "Histórico", title: "Clasificación histórica", icon: Clock3 },
] as const;

function Rankings() {
  const [period, setPeriod] = useState<RankingPeriod>("week");
  const { data } = useCompetition(Route.useLoaderData());
  const players = data.connected ? data.rankings[period] : [];
  const selected = periods.find(p => p.key === period)!;
  return <div className="rank-page">
    <section className="live-hero rank-hero">
      <HolidaySprig id="rank-sprig" className="live-sprig" />
      <div className="site-container live-hero-inner">
        <div>
          <div className={`live-connection ${data.connected ? "is-connected" : ""}`}><span aria-hidden />{data.connected ? "Bot conectado" : "Bot desconectado"}</div>
          <h1>Rankings <em>SavageX</em></h1>
          <p>Clasificación de jugadores según sus resultados registrados.</p>
        </div>
        <div className="rank-hero-icon" aria-hidden><Trophy size={52} strokeWidth={1.5} /><SantaHat id="rank-hat" className="rank-hat" /></div>
      </div>
    </section>
    <div className="site-container rank-content">
      <div className="rank-filter-row">
        <div><p><HolidayCrystal className="section-crystal" /> Clasificación</p><h2>{selected.title}</h2>
          <small>{period === "all" ? "Incluye ajustes manuales. La racha se calcula con partidas registradas."
            : "Se calcula con las partidas finalizadas en este período."}</small></div>
        <div className="rank-periods" role="group" aria-label="Período del ranking">
          {periods.map(({ key, label, icon: Icon }) => <button key={key} type="button" aria-pressed={period === key}
            onClick={() => setPeriod(key)} className={period === key ? "selected" : ""}><Icon size={19} aria-hidden />{label}</button>)}
        </div>
      </div>
      {players.length ? <div className="rank-table-wrap"><table className="rank-table">
        <thead><tr><th>Posición</th><th>Jugador</th><th>Victorias</th><th className="rank-games">Partidas</th><th className="rank-streak">Racha</th></tr></thead>
        <tbody>{players.map((p, i) => <tr key={p.id}>
          <td><span className={`rank-position ${i < 3 ? "is-top" : ""}`}>{i < 3 && <Medal size={19} aria-hidden />}{String(i + 1).padStart(2, "0")}</span></td>
          <td><strong>{p.name}</strong><small className="rank-mobile-stats">{p.games} partidas · racha {p.streak}</small></td>
          <td className="rank-wins">{p.wins}</td><td className="rank-games">{p.games}</td><td className="rank-streak"><span className="rank-flame"><Flame size={17} aria-hidden />{p.streak}</span></td>
        </tr>)}</tbody>
      </table></div> : <div className="rank-empty" role="status">
        <div className="rank-empty-icon"><Trophy size={36} strokeWidth={1.6} aria-hidden /></div>
        <h3>{data.connected ? "Aún no hay resultados" : "Bot desconectado"}</h3>
        <p>{data.connected ? "Los jugadores aparecerán aquí cuando se registren partidas finalizadas en este período."
          : "El ranking se actualizará cuando vuelva la conexión con el bot."}</p>
        <Link to="/envivo" className="rank-empty-link">Ver filas en vivo <ArrowRight size={19} aria-hidden /></Link>
      </div>}
    </div>
  </div>;
}

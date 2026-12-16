import { createFileRoute } from "@tanstack/react-router";
import { Activity, ShieldCheck, Swords, Trophy, Users, WifiOff, type LucideIcon } from "lucide-react";
import { CutButton, DISCORD_URL, MatchCard, SectionTitle } from "@/components/site";
import mascot from "@/assets/savagex-mascota.webp";
import { competitionQuery, useCompetition } from "@/data/competition";
import { HolidayCrystal, HolidaySprig, SantaHat } from "@/components/holiday-decor";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "SavageX Apostas" },
    { name: "description", content: "Partidas en vivo, rankings y comunidad competitiva de Free Fire en Discord." },
    { property: "og:title", content: "SavageX Apostas" },
    { property: "og:description", content: "Partidas en vivo, rankings y comunidad competitiva." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  loader: ({ context }) => context.queryClient.ensureQueryData({ ...competitionQuery, revalidateIfStale: true }),
  component: Index,
});

function Index() {
  const { data } = useCompetition(Route.useLoaderData());
  const stats = [
    { value: data.connected ? data.stats.played : "—", label: "Partidas finalizadas", icon: Swords },
    { value: data.connected ? data.stats.players : "—", label: "Jugadores participantes", icon: Users },
    { value: data.connected ? data.stats.inGame : "—", label: "Partidas en curso", icon: Activity },
    { value: data.connected ? data.stats.mediators : "—", label: "Mediadores disponibles", icon: ShieldCheck },
  ];
  return (
    <>
      <section className="hero-section">
        <div className="hero-atmosphere" aria-hidden />
        <div className="site-container hero-layout">
          <div className="hero-copy">
            <div className="holiday-edition"><HolidayCrystal /> Edición navideña</div>
            <p className="hero-eyebrow">Comunidad de Free Fire</p>
            <h1 className="hero-title">SavageX <span className="hero-title-brand">Apostas</span></h1>
            <p className="hero-description">Partidas mediadas, rankings y eventos para la comunidad competitiva de Free Fire.</p>
            <div className="hero-actions">
              <CutButton href={DISCORD_URL}>Entrar al Discord</CutButton>
              <CutButton to="/envivo" variant="ghost">Ver partidas</CutButton>
            </div>
          </div>
          <div className="mascot-stage" aria-label="Mascota oficial de SavageX Apostas">
            <HolidaySprig id="hero-sprig" className="hero-sprig" />
            <div className="mascot-stage-aura" aria-hidden />
            <span className="mascot-stage-orbit mascot-stage-orbit-one" aria-hidden />
            <span className="mascot-stage-orbit mascot-stage-orbit-two" aria-hidden />
            <div className="holiday-mascot"><img className="hero-mascot" src={mascot} alt="Mascota de SavageX Apostas" /><SantaHat id="mascot-hat" className="mascot-hat" /></div>
          </div>
        </div>
      </section>

      <div className="home-dashboard">
      <section className="home-stats" aria-label="Estadísticas de la comunidad">
        <div className="site-container">
          <div className="home-stats-heading"><p><HolidayCrystal className="section-crystal" /> Comunidad SavageX</p><h2>Resumen de actividad</h2></div>
          <div className="stats-grid">
          {stats.map(({ value, label, icon: Icon }) => (
            <div key={label} className="stat-item">
              <span className="stat-icon"><Icon size={23} aria-hidden /></span>
              <div><strong>{value}</strong><p>{label}</p></div>
            </div>
          ))}
          </div>
        </div>
      </section>

      <div className={`site-container home-feed-grid ${data.connected && (data.matches.length || data.rankings.week.length) ? "has-results" : ""}`}>
      <section className="home-feed-section">
        <div className="section-heading-row">
          <SectionTitle kicker="Ahora mismo" title="Partidas en vivo" />
          <CutButton to="/envivo" variant="ghost">Todas las partidas</CutButton>
        </div>
        {data.connected && data.matches.length ? <div className="cards-grid">{data.matches.slice(0, 3).map((m, i) => <MatchCard key={m.id} m={m} i={i} />)}</div>
          : <HomeEmpty connected={data.connected} icon={Swords} title="Sin partidas activas" description="Las partidas aparecerán aquí cuando se creen en Discord." />}
      </section>

      <section className="home-feed-section">
        <div className="section-heading-row">
          <SectionTitle kicker="Clasificación" title="Ranking semanal" />
          <CutButton to="/rankings" variant="ghost">Ver ranking</CutButton>
        </div>
        {data.connected && data.rankings.week.length ? <div className="cards-grid">
          {data.rankings.week.slice(0, 3).map((p, i) => (
            <article key={p.id} className={`player-card ${i === 0 ? "player-first" : ""}`}>
              <div className="player-rank"><Trophy size={21} aria-hidden /> #{i + 1}</div>
              <h3>{p.name}</h3>
              <p>{p.wins} victorias <span>·</span> racha {p.streak}</p>
            </article>
          ))}
        </div> : <HomeEmpty connected={data.connected} icon={Trophy} title="Sin resultados esta semana" description="El ranking se actualizará cuando se registren victorias." />}
      </section>
      </div>
      </div>
    </>
  );
}

function HomeEmpty({ connected, icon: Icon, title, description }: {
  connected: boolean; icon: LucideIcon; title: string; description: string;
}) {
  const Symbol = connected ? Icon : WifiOff;
  return <div className="home-empty" role="status">
    <span className="home-empty-icon"><Symbol size={30} strokeWidth={1.7} aria-hidden /></span>
    <div><h3>{connected ? title : "Bot desconectado"}</h3>
      <p>{connected ? description : "Los datos se actualizarán cuando vuelva la conexión."}</p></div>
  </div>;
}

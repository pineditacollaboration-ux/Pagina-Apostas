import { createFileRoute, Link } from "@tanstack/react-router";
import { Activity, ArrowRight, LogOut, Trophy, UserRound, Swords, Flame, History } from "lucide-react";
import { PlayerAvatar } from "@/components/player-avatar";
import { DiscordIcon } from "@/components/discord-icon";
import { DISCORD_URL } from "@/config/community";
import { getMyProfile } from "@/data/profile.functions";
import { HolidayCrystal, HolidaySprig } from "@/components/holiday-decor";

export const Route = createFileRoute("/perfil")({
  validateSearch: (search: Record<string, unknown>): { error?: string; reason?: string } => ({
    ...(typeof search.error === "string" ? { error: search.error } : {}),
    ...(typeof search.reason === "string" ? { reason: search.reason } : {}),
  }),
  loader: () => getMyProfile(),
  head: () => ({ meta: [{ title: "Mi perfil — SavageX Apostas" }, { name: "robots", content: "noindex, nofollow" }] }),
  component: Profile,
});

const configHelp: Record<string, string> = {
  client_id: "Revisa DISCORD_CLIENT_ID en Netlify. Debe contener el ID numérico de la aplicación de Discord.",
  client_secret: "Falta DISCORD_CLIENT_SECRET en la configuración del servidor de Netlify.",
  session_secret: "Revisa AUTH_SESSION_SECRET en Netlify. Debe tener al menos 32 caracteres.",
  redirect_uri: "Revisa DISCORD_REDIRECT_URI en Netlify. Debe ser una URL válida que termine en /auth/discord/callback.",
};

function Profile() {
  const { user, stats } = Route.useLoaderData();
  const { error, reason } = Route.useSearch();
  if (!user) return <div className="site-container profile-page">
    <section className="profile-login-card">
      <HolidaySprig id="login-sprig" className="profile-sprig" />
      <div className="profile-icon"><UserRound size={34} aria-hidden /></div>
      <p className="profile-kicker">Cuenta de jugador</p>
      <h1>Tu perfil SavageX</h1>
      <p>Inicia sesión con Discord para consultar tus partidas, victorias y racha.</p>
      {error && <div role="alert" className="profile-alert">{error === "config"
        ? (reason && Object.hasOwn(configHelp, reason) ? configHelp[reason] : "El inicio de sesión todavía no está configurado. Revisa la configuración de Discord.")
        : "No se pudo completar el inicio de sesión. Inténtalo de nuevo."}</div>}
      <a href="/auth/discord" className="profile-login-button"><DiscordIcon /> Iniciar sesión con Discord <ArrowRight size={19} aria-hidden /></a>
    </section>
  </div>;
  return <div className="site-container profile-page">
    <section className="profile-heading">
      <HolidaySprig id="profile-sprig" className="profile-sprig" />
      <div className="profile-cover" aria-hidden>
        <svg viewBox="0 0 640 240" preserveAspectRatio="xMaxYMid slice">
          <defs>
            <linearGradient id="profile-ribbon" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#f07826" stopOpacity=".04" />
              <stop offset=".5" stopColor="#f07826" stopOpacity=".34" />
              <stop offset="1" stopColor="#d9442f" stopOpacity=".04" />
            </linearGradient>
          </defs>
          <path d="M70 240 332 0h90L160 240Z M215 240 477 0h37L252 240Z M330 240 592 0h48L378 240Z" fill="url(#profile-ribbon)" />
          <g fill="none" stroke="#e7b83c">
            <path d="M97 240 359 0m-117 240L504 0m-148 240L618 0" opacity=".32" />
            <path d="M0 199C190 207 403 148 640 30" strokeWidth="1.5" opacity=".32" />
            <path d="M135 215C328 180 468 126 640 47" strokeWidth="3" opacity=".55" />
          </g>
        </svg>
      </div>
      <div className="profile-identity-row">
        <PlayerAvatar key={user.avatarUrl || user.name} name={user.name} src={user.avatarUrl} className="profile-avatar" />
        <div className="profile-identity"><p className="profile-kicker">Perfil de jugador</p><h1>{user.name}</h1><p className="profile-identity-caption"><DiscordIcon size={18} /> Cuenta de Discord</p></div>
        <form action="/auth/logout" method="post"><button className="profile-logout" type="submit"><LogOut size={19} aria-hidden /> Cerrar sesión</button></form>
      </div>
    </section>
    {user.joinStatus !== "joined" && <div className="profile-join-notice" role="status">
      <DiscordIcon size={22} />
      <span>{user.joinStatus === "pending" ? "Completa la verificación de Discord en el servidor."
        : user.joinStatus === "outside" ? "Tu cuenta aún no está en el servidor de SavageX."
        : "No pudimos verificar tu estadía en el servidor."}</span>
      {user.joinStatus === "outside" || user.joinStatus === "pending"
        ? <a href={DISCORD_URL} target="_blank" rel="noreferrer">Abrir servidor <ArrowRight size={17} aria-hidden /></a>
        : <a href="/auth/discord">Verificar con Discord <ArrowRight size={17} aria-hidden /></a>}
    </div>}
    <>
      <div className="profile-section-title"><p><HolidayCrystal className="section-crystal" /> Rendimiento</p><h2>Estadísticas</h2></div>
      <div className="profile-stats">
        {([{ label: "Partidas", value: stats?.played, icon: Swords }, { label: "Victorias", value: stats?.wins, icon: Trophy },
          { label: "Racha actual", value: stats?.streak, icon: Flame }]).map(({ label, value, icon: Icon }) =>
          <div className="profile-stat" key={label}>
            <span className="profile-stat-icon"><Icon size={27} aria-hidden /></span>
            <div><strong aria-label={value == null ? "Dato no disponible" : undefined}>{value ?? "—"}</strong><span>{label}</span></div>
          </div>)}
      </div>
      {stats ? <section className="profile-history"><div className="profile-history-heading"><p>Actividad del jugador</p><h2>Partidas recientes</h2></div>
        {stats.recent.length ? <div className="profile-history-list">{stats.recent.map((match, i) =>
          <div key={`${match.endedAt}-${i}`}><span><Activity size={19} aria-hidden /> {match.format} · {match.platform}</span>
            <strong>{match.result}</strong></div>)}</div> : <div className="profile-empty" role="status">
          <span><History size={28} aria-hidden /></span><div><h3>Aún no hay partidas</h3><p>Tu historial aparecerá aquí cuando finalices una partida.</p></div>
          <Link to="/envivo">Ver filas <ArrowRight size={18} aria-hidden /></Link>
        </div>}
      </section> : <div className="profile-alert profile-stats-notice" role="status">
        <span>No se pudieron consultar tus estadísticas.</span><a href="/perfil">Reintentar</a>
      </div>}
    </>
  </div>;
}

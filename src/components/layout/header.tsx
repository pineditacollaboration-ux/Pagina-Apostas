import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, House, Layers3, LogIn, Radio, Trophy } from "lucide-react";
import { resourceItems } from "@/components/resource-data";
import { DiscordIcon } from "@/components/discord-icon";
import type { SessionUser } from "@/data/profile";
import mascot from "@/assets/savagex-mascota.webp";
import { HolidayLights, SantaHat } from "@/components/holiday-decor";

export function Logo() {
  return (
    <Link to="/" aria-label="SavageX Apostas, inicio" className="brand-lockup">
      <span className="brand-mark"><img src={mascot} alt="" width={72} height={72} className="h-full w-full object-contain" /><SantaHat id="brand-hat" className="brand-hat" /></span>
      <span className="brand-name">SavageX <small>Apostas</small></span>
    </Link>
  );
}

const nav = [
  { to: "/", label: "Inicio", icon: House },
  { to: "/envivo", label: "En vivo", icon: Radio },
  { to: "/rankings", label: "Rankings", icon: Trophy },
] as const;

export function Header({ user }: { user: SessionUser | null }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const resourceActive = resourceItems.some((item) => item.path === pathname);
  return (
    <header className="site-header">
      <HolidayLights />
      <div className="site-container header-inner">
        <Logo />
        <nav aria-label="Navegación principal" className="site-nav">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: true }} className="nav-link"><n.icon size={20} strokeWidth={1.8} aria-hidden />{n.label}</Link>
          ))}
          <details className={`resource-menu ${resourceActive ? "is-active" : ""}`}>
            <summary className="nav-link"><Layers3 size={20} strokeWidth={1.8} aria-hidden />Recursos<ChevronDown size={15} aria-hidden /></summary>
            <div className="resource-menu-panel">
              {resourceItems.map(({ path, label, icon: Icon }) => <Link key={path} to={path} className="resource-menu-link" onClick={(event) => { const details = event.currentTarget.closest("details"); if (details) details.open = false; }}><Icon size={20} aria-hidden />{label}</Link>)}
            </div>
          </details>
        </nav>
        {user ? <Link to="/perfil" preload={false} className="header-discord">
          <DiscordIcon size={23} /> Mi perfil
        </Link> : <a href="/auth/discord" className="header-discord"><LogIn size={22} aria-hidden /> Iniciar sesión</a>}
      </div>
    </header>
  );
}

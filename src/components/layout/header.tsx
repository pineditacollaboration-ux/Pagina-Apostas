import { Link } from "@tanstack/react-router";
import { House, LogIn, Radio, Trophy } from "lucide-react";
import { ResourceMenu } from "@/components/resource-menu";
import { DiscordIcon } from "@/components/discord-icon";
import type { SessionUser } from "@/data/profile";
import mascot from "@/assets/savagex-mascota.webp";
import { HolidayTrim } from "@/components/holiday-ornaments";

export function Logo() {
  return (
    <Link to="/" aria-label="SavageX Apostas, inicio" className="brand-lockup">
      <span className="brand-mark"><img src={mascot} alt="" width={72} height={72} className="h-full w-full object-contain" /></span>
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
  return (
    <header className="site-header">
      <HolidayTrim />
      <div className="site-container header-inner">
        <Logo />
        <nav aria-label="Navegación principal" className="site-nav">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: true }} className="nav-link"><n.icon size={20} strokeWidth={1.8} aria-hidden />{n.label}</Link>
          ))}
          <ResourceMenu />
        </nav>
        {user ? <Link to="/perfil" preload={false} className="header-discord">
          <DiscordIcon size={23} /> Mi perfil
        </Link> : <a href="/auth/discord" className="header-discord"><LogIn size={22} aria-hidden /> Iniciar sesión</a>}
      </div>
    </header>
  );
}

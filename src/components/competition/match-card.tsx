import { Swords } from "lucide-react";
import { formatStake, type Match } from "@/data/competition";

export function MatchCard({ m, i }: { m: Match; i: number }) {
  const live = m.state === "En juego";
  return (
    <article className="match-card" style={{ animationDelay: `${i * 70}ms` }}>
      <div className="match-card-top">
        <span className="match-mode"><Swords size={18} aria-hidden /> {m.format} · {m.platform}</span>
        <span className={live ? "match-status is-live" : "match-status"}><i />{m.state}</span>
      </div>
      <div className="match-versus">
        <strong>{m.teams[0]?.join(" · ") || "Equipo 1"}</strong><span>VS</span><strong>{m.teams[1]?.join(" · ") || "Equipo 2"}</strong>
      </div>
      <div className="match-card-bottom"><span>Por jugador</span><b>{formatStake(m.stakeCents)}</b></div>
    </article>
  );
}

import { queryOptions, useQuery } from "@tanstack/react-query";
import { getCompetition } from "@/data/competition.functions";

export type RankingPeriod = "week" | "month" | "all";
export type Player = { id: string; name: string; wins: number; games: number; streak: number };
export type Match = { id: string; format: string; platform: string; stakeCents: number;
  state: "En juego" | "Confirmando"; teams: string[][] };
export type Queue = { id: string; format: string; platform: string; fila: number; stakeCents: number; count: number };
export type Competition = { connected: true; updatedAt: string;
  stats: { played: number; players: number; inGame: number; mediators: number };
  matches: Match[]; queues: Queue[]; rankings: Record<RankingPeriod, Player[]>;
} | { connected: false };

export const competitionQuery = queryOptions({
  queryKey: ["competition"],
  queryFn: () => getCompetition(),
  staleTime: 15000,
  refetchInterval: 20000,
  refetchOnWindowFocus: true,
});

export function useCompetition(initialData: Competition) {
  return useQuery({ ...competitionQuery, initialData });
}

export function formatStake(cents: number) {
  return new Intl.NumberFormat("es", { style: "currency", currency: "USD", currencyDisplay: "code" }).format(cents / 100);
}

import { z } from "zod";
import type { Competition } from "@/data/competition";
import { botApiRequest } from "./bot-api.server";

const player = z.object({ id: z.string(), name: z.string(), wins: z.number(), games: z.number(), streak: z.number() });
const schema = z.object({
  updatedAt: z.string(),
  stats: z.object({ played: z.number(), players: z.number(), inGame: z.number(), mediators: z.number() }),
  matches: z.array(z.object({ id: z.string(), format: z.string(), platform: z.string(), stakeCents: z.number(),
    state: z.enum(["En juego", "Confirmando"]), teams: z.array(z.array(z.string())) })),
  queues: z.array(z.object({ id: z.string(), format: z.string(), platform: z.string(), fila: z.number(), stakeCents: z.number(), count: z.number() })),
  rankings: z.object({ week: z.array(player), month: z.array(player), all: z.array(player) }),
});

export async function fetchCompetition(): Promise<Competition> {
  try {
    const response = await botApiRequest("/v1/competition", 15000);
    if (!response.ok) return { connected: false };
    return { connected: true, ...schema.parse(await response.json()) };
  } catch {
    return { connected: false };
  }
}

import { z } from "zod";
import type { PlayerProfile } from "@/data/profile";
import { botApiRequest } from "./bot-api.server";

const profileSchema = z.object({ played: z.number(), wins: z.number(), streak: z.number(),
  recent: z.array(z.object({ result: z.enum(["Victoria", "Derrota", "Sin resultado"]), format: z.string(),
    platform: z.string(), endedAt: z.string().nullable() })) });

export async function fetchPlayerProfile(id: string): Promise<PlayerProfile | null> {
  if (!/^\d{17,20}$/.test(id)) return null;
  try {
    const response = await botApiRequest(`/v1/profile/${id}`, 10000);
    return response.ok ? profileSchema.parse(await response.json()) : null;
  } catch { return null; }
}

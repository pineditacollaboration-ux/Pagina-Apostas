export type SessionUser = { name: string; avatarUrl: string | null; joinStatus?: "joined" | "pending" | "outside" | "unknown" | "failed" };
export type PlayerProfile = { played: number; wins: number; streak: number; recent: {
  result: "Victoria" | "Derrota" | "Sin resultado"; format: string; platform: string; endedAt: string | null;
}[] };
export type MyProfile = { user: SessionUser | null; stats: PlayerProfile | null };

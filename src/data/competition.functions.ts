import { createServerFn } from "@tanstack/react-start";
import type { Competition } from "@/data/competition";

export const getCompetition = createServerFn({ method: "GET" }).handler(async (): Promise<Competition> => {
  const { fetchCompetition } = await import("@/data/competition.server");
  return fetchCompetition();
});

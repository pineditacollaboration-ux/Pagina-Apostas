import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/auth/discord/callback")({
  server: { handlers: { GET: async ({ request }) => {
    const { finishDiscordLogin } = await import("@/data/auth.server");
    return finishDiscordLogin(request);
  } } },
});

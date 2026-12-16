import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/auth/discord")({
  server: { handlers: { GET: async () => {
    const { beginDiscordLogin } = await import("@/data/auth.server");
    return beginDiscordLogin();
  } } },
});

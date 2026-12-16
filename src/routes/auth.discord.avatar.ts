import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/auth/discord/avatar")({
  server: { handlers: { GET: async ({ request }) => {
    const { discordAvatar } = await import("@/data/avatar.server");
    return discordAvatar(request);
  } } },
});

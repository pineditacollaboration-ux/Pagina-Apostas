import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/descarga/$recurso")({
  server: { handlers: { GET: async ({ params }) => {
    const { serveResource } = await import("@/data/resources.server");
    return serveResource(params.recurso);
  } } },
});

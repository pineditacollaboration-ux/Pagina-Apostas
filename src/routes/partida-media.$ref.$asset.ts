import { createFileRoute } from "@tanstack/react-router";
import { isSafeMedia } from "@/lib/security-policy";

export const Route = createFileRoute("/partida-media/$ref/$asset")({
  server: { handlers: { GET: async ({ request, params }) => {
    const { readTranscriptAsset } = await import("@/data/transcript.server");
    try {
      const token = new URL(request.url).searchParams.get("t") || "";
      const asset = await readTranscriptAsset(params.ref, token, params.asset);
      if (!asset || !isSafeMedia(asset.mime_type, asset.data.byteLength)) return new Response(null, { status: 404 });
      return new Response(new Uint8Array(asset.data), { headers: {
        "Content-Type": asset.mime_type, "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff", "Referrer-Policy": "no-referrer",
        "Content-Disposition": "inline",
        "Content-Security-Policy": "default-src 'none'; sandbox",
      } });
    } catch { return new Response(null, { status: 503 }); }
  } } },
});

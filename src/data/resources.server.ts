import { existsSync, createReadStream, statSync } from "node:fs";
import { join } from "node:path";
import { Readable } from "node:stream";
import type { ResourceId } from "@/components/resource-data";

const resources = {
  scanner: { file: "KellerSS.exe", env: "SAVAGEX_SCANNER_DOWNLOAD_URL" },
  anticheat: { file: "KellerGuard.exe", env: "SAVAGEX_ANTICHEAT_DOWNLOAD_URL" },
  servicios: { file: "KellerServices.exe", env: "SAVAGEX_SERVICIOS_DOWNLOAD_URL" },
} satisfies Record<ResourceId, { file: string; env: string }>;

const releaseBase = "https://github.com/pineditacollaboration-ux/Pagina-Apostas/releases/download/recursos-v1/";

function downloadLocation(id: ResourceId): { url: string } | { path: string; file: string } | null {
  const resource = resources[id];
  const value = process.env[resource.env]?.trim();
  if (value) {
    try {
      const url = new URL(value);
      if (url.protocol === "https:" && !url.username && !url.password) return { url: url.href };
    } catch { /* Una dirección inválida queda deshabilitada. */ }
  }
  if (import.meta.env.DEV) {
    const path = join(process.cwd(), "exes", resource.file);
    if (existsSync(path) && statSync(path).isFile()) return { path, file: resource.file };
  }
  return { url: new URL(resource.file, releaseBase).href };
}

export function resourceAvailability(): Record<ResourceId, boolean> {
  return { scanner: !!downloadLocation("scanner"), anticheat: !!downloadLocation("anticheat"), servicios: !!downloadLocation("servicios") };
}

export function serveResource(id: string): Response {
  if (!Object.hasOwn(resources, id)) return new Response(null, { status: 404 });
  const location = downloadLocation(id as ResourceId);
  if (!location) return new Response("Descarga no disponible", { status: 404 });
  if ("url" in location) return new Response(null, { status: 302, headers: { Location: location.url, "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" } });
  const stream = Readable.toWeb(createReadStream(location.path)) as ReadableStream<Uint8Array>;
  return new Response(stream, { headers: {
    "Content-Type": "application/octet-stream", "Content-Disposition": `attachment; filename="${location.file}"`,
    "X-Content-Type-Options": "nosniff", "Cache-Control": "private, no-store",
  } });
}

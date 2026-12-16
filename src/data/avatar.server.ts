import { readSession } from "@/data/auth.server";

const avatars = new Map<string, { bytes: ArrayBuffer; contentType: string; expires: number }>();

export async function discordAvatar(request: Request): Promise<Response> {
  const session = readSession(request);
  if (!session) return new Response(null, { status: 401 });
  const hash = session.avatar && /^[a-zA-Z0-9_]+$/.test(session.avatar) ? session.avatar : null;
  const key = `${session.id}:${hash || "default"}`;
  const headers = (contentType: string) => ({
    "Content-Type": contentType, "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff",
  });
  const cached = avatars.get(key);
  if (cached && cached.expires > Date.now()) return new Response(cached.bytes, { headers: headers(cached.contentType) });
  const url = hash
    ? `https://cdn.discordapp.com/avatars/${session.id}/${hash}.webp?size=256`
    : `https://cdn.discordapp.com/embed/avatars/${Number((BigInt(session.id) >> 22n) % 6n)}.png`;
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(5000) });
    const contentType = response.headers.get("content-type")?.split(";")[0] || "";
    if (!response.ok || !["image/webp", "image/png", "image/jpeg", "image/gif"].includes(contentType)) {
      return new Response(null, { status: 502 });
    }
    const bytes = await response.arrayBuffer();
    if (bytes.byteLength > 4 * 1024 * 1024) return new Response(null, { status: 502 });
    if (avatars.size >= 500) avatars.clear();
    avatars.set(key, { bytes, contentType, expires: Date.now() + 600000 });
    return new Response(bytes, { headers: headers(contentType) });
  } catch { return new Response(null, { status: 502 }); }
}

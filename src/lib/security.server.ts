import { randomBytes } from "node:crypto";
import { getRequest, getRequestIP, setResponseHeader } from "@tanstack/react-start/server";
import { contentSecurityPolicy } from "./security-policy";

const nonces = new WeakMap<Request, string>();

export function requestNonce() {
  const request = getRequest();
  let nonce = nonces.get(request);
  if (!nonce) {
    nonce = randomBytes(24).toString("base64");
    nonces.set(request, nonce);
  }
  return nonce;
}

export function setSecurityHeaders() {
  const nonce = requestNonce();
  setResponseHeader("Content-Security-Policy", contentSecurityPolicy(nonce, import.meta.env.DEV));
  setResponseHeader("X-Content-Type-Options", "nosniff");
  setResponseHeader("X-Frame-Options", "DENY");
  setResponseHeader("Referrer-Policy", "no-referrer");
  setResponseHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=(), usb=()");
  setResponseHeader("Cross-Origin-Opener-Policy", "same-origin");
  if (import.meta.env.PROD) setResponseHeader("Strict-Transport-Security", "max-age=31536000");
}

type Bucket = { count: number; reset: number };
const buckets = new Map<string, Bucket>();

export function rateLimit(path: string): Response | null {
  const kind = path.startsWith("/auth/") ? "auth" : path.startsWith("/partida-media/") || path.startsWith("/partida/")
    ? "transcript" : path.startsWith("/_serverFn/") ? "functions" : null;
  if (!kind) return null;
  // Solo la dirección del transporte. Los encabezados reenviados pueden ser falsificados.
  const ip = getRequestIP();
  if (!ip) return null;
  const now = Date.now();
  const limits = { auth: [30, 600000], transcript: [120, 60000], functions: [600, 60000] } as const;
  const [limit, duration] = limits[kind];
  if (buckets.size >= 10000) {
    for (const [key, bucket] of buckets) if (bucket.reset <= now) buckets.delete(key);
  }
  const key = `${kind}:${ip}`;
  let bucket = buckets.get(key);
  if (!bucket || bucket.reset <= now) {
    if (!bucket && buckets.size >= 10000) return new Response("Demasiadas solicitudes", { status: 429, headers: { "Retry-After": "60", "Cache-Control": "no-store" } });
    bucket = { count: 0, reset: now + duration };
    buckets.set(key, bucket);
  }
  if (++bucket.count > limit) return new Response("Demasiadas solicitudes", { status: 429, headers: {
    "Retry-After": String(Math.ceil((bucket.reset - now) / 1000)), "Cache-Control": "no-store",
  } });
  return null;
}

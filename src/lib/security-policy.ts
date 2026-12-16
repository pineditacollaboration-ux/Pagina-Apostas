export function contentSecurityPolicy(nonce: string, development: boolean) {
  const scripts = development ? "'self' 'unsafe-inline' 'unsafe-eval'" : `'self' 'nonce-${nonce}'`;
  return [
    "default-src 'self'", `script-src ${scripts}`, "object-src 'none'", "base-uri 'self'",
    "frame-ancestors 'none'", "form-action 'self'", "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' data: https://fonts.gstatic.com", "img-src 'self' data: blob: https://cdn.discordapp.com https://media.discordapp.net",
    "media-src 'self' blob:", `connect-src 'self'${development ? " ws: wss:" : ""}`,
    "worker-src 'self' blob:", ...(development ? [] : ["script-src-attr 'none'"]),
  ].join("; ");
}

const mediaTypes = new Set([
  "image/png", "image/jpeg", "image/gif", "image/webp",
  "video/mp4", "video/webm", "audio/ogg", "audio/mpeg", "audio/wav",
]);

export function isSafeMedia(type: string, size: number) {
  return mediaTypes.has(type) && Number.isSafeInteger(size) && size > 0 && size <= 8 * 1024 * 1024;
}

export function validTranscriptRef(ref: string, token: string) {
  return /^\d{17,20}:\d{1,10}$/.test(ref) && /^[A-Za-z0-9_-]{43}$/.test(token);
}

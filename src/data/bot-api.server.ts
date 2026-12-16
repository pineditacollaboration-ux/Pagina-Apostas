export function botApiRequest(path: "/v1/competition" | `/v1/profile/${string}`, timeout: number) {
  const endpoint = new URL(process.env.SAVAGEX_BOT_API_URL || "http://127.0.0.1:3210/v1/competition");
  const local = ["127.0.0.1", "localhost", "[::1]"].includes(endpoint.hostname);
  const key = process.env.SAVAGEX_API_KEY;
  if (endpoint.username || endpoint.password || endpoint.search || endpoint.hash
    || (endpoint.protocol !== "https:" && !(local && endpoint.protocol === "http:"))
    || (key && key.length < 32) || (!local && !key)) {
    throw new Error("Configuración de API no segura");
  }
  endpoint.pathname = path;
  return fetch(endpoint, {
    headers: { "X-SavageX-Client": "website", ...(key ? { Authorization: `Bearer ${key}` } : {}) },
    signal: AbortSignal.timeout(timeout), cache: "no-store", redirect: "error",
  });
}

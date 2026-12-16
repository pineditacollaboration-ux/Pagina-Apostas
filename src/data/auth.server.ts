import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { parseEnv } from "node:util";

// El archivo local está ignorado por Git. En producción se usan variables de entorno.
try { process.loadEnvFile?.(); } catch { /* No hay archivo .env local. */ }

type Membership = "joined" | "pending" | "outside" | "unknown";
type Session = { id: string; name: string; avatar: string | null; exp: number; issuedAt?: number;
  joinStatus?: Membership | "failed"; membershipCheckedAt?: number };
type OAuthState = { state: string; verifier: string; exp: number };
const sessionName = (secure: boolean) => secure ? "__Host-sx_session" : "sx_session";
const stateName = (secure: boolean) => secure ? "__Host-sx_oauth" : "sx_oauth";
const statePath = (secure: boolean) => secure ? "/" : "/auth/discord";
const dayMs = 24 * 60 * 60 * 1000;
const sessionSeconds = 90 * dayMs / 1000;
const maxSessionMs = 365 * dayMs;

function oauthConfig() {
  const clientId = process.env.DISCORD_CLIENT_ID;
  const clientSecret = process.env.DISCORD_CLIENT_SECRET;
  const secret = process.env.AUTH_SESSION_SECRET;
  const redirect = process.env.DISCORD_REDIRECT_URI || (process.env.NODE_ENV !== "production"
    ? "http://127.0.0.1:5173/auth/discord/callback" : undefined);
  if (!clientId || !/^\d{17,20}$/.test(clientId)) return { settings: null, problem: "client_id" } as const;
  if (!clientSecret) return { settings: null, problem: "client_secret" } as const;
  if (!secret || secret.length < 32) return { settings: null, problem: "session_secret" } as const;
  if (!redirect) return { settings: null, problem: "redirect_uri" } as const;
  try {
    const url = new URL(redirect);
    if (url.protocol !== "https:" && !(url.protocol === "http:" && ["127.0.0.1", "localhost"].includes(url.hostname))) return { settings: null, problem: "redirect_uri" } as const;
    if (url.pathname !== "/auth/discord/callback" || url.search || url.hash) return { settings: null, problem: "redirect_uri" } as const;
    return { settings: { clientId, secret, redirect: url.toString(), secure: url.protocol === "https:", origin: url.origin,
      clientSecret }, problem: null } as const;
  } catch { return { settings: null, problem: "redirect_uri" } as const; }
}

function config() { return oauthConfig().settings; }

function signature(value: string, secret: string) {
  return createHmac("sha256", secret).update(value).digest("base64url");
}
function seal(value: object, secret: string) {
  const payload = Buffer.from(JSON.stringify(value)).toString("base64url");
  return `${payload}.${signature(payload, secret)}`;
}
function unseal<T extends { exp: number }>(value: string | undefined, secret: string): T | null {
  if (!value || value.length > 4096) return null;
  const [payload, sig, extra] = value.split(".");
  if (!payload || !sig || extra) return null;
  const actual = Buffer.from(sig);
  const expected = Buffer.from(signature(payload, secret));
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as T;
    return Number.isFinite(data.exp) && data.exp > Date.now() ? data : null;
  } catch { return null; }
}
function cookieValue(request: Request, name: string) {
  return request.headers.get("cookie")?.split(";").map(part => part.trim())
    .find(part => part.startsWith(`${name}=`))?.slice(name.length + 1);
}
function cookie(name: string, value: string, maxAge: number, secure: boolean, path = "/") {
  return `${name}=${value}; Path=${path}; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure ? "; Secure" : ""}`;
}
function redirectTo(location: string, cookies: string[] = []) {
  const headers = new Headers({ Location: location, "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" });
  for (const value of cookies) headers.append("Set-Cookie", value);
  return new Response(null, { status: 303, headers });
}

export function readSession(request: Request): Session | null {
  const settings = config();
  if (!settings) return null;
  const session = unseal<Session>(cookieValue(request, sessionName(settings.secure)), settings.secret);
  return session && /^\d{17,20}$/.test(session.id) && typeof session.name === "string" ? session : null;
}

// Renueva la sesión propia de la web sin guardar el token de Discord en el navegador.
export function renewedSessionCookie(request: Request): string | null {
  const settings = config();
  const session = readSession(request);
  if (!settings || !session) return null;
  const now = Date.now();
  const issuedAt = session.issuedAt ?? session.exp - 7 * dayMs;
  if (!Number.isFinite(issuedAt) || issuedAt > now || now - issuedAt >= maxSessionMs) return null;
  if (session.issuedAt && session.exp - now > 60 * dayMs) return null;
  const exp = Math.min(now + sessionSeconds * 1000, issuedAt + maxSessionMs);
  if (exp <= session.exp) return null;
  const renewed = { ...session, issuedAt, exp };
  return cookie(sessionName(settings.secure), seal(renewed, settings.secret), Math.floor((exp - now) / 1000), settings.secure);
}
export function publicUser(session: Session | null, membership?: Membership) {
  if (!session) return null;
  const version = session.avatar && /^[a-zA-Z0-9_]+$/.test(session.avatar) ? session.avatar : "default";
  const avatarUrl = `/auth/discord/avatar?v=${version}`;
  return { name: session.name, avatarUrl, joinStatus: membership || session.joinStatus };
}

function guildSettings() {
  let token = process.env.DISCORD_BOT_TOKEN;
  // En desarrollo, reutiliza la configuración local del bot hermano.
  if (!token && process.env.NODE_ENV !== "production") {
    try { token = parseEnv(readFileSync(resolve(process.cwd(), "..", ".env"), "utf8")).DISCORD_TOKEN; } catch { /* Sin bot local. */ }
  }
  const guildId = process.env.DISCORD_GUILD_ID || "1360849317572776058";
  return token && /^\d{17,20}$/.test(guildId) ? { token, guildId } : null;
}

function communityGuildId() {
  const id = process.env.DISCORD_GUILD_ID || "1360849317572776058";
  return /^\d{17,20}$/.test(id) ? id : null;
}

const membershipCache = new Map<string, { value: Membership; expires: number }>();

export async function getCommunityMembership(userId: string): Promise<Membership> {
  const settings = guildSettings();
  if (!settings || !/^\d{17,20}$/.test(userId)) return "unknown";
  const key = `${settings.guildId}:${userId}`;
  const cached = membershipCache.get(key);
  if (cached && cached.expires > Date.now()) return cached.value;
  let value: Membership = "unknown";
  try {
    const response = await fetch(`https://discord.com/api/v10/guilds/${settings.guildId}/members/${userId}`, {
      headers: { Authorization: `Bot ${settings.token}` }, signal: AbortSignal.timeout(5000),
    });
    if (response.ok) {
      const member = await response.json() as { pending?: boolean };
      value = member.pending ? "pending" : "joined";
    } else if (response.status === 404) {
      const error = await response.json() as { code?: number };
      if (error.code === 10007) value = "outside";
    }
  } catch { /* Una conexión fallida deja la membresía sin verificar. */ }
  if (membershipCache.size >= 1000) membershipCache.clear();
  membershipCache.set(key, { value, expires: Date.now() + (value === "unknown" ? 10000 : 30000) });
  return value;
}

async function currentUserMembership(accessToken: string): Promise<Membership> {
  const guildId = communityGuildId();
  if (!guildId) return "unknown";
  try {
    const response = await fetch(`https://discord.com/api/v10/users/@me/guilds/${guildId}/member`, {
      headers: { Authorization: `Bearer ${accessToken}` }, signal: AbortSignal.timeout(5000),
    });
    if (response.status === 404) return "outside";
    if (!response.ok) return "unknown";
    const member = await response.json() as { pending?: boolean };
    return member.pending ? "pending" : "joined";
  } catch { return "unknown"; }
}

async function joinCommunity(userId: string, accessToken: string): Promise<Membership> {
  const settings = guildSettings();
  if (!settings) return "outside";
  try {
    const response = await fetch(`https://discord.com/api/v10/guilds/${settings.guildId}/members/${userId}`, {
      method: "PUT",
      headers: { Authorization: `Bot ${settings.token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ access_token: accessToken }),
      signal: AbortSignal.timeout(10000),
    });
    if (response.status === 204) return "joined";
    if (response.status !== 201) return "outside";
    const member = await response.json() as { pending?: boolean };
    return member.pending ? "pending" : "joined";
  } catch { return "outside"; }
}

export function beginDiscordLogin() {
  const { settings, problem } = oauthConfig();
  if (!settings) return redirectTo(`/perfil?error=config&reason=${problem}`);
  const state = randomBytes(32).toString("base64url");
  const verifier = randomBytes(32).toString("base64url");
  const challenge = createHash("sha256").update(verifier).digest("base64url");
  const url = new URL("https://discord.com/oauth2/authorize");
  url.search = new URLSearchParams({ client_id: settings.clientId, redirect_uri: settings.redirect,
    response_type: "code", scope: "identify guilds.join guilds.members.read", state, code_challenge: challenge, code_challenge_method: "S256" }).toString();
  return redirectTo(url.toString(), [cookie(stateName(settings.secure), seal({ state, verifier, exp: Date.now() + 600000 }, settings.secret), 600, settings.secure, statePath(settings.secure))]);
}

export async function finishDiscordLogin(request: Request) {
  const settings = config();
  if (!settings) return redirectTo("/perfil?error=config");
  const clearState = cookie(stateName(settings.secure), "", 0, settings.secure, statePath(settings.secure));
  const fail = () => redirectTo("/perfil?error=login", [clearState]);
  const params = new URL(request.url).searchParams;
  const saved = unseal<OAuthState>(cookieValue(request, stateName(settings.secure)), settings.secret);
  const state = params.get("state");
  const code = params.get("code");
  if (!saved || !state || !/^[A-Za-z0-9_-]{43}$/.test(state) || typeof saved.state !== "string"
    || !/^[A-Za-z0-9_-]{43}$/.test(saved.state) || !/^[A-Za-z0-9_-]{43}$/.test(saved.verifier)
    || !timingSafeEqual(Buffer.from(state), Buffer.from(saved.state)) || !code || code.length > 2048
    || (params.has("iss") && params.get("iss") !== "https://discord.com")) return fail();
  try {
    const body = new URLSearchParams({ client_id: settings.clientId, grant_type: "authorization_code", code,
      redirect_uri: settings.redirect, code_verifier: saved.verifier });
    if (settings.clientSecret) body.set("client_secret", settings.clientSecret);
    const tokenResponse = await fetch("https://discord.com/api/oauth2/token", { method: "POST", body, signal: AbortSignal.timeout(10000) });
    if (!tokenResponse.ok) return fail();
    const token = await tokenResponse.json() as { access_token?: string };
    if (!token.access_token) return fail();
    const userResponse = await fetch("https://discord.com/api/v10/users/@me", {
      headers: { Authorization: `Bearer ${token.access_token}` }, signal: AbortSignal.timeout(10000) });
    if (!userResponse.ok) return fail();
    const user = await userResponse.json() as { id?: string; username?: string; global_name?: string | null; avatar?: string | null };
    if (!user.id || !/^\d{17,20}$/.test(user.id) || !user.username) return fail();
    let joinStatus = await currentUserMembership(token.access_token);
    if (joinStatus === "outside") joinStatus = await joinCommunity(user.id, token.access_token);
    const guildId = communityGuildId();
    if (guildId) membershipCache.delete(`${guildId}:${user.id}`);
    const issuedAt = Date.now();
    const session: Session = { id: user.id, name: (user.global_name || user.username).slice(0, 100),
      avatar: user.avatar || null, joinStatus, membershipCheckedAt: issuedAt, issuedAt, exp: issuedAt + sessionSeconds * 1000 };
    return redirectTo("/perfil", [clearState, cookie(sessionName(settings.secure), seal(session, settings.secret), sessionSeconds, settings.secure)]);
  } catch { return fail(); }
}

export function logout(request: Request) {
  const settings = config();
  if (!settings || request.headers.get("origin") !== settings.origin) return new Response("Solicitud inválida", { status: 403 });
  return redirectTo("/perfil", [cookie(sessionName(settings.secure), "", 0, settings.secure)]);
}

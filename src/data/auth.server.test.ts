import { createHmac } from "node:crypto";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { beginDiscordLogin, readSession, renewedSessionCookie } from "./auth.server";

const day = 86_400_000;
const secret = "test-session-secret-with-at-least-32-characters";
const id = "123456789012345678";

function requestFor(session: object, tamper = false) {
  const payload = Buffer.from(JSON.stringify(session)).toString("base64url");
  const signature = createHmac("sha256", secret).update(payload).digest("base64url");
  const value = `${payload}.${tamper ? "invalid" : signature}`;
  return new Request("https://example.com/perfil", { headers: { cookie: `__Host-sx_session=${value}` } });
}

describe("sesión de Discord", () => {
  beforeEach(() => {
    vi.stubEnv("DISCORD_CLIENT_ID", id);
    vi.stubEnv("DISCORD_CLIENT_SECRET", "test-client-secret");
    vi.stubEnv("AUTH_SESSION_SECRET", secret);
    vi.stubEnv("DISCORD_REDIRECT_URI", "https://example.com/auth/discord/callback");
  });
  afterEach(() => vi.unstubAllEnvs());

  it("inicia OAuth con estado y PKCE cuando está configurado", () => {
    const response = beginDiscordLogin();
    const location = new URL(response.headers.get("location")!);
    expect(location.origin).toBe("https://discord.com");
    expect(location.searchParams.get("code_challenge_method")).toBe("S256");
    expect(response.headers.get("set-cookie")).toContain("HttpOnly");
    vi.stubEnv("DISCORD_CLIENT_SECRET", "");
    expect(beginDiscordLogin().headers.get("location")).toBe("/perfil?error=config&reason=client_secret");
  });

  it("identifica errores de configuración sin exponer valores", () => {
    vi.stubEnv("DISCORD_CLIENT_ID", "invalid");
    expect(beginDiscordLogin().headers.get("location")).toBe("/perfil?error=config&reason=client_id");
    vi.stubEnv("DISCORD_CLIENT_ID", id);
    vi.stubEnv("AUTH_SESSION_SECRET", "short");
    expect(beginDiscordLogin().headers.get("location")).toBe("/perfil?error=config&reason=session_secret");
    vi.stubEnv("AUTH_SESSION_SECRET", secret);
    vi.stubEnv("DISCORD_REDIRECT_URI", "https://example.com/wrong");
    expect(beginDiscordLogin().headers.get("location")).toBe("/perfil?error=config&reason=redirect_uri");
  });

  it("renueva sesiones válidas próximas a vencer sin aceptar firmas alteradas", () => {
    const now = Date.now();
    const session = { id, name: "Jugador", avatar: null, issuedAt: now - 45 * day, exp: now + 45 * day };
    const cookie = renewedSessionCookie(requestFor(session));
    expect(cookie).toContain("HttpOnly");
    expect(cookie).toContain("Secure");
    expect(cookie).toContain("SameSite=Lax");
    const renewed = readSession(new Request("https://example.com/perfil", {
      headers: { cookie: cookie!.split(";")[0] },
    }));
    expect(renewed!.exp).toBeGreaterThan(session.exp);
    expect(readSession(requestFor(session, true))).toBeNull();
    expect(renewedSessionCookie(requestFor({ ...session, exp: now - 1 }))).toBeNull();
  });

  it("limita la duración total y migra sesiones anteriores", () => {
    const now = Date.now();
    const session = { id, name: "Jugador", avatar: null, issuedAt: now - 350 * day, exp: now + 5 * day };
    const cookie = renewedSessionCookie(requestFor(session));
    const renewed = readSession(new Request("https://example.com/perfil", {
      headers: { cookie: cookie!.split(";")[0] },
    }));
    expect(renewed!.exp).toBe(session.issuedAt + 365 * day);
    expect(renewedSessionCookie(requestFor({ id, name: "Jugador", avatar: null, exp: now + day }))).toBeTruthy();
  });
});

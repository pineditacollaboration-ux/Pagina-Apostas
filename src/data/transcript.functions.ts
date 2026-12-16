import { createServerFn } from "@tanstack/react-start";
import type { Transcript } from "./transcript";
import { validTranscriptRef } from "../lib/security-policy";

export const getTranscript = createServerFn({ method: "GET" })
  .validator((input: unknown) => {
    if (!input || typeof input !== "object") throw new Error("Enlace inválido");
    const { ref, token } = input as Record<string, unknown>;
    if (typeof ref !== "string" || typeof token !== "string" || !validTranscriptRef(ref, token)) return { ref: "", token: "" };
    return { ref, token };
  })
  .handler(async ({ data }): Promise<{ transcript: Transcript | null; unavailable?: boolean }> => {
    const { setResponseHeader } = await import("@tanstack/react-start/server");
    setResponseHeader("Cache-Control", "private, no-store");
    setResponseHeader("Referrer-Policy", "no-referrer");
    try {
      const { readTranscript } = await import("./transcript.server");
      return { transcript: await readTranscript(data.ref, data.token) };
    } catch (error) {
      const code = error && typeof error === "object" && "code" in error ? String(error.code)
        : error instanceof Error && error.message.startsWith("Falta configurar") ? "DATABASE_URL_MISSING"
        : error instanceof Error ? error.name : "unknown";
      console.error("No se pudo leer la transcripción:", code);
      return { transcript: null, unavailable: true };
    }
  });

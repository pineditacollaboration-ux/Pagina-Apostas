import { describe, expect, it } from "vitest";
import { contentSecurityPolicy, isSafeMedia, validTranscriptRef } from "./security-policy";

describe("protección del navegador", () => {
  it("limita scripts a archivos propios y al nonce en producción", () => {
    const policy = contentSecurityPolicy("abc123", false);
    expect(policy).toContain("script-src 'self' 'nonce-abc123'");
    expect(policy).toContain("frame-ancestors 'none'");
    expect(policy).not.toContain("'unsafe-eval'");
    expect(policy.split("; ").find(part => part.startsWith("script-src "))).not.toContain("'unsafe-inline'");
  });
  it("permite la recarga de Vite solo en desarrollo", () => {
    expect(contentSecurityPolicy("abc", true)).toContain("'unsafe-eval'");
  });
});

describe("transcripciones", () => {
  it("rechaza identificadores y tokens mal formados", () => {
    const token = "a".repeat(43);
    expect(validTranscriptRef("123456789012345678:1", token)).toBe(true);
    expect(validTranscriptRef("../1", token)).toBe(false);
    expect(validTranscriptRef("123456789012345678:1", "a".repeat(44))).toBe(false);
  });
  it("acepta medios permitidos y rechaza HTML, SVG y archivos excesivos", () => {
    expect(isSafeMedia("image/png", 100)).toBe(true);
    expect(isSafeMedia("image/svg+xml", 100)).toBe(false);
    expect(isSafeMedia("text/html", 100)).toBe(false);
    expect(isSafeMedia("image/png", 8 * 1024 * 1024 + 1)).toBe(false);
  });
});

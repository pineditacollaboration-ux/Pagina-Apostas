import { Pool } from "pg";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { parseEnv } from "node:util";
import ca from "./transcript-ca.crt?raw";
import type { Transcript, TranscriptMessage } from "./transcript";
import { validTranscriptRef } from "../lib/security-policy";

let pool: Pool | undefined;
function database() {
  if (pool) return pool;
  let connectionString = process.env.SAVAGEX_TRANSCRIPT_DATABASE_URL || process.env.DATABASE_URL;
  if (!connectionString && process.env.NODE_ENV !== "production") {
    try { connectionString = parseEnv(readFileSync(resolve(process.cwd(), "..", ".env"), "utf8")).DATABASE_URL; }
    catch { /* La base de datos debe configurarse en el servidor. */ }
  }
  if (!connectionString) throw new Error("Falta configurar la base de datos de transcripciones.");
  const url = new URL(connectionString);
  for (const key of ["sslmode", "sslrootcert", "sslcert", "sslkey", "ssl"]) url.searchParams.delete(key);
  pool = new Pool({ connectionString: url.toString(), ssl: { ca, rejectUnauthorized: true },
    options: "-c timezone=UTC", max: 2, connectionTimeoutMillis: 10000, idleTimeoutMillis: 30000 });
  return pool;
}
export async function readTranscript(ref: string, token: string): Promise<Transcript | null> {
  if (!validTranscriptRef(ref, token)) return null;
  const [guild, number] = ref.split(":");
  const result = await database().query<{ match_id: string; metadata: Transcript["metadata"] }>(
    `SELECT t.match_id, t.metadata FROM match_transcripts t JOIN matches m ON m.id = t.match_id
      WHERE m.guild_id = $1 AND m.game_number = $2 AND t.access_token = $3 AND t.ready = TRUE`,
    [guild, number, token]);
  if (!result.rows[0]) return null;
  const { match_id, metadata } = result.rows[0];
  const messages = await database().query<{ payload: TranscriptMessage; deleted: boolean; edited: boolean }>(
    `SELECT payload, deleted, edited FROM match_transcript_messages WHERE match_id = $1
      ORDER BY LENGTH(message_id), message_id`, [match_id]);
  return { metadata, messages: messages.rows.map(row => ({ ...row.payload, deleted: row.deleted, edited: row.edited })) };
}
export async function readTranscriptAsset(ref: string, token: string, asset: string) {
  if (!validTranscriptRef(ref, token) || !/^[a-f0-9]{32}$/.test(asset)) return null;
  const [guild, number] = ref.split(":");
  const result = await database().query<{ mime_type: string; data: Buffer }>(
    `SELECT a.mime_type, a.data FROM match_transcript_assets a JOIN match_transcripts t ON t.match_id = a.match_id
      JOIN matches m ON m.id = t.match_id WHERE m.guild_id = $1 AND m.game_number = $2
      AND t.access_token = $3 AND t.ready = TRUE AND a.asset_id = $4`, [guild, number, token, asset]);
  return result.rows[0] || null;
}

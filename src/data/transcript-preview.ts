import type { Transcript, TranscriptMessage } from "./transcript";

const nova = "100000000000000001", raven = "100000000000000002", atlas = "100000000000000003", bot = "100000000000000004";
const people = {
  [nova]: { name: "Nova", avatar: "preview:nova" }, [raven]: { name: "Raven", avatar: "preview:raven" },
  [atlas]: { name: "Atlas", avatar: "preview:atlas" }, [bot]: { name: "SavageX Apostas", avatar: "preview:mascot" },
};
function message(id: string, author: string, minute: string, content: string, extra: Partial<TranscriptMessage> = {}): TranscriptMessage {
  return { id, createdAt: `2026-12-16T15:${minute}:00.000Z`, author: {
    id: author, ...people[author as keyof typeof people], bot: author === bot,
  }, content, embeds: [], components: [], attachments: [], deleted: false, edited: false,
  mentions: { users: { [nova]: "Nova", [raven]: "Raven", [atlas]: "Atlas" }, roles: {}, channels: {} }, ...extra };
}
export const previewTranscript: Transcript = {
  metadata: { guildId: "100000000000000000", guildName: "SavageX Apostas", guildIcon: "preview:mascot",
    number: 24, channelName: "Esperando • 2,00 US$ • Partida 24", format: "1x1", platform: "Emulador",
    stakeCents: 200, teams: [[nova], [raven]], mediatorId: atlas, winnerTeam: 2, victoryType: "normal",
    people, createdAt: "2026-12-16T15:10:00.000Z", endedAt: "2026-12-16T15:35:00.000Z" },
  messages: [
    message("1", bot, "10", "", { components: [{ type: 17, accent_color: 16777215, components: [
      { type: 10, content: "# ⏳ Esperando · PARTIDA 24\n> **1x1 Emulador** · 2,00 US$ por jugador\n> **Mediador:** <@100000000000000003>" },
      { type: 14 }, { type: 10, content: "### Confirmaciones\n**2/2 jugadores listos**\n✅ <@100000000000000001> · Confirmado\n✅ <@100000000000000002> · Confirmado" },
      { type: 14 }, { type: 10, content: "### Apuesta y premio\n> **Apuesta por jugador:** 2,00 US$\n> **Pago por jugador:** 2,50 US$ · incluye 0,50 US$ de comisión\n> **Recibe:** 4,00 US$" },
    ] }] }),
    message("2", nova, "12", "Ya estoy dentro de la sala."),
    message("3", raven, "12", "Listo, podemos empezar."),
    message("4", atlas, "13", "Perfecto, buena partida a ambos."),
    message("5", bot, "14", "", { embeds: [{ title: "Partida iniciada · #24", description: "Los jugadores confirmaron. La partida está en curso.",
      color: 16777215, thumbnail: { url: "asset:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" },
      fields: [{ name: "Jugadores", value: "<@100000000000000001> · <@100000000000000002>" },
        { name: "Mediador", value: "<@100000000000000003>" }] }] }),
    message("6", bot, "35", "", { embeds: [{ title: "🏆 Partida finalizada · #24", description: "**Ganador:** <@100000000000000002>\n**Derrota:** <@100000000000000001>",
      color: 16777215, footer: { text: "SavageX Apostas · Resultado registrado" } }] }),
  ],
};

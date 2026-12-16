export type TranscriptPerson = { name: string; avatar: string | null };
export type DiscordEmbed = {
  title?: string; description?: string; color?: number; url?: string;
  author?: { name?: string; icon_url?: string };
  footer?: { text?: string; icon_url?: string };
  image?: { url?: string | null }; thumbnail?: { url?: string | null }; video?: { url?: string | null };
  fields?: { name: string; value: string; inline?: boolean }[];
};
export type DiscordComponent = {
  type: number; content?: string; accent_color?: number | null; components?: DiscordComponent[]; accessory?: DiscordComponent;
  media?: { url?: string | null }; items?: { media?: { url?: string | null } }[];
  label?: string; placeholder?: string; style?: number; emoji?: { name?: string; id?: string; animated?: boolean };
};
export type TranscriptMessage = {
  id: string; createdAt: string; author: TranscriptPerson & { id: string; bot: boolean; color?: string | null };
  content: string; embeds: DiscordEmbed[]; components: DiscordComponent[];
  attachments: { name: string; size: number; mime?: string; asset: string | null }[];
  mentions: { users: Record<string, string>; roles: Record<string, { name: string; color: string }>; channels: Record<string, string> };
  deleted: boolean; edited: boolean;
};
export type Transcript = {
  metadata: { guildId: string; guildName: string; guildIcon: string | null; number: number; channelName: string;
    format: string; platform: string; stakeCents: number; teams: string[][]; mediatorId: string;
    winnerTeam: number; victoryType: string; people: Record<string, TranscriptPerson>; createdAt: string; endedAt: string };
  messages: TranscriptMessage[];
};

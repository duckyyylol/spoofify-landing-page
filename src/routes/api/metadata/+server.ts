import type { RequestHandler } from "@sveltejs/kit";
import { SeparatorSpacingSize, ThumbnailSize } from "discord-api-types/v10";
import { Components, EmbedContainerBuilder } from "discord-component-builder";

export const GET: RequestHandler = async ({url}): Promise<Response> => {
  const meta = new EmbedContainerBuilder().setAccentColor(0xBF9630);

  meta.addThumbnailAccessorySection(`## Spoofify\n-# A Spotify-focused Now Playing Overlay & Queue Management Twitch bot by [ducky](https://github.com/duckyyylol)`, new URL("https://files.ducky.wiki/share/public_assets/projects/spoofify/spoofify_logo.png"), ThumbnailSize.Medium);
  meta.addSeparator();
  meta.addActionRow([
    Components.linkButton({ label: "Landing Page", url: `${url.protocol}//${url.hostname}`, emoji: {name: "🎶"} }),
    Components.linkButton({ label: "Documentation", url: `https://docs.ducky.wiki/projects/spoofify`, emoji: {name: "📖"} }),
  ]);

  return Response.json(meta.buildLinkPreviewEmbed());
}

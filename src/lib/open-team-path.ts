import type { parseGamePath } from "@/lib/game-path";
import { teamToSlug } from "@/lib/transliterate";

type GamePath = NonNullable<ReturnType<typeof parseGamePath>>;

// lbk-admin's Telegram posts link /open with the team's own name, as the launcher's lbk:// deep link takes it
export function openTeamSlugPath(game: GamePath): string | null {
  if (game.section !== "open" || !game.teamSlug) {
    return null;
  }
  const teamSlug = teamToSlug(game.teamSlug);
  if (!teamSlug || teamSlug === game.teamSlug) {
    return null;
  }
  return `/open/${encodeURIComponent(game.slug)}/${teamSlug}`;
}

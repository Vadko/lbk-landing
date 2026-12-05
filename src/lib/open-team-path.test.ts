import { describe, expect, it } from "vitest";
import { parseGamePath } from "@/lib/game-path";
import { openTeamSlugPath } from "@/lib/open-team-path";
import { teamToSlug } from "@/lib/transliterate";

// «Шлях Кожума»: the lint bans Cyrillic string literals
const TEAM = String.fromCodePoint(
  0x428,
  0x43b,
  0x44f,
  0x445,
  0x20,
  0x41a,
  0x43e,
  0x436,
  0x443,
  0x43c,
  0x430
);

function openPath(pathname: string) {
  const game = parseGamePath(pathname);
  if (!game) {
    throw new Error(`not a game path: ${pathname}`);
  }
  return openTeamSlugPath(game);
}

describe("openTeamSlugPath", () => {
  it("sends a team name to its slug", () => {
    expect(openPath(`/open/disco_elysium/${encodeURIComponent(TEAM)}`)).toBe(
      `/open/disco_elysium/${teamToSlug(TEAM)}`
    );
    expect(openPath("/en/open/digging_a_hole/Little%20Bit")).toBe(
      "/open/digging_a_hole/little-bit"
    );
  });

  it("leaves a team slug alone", () => {
    expect(openPath(`/open/disco_elysium/${teamToSlug(TEAM)}`)).toBeNull();
  });

  it("leaves the game pages and a name with no letters alone", () => {
    expect(openPath("/games/digging_a_hole/Little%20Bit")).toBeNull();
    expect(openPath("/open/digging_a_hole/%2B%2B")).toBeNull();
  });
});

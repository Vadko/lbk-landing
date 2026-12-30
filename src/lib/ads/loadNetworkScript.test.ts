import { afterEach, expect, it, vi } from "vitest";
import { loadNetworkScript } from "./loadNetworkScript";

afterEach(() => {
  vi.unstubAllGlobals();
});

it("turns Google's ad expansion off before the script loads", async () => {
  const setConfig = vi.fn();
  const cmd: (() => void)[] = [];
  const script = { src: "", onload: () => {} };
  const appendChild = vi.fn(() => {
    cmd.forEach((run) => run());
    script.onload();
  });
  vi.stubGlobal("window", { googletag: { cmd, setConfig } });
  vi.stubGlobal("document", {
    createElement: () => script,
    head: { appendChild },
  });

  await loadNetworkScript();

  expect(setConfig).toHaveBeenCalledWith({ adExpansion: { enabled: false } });
});

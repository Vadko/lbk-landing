import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    // Defaults plus the lockfile, so pre-push runs every test when a dependency moves.
    forceRerunTriggers: ["**/package.json", "**/{vitest,vite}.config.*", "**/pnpm-lock.yaml"],
    include: ["src/**/*.test.{ts,tsx}"],
    // next-intl imports "next/navigation" without an extension, which only a bundler resolves
    server: { deps: { inline: ["next-intl"] } },
  },
});

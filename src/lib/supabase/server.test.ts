import { createClient } from "@supabase/supabase-js";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@supabase/supabase-js", () => ({
  createClient: vi.fn(() => ({ from: vi.fn() })),
}));

const create = vi.mocked(createClient);

async function freshModule() {
  vi.resetModules();
  return import("./server");
}

beforeEach(() => {
  create.mockClear();
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://db.test");
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", "anon");
});

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("serverClient", () => {
  it("creates one client for every call", async () => {
    const { serverClient } = await freshModule();

    expect(serverClient()).toBe(serverClient());
    expect(create).toHaveBeenCalledTimes(1);
  });

  it("turns off the token refresh timer that leaked a client per request", async () => {
    const { serverClient } = await freshModule();
    serverClient();

    expect(create).toHaveBeenCalledWith("https://db.test", "anon", {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    });
  });

  it("throws without the env vars and retries on the next call", async () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "");
    const { serverClient } = await freshModule();

    expect(() => serverClient()).toThrow("NEXT_PUBLIC_SUPABASE_URL");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://db.test");
    expect(serverClient()).toBeDefined();
    expect(create).toHaveBeenCalledTimes(1);
  });
});

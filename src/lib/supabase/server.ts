import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "../database.types";

const shared: { client?: SupabaseClient<Database> } = {};

function createAnonClient(): SupabaseClient<Database> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) {
    throw new Error(
      "NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY must be set"
    );
  }
  return createClient<Database>(url, anonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}

// Outside a browser a supabase-js client with autoRefreshToken starts a refresh timer that is never cleared, so a client per call grew the heap until the server crashed
export function serverClient(): SupabaseClient<Database> {
  shared.client ??= createAnonClient();
  return shared.client;
}

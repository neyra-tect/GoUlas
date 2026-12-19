import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { env } from "./env";

let klien: SupabaseClient | undefined;

/* Klien service role: melewati RLS, jadi hanya boleh dipanggil sesudah sesi diperiksa lewat lib/server/sesi.ts. */
export function db(): SupabaseClient {
  klien ??= createClient(env.supabaseUrl(), env.supabaseServiceKey(), {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return klien;
}

export function gagal(konteks: string, error: { message: string } | null): never {
  console.error(`[db] ${konteks}:`, error?.message);
  throw new Error("Server sedang bermasalah. Coba lagi sebentar lagi.");
}

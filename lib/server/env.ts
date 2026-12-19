import "server-only";

/* Dibaca saat dipakai, bukan saat impor, supaya `next build` tetap jalan tanpa .env.local. */
function wajib(nama: string, minimal = 1): string {
  const nilai = process.env[nama];
  if (!nilai || nilai.length < minimal) {
    throw new Error(`Env ${nama} belum diisi${minimal > 1 ? ` (minimal ${minimal} karakter)` : ""}. Lihat .env.example.`);
  }
  return nilai;
}

export const env = {
  supabaseUrl: () => wajib("SUPABASE_URL"),
  supabaseServiceKey: () => wajib("SUPABASE_SERVICE_ROLE_KEY"),
  sessionSecret: () => wajib("SESSION_SECRET", 32),
};

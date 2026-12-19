import "server-only";
import { daftarSubbab, type SubbabId } from "@/lib/subbab";
import { BelumMasuk } from "./sesi";

export type Hasil<T = undefined> = { ok: true; data: T } | { ok: false; pesan: string; perluMasuk?: boolean };

/* Semua server action dibungkus ini: galat dikembalikan sebagai pesan, bukan dilempar ke peramban. */
export async function jalankan<T>(kerja: () => Promise<T>): Promise<Hasil<T>> {
  try {
    return { ok: true, data: await kerja() };
  } catch (e) {
    if (e instanceof BelumMasuk) return { ok: false, pesan: e.message, perluMasuk: true };
    if (e instanceof Tolak) return { ok: false, pesan: e.message };
    console.error("[aksi]", e);
    return { ok: false, pesan: "Server sedang bermasalah. Coba lagi sebentar lagi." };
  }
}

/* Galat yang pesannya aman ditampilkan ke pengguna. */
export class Tolak extends Error {}

const idSubbab = new Set<string>(daftarSubbab.map((s) => s.id));

export function wajibSubbab(nilai: unknown): SubbabId {
  if (typeof nilai !== "string" || !idSubbab.has(nilai)) throw new Tolak("Subbab tidak dikenal.");
  return nilai as SubbabId;
}

export function wajibTeks(nilai: unknown, batas: number, label: string): string {
  if (typeof nilai !== "string") throw new Tolak(`${label} tidak valid.`);
  if (nilai.length > batas) throw new Tolak(`${label} terlalu panjang (maksimal ${batas} karakter).`);
  return nilai;
}

export function wajibUuid(nilai: unknown): string {
  if (typeof nilai !== "string" || !/^[0-9a-f-]{36}$/i.test(nilai)) throw new Tolak("Data siswa tidak dikenal.");
  return nilai;
}

/* Relasi satu-ke-satu dari PostgREST bisa datang sebagai objek atau larik. */
export function satu<T>(nilai: T | T[] | null | undefined): T | null {
  if (Array.isArray(nilai)) return nilai[0] ?? null;
  return nilai ?? null;
}

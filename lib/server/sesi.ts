import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { cache } from "react";
import type { Pengajar, Siswa } from "@/lib/kontrak";
import { db, gagal } from "./db";
import { env } from "./env";

export const COOKIE_SISWA = "goulas_siswa";
export const COOKIE_GURU = "goulas_guru";

const UMUR_SISWA = 60 * 60 * 24 * 30;
const UMUR_GURU = 60 * 60 * 8;

type Muatan = { p: "siswa"; id: string; exp: number } | { p: "guru"; id: string; exp: number };

export type { Siswa };

function tandaTangan(data: string): string {
  return createHmac("sha256", env.sessionSecret()).update(data).digest("base64url");
}

export function sama(a: string, b: string): boolean {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  /* Panjang dibandingkan lewat hash supaya timingSafeEqual tidak membocorkan panjang rahasia. */
  const ha = createHmac("sha256", "banding").update(ba).digest();
  const hb = createHmac("sha256", "banding").update(bb).digest();
  return timingSafeEqual(ha, hb) && ba.length === bb.length;
}

export function segel(muatan: Muatan): string {
  const data = Buffer.from(JSON.stringify(muatan)).toString("base64url");
  return `${data}.${tandaTangan(data)}`;
}

export function buka(token: string | undefined): Muatan | null {
  if (!token) return null;
  const [data, tanda] = token.split(".");
  if (!data || !tanda || !sama(tanda, tandaTangan(data))) return null;
  try {
    const muatan = JSON.parse(Buffer.from(data, "base64url").toString()) as Muatan;
    return muatan.exp > Date.now() / 1000 ? muatan : null;
  } catch {
    return null;
  }
}

const opsiCookie = (umur: number) => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: umur,
});

export async function mulaiSesiSiswa(id: string) {
  const exp = Math.floor(Date.now() / 1000) + UMUR_SISWA;
  (await cookies()).set(COOKIE_SISWA, segel({ p: "siswa", id, exp }), opsiCookie(UMUR_SISWA));
}

export async function mulaiSesiGuru(id: string) {
  const exp = Math.floor(Date.now() / 1000) + UMUR_GURU;
  (await cookies()).set(COOKIE_GURU, segel({ p: "guru", id, exp }), opsiCookie(UMUR_GURU));
}

export async function akhiriSesi(nama: typeof COOKIE_SISWA | typeof COOKIE_GURU) {
  (await cookies()).delete(nama);
}

/* Siswa yang sedang masuk, atau null. Satu kueri per request berkat cache(). */
export const ambilSiswa = cache(async (): Promise<Siswa | null> => {
  const muatan = buka((await cookies()).get(COOKIE_SISWA)?.value);
  if (muatan?.p !== "siswa") return null;
  const { data, error } = await db().from("siswa").select("id, nama, sekolah, kunci, dibuat").eq("id", muatan.id).maybeSingle();
  if (error) gagal("ambilSiswa", error);
  return data;
});

/* Pengajar yang sedang masuk, atau null. Cookie lama dari masa satu kata sandi bersama tidak punya id dan ditolak. */
export const ambilPengajar = cache(async (): Promise<Pengajar | null> => {
  const muatan = buka((await cookies()).get(COOKIE_GURU)?.value);
  if (muatan?.p !== "guru" || typeof muatan.id !== "string") return null;
  const { data, error } = await db().from("pengajar").select("id, nama, sekolah").eq("id", muatan.id).maybeSingle();
  if (error) gagal("ambilPengajar", error);
  return data;
});

export class BelumMasuk extends Error {
  constructor(peran: "siswa" | "guru") {
    super(peran === "siswa" ? "Masuk dulu dengan nama dan sekolah kalian." : "Sesi pengajar habis. Masuk lagi.");
  }
}

export async function wajibSiswa(): Promise<Siswa> {
  const siswa = await ambilSiswa();
  if (!siswa) throw new BelumMasuk("siswa");
  return siswa;
}

export async function wajibGuru(): Promise<Pengajar> {
  const pengajar = await ambilPengajar();
  if (!pengajar) throw new BelumMasuk("guru");
  return pengajar;
}

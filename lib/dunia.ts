"use client";

import { create } from "zustand";
import type { SubbabId } from "./subbab";

/* Benda di dunia 3D yang bisa disentuh: api abadi atau salah satu lentera subbab. */
export type Sentuhan = "api" | SubbabId | null;

export type NamaPose =
  | "beranda"
  | "peta"
  | "petunjuk"
  | "tujuan"
  | "profil"
  | "ruang-menulis"
  | "masuk"
  | "nilai"
  | "guru"
  | `lentera-${SubbabId}`;

type DuniaState = {
  siap: boolean;
  apiBesar: boolean;
  sorot: Sentuhan;
  /* Seberapa jauh siswa menyusuri layar halaman: 0 di layar pembuka. Kamera naik ke langit saat isi dibaca. */
  gulir: number;
  aturSiap: (siap: boolean) => void;
  aturApi: (besar: boolean) => void;
  aturSorot: (sorot: Sentuhan) => void;
  aturGulir: (gulir: number) => void;
};

export const useDunia = create<DuniaState>()((set) => ({
  siap: false,
  apiBesar: false,
  sorot: null,
  gulir: 0,
  aturSiap: (siap) => set({ siap }),
  aturApi: (apiBesar) => set({ apiBesar }),
  aturSorot: (sorot) => set((s) => (s.sorot === sorot ? s : { sorot })),
  aturGulir: (gulir) => set({ gulir }),
}));

export function namaPose(pathname: string): NamaPose {
  const lentera = pathname.match(/^\/materi\/([a-e])/);
  if (lentera) return `lentera-${lentera[1] as SubbabId}`;
  if (pathname.startsWith("/materi")) return "peta";
  if (pathname.startsWith("/petunjuk")) return "petunjuk";
  if (pathname.startsWith("/tujuan")) return "tujuan";
  if (pathname.startsWith("/profil")) return "profil";
  if (pathname.startsWith("/ruang-menulis")) return "ruang-menulis";
  /* Daftar dan Masuk satu alur akun, jadi kamera memakai sudut yang sama. */
  if (pathname.startsWith("/masuk") || pathname.startsWith("/daftar")) return "masuk";
  if (pathname.startsWith("/nilai")) return "nilai";
  if (pathname.startsWith("/guru")) return "guru";
  return "beranda";
}

/* Posisi lentera di layar, diisi oleh dunia 3D setiap frame. Dipakai label peta Materi. */
export type Proyeksi = { x: number; y: number; tampak: boolean };
let proyektor: ((i: number) => Proyeksi) | null = null;

export function daftarkanProyektor(f: ((i: number) => Proyeksi) | null) {
  proyektor = f;
}

export function proyeksiLentera(i: number): Proyeksi | null {
  return proyektor ? proyektor(i) : null;
}

/* Sentuhan ke dunia hanya diteruskan dari area bertanda data-dunia, dan tidak dari teks atau kontrol. */
export function bolehSentuhDunia(target: EventTarget | null) {
  const el = target as Element | null;
  if (!el || typeof el.closest !== "function") return false;
  if (!el.closest("[data-dunia]")) return false;
  return !el.closest("a,button,input,select,textarea,label,iframe,[data-teks]");
}

"use client";

import { create } from "zustand";
import {
  daftarSiswa,
  keluarGuru as keluarGuruServer,
  keluarSiswa as keluarSiswaServer,
  daftarGuru,
  masukGuru,
  masukSiswa,
  pindahkanDataLokal,
  statusAkun,
  type MasukState,
} from "@/app/aksi/akun";
import { kirimKuis, pratinjauKuis, simpanResensi, simpanTantangan } from "@/app/aksi/belajar";
import { ambilDetailSiswa, ambilRekapGuru, nilaiResensi, nilaiTantangan } from "@/app/aksi/guru";
import type { IsianResensi, KodeOpsi, NilaiRubrik, Pengajar, PercobaanKuis, RekapSiswa } from "./kontrak";
import { nilaiSistemResensi } from "./rubrik";
import { KUNCI_TANTANGAN_LAMA } from "./store";
import { daftarSubbab, type SubbabId } from "./subbab";

/*
 * Jembatan antara komponen UI dan server actions (app/aksi). Sumber kebenaran tetap di server (cookie + Supabase);
 * store ini menyimpan salinan di memori supaya lentera, peta, dan status subbab langsung berubah tanpa memuat ulang.
 */

export type { MasukState };

type LayananState = {
  /* true setelah status akun pertama kali dibaca dari server. */
  terbaca: boolean;
  aktif: RekapSiswa | null;
  guruMasuk: boolean;
  pengajar: Pengajar | null;
  guruMemuat: boolean;
  guruDiperbarui: string | null;
  guruGalat: string | null;
  daftarSiswa: Record<string, RekapSiswa>;
  /* Pesan galat terakhir dari server, untuk ditampilkan bila perlu. */
  galat: string | null;
  muat: (opsi?: { senyap?: boolean }) => Promise<void>;
  muatGuru: (opsi?: { senyap?: boolean }) => Promise<boolean>;
  muatDetailSiswa: (siswaId: string) => Promise<boolean>;
  keluarSiswa: () => Promise<void>;
  keluarGuru: () => Promise<void>;
  simpanTantangan: (subbab: SubbabId, teks: string) => Promise<boolean>;
  simpanResensi: (isian: IsianResensi, kirim: boolean) => Promise<boolean>;
  simpanNilaiResensi: (siswaId: string, rubrik: NilaiRubrik, komentar: string) => Promise<{ ok: boolean; pesan?: string }>;
  simpanNilaiTantangan: (
    siswaId: string,
    subbab: SubbabId,
    skor: number | null,
    komentar: string,
  ) => Promise<{ ok: boolean; pesan?: string }>;
};

const KUNCI_MIGRASI = "goulas_migrasi_tantangan";

/*
 * Jawaban Tantangan lama (sebelum ada akun) dititipkan lib/store.ts di KUNCI_TANTANGAN_LAMA saat migrasi versi.
 * Cadangannya bentuk lama di "goulas" bila store belum sempat bermigrasi. Dipindah ke server sekali per siswa.
 */
async function migrasiTantanganLama(siswaId: string): Promise<boolean> {
  try {
    if (localStorage.getItem(KUNCI_MIGRASI) === siswaId) return false;
    const titipan = localStorage.getItem(KUNCI_TANTANGAN_LAMA);
    const lama = titipan
      ? (JSON.parse(titipan) as Record<string, unknown>)
      : (JSON.parse(localStorage.getItem("goulas") ?? "null") as { state?: { tantangan?: Record<string, unknown> } })
          ?.state?.tantangan;
    const adaIsi = lama && Object.values(lama).some((v) => typeof v === "string" && v.trim());
    if (!adaIsi) {
      localStorage.setItem(KUNCI_MIGRASI, siswaId);
      localStorage.removeItem(KUNCI_TANTANGAN_LAMA);
      return false;
    }
    const hasil = await pindahkanDataLokal(lama);
    if (!hasil.ok) return false;
    localStorage.setItem(KUNCI_MIGRASI, siswaId);
    /* Dihapus sesudah dipindah, supaya di komputer lab bersama jawaban ini tidak ikut ke akun siswa berikutnya. */
    localStorage.removeItem(KUNCI_TANTANGAN_LAMA);
    return hasil.data.dipindah > 0;
  } catch {
    return false;
  }
}

let guruRequestAktif: Promise<boolean> | null = null;

export const useLayanan = create<LayananState>()((set, get) => ({
  terbaca: false,
  aktif: null,
  guruMasuk: false,
  pengajar: null,
  guruMemuat: false,
  guruDiperbarui: null,
  guruGalat: null,
  daftarSiswa: {},
  galat: null,

  muat: async (opsi) => {
    const hasil = await statusAkun().catch(() => null);
    if (!hasil?.ok) {
      const pesan = hasil && !hasil.ok ? hasil.pesan : "Server tidak dapat dihubungi.";
      if (opsi?.senyap) {
        set({ galat: pesan });
        return;
      }
      set({
        terbaca: true,
        aktif: null,
        guruMasuk: false,
        pengajar: null,
        galat: pesan,
      });
      return;
    }
    const { rekap, pengajar } = hasil.data;
    set({ terbaca: true, aktif: rekap, guruMasuk: Boolean(pengajar), pengajar, galat: null });
    if (pengajar) void get().muatGuru({ senyap: true });
    if (hasil.data.rekap && (await migrasiTantanganLama(hasil.data.rekap.siswa.id))) {
      const ulang = await statusAkun().catch(() => null);
      if (ulang?.ok) set({ aktif: ulang.data.rekap });
    }
  },

  muatGuru: async (opsi) => {
    if (guruRequestAktif) return guruRequestAktif;
    if (!opsi?.senyap) set({ guruMemuat: true, guruGalat: null });
    const janji = (async () => {
      const hasil = await ambilRekapGuru().catch(() => null);
      if (!hasil?.ok) {
        const pesan = hasil && !hasil.ok ? hasil.pesan : "Server tidak dapat dihubungi.";
        if (hasil && !hasil.ok && hasil.perluMasuk) {
          set({ guruMasuk: false, pengajar: null, guruMemuat: false, guruGalat: pesan, daftarSiswa: {}, galat: pesan });
        } else {
          set({ guruMemuat: false, guruGalat: pesan, galat: pesan });
        }
        return false;
      }
      set({
        guruMasuk: true,
        guruMemuat: false,
        guruDiperbarui: new Date().toISOString(),
        guruGalat: null,
        galat: null,
        daftarSiswa: Object.fromEntries(hasil.data.map((r) => [r.siswa.id, r])),
      });
      return true;
    })().finally(() => {
      guruRequestAktif = null;
    });
    guruRequestAktif = janji;
    return janji;
  },

  muatDetailSiswa: async (siswaId) => {
    const hasil = await ambilDetailSiswa(siswaId).catch(() => null);
    if (!hasil?.ok) {
      const pesan = hasil && !hasil.ok ? hasil.pesan : "Server tidak dapat dihubungi.";
      if (hasil && !hasil.ok && hasil.perluMasuk) {
        set({ guruMasuk: false, pengajar: null, daftarSiswa: {}, guruGalat: pesan, galat: pesan });
      } else {
        set({ guruGalat: pesan, galat: pesan });
      }
      return false;
    }
    set((s) => ({
      guruMasuk: true,
      guruDiperbarui: new Date().toISOString(),
      guruGalat: null,
      galat: null,
      daftarSiswa: { ...s.daftarSiswa, [siswaId]: hasil.data },
    }));
    return true;
  },

  keluarSiswa: async () => {
    await keluarSiswaServer().catch(() => undefined);
    set({ aktif: null });
  },

  keluarGuru: async () => {
    await keluarGuruServer().catch(() => undefined);
    set({ guruMasuk: false, pengajar: null, guruMemuat: false, guruDiperbarui: null, guruGalat: null, daftarSiswa: {} });
  },

  simpanTantangan: async (subbab, teks) => {
    const aktif = get().aktif;
    if (!aktif) return false;
    const tantanganLama = aktif.tantangan;
    const lama = aktif.tantangan[subbab];
    const tantangan = { ...aktif.tantangan };
    if (teks.trim()) {
      tantangan[subbab] = {
        subbab,
        teks,
        diperbarui: new Date().toISOString(),
        skorGuru: lama?.skorGuru ?? null,
        komentarGuru: lama?.komentarGuru ?? "",
      };
    } else {
      delete tantangan[subbab];
    }
    const aktifBaru: RekapSiswa = { ...aktif, tantangan };
    set((s) => ({
      aktif: aktifBaru,
      daftarSiswa: s.guruMasuk ? { ...s.daftarSiswa, [aktif.siswa.id]: aktifBaru } : s.daftarSiswa,
    }));
    const hasil = await simpanTantangan(subbab, teks).catch(() => null);
    if (!hasil?.ok) {
      const terkini = get().aktif;
      if (terkini) {
        const pulih: RekapSiswa = { ...terkini, tantangan: tantanganLama };
        set((s) => ({
          aktif: pulih,
          daftarSiswa: s.guruMasuk ? { ...s.daftarSiswa, [aktif.siswa.id]: pulih } : s.daftarSiswa,
          galat: hasil && !hasil.ok ? hasil.pesan : "Jawaban belum tersimpan. Periksa koneksi.",
        }));
      } else {
        set({ galat: hasil && !hasil.ok ? hasil.pesan : "Jawaban belum tersimpan. Periksa koneksi." });
      }
      return false;
    }
    set({ galat: null });
    return true;
  },

  simpanResensi: async (isian, kirim) => {
    const aktif = get().aktif;
    if (!aktif) return false;
    const sebelum = aktif.resensi;
    const status = kirim ? "dikirim" : sebelum.status === "belum" ? "draf" : sebelum.status;
    const aktifBaru: RekapSiswa = {
      ...aktif,
      resensi: {
        ...sebelum,
        isian: { ...isian },
        status,
        total: sebelum.nilaiRubrik ? sebelum.total : nilaiSistemResensi(isian, status),
        diperbarui: new Date().toISOString(),
        dikirimPada: kirim ? new Date().toISOString() : sebelum.dikirimPada,
      },
    };
    set((s) => ({
      aktif: aktifBaru,
      daftarSiswa: s.guruMasuk ? { ...s.daftarSiswa, [aktif.siswa.id]: aktifBaru } : s.daftarSiswa,
    }));
    const hasil = await simpanResensi(isian, kirim).catch(() => null);
    if (!hasil?.ok) {
      const terkini = get().aktif;
      if (terkini) {
        const pulih: RekapSiswa = { ...terkini, resensi: sebelum };
        set((s) => ({
          aktif: pulih,
          daftarSiswa: s.guruMasuk ? { ...s.daftarSiswa, [aktif.siswa.id]: pulih } : s.daftarSiswa,
          galat: hasil && !hasil.ok ? hasil.pesan : "Resensi belum tersimpan. Periksa koneksi.",
        }));
      } else {
        set({ galat: hasil && !hasil.ok ? hasil.pesan : "Resensi belum tersimpan. Periksa koneksi." });
      }
      return false;
    }
    set({ galat: null });
    return true;
  },

  simpanNilaiResensi: async (siswaId, rubrik, komentar) => {
    const hasil = await nilaiResensi(siswaId, rubrik, komentar).catch(() => null);
    if (!hasil?.ok) {
      const pesan = hasil && !hasil.ok ? hasil.pesan : "Nilai belum tersimpan. Periksa koneksi.";
      set({ galat: pesan });
      return { ok: false, pesan };
    }
    await segarkanSiswa(siswaId);
    set({ galat: null });
    return { ok: true };
  },

  simpanNilaiTantangan: async (siswaId, subbab, skor, komentar) => {
    const hasil = await nilaiTantangan(siswaId, subbab, skor, komentar).catch(() => null);
    if (!hasil?.ok) {
      const pesan = hasil && !hasil.ok ? hasil.pesan : "Nilai belum tersimpan. Periksa koneksi.";
      set({ galat: pesan });
      return { ok: false, pesan };
    }
    await segarkanSiswa(siswaId);
    set({ galat: null });
    return { ok: true };
  },
}));

async function segarkanSiswa(siswaId: string) {
  const hasil = await ambilDetailSiswa(siswaId).catch(() => null);
  if (hasil?.ok) {
    useLayanan.setState((s) => ({
      daftarSiswa: { ...s.daftarSiswa, [siswaId]: hasil.data },
      aktif: s.aktif?.siswa.id === siswaId ? hasil.data : s.aktif,
      guruDiperbarui: new Date().toISOString(),
    }));
  }
}

const SELESAI_KOSONG: Partial<Record<SubbabId, boolean>> = {};

export function useLayananTerbaca(): boolean {
  return useLayanan((s) => s.terbaca);
}

export function useSiswaAktif(): RekapSiswa | null {
  return useLayanan((s) => s.aktif);
}

export function useProgresSiswa(): Partial<Record<SubbabId, boolean>> {
  return useLayanan((s) => s.aktif?.selesai ?? SELESAI_KOSONG);
}

export function subbabBerikutnya(selesai: Partial<Record<SubbabId, boolean>>): string {
  const belum = daftarSubbab.find((sb) => !selesai[sb.id]);
  return belum ? `/materi/${belum.id}` : "/ruang-menulis";
}

export function skorTerbaikKuis(rekap: RekapSiswa, subbab: SubbabId): number | null {
  const daftar = rekap.kuis[subbab];
  if (!daftar || daftar.length === 0) return null;
  return Math.max(...daftar.map((p) => p.skor));
}

export function skorTerakhirKuis(rekap: RekapSiswa, subbab: SubbabId): PercobaanKuis | null {
  const daftar = rekap.kuis[subbab];
  if (!daftar || daftar.length === 0) return null;
  return daftar[daftar.length - 1];
}

/* useActionState untuk /masuk: masuk di server, lalu muat ulang status akun di store. */
export async function masukSiswaAction(prev: MasukState, formData: FormData): Promise<MasukState> {
  const hasil = await masukSiswa(prev, formData);
  if (hasil.ok) await useLayanan.getState().muat();
  return hasil;
}

/* useActionState untuk /daftar: buat akun di server (langsung masuk), lalu muat ulang status akun di store. */
export async function daftarSiswaAction(prev: MasukState, formData: FormData): Promise<MasukState> {
  const hasil = await daftarSiswa(prev, formData);
  if (hasil.ok) await useLayanan.getState().muat();
  return hasil;
}

export async function masukGuruAction(prev: MasukState, formData: FormData): Promise<MasukState> {
  const hasil = await masukGuru(prev, formData);
  if (hasil.ok) await useLayanan.getState().muat();
  return hasil;
}

export async function daftarGuruAction(prev: MasukState, formData: FormData): Promise<MasukState> {
  const hasil = await daftarGuru(prev, formData);
  if (hasil.ok) await useLayanan.getState().muat();
  return hasil;
}

/* Kirim kuis siswa yang sedang masuk. Melempar Error berisi pesan yang bisa ditampilkan bila gagal. */
export async function kirimKuisFrontend(subbab: SubbabId, jawaban: Partial<Record<number, KodeOpsi>>): Promise<PercobaanKuis> {
  const hasil = await kirimKuis(subbab, jawaban);
  if (!hasil.ok) throw new Error(hasil.pesan);
  const p = hasil.data;
  useLayanan.setState((s) => {
    if (!s.aktif) return {};
    const aktifBaru: RekapSiswa = {
      ...s.aktif,
      kuis: { ...s.aktif.kuis, [subbab]: [...(s.aktif.kuis[subbab] ?? []), p] },
      selesai: { ...s.aktif.selesai, [subbab]: true },
    };
    return {
      aktif: aktifBaru,
      daftarSiswa: s.guruMasuk ? { ...s.daftarSiswa, [s.aktif.siswa.id]: aktifBaru } : s.daftarSiswa,
    };
  });
  return p;
}

/* Skor dan pembahasan untuk pengunjung yang belum masuk. Tidak disimpan. */
export async function pratinjauKuisFrontend(subbab: SubbabId, jawaban: Partial<Record<number, KodeOpsi>>): Promise<PercobaanKuis> {
  const hasil = await pratinjauKuis(subbab, jawaban);
  if (!hasil.ok) throw new Error(hasil.pesan);
  return hasil.data;
}

function selCsv(nilai: string | number | null | undefined) {
  const teks = nilai === null || nilai === undefined ? "" : String(nilai);
  /* Cegah formula injection di Excel: sel yang diawali = + - @ dijadikan teks. */
  const aman = /^[=+\-@]/.test(teks) ? `'${teks}` : teks;
  return `"${aman.replace(/"/g, '""')}"`;
}

/* Rekap CSV dibuat di peramban dari data yang sudah dimuat. Titik koma: pemisah kolom Excel berbahasa Indonesia. */
export function unduhCsvRekap(daftar: RekapSiswa[], namaBerkas = "rekap-nilai-goulas.csv") {
  const header = [
    "Nama",
    "Sekolah",
    ...daftarSubbab.map((sb) => `Kuis ${sb.huruf}`),
    "Tantangan Diisi",
    "Status Resensi",
    "Nilai Resensi",
    "Komentar Pengajar",
  ];
  const baris = daftar.map((r) => {
    const jmlTantangan = daftarSubbab.filter((sb) => (r.tantangan[sb.id]?.teks.trim().length ?? 0) > 0).length;
    return [
      r.siswa.nama,
      r.siswa.sekolah,
      ...daftarSubbab.map((sb) => skorTerbaikKuis(r, sb.id) ?? "-"),
      `${jmlTantangan}/5`,
      r.resensi.status,
      r.resensi.total ?? "-",
      r.resensi.komentarGuru,
    ]
      .map(selCsv)
      .join(";");
  });

  const csv = "\uFEFF" + [header.map(selCsv).join(";"), ...baris].join("\r\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = namaBerkas;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

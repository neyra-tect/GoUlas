import "server-only";
import {
  isianResensiKosong,
  type HasilSoal,
  type IsianResensi,
  type KodeOpsi,
  type NilaiRubrik,
  type PercobaanKuis,
  type RekapSiswa,
  type ResensiData,
  type Siswa,
} from "@/lib/kontrak";
import { nilaiSistemResensi } from "@/lib/rubrik";
import type { SubbabId } from "@/lib/subbab";
import { satu } from "./aksi";
import { db, gagal } from "./db";

/* Kolom yang dibaca dari tiap tabel, dipakai bersama oleh halaman siswa dan dasbor guru. */
export const KOLOM_SISWA = "id, nama, sekolah, kunci, dibuat";
export const KOLOM_KUIS = "id, subbab, jawaban, hasil_per_soal, benar, total, skor, dikirim_pada";
export const KOLOM_TANTANGAN = "subbab, teks, diperbarui, skor_guru, komentar_guru";
export const KOLOM_RESENSI = "isian, status, diperbarui, dikirim_pada, nilai_rubrik, total, komentar_guru, dinilai_pada";

export type BarisKuis = {
  id: number;
  subbab: SubbabId;
  jawaban: Partial<Record<number, KodeOpsi>>;
  hasil_per_soal: HasilSoal[];
  benar: number;
  total: number;
  skor: number;
  dikirim_pada: string;
};
export type BarisTantangan = {
  subbab: SubbabId;
  teks: string;
  diperbarui: string;
  skor_guru: number | null;
  komentar_guru: string | null;
};
export type BarisResensi = {
  isian: Partial<IsianResensi> | null;
  status: "draf" | "dikirim";
  diperbarui: string | null;
  dikirim_pada: string | null;
  nilai_rubrik: NilaiRubrik | null;
  total: number | null;
  komentar_guru: string | null;
  dinilai_pada: string | null;
};

export function petakanKuis(k: BarisKuis): PercobaanKuis {
  return {
    id: String(k.id),
    subbab: k.subbab,
    jawaban: k.jawaban,
    skor: k.skor,
    benar: k.benar,
    total: k.total,
    dikirimPada: k.dikirim_pada,
    hasilPerSoal: k.hasil_per_soal ?? [],
  };
}

/* Nilai sistem dihitung saat dibaca, jadi ikut berubah bila siswa mengedit resensi yang sudah dikirim. Kolom total hanya berisi nilai guru. */
export function petakanResensi(r: BarisResensi | null): ResensiData {
  const isian = { ...isianResensiKosong(), ...(r?.isian ?? {}) };
  const status = r?.status ?? "belum";
  return {
    isian,
    status,
    diperbarui: r?.diperbarui ?? null,
    dikirimPada: r?.dikirim_pada ?? null,
    nilaiRubrik: r?.nilai_rubrik ?? null,
    total: r?.nilai_rubrik ? r.total : nilaiSistemResensi(isian, status),
    komentarGuru: r?.komentar_guru ?? "",
  };
}

/* Menyusun RekapSiswa dari baris tabel. Percobaan kuis diurutkan dari yang paling lama (yang terakhir di ujung). */
export function susunRekap(
  siswa: Siswa,
  kuis: BarisKuis[],
  tantangan: BarisTantangan[],
  resensi: BarisResensi | null,
): RekapSiswa {
  const rekap: RekapSiswa = {
    siswa: { id: siswa.id, nama: siswa.nama, sekolah: siswa.sekolah, kunci: siswa.kunci, dibuat: siswa.dibuat },
    selesai: {},
    kuis: {},
    tantangan: {},
    resensi: petakanResensi(resensi),
  };
  for (const k of [...kuis].sort((a, b) => a.dikirim_pada.localeCompare(b.dikirim_pada))) {
    (rekap.kuis[k.subbab] ??= []).push(petakanKuis(k));
    /* Subbab selesai setelah kuisnya dikerjakan minimal sekali. */
    rekap.selesai[k.subbab] = true;
  }
  for (const t of tantangan) {
    rekap.tantangan[t.subbab] = {
      subbab: t.subbab,
      teks: t.teks,
      diperbarui: t.diperbarui,
      skorGuru: t.skor_guru,
      komentarGuru: t.komentar_guru ?? "",
    };
  }
  return rekap;
}

/* Semua data belajar satu siswa dalam bentuk RekapSiswa, atau null bila siswa tidak ada. */
export async function rekapSiswa(siswaId: string): Promise<RekapSiswa | null> {
  const [siswa, kuis, tantangan, resensi] = await Promise.all([
    db().from("siswa").select(KOLOM_SISWA).eq("id", siswaId).maybeSingle(),
    db().from("percobaan_kuis").select(KOLOM_KUIS).eq("siswa_id", siswaId),
    db().from("tantangan").select(KOLOM_TANTANGAN).eq("siswa_id", siswaId),
    db().from("resensi").select(KOLOM_RESENSI).eq("siswa_id", siswaId).maybeSingle(),
  ]);
  if (siswa.error) gagal("rekapSiswa.siswa", siswa.error);
  if (kuis.error) gagal("rekapSiswa.kuis", kuis.error);
  if (tantangan.error) gagal("rekapSiswa.tantangan", tantangan.error);
  if (resensi.error) gagal("rekapSiswa.resensi", resensi.error);
  if (!siswa.data) return null;
  return susunRekap(
    siswa.data as Siswa,
    (kuis.data ?? []) as BarisKuis[],
    (tantangan.data ?? []) as BarisTantangan[],
    satu(resensi.data as BarisResensi | null),
  );
}

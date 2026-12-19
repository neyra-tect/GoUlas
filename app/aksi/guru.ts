"use server";

import type { NilaiRubrik } from "@/lib/kontrak";
import { hitungTotalRubrik, rubrikResensi } from "@/lib/rubrik";
import { jalankan, Tolak, wajibSubbab, wajibTeks, wajibUuid } from "@/lib/server/aksi";
import { db, gagal } from "@/lib/server/db";
import { detailSiswa, rekapKelas, wajibSiswaBinaan } from "@/lib/server/guru";

/* RekapSiswa[] untuk dasbor pengajar, terbatas pada sekolahnya sendiri. */
export async function ambilRekapGuru(sekolah?: string) {
  return jalankan(async () => rekapKelas(sekolah));
}

export async function ambilDetailSiswa(id: string) {
  return jalankan(async () => {
    const detail = await detailSiswa(wajibUuid(id));
    if (!detail) throw new Tolak("Siswa tidak ditemukan.");
    return detail;
  });
}

function wajibKomentar(nilai: unknown): string | null {
  if (nilai === undefined || nilai === null) return null;
  const teks = wajibTeks(nilai, 2000, "Komentar").trim();
  return teks || null;
}

export async function nilaiResensi(siswaId: string, rubrik: unknown, komentar?: string) {
  return jalankan(async () => {
    const id = wajibUuid(siswaId);
    await wajibSiswaBinaan(id);
    if (!rubrik || typeof rubrik !== "object") throw new Tolak("Isi semua aspek rubrik.");
    const nilai = {} as NilaiRubrik;
    for (const a of rubrikResensi) {
      const v = (rubrik as Record<string, unknown>)[a.id];
      if (!Number.isInteger(v) || (v as number) < 1 || (v as number) > 4) throw new Tolak(`Skor ${a.nama} harus 1–4.`);
      nilai[a.id] = v as number;
    }
    const total = hitungTotalRubrik(nilai).skala100;
    const { data, error } = await db()
      .from("resensi")
      .update({ nilai_rubrik: nilai, total, komentar_guru: wajibKomentar(komentar), dinilai_pada: new Date().toISOString() })
      .eq("siswa_id", id)
      .eq("status", "dikirim")
      .select("siswa_id");
    if (error) gagal("nilaiResensi", error);
    if (!data?.length) throw new Tolak("Siswa ini belum mengirim resensi.");
    return { total };
  });
}

/* Membuka kembali resensi yang sudah dinilai supaya siswa bisa merevisi. Nilai lama tetap tersimpan sampai dinilai ulang. */
export async function bukaKembaliResensi(siswaId: string) {
  return jalankan(async () => {
    const id = wajibUuid(siswaId);
    await wajibSiswaBinaan(id);
    const { error } = await db()
      .from("resensi")
      .update({ dinilai_pada: null, status: "draf" })
      .eq("siswa_id", id);
    if (error) gagal("bukaKembaliResensi", error);
    return null;
  });
}

/* skor null menghapus skor yang sudah diberikan. */
export async function nilaiTantangan(siswaId: string, subbab: string, skor: unknown, komentar?: string) {
  return jalankan(async () => {
    const id = wajibUuid(siswaId);
    await wajibSiswaBinaan(id);
    if (skor !== null && (!Number.isInteger(skor) || (skor as number) < 0 || (skor as number) > 100)) {
      throw new Tolak("Skor harus 0–100.");
    }
    const komentarBersih = wajibKomentar(komentar);
    const { data, error } = await db()
      .from("tantangan")
      .update({
        skor_guru: skor,
        komentar_guru: komentarBersih,
        dinilai_pada: skor === null && !komentarBersih ? null : new Date().toISOString(),
      })
      .eq("siswa_id", id)
      .eq("subbab", wajibSubbab(subbab))
      .select("subbab");
    if (error) gagal("nilaiTantangan", error);
    if (!data?.length) throw new Tolak("Siswa ini belum menjawab Tantangan tersebut.");
    return null;
  });
}

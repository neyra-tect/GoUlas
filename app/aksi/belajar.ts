"use server";

import { kolomResensi, type IsianResensi, type KodeOpsi, type PercobaanKuis } from "@/lib/kontrak";
import { periksaUnsurResensi } from "@/lib/rubrik";
import { soalPublik } from "@/lib/soal-publik";
import { jalankan, Tolak, wajibSubbab, wajibTeks } from "@/lib/server/aksi";
import { db, gagal } from "@/lib/server/db";
import { petakanKuis, rekapSiswa, type BarisKuis } from "@/lib/server/progres";
import { wajibSiswa } from "@/lib/server/sesi";
import { nilaiKuis } from "@/lib/server/soal";
import type { SubbabId } from "@/lib/subbab";

const BATAS_KOLOM = 3000;

function bersihkanJawaban(id: SubbabId, jawaban: unknown): Partial<Record<number, KodeOpsi>> {
  if (!jawaban || typeof jawaban !== "object") throw new Tolak("Jawaban tidak valid.");
  const bersih: Partial<Record<number, KodeOpsi>> = {};
  for (const s of soalPublik[id]) {
    const v = (jawaban as Record<string, unknown>)[s.nomor];
    if (typeof v !== "string" || !s.pilihan.some((p) => p.kode === v)) {
      throw new Tolak(`Soal nomor ${s.nomor} belum dijawab.`);
    }
    bersih[s.nomor] = v as KodeOpsi;
  }
  return bersih;
}

/*
 * jawaban: { 1: "B", 2: "A", … }. Skor dihitung dan disimpan di server.
 * Kunci dan pembahasan baru sampai ke peramban sesudah jawaban masuk.
 */
export async function kirimKuis(subbab: string, jawaban: unknown) {
  return jalankan(async (): Promise<PercobaanKuis> => {
    const siswa = await wajibSiswa();
    const id = wajibSubbab(subbab);
    const bersih = bersihkanJawaban(id, jawaban);
    const nilai = nilaiKuis(id, bersih);
    const { data, error } = await db()
      .from("percobaan_kuis")
      .insert({
        siswa_id: siswa.id,
        subbab: id,
        jawaban: bersih,
        hasil_per_soal: nilai.hasilPerSoal,
        benar: nilai.benar,
        total: nilai.total,
        skor: nilai.skor,
      })
      .select("id, subbab, jawaban, hasil_per_soal, benar, total, skor, dikirim_pada")
      .single();
    if (error || !data) gagal("kirimKuis", error);
    return petakanKuis(data as BarisKuis);
  });
}

/* Untuk pengunjung yang belum masuk: skor dan pembahasan tampil, tetapi tidak disimpan. */
export async function pratinjauKuis(subbab: string, jawaban: unknown) {
  return jalankan(async (): Promise<PercobaanKuis> => {
    const id = wajibSubbab(subbab);
    const bersih = bersihkanJawaban(id, jawaban);
    const nilai = nilaiKuis(id, bersih);
    return {
      id: `pratinjau-${id}`,
      subbab: id,
      jawaban: bersih,
      skor: nilai.skor,
      benar: nilai.benar,
      total: nilai.total,
      dikirimPada: new Date().toISOString(),
      hasilPerSoal: nilai.hasilPerSoal,
    };
  });
}

/* Autosave Tantangan. Teks kosong menghapus jawaban (selama belum dinilai) supaya guru hanya melihat yang diisi. */
export async function simpanTantangan(subbab: string, teks: string) {
  return jalankan(async () => {
    const siswa = await wajibSiswa();
    const id = wajibSubbab(subbab);
    const isi = wajibTeks(teks, 6000, "Jawaban");
    const sekarang = new Date().toISOString();
    const q = db().from("tantangan");
    const { error } = isi.trim()
      ? await q.upsert({ siswa_id: siswa.id, subbab: id, teks: isi, diperbarui: sekarang }, { onConflict: "siswa_id,subbab" })
      : await q.delete().eq("siswa_id", siswa.id).eq("subbab", id).is("dinilai_pada", null);
    if (error) gagal("simpanTantangan", error);
    return { diperbarui: sekarang };
  });
}

function bersihkanIsian(isian: unknown): Partial<IsianResensi> {
  if (!isian || typeof isian !== "object") throw new Tolak("Isian resensi tidak valid.");
  const hasil: Partial<IsianResensi> = {};
  for (const k of kolomResensi) {
    const v = (isian as Record<string, unknown>)[k.kunci];
    if (v === undefined) continue;
    hasil[k.kunci] = wajibTeks(v, BATAS_KOLOM, k.nama);
  }
  return hasil;
}

async function resensiTerkunci(siswaId: string): Promise<boolean> {
  const { data, error } = await db().from("resensi").select("dinilai_pada").eq("siswa_id", siswaId).maybeSingle();
  if (error) gagal("resensiTerkunci", error);
  return Boolean(data?.dinilai_pada);
}

/*
 * Simpan resensi. kirim=false menyimpan draf; kirim=true mengirim ke guru (kedelapan unsur wajib termuat).
 * Sebelum dinilai, siswa masih boleh memperbaiki dan mengirim ulang. Sesudah dinilai, resensi dikunci.
 */
export async function simpanResensi(isian: unknown, kirim: boolean) {
  return jalankan(async () => {
    const siswa = await wajibSiswa();
    const bersih = bersihkanIsian(isian);
    if (kirim) {
      const masalah = periksaUnsurResensi(bersih);
      const kurang = kolomResensi.filter((k) => masalah[k.kunci]).map((k) => k.nama);
      if (kurang.length) throw new Tolak(`Lengkapi dulu: ${kurang.join(", ")}.`);
    }
    if (await resensiTerkunci(siswa.id)) throw new Tolak("Resensi sudah dinilai pengajar dan tidak bisa diubah lagi.");
    const sekarang = new Date().toISOString();
    const baris: Record<string, unknown> = kirim
      ? { siswa_id: siswa.id, isian: bersih, status: "dikirim", dikirim_pada: sekarang, diperbarui: sekarang }
      : { siswa_id: siswa.id, isian: bersih, diperbarui: sekarang };
    const { error } = await db().from("resensi").upsert(baris, { onConflict: "siswa_id" });
    if (error) gagal("simpanResensi", error);
    return { diperbarui: sekarang };
  });
}

/* RekapSiswa milik siswa yang sedang masuk. */
export async function ambilRekapSaya() {
  return jalankan(async () => {
    const rekap = await rekapSiswa((await wajibSiswa()).id);
    if (!rekap) throw new Tolak("Akun tidak ditemukan. Masuk lagi.");
    return rekap;
  });
}

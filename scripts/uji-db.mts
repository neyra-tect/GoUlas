/*
 * Uji integrasi ke Supabase sungguhan memakai .env.local. Membuat satu siswa uji lalu menghapusnya lagi.
 * Jalankan: npx -y tsx --conditions=react-server --env-file=.env.local scripts/uji-db.mts
 */
import assert from "node:assert/strict";
import type { KodeOpsi, Siswa } from "../lib/kontrak";
import type { BarisKuis, BarisResensi, BarisTantangan } from "../lib/server/progres";

const { db } = await import("../lib/server/db");
const { kunciAkun } = await import("../lib/akun");
const { nilaiKuis, kunciSoal } = await import("../lib/server/soal");
const { rekapSiswa, susunRekap, KOLOM_SISWA, KOLOM_KUIS, KOLOM_TANTANGAN, KOLOM_RESENSI } = await import("../lib/server/progres");
const { satu } = await import("../lib/server/aksi");

const nama = "Uji Otomatis GoUlas";
const sekolah = "Sekolah Uji Otomatis";
const kunci = kunciAkun(nama, sekolah);
let id: string | undefined;

try {
  const a = await db().from("siswa").upsert({ nama, sekolah, kunci }, { onConflict: "kunci" }).select("id").single();
  assert.ifError(a.error);
  id = a.data!.id as string;
  const b = await db().from("siswa").upsert({ nama: "uji otomatis goulas", sekolah: "sekolah uji otomatis", kunci }, { onConflict: "kunci" }).select("id").single();
  assert.ifError(b.error);
  assert.equal(b.data!.id, id, "login ulang dengan huruf beda harus masuk ke akun yang sama");

  const jawaban = Object.fromEntries(kunciSoal.a.map((k, i) => [i + 1, k.kunci])) as Record<number, KodeOpsi>;
  const n = nilaiKuis("a", jawaban);
  const k = await db().from("percobaan_kuis").insert({ siswa_id: id, subbab: "a", jawaban, hasil_per_soal: n.hasilPerSoal, benar: n.benar, total: n.total, skor: n.skor }).select(KOLOM_KUIS).single();
  assert.ifError(k.error);

  const t = await db().from("tantangan").upsert({ siswa_id: id, subbab: "b", teks: "Batikmadrim bersifat jujur." }, { onConflict: "siswa_id,subbab" });
  assert.ifError(t.error);
  const r = await db().from("resensi").upsert({ siswa_id: id, isian: { identitas: "Legenda" }, status: "dikirim", dikirim_pada: new Date().toISOString() }, { onConflict: "siswa_id" });
  assert.ifError(r.error);
  const nilai = await db().from("resensi").update({ nilai_rubrik: { identitasRingkasan: 4 }, total: 80, komentar_guru: "Bagus", dinilai_pada: new Date().toISOString() }).eq("siswa_id", id).eq("status", "dikirim").select("siswa_id");
  assert.ifError(nilai.error);
  assert.equal(nilai.data?.length, 1);

  const rekap = await rekapSiswa(id);
  assert.ok(rekap);
  assert.equal(rekap.kuis.a?.[0].skor, 100);
  assert.equal(rekap.kuis.a?.[0].hasilPerSoal.length, 3);
  assert.equal(rekap.selesai.a, true);
  assert.equal(rekap.tantangan.b?.teks, "Batikmadrim bersifat jujur.");
  assert.equal(rekap.resensi.total, 80);
  assert.equal(rekap.resensi.isian.identitas, "Legenda");

  /* Kueri berelasi yang dipakai dasbor guru. */
  const g = await db()
    .from("siswa")
    .select(`${KOLOM_SISWA}, percobaan_kuis(${KOLOM_KUIS}), tantangan(${KOLOM_TANTANGAN}), resensi(${KOLOM_RESENSI})`)
    .ilike("sekolah", "SEKOLAH UJI OTOMATIS");
  assert.ifError(g.error);
  assert.equal(g.data?.length, 1);
  const baris = g.data![0] as unknown as Siswa & {
    percobaan_kuis: BarisKuis[] | null;
    tantangan: BarisTantangan[] | null;
    resensi: BarisResensi | BarisResensi[] | null;
  };
  const rk = susunRekap(baris, baris.percobaan_kuis ?? [], baris.tantangan ?? [], satu(baris.resensi));
  assert.equal(rk.resensi.total, 80, "resensi dari relasi satu-ke-satu terbaca");
  assert.equal(rk.kuis.a?.length, 1);

  /* Kunci publik (anon) tidak boleh membaca apa pun karena RLS tanpa policy. */
  const anon = await fetch(`${process.env.SUPABASE_URL}/rest/v1/siswa?select=id`, {
    headers: { apikey: "kunci-palsu", Authorization: "Bearer kunci-palsu" },
  });
  assert.notEqual(anon.status, 200, "akses tanpa kunci server harus ditolak");

  console.log("Uji database lulus.");
} finally {
  if (id) {
    const h = await db().from("siswa").delete().eq("id", id);
    console.log(h.error ? `GAGAL menghapus data uji: ${h.error.message}` : "Data uji dihapus.");
  }
}

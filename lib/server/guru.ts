import "server-only";
import type { RekapSiswa, Siswa } from "@/lib/kontrak";
import { kunciSekolah, sekolahDariKunci } from "@/lib/akun";
import { satu, Tolak } from "./aksi";
import { db, gagal } from "./db";
import {
  KOLOM_KUIS,
  KOLOM_RESENSI,
  KOLOM_SISWA,
  KOLOM_TANTANGAN,
  rekapSiswa,
  susunRekap,
  type BarisKuis,
  type BarisResensi,
  type BarisTantangan,
} from "./progres";
import { wajibGuru } from "./sesi";

/* Pola ilike tanpa wildcard: cocok persis, tidak peka huruf besar-kecil. */
function polaPersis(teks: string): string {
  return teks.replace(/[\\%_]/g, (c) => `\\${c}`);
}

type BarisGabung = Siswa & {
  percobaan_kuis: BarisKuis[] | null;
  tantangan: BarisTantangan[] | null;
  resensi: BarisResensi | BarisResensi[] | null;
};

/* Rekap siswa dari sekolah pengajar yang sedang masuk, dalam satu kueri berelasi. */
export async function rekapKelas(sekolah?: string): Promise<RekapSiswa[]> {
  const pengajar = await wajibGuru();
  let q = db()
    .from("siswa")
    .select(`${KOLOM_SISWA}, percobaan_kuis(${KOLOM_KUIS}), tantangan(${KOLOM_TANTANGAN}), resensi(${KOLOM_RESENSI})`)
    .like("kunci", `%|${kunciSekolah(pengajar.sekolah)}`)
    .order("sekolah")
    .order("nama");
  if (sekolah?.trim()) q = q.ilike("sekolah", polaPersis(sekolah.trim()));
  const { data, error } = await q;
  if (error) gagal("rekapKelas", error);
  return ((data ?? []) as unknown as BarisGabung[]).map((s) =>
    susunRekap(s, s.percobaan_kuis ?? [], s.tantangan ?? [], satu(s.resensi)),
  );
}

/* Menolak bila siswa bukan dari sekolah pengajar. Wajib dipanggil sebelum membaca atau menilai satu siswa. */
export async function wajibSiswaBinaan(id: string): Promise<void> {
  const pengajar = await wajibGuru();
  const { data, error } = await db().from("siswa").select("kunci").eq("id", id).maybeSingle();
  if (error) gagal("wajibSiswaBinaan", error);
  if (!data || sekolahDariKunci(data.kunci) !== kunciSekolah(pengajar.sekolah)) throw new Tolak("Siswa tidak ditemukan.");
}

export async function detailSiswa(id: string): Promise<RekapSiswa | null> {
  await wajibSiswaBinaan(id);
  return rekapSiswa(id);
}

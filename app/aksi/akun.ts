"use server";

import { kunciAkun, kunciSekolah, periksaIdentitas, periksaNama, rapikan, SANDI_MAKS, SANDI_MIN } from "@/lib/akun";
import type { Pengajar, RekapSiswa } from "@/lib/kontrak";
import { db, gagal } from "@/lib/server/db";
import { jalankan, wajibSubbab, wajibTeks } from "@/lib/server/aksi";
import { rekapSiswa } from "@/lib/server/progres";
import { cocokSandi, hashSandi } from "@/lib/server/sandi";
import {
  COOKIE_GURU,
  COOKIE_SISWA,
  akhiriSesi,
  ambilPengajar,
  ambilSiswa,
  mulaiSesiGuru,
  mulaiSesiSiswa,
  wajibSiswa,
} from "@/lib/server/sesi";

/*
 * kode memberi tahu form langkah berikutnya: "belum-terdaftar" menampilkan tautan ke /daftar,
 * "sudah-terdaftar" menampilkan tautan ke /masuk. nama dan sekolah dikembalikan supaya isian tidak hilang.
 */
export type MasukState = {
  ok: boolean;
  error: string | null;
  tujuan?: string;
  kode?: "belum-terdaftar" | "sudah-terdaftar";
  nama?: string;
  sekolah?: string;
};

const GALAT_SERVER = "Server sedang bermasalah. Coba lagi sebentar lagi.";

/* Hanya jalur internal: mencegah open redirect lewat ?ke=https://… */
function tujuanAman(nilai: FormDataEntryValue | null, cadangan: string): string {
  return typeof nilai === "string" && nilai.startsWith("/") && !nilai.startsWith("//") ? nilai : cadangan;
}

function bacaIdentitas(form: FormData) {
  const namaMentah = String(form.get("nama") ?? "");
  const sekolahMentah = String(form.get("sekolah") ?? "");
  const galat = periksaIdentitas(namaMentah, sekolahMentah);
  return {
    galat: galat.nama ?? galat.sekolah ?? null,
    nama: rapikan(namaMentah),
    sekolah: rapikan(sekolahMentah),
    isian: { nama: namaMentah, sekolah: sekolahMentah },
  };
}

/* useActionState untuk /masuk. Field: nama, sekolah, tujuan. Hanya akun yang sudah terdaftar yang bisa masuk. */
export async function masukSiswa(_: MasukState, form: FormData): Promise<MasukState> {
  const { galat, nama, sekolah, isian } = bacaIdentitas(form);
  if (galat) return { ok: false, error: galat, ...isian };

  try {
    const { data, error } = await db()
      .from("siswa")
      .update({ terakhir_masuk: new Date().toISOString() })
      .eq("kunci", kunciAkun(nama, sekolah))
      .select("id")
      .maybeSingle();
    if (error) throw new Error(error.message);
    if (!data) {
      return {
        ok: false,
        kode: "belum-terdaftar",
        error: "Nama dan sekolah ini belum terdaftar. Periksa ejaannya, atau daftar dulu kalau baru pertama kali.",
        ...isian,
      };
    }
    await mulaiSesiSiswa(data.id);
  } catch (e) {
    console.error("[masukSiswa]", e);
    return { ok: false, error: GALAT_SERVER, ...isian };
  }
  return { ok: true, error: null, tujuan: tujuanAman(form.get("tujuan"), "/materi") };
}

/* useActionState untuk /daftar. Field: nama, sekolah, tujuan. Membuat akun baru lalu langsung masuk. */
export async function daftarSiswa(_: MasukState, form: FormData): Promise<MasukState> {
  const { galat, nama, sekolah, isian } = bacaIdentitas(form);
  if (galat) return { ok: false, error: galat, ...isian };

  try {
    const { data, error } = await db()
      .from("siswa")
      .insert({ nama, sekolah, kunci: kunciAkun(nama, sekolah) })
      .select("id")
      .single();
    /* 23505: pelanggaran unique pada kunci, artinya pasangan nama dan sekolah ini sudah punya akun. */
    if (error?.code === "23505") {
      return {
        ok: false,
        kode: "sudah-terdaftar",
        error: "Nama dan sekolah ini sudah terdaftar. Langsung masuk saja dengan isian yang sama.",
        ...isian,
      };
    }
    if (error || !data) throw new Error(error?.message ?? "insert kosong");
    await mulaiSesiSiswa(data.id);
  } catch (e) {
    console.error("[daftarSiswa]", e);
    return { ok: false, error: GALAT_SERVER, ...isian };
  }
  return { ok: true, error: null, tujuan: tujuanAman(form.get("tujuan"), "/materi") };
}

/*
 * Nama sekolah yang sudah dipakai siswa atau pengajar, untuk saran isian di form daftar. Tujuannya agar satu sekolah tidak
 * tercatat dengan beberapa ejaan ("SMPN 1" dan "SMP Negeri 1") sehingga rekap guru tidak terpecah.
 * Hanya nama sekolah yang dikirim, tanpa nama siswa.
 */
export async function sekolahTerdaftar() {
  return jalankan(async () => {
    const [siswa, pengajar] = await Promise.all([
      db().from("siswa").select("sekolah").order("sekolah").limit(1000),
      db().from("pengajar").select("sekolah").order("sekolah").limit(1000),
    ]);
    if (siswa.error) gagal("sekolahTerdaftar.siswa", siswa.error);
    if (pengajar.error) gagal("sekolahTerdaftar.pengajar", pengajar.error);
    const unik = new Map<string, string>();
    for (const { sekolah } of [...(pengajar.data ?? []), ...(siswa.data ?? [])]) {
      const kunci = kunciSekolah(sekolah);
      if (!unik.has(kunci)) unik.set(kunci, sekolah);
    }
    return [...unik.values()].sort((a, b) => a.localeCompare(b, "id"));
  });
}

export async function keluarSiswa() {
  await akhiriSesi(COOKIE_SISWA);
}

const jeda = () => new Promise((r) => setTimeout(r, 800));

const MAKS_NAMA_SAMA = 20;

/* Beberapa pengajar bisa bernama sama, jadi akun ditentukan oleh nama dan kata sandi bersama-sama. */
async function akunPengajar(nama: string, sandi: string): Promise<{ id: string | null; jumlah: number }> {
  const { data, error } = await db()
    .from("pengajar")
    .select("id, sandi_hash")
    .like("kunci", `${kunciAkun(nama, "")}%`)
    .order("dibuat")
    .limit(MAKS_NAMA_SAMA);
  if (error) throw new Error(error.message);
  for (const p of data) if (await cocokSandi(sandi, p.sandi_hash)) return { id: p.id, jumlah: data.length };
  if (data.length === 0) await cocokSandi(sandi, null);
  return { id: null, jumlah: data.length };
}

/* useActionState untuk /guru/masuk. Field: nama, password, tujuan. */
export async function masukGuru(_: MasukState, form: FormData): Promise<MasukState> {
  const nama = rapikan(String(form.get("nama") ?? ""));
  const isian = { nama };
  const galat = periksaNama(nama);
  if (galat) return { ok: false, error: galat, ...isian };
  const sandi = String(form.get("password") ?? "");
  if (!sandi) return { ok: false, error: "Masukkan kata sandi terlebih dahulu.", ...isian };

  try {
    const { id } = sandi.length <= SANDI_MAKS ? await akunPengajar(nama, sandi) : { id: null };
    if (!id) {
      /* Jeda kecil memperlambat tebak-tebakan kata sandi. */
      await jeda();
      return { ok: false, error: "Nama atau kata sandi tidak cocok.", ...isian };
    }
    const catat = await db().from("pengajar").update({ terakhir_masuk: new Date().toISOString() }).eq("id", id);
    if (catat.error) console.error("[masukGuru] terakhir_masuk:", catat.error.message);
    await mulaiSesiGuru(id);
  } catch (e) {
    console.error("[masukGuru]", e);
    return { ok: false, error: GALAT_SERVER, ...isian };
  }
  return { ok: true, error: null, tujuan: tujuanAman(form.get("tujuan"), "/guru") };
}

/* useActionState untuk /guru/daftar. Field: nama, sekolah, password, ulangi. Terbuka untuk siapa saja, tanpa verifikasi. */
export async function daftarGuru(_: MasukState, form: FormData): Promise<MasukState> {
  const { galat, nama, sekolah, isian } = bacaIdentitas(form);
  if (galat) return { ok: false, error: galat, ...isian };
  const sandi = String(form.get("password") ?? "");
  if (sandi.length < SANDI_MIN) return { ok: false, error: `Kata sandi minimal ${SANDI_MIN} karakter.`, ...isian };
  if (sandi.length > SANDI_MAKS) return { ok: false, error: "Kata sandi terlalu panjang.", ...isian };
  if (sandi !== String(form.get("ulangi") ?? "")) return { ok: false, error: "Kedua kata sandi tidak sama.", ...isian };

  try {
    const senama = await akunPengajar(nama, sandi);
    const kunci = kunciAkun(nama, sekolah);
    const { data: sudahAda, error: galatCek } = await db().from("pengajar").select("id").eq("kunci", kunci).maybeSingle();
    if (galatCek) throw new Error(galatCek.message);
    if (!sudahAda && senama.id) {
      return { ok: false, error: "Kata sandi ini tidak bisa dipakai untuk nama tersebut. Pilih kata sandi lain.", ...isian };
    }
    if (!sudahAda && senama.jumlah >= MAKS_NAMA_SAMA) {
      return { ok: false, error: "Nama ini sudah terlalu banyak dipakai. Tambahkan gelar atau nama tengah Anda.", ...isian };
    }
    const { data, error } = await db()
      .from("pengajar")
      .insert({ nama, sekolah, kunci, sandi_hash: await hashSandi(sandi) })
      .select("id")
      .single();
    if (error?.code === "23505") {
      return {
        ok: false,
        kode: "sudah-terdaftar",
        error: "Nama dan sekolah ini sudah terdaftar. Masuk dengan kata sandi yang Anda buat dulu.",
        ...isian,
      };
    }
    if (error || !data) throw new Error(error?.message ?? "insert kosong");
    await mulaiSesiGuru(data.id);
  } catch (e) {
    console.error("[daftarGuru]", e);
    return { ok: false, error: GALAT_SERVER, ...isian };
  }
  return { ok: true, error: null, tujuan: "/guru" };
}

export async function keluarGuru() {
  await akhiriSesi(COOKIE_GURU);
}

/* Status akun peramban ini: rekap siswa yang sedang masuk (atau null) dan pengajar yang sedang masuk (atau null). */
export async function statusAkun() {
  return jalankan(async (): Promise<{ rekap: RekapSiswa | null; pengajar: Pengajar | null }> => {
    const [siswa, pengajar] = await Promise.all([ambilSiswa(), ambilPengajar()]);
    return { rekap: siswa ? await rekapSiswa(siswa.id) : null, pengajar };
  });
}

/*
 * Dipanggil sekali sesudah masuk: jawaban Tantangan yang dulu tersimpan di localStorage dipindah ke server.
 * Jawaban yang sudah ada di server tidak ditimpa.
 */
export async function pindahkanDataLokal(tantangan: Record<string, unknown>) {
  return jalankan(async () => {
    const siswa = await wajibSiswa();
    const baris = Object.entries(tantangan ?? {})
      .map(([subbab, teks]) => ({ subbab: wajibSubbab(subbab), teks: wajibTeks(teks, 6000, "Jawaban").trim() }))
      .filter((b) => b.teks.length > 0)
      .map((b) => ({ siswa_id: siswa.id, ...b }));
    if (baris.length === 0) return { dipindah: 0 };
    const { error } = await db().from("tantangan").upsert(baris, { onConflict: "siswa_id,subbab", ignoreDuplicates: true });
    if (error) gagal("pindahkanDataLokal", error);
    return { dipindah: baris.length };
  });
}

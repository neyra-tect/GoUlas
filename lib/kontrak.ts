import type { SubbabId } from "./subbab";

/* Bentuk data bersama antara server actions (app/aksi) dan komponen UI. */

export type KodeOpsi = "A" | "B" | "C" | "D";

export type Siswa = {
  id: string;
  nama: string;
  sekolah: string;
  kunci: string;
  dibuat: string;
};

export type Pengajar = {
  id: string;
  nama: string;
  sekolah: string;
};

export type SoalPublik = {
  id: string;
  subbab: SubbabId;
  nomor: number;
  teks: string;
  pilihan: { kode: KodeOpsi; teks: string }[];
};

export type HasilSoal = {
  nomor: number;
  teks: string;
  pilihanSiswa: KodeOpsi | null;
  kunci: KodeOpsi;
  benar: boolean;
  pembahasan: string;
};

export type PercobaanKuis = {
  id: string;
  subbab: SubbabId;
  jawaban: Partial<Record<number, KodeOpsi>>;
  skor: number;
  benar: number;
  total: number;
  dikirimPada: string;
  hasilPerSoal: HasilSoal[];
};

export type TantanganData = {
  subbab: SubbabId;
  teks: string;
  diperbarui: string;
  skorGuru: number | null;
  komentarGuru: string;
};

export type KunciKolomResensi =
  | "identitas"
  | "ringkasan"
  | "tokoh"
  | "latar"
  | "temaAlur"
  | "penilaian"
  | "pilihanKata"
  | "kesimpulan";

export type IsianResensi = Record<KunciKolomResensi, string>;

export type StatusResensi = "belum" | "draf" | "dikirim";

export type AspekRubrikId =
  | "identitasRingkasan"
  | "unsurCerita"
  | "penilaianBukti"
  | "pilihanKata"
  | "kalimatKepaduan";

export type NilaiRubrik = Record<AspekRubrikId, number>;

export type ResensiData = {
  isian: IsianResensi;
  status: StatusResensi;
  diperbarui: string | null;
  dikirimPada: string | null;
  nilaiRubrik: NilaiRubrik | null;
  total: number | null;
  komentarGuru: string;
};

export type RekapSiswa = {
  siswa: Siswa;
  selesai: Partial<Record<SubbabId, boolean>>;
  kuis: Partial<Record<SubbabId, PercobaanKuis[]>>;
  tantangan: Partial<Record<SubbabId, TantanganData>>;
  resensi: ResensiData;
};

export const kolomResensi: {
  kunci: KunciKolomResensi;
  nama: string;
  pemandu: string;
  baris: number;
  /* Syarat nilai otomatis. Dipakai periksaUnsurResensi di lib/rubrik.ts. */
  minKata: number;
}[] = [
  {
    kunci: "identitas",
    nama: "Identitas karya",
    pemandu: "Judul, sumber, dan penyadur cerita.",
    baris: 2,
    minKata: 4,
  },
  {
    kunci: "ringkasan",
    nama: "Ringkasan cerita",
    pemandu: "Tiga sampai empat kalimat. Ceritanya berkisah tentang …",
    baris: 4,
    minKata: 20,
  },
  {
    kunci: "tokoh",
    nama: "Tokoh dan sifatnya",
    pemandu: "Tokoh … digambarkan …, terbukti ketika …",
    baris: 3,
    minKata: 8,
  },
  {
    kunci: "latar",
    nama: "Latar",
    pemandu: "Cerita berlatar di … pada …, dengan suasana …",
    baris: 3,
    minKata: 6,
  },
  {
    kunci: "temaAlur",
    nama: "Tema dan alur",
    pemandu: "Cerita ini bertema …. Alurnya … karena …",
    baris: 3,
    minKata: 8,
  },
  {
    kunci: "penilaian",
    nama: "Penilaian",
    pemandu: "Menurutku …, karena …, terbukti dari …. Namun, …",
    baris: 5,
    minKata: 15,
  },
  {
    kunci: "pilihanKata",
    nama: "Pilihan kata",
    pemandu: "Satu kata denotatif dan satu kata konotatif beserta maknanya.",
    baris: 3,
    minKata: 6,
  },
  {
    kunci: "kesimpulan",
    nama: "Kesimpulan dan rekomendasi",
    pemandu: "Secara keseluruhan, legenda ini … cocok dibaca oleh …",
    baris: 3,
    minKata: 8,
  },
];

export function isianResensiKosong(): IsianResensi {
  return {
    identitas: "",
    ringkasan: "",
    tokoh: "",
    latar: "",
    temaAlur: "",
    penilaian: "",
    pilihanKata: "",
    kesimpulan: "",
  };
}

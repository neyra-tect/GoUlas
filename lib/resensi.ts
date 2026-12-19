/* Kolom lembar resensi di Ruang Menulis dan rubrik penilaian guru. Aman dipakai di server maupun peramban. */

export const kolomResensi = [
  { id: "identitas", nama: "Identitas karya", pemandu: "Judul, sumber, dan penyadur." },
  { id: "ringkasan", nama: "Ringkasan cerita", pemandu: "Tiga sampai empat kalimat. Ceritanya berkisah tentang …" },
  { id: "tokoh", nama: "Tokoh dan sifatnya", pemandu: "Tokoh … digambarkan …, terbukti ketika …" },
  { id: "latar", nama: "Latar", pemandu: "Cerita berlatar di … pada …, dengan suasana …" },
  { id: "temaAlur", nama: "Tema dan alur", pemandu: "Cerita ini bertema …. Alurnya … karena …" },
  { id: "penilaian", nama: "Penilaian", pemandu: "Menurutku …, karena …, terbukti dari …. Namun, …" },
  { id: "pilihanKata", nama: "Pilihan kata", pemandu: "Satu kata denotatif dan satu konotatif beserta maknanya." },
  { id: "kesimpulan", nama: "Kesimpulan dan rekomendasi", pemandu: "Secara keseluruhan, legenda ini … cocok dibaca oleh …" },
] as const;

export type KolomResensiId = (typeof kolomResensi)[number]["id"];
export type IsianResensi = Partial<Record<KolomResensiId, string>>;

export const BATAS_KOLOM = 3000;

/* Usulan rubrik: 5 aspek, skor 1–4. Total dikonversi ke 0–100. Ganti di sini bila dosen menetapkan rubrik lain. */
export const rubrikResensi = [
  { id: "isi", nama: "Identitas dan ringkasan", uraian: "Identitas karya lengkap; ringkasan singkat dan tidak menceritakan seluruh isi." },
  { id: "unsur", nama: "Unsur cerita", uraian: "Tokoh dan watak, latar, tema, dan alur disebutkan dengan tepat." },
  { id: "penilaian", nama: "Penilaian dengan bukti", uraian: "Kelebihan dan kekurangan disertai alasan dan bukti dari teks." },
  { id: "kata", nama: "Pilihan kata", uraian: "Kata denotatif dan konotatif dipakai dan dijelaskan maknanya dengan tepat." },
  { id: "kepaduan", nama: "Kalimat efektif dan kepaduan", uraian: "Kalimat efektif, kata penghubung tepat, paragraf padu, ejaan sesuai EYD V." },
] as const;

export type AspekRubrikId = (typeof rubrikResensi)[number]["id"];
export type NilaiRubrik = Record<AspekRubrikId, number>;

export const SKOR_MIN = 1;
export const SKOR_MAKS = 4;

export function totalRubrik(nilai: NilaiRubrik): number {
  const jumlah = rubrikResensi.reduce((t, a) => t + nilai[a.id], 0);
  return Math.round((jumlah / (rubrikResensi.length * SKOR_MAKS)) * 100);
}

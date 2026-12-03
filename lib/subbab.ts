export type SubbabId = "a" | "b" | "c" | "d" | "e";

export type Warna = "sungai" | "jati" | "api" | "bata";

export type Subbab = {
  id: SubbabId;
  huruf: string;
  judul: string;
  judulPendek: string;
  warna: Warna;
  tujuan: string;
  form: string;
  jumlahSoal: number;
};

function formId(url: string) {
  return url.split("?")[0];
}

export const formResensi = formId(
  "https://docs.google.com/forms/d/e/1FAIpQLSdHXmdwG0u9kd58gBPqkqbnuvBIocd2_RsyFkA0rTs5S9xsdQ/viewform",
);

export const daftarSubbab: Subbab[] = [
  {
    id: "a",
    huruf: "A",
    judul: "Mengenal Karya Fiksi",
    judulPendek: "Mengenal fiksi",
    warna: "sungai",
    tujuan:
      "Kalian dapat menjelaskan pengertian, ciri, dan jenis karya fiksi, termasuk legenda.",
    form: formId(
      "https://docs.google.com/forms/d/e/1FAIpQLSfAwgRhWKHUEsl_j1R9EMucA42ZuMe_Odhl1mejqEhtkTLFDA/viewform",
    ),
    jumlahSoal: 3,
  },
  {
    id: "b",
    huruf: "B",
    judul: "Menemukan Unsur Karya Fiksi",
    judulPendek: "Menemukan unsur",
    warna: "jati",
    tujuan:
      "Kalian dapat mengidentifikasi unsur intrinsik karya fiksi sastra lokal Bojonegoro.",
    form: formId(
      "https://docs.google.com/forms/d/e/1FAIpQLSeWyVxjZZ2UDmndGxPm4svjox34jlJ3aKuuDgt6wAXt-O509A/viewform",
    ),
    jumlahSoal: 5,
  },
  {
    id: "c",
    huruf: "C",
    judul: "Melakukan Penilaian terhadap Karya Fiksi",
    judulPendek: "Menilai karya",
    warna: "api",
    tujuan:
      "Kalian dapat menyampaikan pendapat terhadap cerita disertai alasan, serta menilai kelebihan dan kekurangan cerita secara logis dan kritis dengan bukti dari teks.",
    form: formId(
      "https://docs.google.com/forms/d/e/1FAIpQLSd65T6vtKZgygJNvndT7ZwNVz9gmzBQqVm64xdWsqRHzPuRAQ/viewform",
    ),
    jumlahSoal: 4,
  },
  {
    id: "d",
    huruf: "D",
    judul: "Membandingkan Kata Denotasi dan Konotasi",
    judulPendek: "Denotasi dan konotasi",
    warna: "sungai",
    tujuan:
      "Kalian dapat membandingkan dan menggunakan kosakata denotatif, konotatif, dan kiasan dalam karya fiksi dan tulisan kalian.",
    form: formId(
      "https://docs.google.com/forms/d/e/1FAIpQLSfsRNjyGsHFLbgsFEuCZGyvbMf5EjVsMYfNW5cfsf6XENSTlg/viewform",
    ),
    jumlahSoal: 4,
  },
  {
    id: "e",
    huruf: "E",
    judul: "Mengenal Langkah-Langkah Penulisan Resensi",
    judulPendek: "Menulis resensi",
    warna: "bata",
    tujuan:
      "Kalian dapat menyusun resensi karya fiksi sastra lokal secara utuh dan merevisinya dengan checklist.",
    form: formId(
      "https://docs.google.com/forms/d/e/1FAIpQLScP9UkW-vpvWv_WXA8A0uqBJbn4352SBQb5EV590cp2NBEoiQ/viewform",
    ),
    jumlahSoal: 4,
  },
];

export function ambilSubbab(id: SubbabId) {
  const i = daftarSubbab.findIndex((s) => s.id === id);
  return {
    subbab: daftarSubbab[i],
    sebelum: i > 0 ? daftarSubbab[i - 1] : null,
    sesudah: i < daftarSubbab.length - 1 ? daftarSubbab[i + 1] : null,
  };
}

export const ringkasSubbab: Record<SubbabId, string> = {
  a: "Kenali fiksi dan baca legendanya sampai selesai.",
  b: "Temukan tokoh, latar, tema, dan alur di dalam legenda.",
  c: "Nilai cerita dengan pendapat, alasan, dan bukti.",
  d: "Belah kata Bojonegara dan temukan makna konotatifnya.",
  e: "Susun resensi lalu periksa dengan checklist.",
};

/* Warna lentera tiap subbab. Kelas Tailwind ditulis utuh supaya terbaca oleh pemindai kelas. */
export const warnaKelas: Record<Warna, { teks: string; isi: string; latar: string; garis: string; cahaya: string }> = {
  sungai: {
    teks: "text-sungai",
    isi: "bg-sungai text-malam",
    latar: "bg-sungai/10",
    garis: "border-sungai/35",
    cahaya: "shadow-[0_0_40px_-8px_rgb(108_184_255/0.7)]",
  },
  jati: {
    teks: "text-jati",
    isi: "bg-jati text-malam",
    latar: "bg-jati/10",
    garis: "border-jati/35",
    cahaya: "shadow-[0_0_40px_-8px_rgb(95_211_154/0.7)]",
  },
  api: {
    teks: "text-api",
    isi: "bg-api text-malam",
    latar: "bg-api/10",
    garis: "border-api/35",
    cahaya: "shadow-[0_0_40px_-8px_rgb(255_138_61/0.7)]",
  },
  bata: {
    teks: "text-bata",
    isi: "bg-bata text-malam",
    latar: "bg-bata/10",
    garis: "border-bata/35",
    cahaya: "shadow-[0_0_40px_-8px_rgb(255_125_125/0.7)]",
  },
};

export const warnaHex: Record<Warna, string> = {
  sungai: "#6cb8ff",
  jati: "#5fd39a",
  api: "#ff8a3d",
  bata: "#ff7d7d",
};

export const checklistRevisi = [
  "Identitas karya sudah lengkap.",
  "Ringkasan singkat dan tidak menceritakan seluruh isi.",
  "Unsur cerita sudah disebutkan.",
  "Penilaian memuat kelebihan dan kekurangan dengan alasan serta bukti dari teks.",
  "Ada kata atau ungkapan denotatif dan konotatif yang dijelaskan.",
  "Kalimat runtut, ejaan dan tanda baca sudah diperiksa.",
  "Kesimpulan dan rekomendasi jelas.",
];

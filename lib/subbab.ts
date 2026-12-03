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

export const warnaKelas: Record<Warna, { blok: string; teks: string; muda: string; garis: string }> = {
  sungai: { blok: "bg-sungai", teks: "text-white", muda: "bg-sungai-muda", garis: "text-sungai" },
  jati: { blok: "bg-jati", teks: "text-white", muda: "bg-jati-muda", garis: "text-jati" },
  api: { blok: "bg-api", teks: "text-kayu", muda: "bg-api-muda", garis: "text-aksen" },
  bata: { blok: "bg-bata", teks: "text-white", muda: "bg-bata-muda", garis: "text-bata" },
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

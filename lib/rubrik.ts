import {
  kolomResensi,
  type AspekRubrikId,
  type IsianResensi,
  type KunciKolomResensi,
  type NilaiRubrik,
  type StatusResensi,
} from "./kontrak";

export type AspekRubrik = {
  id: AspekRubrikId;
  nama: string;
  deskripsi: string;
  level: { skor: 1 | 2 | 3 | 4; ket: string }[];
};

export const rubrikResensi: AspekRubrik[] = [
  {
    id: "identitasRingkasan",
    nama: "Identitas dan ringkasan",
    deskripsi: "Kelengkapan identitas karya serta ringkasan singkat (3–4 kalimat) tanpa membocorkan seluruh akhir cerita secara berlebihan.",
    level: [
      { skor: 1, ket: "Identitas tidak lengkap dan ringkasan tidak sesuai." },
      { skor: 2, ket: "Identitas sebagian ada; ringkasan terlalu panjang atau kurang runtut." },
      { skor: 3, ket: "Identitas jelas dan ringkasan cukup singkat serta sesuai isi cerita." },
      { skor: 4, ket: "Identitas lengkap (judul, sumber, penyadur) dan ringkasan padat, runtut, 3–4 kalimat." },
    ],
  },
  {
    id: "unsurCerita",
    nama: "Unsur cerita",
    deskripsi: "Ketepatan mengidentifikasi tokoh dan watak, latar (tempat, waktu, suasana), tema, dan jenis alur beserta contohnya.",
    level: [
      { skor: 1, ket: "Sebagian besar unsur tidak disebutkan atau keliru." },
      { skor: 2, ket: "Menyebutkan 1–2 unsur dengan tepat, lainnya kurang jelas." },
      { skor: 3, ket: "Menyebutkan tokoh, latar, tema, dan alur dengan cukup tepat." },
      { skor: 4, ket: "Semua unsur (tokoh, latar, tema, alur) dijelaskan akurat dengan contoh dari legenda." },
    ],
  },
  {
    id: "penilaianBukti",
    nama: "Penilaian dengan bukti",
    deskripsi: "Kejelasan menyampaikan kelebihan dan kekurangan karya secara logis dan kritis dengan pola pendapat, alasan, dan bukti teks.",
    level: [
      { skor: 1, ket: "Hanya berupa kesan singkat tanpa alasan atau bukti." },
      { skor: 2, ket: "Menyebutkan kelebihan atau kekurangan saja tanpa bukti kutipan." },
      { skor: 3, ket: "Memuat kelebihan dan kekurangan disertai alasan yang cukup logis." },
      { skor: 4, ket: "Kelebihan dan kekurangan seimbang, logis, kritis, serta didukung bukti langsung dari teks." },
    ],
  },
  {
    id: "pilihanKata",
    nama: "Pilihan kata",
    deskripsi: "Ketepatan memilih dan menjelaskan contoh kata/ungkapan denotatif dan konotatif atau kiasan dalam cerita.",
    level: [
      { skor: 1, ket: "Tidak mencantumkan contoh kata denotatif maupun konotatif." },
      { skor: 2, ket: "Mencantumkan satu jenis kata saja atau penjelasan maknanya kurang tepat." },
      { skor: 3, ket: "Mencantumkan kata denotatif dan konotatif dengan makna yang cukup tepat." },
      { skor: 4, ket: "Mencantumkan dan membedakan makna denotatif dan konotatif/kiasan secara tepat dan kontekstual." },
    ],
  },
  {
    id: "kalimatKepaduan",
    nama: "Kalimat efektif dan kepaduan",
    deskripsi: "Penggunaan kalimat efektif, kata penghubung (kohesi), keruntutan gagasan (koherensi), serta ejaan EYD V dan tanda baca.",
    level: [
      { skor: 1, ket: "Banyak kalimat tidak efektif, antarbagian tidak padu, dan banyak kesalahan ejaan." },
      { skor: 2, ket: "Cukup dapat dipahami, tetapi masih terdapat pengulangan kata atau ejaan kurang tepat." },
      { skor: 3, ket: "Kalimat cukup efektif, memakai kata penghubung dengan baik, dan ejaan sebagian besar tepat." },
      { skor: 4, ket: "Kalimat efektif, kohesif, koheren, rekomendasi jelas, dan sesuai kaidah EYD V." },
    ],
  },
];

export const SKOR_MAKS_RUBRIK = rubrikResensi.length * 4;

export function hitungTotalRubrik(nilai: NilaiRubrik): { mentah: number; maksimal: number; skala100: number } {
  const mentah = rubrikResensi.reduce((acc, a) => acc + (nilai[a.id] ?? 0), 0);
  const skala100 = Math.round((mentah / SKOR_MAKS_RUBRIK) * 100);
  return { mentah, maksimal: SKOR_MAKS_RUBRIK, skala100 };
}

/* Nilai dari sistem untuk resensi yang memuat 8 unsur, berlaku sampai guru mengisi rubrik. */
export const NILAI_SISTEM_RESENSI = 85;

const rapikan = (teks: string) => (teks.toLowerCase().match(/\p{L}+/gu) ?? []).join(" ");

/* Kata tanpa vokal atau dengan huruf berulang 4 kali ("hhhh") tidak dihitung. */
function kataWajar(teks: string): string[] {
  return rapikan(teks)
    .split(" ")
    .filter((k) => /[aiueo]/.test(k) && !/(.)\1{3}/.test(k));
}

/* Yang diperiksa hanya kelengkapan, bukan kebenaran isi. Hasil kosong berarti kedelapan unsur sudah termuat. */
export function periksaUnsurResensi(isian: Partial<IsianResensi>): Partial<Record<KunciKolomResensi, string>> {
  const masalah: Partial<Record<KunciKolomResensi, string>> = {};
  const pemilik = new Map<string, string>();
  for (const k of kolomResensi) {
    const teks = isian[k.kunci] ?? "";
    const rapi = rapikan(teks);
    const kata = kataWajar(teks);
    const kembar = rapi ? pemilik.get(rapi) : undefined;
    if (!teks.trim()) masalah[k.kunci] = "Belum diisi.";
    else if (rapi === rapikan(k.pemandu)) masalah[k.kunci] = "Masih berupa teks panduan. Tulis dengan isimu sendiri.";
    else if (kembar) masalah[k.kunci] = `Isinya sama persis dengan bagian ${kembar}.`;
    else if (kata.length < k.minKata) masalah[k.kunci] = `Baru ${kata.length} dari minimal ${k.minKata} kata.`;
    else if (new Set(kata).size < Math.ceil(k.minKata * 0.6)) masalah[k.kunci] = "Terlalu banyak kata yang diulang.";
    if (rapi && !kembar) pemilik.set(rapi, k.nama);
  }
  return masalah;
}

export function nilaiSistemResensi(isian: Partial<IsianResensi>, status: StatusResensi): number | null {
  if (status !== "dikirim") return null;
  return Object.keys(periksaUnsurResensi(isian)).length === 0 ? NILAI_SISTEM_RESENSI : null;
}

export function kategoriResensi(total: number): string | null {
  return total >= NILAI_SISTEM_RESENSI ? "Sangat baik" : null;
}

/* Jumlahnya 17/20 = 85, supaya guru yang hanya menambah komentar tidak mengubah nilai dari sistem. */
export function rubrikAwal(): NilaiRubrik {
  return {
    identitasRingkasan: 4,
    unsurCerita: 4,
    penilaianBukti: 3,
    pilihanKata: 3,
    kalimatKepaduan: 3,
  };
}

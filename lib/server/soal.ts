import "server-only";
import type { HasilSoal, KodeOpsi } from "@/lib/kontrak";
import { soalPublik } from "@/lib/soal-publik";
import type { SubbabId } from "@/lib/subbab";

/*
 * Kunci dan pembahasan Ayo Berlatih, urut sesuai nomor soal di lib/soal-publik.ts.
 * Kunci disusun dari Materi_GoUlas_Revisi.docx karena kunci Google Form tidak ikut terunduh: cocokkan dengan Form sebelum dipakai di kelas.
 * File ini server-only supaya kunci tidak pernah masuk bundle peramban.
 */
export const kunciSoal: Record<SubbabId, { kunci: KodeOpsi; pembahasan: string }[]> = {
  a: [
    {
      kunci: "B",
      pembahasan: "Karya fiksi adalah cerita rekaan yang lahir dari imajinasi pengarang. Fakta, berita, dan catatan perjalanan termasuk nonfiksi.",
    },
    {
      kunci: "A",
      pembahasan: "Salah satu ciri legenda adalah berkaitan dengan asal-usul nama tempat. Tokoh binatang yang berbicara adalah ciri fabel.",
    },
    {
      kunci: "C",
      pembahasan: "Legenda memuat unsur rekaan dan kejadian ajaib yang tidak dapat dibuktikan, jadi dibaca sebagai fiksi, bukan catatan sejarah.",
    },
  ],
  b: [
    {
      kunci: "B",
      pembahasan: "Watak tokoh dapat dilihat dari perbuatannya. Mengakui kalah dengan jujur dan berjanji mengabdi menunjukkan watak jujur dan setia.",
    },
    {
      kunci: "A",
      pembahasan: "“Pada zaman dahulu” menunjukkan waktu, sedangkan “Pegunungan Kendeng” dan “Malowopati” menunjukkan tempat.",
    },
    {
      kunci: "C",
      pembahasan: "Seluruh peristiwa mengarah pada penamaan Bojonegara sebagai kekasih yang setia. Gagasan pokoknya kesetiaan dan pengorbanan.",
    },
    {
      kunci: "B",
      pembahasan: "Klimaks adalah puncak masalah, bagian yang paling menegangkan dalam cerita.",
    },
    {
      kunci: "C",
      pembahasan: "Alur maju menyusun peristiwa berurutan dari awal ke akhir.",
    },
  ],
  c: [
    {
      kunci: "B",
      pembahasan: "Penilaian yang baik tidak berhenti pada kesan. Kalimat kedua memuat pendapat (alurnya runtut), alasan (karena …), dan bukti dari cerita (percakapan dua cicak).",
    },
    {
      kunci: "C",
      pembahasan: "Penulis hanya menyebut Dewi Setyowati putri seorang resi dan kakak Batikmadrim. Sifat keras pendiriannya baru terlihat menjelang akhir cerita.",
    },
    {
      kunci: "B",
      pembahasan: "Tempat dan waktu disebut jelas (Malowopati, zaman dahulu), tetapi tidak ada gambaran suara, aroma, atau pemandangan.",
    },
    {
      kunci: "B",
      pembahasan: "Penilaian yang meyakinkan memakai pola pendapat, alasan, dan bukti dari teks.",
    },
  ],
  d: [
    {
      kunci: "B",
      pembahasan: "Makna denotatif adalah makna lugas yang sesuai dengan arti di kamus, sama bagi semua orang.",
    },
    {
      kunci: "B",
      pembahasan: "Membanting tulang tidak berarti benar-benar membanting tulang, tetapi bekerja sangat keras. Ungkapan kiasan seperti ini umumnya bermakna konotatif.",
    },
    {
      kunci: "C",
      pembahasan: "Berat hati adalah ungkapan yang maknanya tidak dapat ditebak dari arti tiap katanya. Dalam kalimat itu artinya enggan atau tidak rela.",
    },
    {
      kunci: "C",
      pembahasan: "Dalam cerita, Ibu Negara adalah sebutan kehormatan bagi Dewi Setyowati karena kesetiaannya. Maknanya ditentukan oleh konteks cerita.",
    },
  ],
  e: [
    {
      kunci: "B",
      pembahasan: "Resensi mengenalkan karya, menyampaikan penilaian disertai alasan, dan membantu pembaca memutuskan apakah karya itu layak dibaca.",
    },
    {
      kunci: "C",
      pembahasan: "Catat dulu di lembar penilaian, ubah catatan menjadi paragraf, lalu revisi dengan checklist.",
    },
    {
      kunci: "B",
      pembahasan: "Kalimat itu memuat pendapat (mudah diikuti) dan alasannya, jadi termasuk bagian penilaian.",
    },
    {
      kunci: "B",
      pembahasan: "Langkah terakhir menulis resensi adalah revisi: baca ulang dan periksa dengan checklist.",
    },
  ],
};

/* jawaban: nomor soal (mulai 1) ke kode opsi. */
export function nilaiKuis(subbab: SubbabId, jawaban: Partial<Record<number, KodeOpsi>>) {
  const soal = soalPublik[subbab];
  const hasilPerSoal: HasilSoal[] = soal.map((s, i) => {
    const pilihanSiswa = jawaban[s.nomor] ?? null;
    const { kunci, pembahasan } = kunciSoal[subbab][i];
    return { nomor: s.nomor, teks: s.teks, pilihanSiswa, kunci, benar: pilihanSiswa === kunci, pembahasan };
  });
  const benar = hasilPerSoal.filter((h) => h.benar).length;
  return { hasilPerSoal, benar, total: soal.length, skor: Math.round((benar / soal.length) * 100) };
}

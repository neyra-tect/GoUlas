import type { Metadata } from "next";
import { Bagian, Daftar, PageHero, Tabel } from "@/components/ui";

export const metadata: Metadata = { title: "Profil dan Daftar Pustaka" };

/* Isi data pengembang di sini sebelum situs dipublikasikan. */
const pengembang = {
  nama: "[Nama pengembang]",
  instansi: "[Program studi dan universitas]",
};

export default function Profil() {
  return (
    <>
      <PageHero warna="jati" label="Tentang GoUlas" judul="Profil dan Daftar Pustaka" />

      <div className="mx-auto max-w-3xl space-y-14 px-4 pt-10">
        <Bagian judul="Pengembang">
          <div className="rounded-2xl border-2 border-kayu bg-white p-5">
            <p className="text-xl font-extrabold">{pengembang.nama}</p>
            <p className="text-redup">{pengembang.instansi}</p>
            <p className="mt-3">
              GoUlas dikembangkan sebagai media pembelajaran berbasis website bermuatan sastra lokal Bojonegoro untuk
              materi mengulas karya fiksi kelas VIII SMP.
            </p>
          </div>
        </Bagian>

        <Bagian judul="Sumber legenda">
          <Tabel
            caption="Sumber legenda"
            kepala={["Keterangan", "Isi"]}
            baris={[
              ["Judul", "Legenda Asal Usul Bojonegoro"],
              ["Pengunggah", "Deni Andrian"],
              ["Tanggal unggah", "10 Juli 2018"],
              ["Situs", "Perpustakaan Digital Budaya Indonesia"],
              [
                "Saduran",
                "Diringkas dan disesuaikan untuk siswa SMP. Adegan mencubit dihilangkan dan peristiwa mati obong diceritakan singkat. Alur dan amanat tetap.",
              ],
            ]}
          />
        </Bagian>

        <Bagian judul="Rujukan materi">
          <Daftar
            butir={[
              "Buku teks Bahasa Indonesia kelas VIII, Bab IV “Mengulas Karya Fiksi”.",
              "Capaian Pembelajaran Bahasa Indonesia Fase D, elemen Menulis.",
            ]}
          />
        </Bagian>

        <Bagian judul="Kredit tampilan">
          <Daftar
            butir={[
              "Doodle api Kayangan Api, daun jati, Bengawan Solo, bukit Kendeng, pompa angguk, dan cicak digambar sebagai SVG untuk GoUlas.",
              "Ikon dari Lucide. Huruf Plus Jakarta Sans karya Tokotype.",
              "Dibangun dengan Next.js, Tailwind CSS, dan Motion.",
            ]}
          />
        </Bagian>
      </div>
    </>
  );
}

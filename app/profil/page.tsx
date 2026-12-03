import type { Metadata } from "next";
import { Bagian, Daftar, PageHero, PanelIsi, Tabel } from "@/components/ui";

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

      <div className="px-3 sm:px-5">
        <PanelIsi>
          <div className="space-y-20">
            <Bagian judul="Pengembang">
              <div className="kaca-tipis rounded-3xl p-6">
                <p className="font-serif text-2xl">{pengembang.nama}</p>
                <p className="text-redup">{pengembang.instansi}</p>
                <p className="mt-4">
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
                  "Dunia 3D Bengawan Solo, api abadi Kayangan Api, lentera, dan Pegunungan Kendeng dibangun dengan Three.js untuk GoUlas.",
                  "Ikon dari Lucide. Huruf Plus Jakarta Sans karya Tokotype dan Fraunces karya Undercase Type.",
                  "Dibangun dengan Next.js, Tailwind CSS, Motion, dan Three.js.",
                ]}
              />
            </Bagian>
          </div>
        </PanelIsi>
      </div>
    </>
  );
}

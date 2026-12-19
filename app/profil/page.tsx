import type { Metadata } from "next";
import Image from "next/image";
import { Panggung } from "@/components/panggung";
import { Daftar, PageHero, Tabel } from "@/components/ui";
import { bab } from "@/lib/layar";

export const metadata: Metadata = { title: "Profil dan Daftar Pustaka" };

const pengembang = {
  nama: "Mutiara Retno Damayanti",
  nim: "23110041",
  prodi: "Program Studi Pendidikan Bahasa dan Sastra Indonesia",
  instansi: "Fakultas Pendidikan Bahasa dan Seni, IKIP PGRI Bojonegoro",
  skripsi:
    "Pengembangan Media Pembelajaran Berbasis Website Bermuatan Sastra Lokal Bojonegoro untuk Pembelajaran Mengulas Karya Fiksi Siswa Kelas VIII SMP",
};

export default function Profil() {
  return (
    <Panggung
      pembuka={<PageHero warna="jati" label="Tentang GoUlas" judul="Profil dan Daftar Pustaka" />}
      bab={[
        bab(
          "pengembang",
          "Pengembang",
          "Pengembang",
          <div className="kaca-tipis grid grid-cols-[5rem_1fr] items-center gap-x-4 gap-y-4 rounded-3xl p-5 sm:grid-cols-[10rem_1fr] sm:items-start sm:gap-x-7 sm:p-6">
            <Image
              src="/profil/pengembang.jpg"
              alt={`Foto ${pengembang.nama}`}
              width={480}
              height={600}
              sizes="(min-width: 640px) 10rem, 5rem"
              className="h-auto w-full rounded-2xl border border-kabut/10 object-cover sm:row-span-2"
            />
            <div className="min-w-0">
              <p className="font-serif text-xl leading-snug sm:text-2xl">{pengembang.nama}</p>
              <p className="text-redup">NIM {pengembang.nim}</p>
            </div>
            {/* Di HP keterangan ini turun ke bawah foto selebar kartu; di layar lebar berada di kolom kanan. */}
            <div className="col-span-2 sm:col-span-1 sm:col-start-2">
              <p>{pengembang.prodi}</p>
              <p className="text-redup">{pengembang.instansi}</p>
              <p className="mt-4 max-w-[60ch]">
                GoUlas dikembangkan untuk skripsi berjudul <i>{pengembang.skripsi}</i>.
              </p>
            </div>
          </div>,
        ),
        bab(
          "sumber",
          "Sumber legenda",
          "Sumber legenda",
          <Tabel
            caption="Sumber legenda"
            kepala={["Keterangan", "Isi"]}
            baris={[
              ["Judul", "Legenda Asal Usul Bojonegoro"],
              ["Pengunggah", "Deni Andrian"],
              ["Tanggal unggah", "10 Juli 2018"],
              ["Situs", "Perpustakaan Digital Budaya Indonesia"],
              [
                "Alamat",
                <a
                  key="alamat"
                  href="https://budaya-indonesia.org/Legenda-Asal-Usul-Bojonegoro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emas underline underline-offset-4 [overflow-wrap:anywhere] hover:text-krem"
                >
                  budaya-indonesia.org/Legenda-Asal-Usul-Bojonegoro
                </a>,
              ],
              [
                "Saduran",
                "Diringkas dan disesuaikan untuk siswa SMP. Adegan mencubit dihilangkan dan peristiwa mati obong diceritakan singkat. Alur dan amanat tetap.",
              ],
              ["Penyadur", `${pengembang.nama} (peneliti), untuk media pembelajaran GoUlas`],
              [
                "Catatan",
                "Legenda adalah cerita rakyat dari tradisi lisan. Penjelasan asal nama Bojonegoro dalam legenda ini adalah kisah menurut masyarakat dan tidak sama dengan catatan sejarah.",
              ],
            ]}
          />,
        ),
        bab(
          "rujukan",
          "Rujukan",
          "Rujukan materi",
          <Daftar
            butir={[
              "Buku teks Bahasa Indonesia kelas VIII, Bab IV “Mengulas Karya Fiksi”.",
              "Capaian Pembelajaran Bahasa Indonesia Fase D, elemen Menulis.",
              <span key="andrian" className="[overflow-wrap:anywhere]">
                Andrian, D. (2018, Juli 10). <i>Legenda asal usul Bojonegoro</i>. Budaya Indonesia.{" "}
                <a
                  href="https://budaya-indonesia.org/Legenda-Asal-Usul-Bojonegoro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emas underline underline-offset-4 hover:text-krem"
                >
                  https://budaya-indonesia.org/Legenda-Asal-Usul-Bojonegoro
                </a>
              </span>,
              <span key="eyd" className="[overflow-wrap:anywhere]">
                Badan Pengembangan dan Pembinaan Bahasa. (2022).{" "}
                <i>Ejaan Bahasa Indonesia yang Disempurnakan (EYD) Edisi V</i>. Kemendikbudristek.{" "}
                <a
                  href="https://ejaan.kemdikbud.go.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emas underline underline-offset-4 hover:text-krem"
                >
                  https://ejaan.kemdikbud.go.id/
                </a>
              </span>,
              <span key="kbbi" className="[overflow-wrap:anywhere]">
                Badan Pengembangan dan Pembinaan Bahasa. <i>Kamus Besar Bahasa Indonesia (KBBI) Daring</i>.
                Kemendikbudristek.{" "}
                <a
                  href="https://kbbi.kemdikbud.go.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emas underline underline-offset-4 hover:text-krem"
                >
                  https://kbbi.kemdikbud.go.id/
                </a>
              </span>,
              <span key="pemkab" className="[overflow-wrap:anywhere]">
                Pemerintah Kabupaten Bojonegoro.{" "}
                <i>Sejarah Bojonegoro (rujukan pembeda antara legenda dan catatan sejarah daerah)</i>.{" "}
                <a
                  href="https://bojonegorokab.go.id/profile/sejarah-1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emas underline underline-offset-4 hover:text-krem"
                >
                  https://bojonegorokab.go.id/profile/sejarah-1
                </a>
              </span>,
            ]}
          />,
        ),
        bab(
          "kredit",
          "Kredit",
          "Kredit tampilan",
          <Daftar
            butir={[
              "Dunia 3D Bengawan Solo, api abadi Kayangan Api, lentera, dan Pegunungan Kendeng dibangun dengan Three.js untuk GoUlas.",
              "Foto pengembang milik pribadi.",
              "Ikon dari Lucide. Huruf Plus Jakarta Sans karya Tokotype dan Fraunces karya Undercase Type.",
              "Dibangun dengan Next.js, Tailwind CSS, Motion, dan Three.js.",
            ]}
          />,
        ),
      ]}
    />
  );
}

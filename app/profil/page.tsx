import type { Metadata } from "next";
import Image from "next/image";
import { Panggung } from "@/components/panggung";
import { Daftar, Kotak, PageHero, Tabel } from "@/components/ui";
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

/*
 * Diambil dari daftar pustaka skripsi (BAB 1-3), hanya sumber yang mendasari isi materi dan legenda.
 * Format APA 7: `awal` tegak, `miring` dicetak miring (judul buku/laman, atau nama jurnal beserta volume), `akhir` tegak.
 */
type Pustaka = { awal: string; miring: string; akhir?: string; tautan?: string };

const pustaka: Pustaka[] = [
  {
    awal: "Andrian, D. (2018, Juli 10).",
    miring: "Legenda asal usul Bojonegoro",
    akhir: ". Budaya Indonesia.",
    tautan: "https://budaya-indonesia.org/Legenda-Asal-Usul-Bojonegoro",
  },
  {
    awal: "Azizah, W. N., Hanafi, F., & Marwati. (2024). Kemampuan menulis teks ulasan cerpen siswa kelas VIII SMP.",
    miring: "Jurnal Pesastra (Pendidikan Bahasa dan Sastra), 1",
    akhir: "(1), 32–42.",
    tautan: "https://doi.org/10.36709/pesastra.v1i1.9",
  },
  {
    awal: "Badan Standar, Kurikulum, dan Asesmen Pendidikan. (2025).",
    miring:
      "Keputusan Kepala Badan Standar, Kurikulum, dan Asesmen Pendidikan Kementerian Pendidikan Dasar dan Menengah Nomor 046/H/KR/2025 tentang Capaian Pembelajaran pada Pendidikan Anak Usia Dini, Jenjang Pendidikan Dasar, dan Jenjang Pendidikan Menengah",
    akhir: ". Kementerian Pendidikan Dasar dan Menengah.",
    tautan: "https://bpmpbabel.kemendikdasmen.go.id/PPID/wp-content/uploads/2025/07/KepKaBSKAP-046_2025-ttg-CP.pdf",
  },
  {
    awal: "Fauzi, A., & Nurizzati. (2024). Legend categories and structure in Nagari Sungai Limau Dharmasraya District and its implications for Indonesian language learning.",
    miring: "JOLLT Journal of Languages and Language Teaching, 12",
    akhir: "(2), 1007–1017.",
    tautan: "https://doi.org/10.33394/jollt.v12i2.9569",
  },
  {
    awal: "Firdaus, A., & Hidayanto, N. W. (2025). Interpretasi legenda Kayangan Api Bojonegoro dalam karya seni instalasi.",
    miring: "Sakala: Jurnal Seni Rupa Murni, 6",
    akhir: "(1), 11–23.",
  },
  {
    awal: "Hanifah, D. U. (2023). Pentingnya memahami makna, jenis-jenis makna dan perubahannya.",
    miring: "Ihtimam: Jurnal Pendidikan Bahasa Arab, 6",
    akhir: "(1), 157–171.",
    tautan: "https://doi.org/10.36668/jih.v6i1.483",
  },
  {
    awal: "Inggrit, R., Rahim, A., & Syukur, L. O. (2025). Kemampuan menulis resensi karya fiksi siswa kelas VIII SMP Negeri 10 Kendari.",
    miring: "Jurnal Pesastra (Pendidikan Bahasa dan Sastra), 2",
    akhir: "(1), 62–72.",
    tautan: "https://doi.org/10.66225/pesastra.v2i1.26",
  },
  {
    awal: "Kristanti, A. A. (2024). Fungsi unsur intrinsik teks narasi siswa.",
    miring: "Jurnal Pendidikan Indonesia, 5",
    akhir: "(8), 521–534.",
    tautan: "https://doi.org/10.59141/japendi.v5i8.3249",
  },
  {
    awal: "Kurniasih, & Koswara, D. (2024). Analisis unsur intrinsik dalam kumpulan cerita rakyat berupa dongeng Sunda.",
    miring: "JALADRI: Jurnal Pendidikan Bahasa dan Sastra Daerah, 10",
    akhir: "(1), 13–20.",
    tautan: "https://doi.org/10.33222/jaladri.v10i1.3648",
  },
  {
    awal: "Laraswati, N., Nuryanti, M., & Susilo, J. (2024). Instructional materials on legend texts based on local wisdom for junior high school students.",
    miring: "Deiksis: Jurnal Pendidikan Bahasa dan Sastra Indonesia, 11",
    akhir: "(2), 55–65.",
    tautan: "https://doi.org/10.33603/dj.v11i2.10400",
  },
  {
    awal: "Luardini, M. A. (2023). Dinamika dan revitalisasi tradisi lisan legenda di Kalimantan Tengah.",
    miring: "Aksara, 35",
    akhir: "(2), 277–285.",
    tautan: "https://doi.org/10.29255/aksara.v35i2.4172.277--285",
  },
  {
    awal: "Mardatilah, A., Herdiana, H. R., & Mulyani, S. (2024). Gaya bahasa dalam antologi cerpen Orang-Orang Pinggiran karya Lea Pamungkas.",
    miring: "Diksatrasia: Jurnal Ilmiah Pendidikan Bahasa dan Sastra Indonesia, 8",
    akhir: "(2), 526–532.",
    tautan: "https://doi.org/10.25157/diksatrasia.v8i2.15194",
  },
  {
    awal: "Megawati, P., Andriani, N., & Yulia, W. A. (2020).",
    miring: "Fabel dan legenda",
    akhir: ". Guepedia.",
  },
  {
    awal: "Pemerintah Kabupaten Bojonegoro. (2025, Oktober 18).",
    miring:
      "Rangkaian HJB ke-348, Bupati dan Wabup Bojonegoro ziarah ke makam Raden Bagus Lancing dan petilasan Angling Dharma",
    akhir: ". Pemerintah Kabupaten Bojonegoro.",
    tautan:
      "https://bojonegorokab.go.id/berita/8904/rangkaian-hjb-ke-348-bupati-dan-wabup-bojonegoro-ziarah-ke-makam-raden-bagus-lancing-dan-petilasan-angling-dharma",
  },
  {
    awal: "Rahayu, I. (2023). Analisis makna denotatif dan konotatif dalam cerpen Dilarang Mencintai Bunga-Bunga karya Kuntowijoyo (kajian semantik).",
    miring: "Bestari: Jurnal Bahasa dan Sastra Indonesia serta Pengajarannya, 1",
    akhir: "(3), 276–286.",
  },
  {
    awal: "Rahma, D. F., Bahri, A. N., Irawan, D., & Fahira, D. A. (2025). Analisis unsur intrinsik pada karya sastra modern cerpen “Guru” karya Putu Wijaya.",
    miring: "Sasando: Jurnal Bahasa, Sastra Indonesia, dan Pengajarannya, 8",
    akhir: "(1), 9–15.",
    tautan: "https://doi.org/10.24905/sasando.v8i1.287",
  },
  {
    awal: "Tasya, D., Wani, D. V., Syafitri, M. N., Nitajria, N., & Halimatussa’diyah. (2025). Menyelami teks ulasan dalam Bahasa Indonesia beserta struktur dan contohnya.",
    miring: "Journal of Innovative and Creativity, 5",
    akhir: "(3), 12995–12999.",
    tautan: "https://doi.org/10.31004/joecy.v5i3.3972",
  },
];

function EntriPustaka({ p }: { p: Pustaka }) {
  return (
    <p className="max-w-[70ch] pl-8 -indent-8 text-[15px] leading-relaxed text-krem/90 [overflow-wrap:anywhere]">
      {p.awal} <i>{p.miring}</i>
      {p.akhir}
      {p.tautan ? (
        <>
          {" "}
          <a
            href={p.tautan}
            target="_blank"
            rel="noopener noreferrer"
            className="text-emas underline underline-offset-4 hover:text-krem"
          >
            {p.tautan}
          </a>
        </>
      ) : null}
    </p>
  );
}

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
            ]}
          />,
        ),
        bab(
          "rujukan",
          "Rujukan",
          "Daftar pustaka",
          <>
            <Kotak warna="jati">
              <p>
                Materi inti GoUlas mengikuti Bab IV “Mengulas Karya Fiksi” pada buku teks Bahasa Indonesia kelas VIII.
                Teks yang diulas diganti dengan legenda dari Bojonegoro.
              </p>
            </Kotak>
            {pustaka.map((p) => (
              <EntriPustaka key={p.awal} p={p} />
            ))}
          </>,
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

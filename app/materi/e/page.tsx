import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ChecklistApi } from "@/components/interaktif/checklist-api";
import { SubbabShell } from "@/components/subbab-shell";
import { Daftar, Kotak, Tabel } from "@/components/ui";

export const metadata: Metadata = { title: "E. Mengenal Langkah-Langkah Penulisan Resensi" };

export default function SubbabE() {
  return (
    <SubbabShell
      id="e"
      cicak={[
        "Langkah menulis resensi: isi lembar penilaian, tulis menjadi paragraf, lalu revisi dengan checklist.",
        "Ringkasan cukup tiga sampai empat kalimat. Jangan ceritakan seluruh isi.",
      ]}
      ayoBerpikir={
        <p>
          Pernahkah kalian membaca ulasan sebuah buku atau film sebelum memutuskan untuk membaca atau menontonnya? Ulasan
          seperti itu membantu kita mengetahui apakah sebuah karya menarik atau tidak. Sekarang giliran kalian belajar
          menulisnya.
        </p>
      }
      penjelasan={
        <>
          <h3 className="text-xl font-extrabold">Apa itu resensi?</h3>
          <p>
            Resensi adalah tulisan yang berisi penilaian terhadap sebuah karya, misalnya buku, film, atau cerita. Resensi
            memuat gambaran isi karya, kelebihan, dan kekurangannya. Tujuannya:
          </p>
          <Daftar
            butir={[
              "mengenalkan karya kepada pembaca,",
              "membantu pembaca memutuskan apakah karya itu layak dibaca, dan",
              "menyampaikan penilaian penulis disertai alasan.",
            ]}
          />
          <h3 className="pt-2 text-xl font-extrabold">Bagian-bagian resensi</h3>
          <Tabel
            caption="Bagian resensi"
            kepala={["Bagian", "Isi"]}
            baris={[
              ["Identitas karya", "Judul, asal atau sumber cerita, jenis karya"],
              ["Ringkasan", "Gambaran singkat isi cerita (tanpa menceritakan semuanya)"],
              ["Unsur cerita", "Tokoh dan watak, latar, tema, alur"],
              ["Penilaian", "Kelebihan dan kekurangan, disertai alasan dan bukti"],
              ["Kesimpulan dan rekomendasi", "Pendapat akhir dan untuk siapa karya ini cocok"],
            ]}
          />
          <h3 className="pt-2 text-xl font-extrabold">Langkah-langkah menulis resensi</h3>
          <ol className="grid gap-3">
            {[
              ["Isi lembar penilaian", "Catat dulu informasi penting dari cerita. Lembar ini menjadi bahan tulisan."],
              [
                "Tulis menjadi paragraf",
                "Ubah catatan menjadi tulisan berparagraf. Gunakan kata penghubung dan pilih kata yang tepat, termasuk makna denotatif dan konotatif.",
              ],
              ["Revisi dengan checklist", "Baca ulang tulisan kalian, lalu periksa dengan checklist revisi."],
            ].map(([judul, isi], i) => (
              <li key={judul} className="flex gap-4 rounded-2xl border-2 border-kayu bg-white p-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-bata text-lg font-extrabold text-white">
                  {i + 1}
                </span>
                <span>
                  <span className="block font-extrabold">Langkah {i + 1}: {judul}</span>
                  <span className="block">{isi}</span>
                </span>
              </li>
            ))}
          </ol>
        </>
      }
      judulContoh="Contoh: Resensi Legenda Asal Usul Bojonegoro"
      contoh={
        <>
          <h3 className="text-xl font-extrabold">Lembar penilaian (Langkah 1)</h3>
          <Tabel
            caption="Contoh lembar penilaian"
            kepala={["Yang dicatat", "Isi"]}
            baris={[
              ["Identitas karya", "Legenda Asal Usul Bojonegoro, cerita rakyat Bojonegoro, disadur dari Perpustakaan Digital Budaya Indonesia"],
              ["Tokoh dan sifatnya", "Anglingdarma (bijaksana, sakti), Batikmadrim (berani, jujur, setia), Dewi Setyowati (teguh pendirian)"],
              ["Latar", "Kerajaan Malowopati, zaman dahulu, suasana meriah, tegang, dan haru"],
              ["Tema", "Kesetiaan dan pengorbanan"],
              ["Alur", "Maju, dari pertemuan, pernikahan, percakapan cicak, hingga penamaan Bojonegara"],
              [
                "Penilaian",
                "Kelebihan: tokoh dan alur jelas. Kekurangan: latar belakang Setyowati kurang rinci, latar belum digambarkan lewat pancaindra",
              ],
              ["Pendapat akhir", "Layak dibaca untuk mengenal asal nama Bojonegoro"],
            ]}
          />
          <h3 className="pt-2 text-xl font-extrabold">Resensi (Langkah 2)</h3>
          <article className="panel-baca space-y-4 p-5 sm:p-8">
            <h4 className="text-xl font-extrabold">Mengenal Asal Nama Bojonegoro lewat Sebuah Legenda</h4>
            <div className="max-w-[68ch] space-y-4 text-[17px] leading-[1.8]">
              <p>
                Legenda Asal Usul Bojonegoro adalah cerita rakyat dari Bojonegoro yang menjelaskan bagaimana nama daerah
                itu muncul. Cerita ini disadur dari Perpustakaan Digital Budaya Indonesia dan mengisahkan Prabu
                Anglingdarma, raja Kerajaan Malowopati, bersama istrinya, Dewi Setyowati.
              </p>
              <p>
                Tokoh-tokohnya mudah dikenali. Anglingdarma digambarkan bijaksana dan sakti, sedangkan Batikmadrim berani
                dan jujur, terbukti ketika ia mengakui kekalahan dan memilih mengabdi. Dewi Setyowati teguh pada
                pendiriannya. Ceritanya berlatar di Kerajaan Malowopati pada zaman dahulu, dengan suasana yang berganti dari
                meriah, tegang, hingga haru.
              </p>
              <p>
                Kelebihan cerita ini terletak pada alurnya yang runtut. Percakapan dua cicak menjadi awal terjadinya
                peristiwa berikutnya sehingga pembaca mudah mengikuti jalan cerita. Tema kesetiaan dan pengorbanannya juga
                jelas, dan akhirnya menjelaskan asal nama Bojonegoro. Pemakaian ungkapan seperti berat hati dan sebutan Ibu
                Negara membuat cerita terasa lebih hidup. Meski begitu, latar belakang Dewi Setyowati kurang diceritakan
                sehingga alasan keputusannya kurang dipahami. Latar tempat juga belum digambarkan dengan pancaindra, jadi
                pembaca sulit membayangkan suasananya.
              </p>
              <p>
                Secara keseluruhan, legenda ini layak dibaca, terutama oleh pelajar yang ingin mengenal asal nama
                daerahnya. Pembaca sebaiknya memahami bahwa ini kisah legenda, bukan catatan sejarah.
              </p>
            </div>
          </article>
          <Kotak warna="jati" judul="Revisi (Langkah 3)">
            <p>
              Periksa resensi di atas dengan checklist. Identitas, ringkasan, unsur, penilaian, dan rekomendasi semuanya
              sudah ada.
            </p>
          </Kotak>
        </>
      }
      judulCoba="Ayo Mencoba: Checklist Nyala Api"
      coba={
        <>
          <p>
            Centang setiap butir yang sudah ada di resensimu. Setiap centang menyalakan satu nyala api. Centangmu juga
            muncul di Ruang Menulis.
          </p>
          <ChecklistApi />
          <Kotak warna="api" judul="Saatnya Menulis">
            <p>
              Tulislah resensi Legenda Asal Usul Bojonegoro dengan pendapat kalian sendiri. Pilih satu unsur yang menurut
              kalian paling menarik, lalu nilailah dengan alasan dan bukti dari cerita.
            </p>
            <Link
              href="/ruang-menulis"
              className="stiker mt-2 inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-5 font-extrabold"
            >
              Buka Ruang Menulis
              <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
          </Kotak>
        </>
      }
      rangkuman={[
        "Resensi adalah tulisan berisi gambaran isi dan penilaian terhadap sebuah karya.",
        "Bagian resensi: identitas karya, ringkasan, unsur cerita, penilaian, serta kesimpulan dan rekomendasi.",
        "Langkah menulis resensi: isi lembar penilaian, tulis menjadi paragraf, lalu revisi dengan checklist.",
        "Penilaian dalam resensi memuat kelebihan dan kekurangan disertai alasan dan bukti.",
      ]}
    />
  );
}

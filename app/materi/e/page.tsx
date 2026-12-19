import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ChecklistApi } from "@/components/interaktif/checklist-api";
import { SubbabShell } from "@/components/subbab-shell";
import { JawabanTantangan } from "@/components/tantangan";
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
          menulisnya. Kalian akan memakai semua bekal dari Subbab A sampai D.
        </p>
      }
      penjelasan={
        <>
          <h3 className="font-serif text-2xl font-medium">Apa itu resensi?</h3>
          <p>
            Resensi (disebut juga ulasan) adalah tulisan yang berisi penilaian terhadap sebuah karya, misalnya buku, film,
            atau cerita. Resensi memuat gambaran isi karya, kelebihan, dan kekurangannya. Tujuannya:
          </p>
          <Daftar
            butir={[
              "mengenalkan karya kepada pembaca,",
              "membantu pembaca memutuskan apakah karya itu layak dibaca, dan",
              "menyampaikan penilaian penulis disertai alasan.",
            ]}
          />
          <h3 className="pt-4 font-serif text-2xl font-medium">Bagian-bagian resensi</h3>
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
          <h3 className="pt-4 font-serif text-2xl font-medium">Langkah-langkah menulis resensi</h3>
          <ol className="grid gap-3">
            {[
              ["Isi lembar penilaian", "Catat dulu informasi penting dari cerita. Lembar ini menjadi bahan tulisan."],
              [
                "Tulis menjadi paragraf",
                "Ubah catatan menjadi tulisan berparagraf. Gunakan kalimat efektif, kata penghubung agar antarkalimat padu, dan kata yang tepat, termasuk makna denotatif, konotatif, dan kiasan.",
              ],
              ["Revisi dengan checklist", "Baca ulang tulisan kalian, lalu periksa dengan checklist revisi."],
            ].map(([judul, isi], i) => (
              <li key={judul} className="kaca-tipis flex gap-4 rounded-2xl p-5">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emas to-api font-serif text-lg text-malam">
                  {i + 1}
                </span>
                <span>
                  <span className="block text-lg font-bold">Langkah {i + 1}: {judul}</span>
                  <span className="block">{isi}</span>
                </span>
              </li>
            ))}
          </ol>
          <h3 className="pt-4 font-serif text-2xl font-medium">Menyusun paragraf resensi yang efektif dan padu</h3>
          <p>
            Catatan di lembar penilaian belum menjadi resensi. Agar catatan itu menjadi paragraf yang enak dibaca dan
            meyakinkan, perhatikan empat hal berikut.
          </p>
          <h4 className="pt-2 font-serif text-xl font-medium">1. Kalimat efektif</h4>
          <p>
            Kalimat efektif adalah kalimat yang hemat kata, jelas, dan sesuai kaidah sehingga pembaca mudah menangkap
            maksudnya.
          </p>
          <Tabel
            caption="Contoh perbaikan kalimat efektif"
            kepala={["Kurang efektif", "Lebih efektif", "Alasan"]}
            baris={[
              [
                "Cerita ini menceritakan tentang kesetiaan seorang istri.",
                "Cerita ini menceritakan kesetiaan seorang istri.",
                "Kata tentang berlebihan.",
              ],
              [
                "Penulis menggambarkan watak tokoh dengan jelas dan terang.",
                "Penulis menggambarkan watak tokoh dengan jelas.",
                "Jelas dan terang bermakna sama.",
              ],
              [
                "Para pembaca-pembaca dapat mengikuti alurnya dengan mudah.",
                "Para pembaca dapat mengikuti alurnya dengan mudah.",
                "Jamak dinyatakan dua kali.",
              ],
            ]}
          />
          <h4 className="pt-2 font-serif text-xl font-medium">2. Kata penghubung (konjungsi)</h4>
          <p>Kata penghubung membuat hubungan antargagasan tampak jelas.</p>
          <Tabel
            caption="Fungsi dan contoh kata penghubung"
            kepala={["Fungsi", "Contoh kata", "Contoh dalam resensi"]}
            baris={[
              ["Sebab", "karena, sebab", "“Alurnya runtut karena setiap peristiwa menjadi sebab peristiwa berikutnya.”"],
              [
                "Pertentangan",
                "tetapi, namun, meskipun begitu",
                "“Tokohnya jelas. Meskipun begitu, latar belum digambarkan dengan pancaindra.”",
              ],
              ["Tambahan", "selain itu, serta, juga", "“Selain itu, tema kesetiaan mudah dipahami.”"],
              ["Akibat", "akibatnya, sehingga", "“Akibatnya, pembaca sulit membayangkan suasana kerajaan.”"],
              ["Simpulan", "oleh karena itu, secara keseluruhan", "“Secara keseluruhan, legenda ini layak dibaca.”"],
            ]}
          />
          <h4 className="pt-2 font-serif text-xl font-medium">3. Kohesi dan koherensi</h4>
          <Daftar
            butir={[
              <>
                <strong>Kohesi</strong> adalah keterpaduan bentuk. Kalimat-kalimat saling terhubung lewat kata
                penghubung, pengulangan kata kunci, atau kata ganti seperti <em>ia</em> dan <em>-nya</em>.
              </>,
              <>
                <strong>Koherensi</strong> adalah keterpaduan makna. Gagasan dalam paragraf saling berkaitan dan
                tersusun runtut: pendapat, alasan, bukti, lalu simpulan.
              </>,
            ]}
          />
          <h4 className="pt-2 font-serif text-xl font-medium">4. Paragraf yang kurang padu dan yang padu</h4>
          <Tabel
            caption="Perbandingan paragraf kurang padu dan lebih padu"
            kepala={["Kurang padu", "Lebih padu"]}
            baris={[
              [
                "Alur legenda ini runtut. Tokoh Dewi Setyowati kurang jelas. Percakapan dua cicak. Legenda ini layak dibaca.",
                <span key="padu">
                  Alur legenda ini runtut <strong>karena</strong> setiap peristiwa menjadi sebab peristiwa berikutnya.{" "}
                  <strong>Hal itu</strong> terlihat dari percakapan dua cicak yang membuat Anglingdarma tertawa.{" "}
                  <strong>Meskipun begitu</strong>, tokoh Dewi Setyowati kurang digambarkan secara jelas.{" "}
                  <strong>Secara keseluruhan</strong>, legenda ini tetap layak dibaca.
                </span>,
              ],
            ]}
          />
          <p className="text-sm text-redup">
            Pada versi kiri, kalimat melompat-lompat dan tidak disertai alasan. Pada versi kanan, kata penghubung
            (dicetak tebal) dan alasan membuat gagasan mengalir.
          </p>
        </>
      }
      judulContoh="Contoh: Resensi Legenda Asal Usul Bojonegoro"
      contoh={
        <>
          <h3 className="font-serif text-2xl font-medium">Lembar penilaian (Langkah 1)</h3>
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
          <h3 className="pt-4 font-serif text-2xl font-medium">Resensi (Langkah 2)</h3>
          <article className="kertas space-y-4 p-6 sm:p-10">
            <h4 className="font-serif text-2xl font-medium">Mengenal Asal Nama Bojonegoro lewat Sebuah Legenda</h4>
            <div className="max-w-[68ch] space-y-4 text-[17px] leading-[1.8]">
              <p>
                Legenda Asal Usul Bojonegoro adalah cerita rakyat dari Bojonegoro yang menjelaskan asal nama daerah itu
                menurut cerita masyarakat. Cerita ini disadur dari Perpustakaan Digital Budaya Indonesia dan mengisahkan
                Prabu Anglingdarma, raja Kerajaan Malowopati, bersama istrinya, Dewi Setyowati.
              </p>
              <p>
                Tokoh-tokohnya mudah dikenali. Anglingdarma digambarkan bijaksana dan sakti, sedangkan Batikmadrim berani
                dan jujur, terbukti ketika ia mengakui kekalahan dan memilih mengabdi. Dewi Setyowati teguh pada
                pendiriannya. Ceritanya berlatar di Kerajaan Malowopati pada zaman dahulu, dengan suasana yang berganti dari
                meriah, tegang, hingga haru.
              </p>
              <p>
                Kelebihan cerita ini terletak pada alurnya yang runtut karena setiap peristiwa menjadi sebab peristiwa
                berikutnya. Hal itu tampak dari percakapan dua cicak yang membuat Anglingdarma tertawa, lalu Setyowati
                salah paham dan meminta diajari bahasa binatang. Selain itu, tema kesetiaan dan pengorbanannya jelas dan
                mudah dipahami. Ungkapan seperti berat hati juga membuat cerita terasa lebih hidup. Meskipun begitu,
                latar belakang Dewi Setyowati kurang diceritakan sehingga alasan keputusannya sulit dipahami. Latar
                tempat juga belum digambarkan dengan pancaindra. Akibatnya, pembaca sulit membayangkan suasana kerajaan
                dan padepokan.
              </p>
              <p>
                Secara keseluruhan, legenda ini layak dibaca, terutama oleh pelajar yang ingin mengenal cerita rakyat
                daerahnya. Namun, pembaca perlu memahami bahwa ini kisah legenda, bukan catatan sejarah, dan keputusan
                Dewi Setyowati dalam cerita bukan perilaku yang patut ditiru.
              </p>
            </div>
          </article>
          <Kotak warna="jati" judul="Revisi (Langkah 3)">
            <p>
              Periksa resensi di atas dengan checklist. Identitas, ringkasan, unsur, penilaian, dan rekomendasi sudah
              ada. Perhatikan juga kalimat dan kata penghubungnya: <em>karena</em>, <em>selain itu</em>,{" "}
              <em>meskipun begitu</em>, dan <em>akibatnya</em> membuat antarkalimat padu.
            </p>
          </Kotak>
        </>
      }
      judulCoba="Ayo Mencoba: Checklist Nyala Api"
      coba={
        <>
          <p>
            Latihan memeriksa resensi: centang setiap butir yang sudah ada pada contoh resensi di atas. Setelah menulis
            resensimu sendiri di Ruang Menulis, periksa kembali dengan checklist sebelum mengirim.
          </p>
          <ChecklistApi />
          <Kotak warna="api" judul="Saatnya Menulis">
            <p>
              Tulislah resensi Legenda Asal Usul Bojonegoro dengan pendapat kalian sendiri. Pilih satu unsur yang menurut
              kalian paling menarik, lalu nilailah dengan alasan dan bukti dari cerita. Gunakan kalimat efektif dan kata
              penghubung agar paragrafmu padu.
            </p>
            <Link
              href="/ruang-menulis"
              className="tombol tombol-api mt-3"
            >
              Buka Ruang Menulis
              <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
          </Kotak>
        </>
      }
      tantangan={
        <>
          <p>Setelah menulis resensi Legenda Asal Usul Bojonegoro, uji kemampuan kalian secara mandiri:</p>
          <Daftar
            bernomor
            butir={[
              "Pilih satu cerita rakyat lain yang kalian kenal dari daerah sendiri.",
              "Isi lembar penilaiannya sendiri tanpa melihat contoh.",
              "Tulis resensi tiga sampai empat paragraf dengan pola pendapat, alasan, dan bukti, serta kata penghubung yang tepat.",
              "Tukar tulisan dengan teman, lalu beri satu saran yang disertai alasan.",
            ]}
          />
          <JawabanTantangan id="e" baris={10} pemandu={"Judul cerita rakyat pilihan: …\n\nParagraf 1: …"} />
        </>
      }
      rangkuman={[
        "Resensi adalah tulisan berisi gambaran isi dan penilaian terhadap sebuah karya.",
        "Bagian resensi: identitas karya, ringkasan, unsur cerita, penilaian, serta kesimpulan dan rekomendasi.",
        "Langkah menulis resensi: isi lembar penilaian, tulis menjadi paragraf, lalu revisi dengan checklist.",
        "Penilaian dalam resensi memuat kelebihan dan kekurangan disertai alasan dan bukti.",
        "Resensi yang baik memakai kalimat efektif dan kata penghubung agar paragraf padu (kohesi) dan gagasannya berkaitan (koherensi).",
        "Rangkaian belajar: membaca legenda (A), menemukan unsur (B), menilai dengan pendapat, alasan, dan bukti (C), memilih kata yang tepat (D), lalu menulis dan merevisi resensi (E).",
      ]}
    />
  );
}

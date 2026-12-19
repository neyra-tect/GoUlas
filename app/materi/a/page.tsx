import type { Metadata } from "next";
import { PilahKartu } from "@/components/interaktif/pilah-kartu";
import { blokLegenda } from "@/components/legenda-blok";
import { SubbabShell } from "@/components/subbab-shell";
import { JawabanTantangan, PetunjukJawaban } from "@/components/tantangan";
import { Daftar, Kotak, Tabel } from "@/components/ui";

export const metadata: Metadata = { title: "A. Mengenal Karya Fiksi" };

export default function SubbabA() {
  return (
    <SubbabShell
      id="a"
      bacaUlang={false}
      cicak={[
        "Legenda dibaca sebagai karya fiksi, tetapi masyarakat pendukungnya sering memercayainya sebagai kisah masa lalu. Isinya tidak sama dengan fakta sejarah.",
        "Saat membaca legenda, cari tiga ciri: asal-usul nama tempat, tokoh raja, dan unsur ajaib.",
        "Perhatikan selendang ungu di atas bacaan. Ia memanjang seiring kalian membaca.",
      ]}
      ayoBerpikir={
        <p>
          Pernahkah kalian membaca cerita lalu berkata, “Ceritanya seru!” atau “Ceritanya membosankan”? Menurut kalian,
          apa yang membuat sebuah cerita terasa seru? Kalian akan belajar menjawabnya sambil mengulas sebuah legenda dari
          Bojonegoro.
        </p>
      }
      penjelasan={
        <>
          <h3 className="font-serif text-2xl font-medium">Apa itu karya fiksi?</h3>
          <p>
            Karya fiksi adalah cerita rekaan, yaitu cerita yang lahir dari imajinasi pengarang. Pengarang memadukan
            perasaan dan pikirannya untuk menciptakan tokoh, tempat, dan peristiwa. Walaupun rekaan, cerita fiksi sering
            memuat pelajaran hidup, misalnya tentang kejujuran, keberanian, atau kesetiaan.
          </p>
          <Tabel
            caption="Perbedaan karya fiksi dan nonfiksi"
            kepala={["", "Karya fiksi", "Karya nonfiksi"]}
            baris={[
              ["Sumber", "Imajinasi pengarang", "Fakta dan data nyata"],
              ["Tujuan", "Menghibur dan memberi pesan", "Memberi informasi atau pengetahuan"],
              ["Contoh", "Cerpen, novel, dongeng, legenda", "Berita, biografi, buku sejarah"],
            ]}
          />
          <h3 className="pt-4 font-serif text-2xl font-medium">Jenis karya fiksi</h3>
          <Daftar
            butir={[
              <>
                <strong>Cerpen:</strong> cerita pendek yang dapat dibaca sekali duduk.
              </>,
              <>
                <strong>Novel:</strong> cerita panjang dengan banyak tokoh dan peristiwa.
              </>,
              <>
                <strong>Dongeng:</strong> cerita rekaan yang tidak dianggap benar-benar terjadi, sering memuat tokoh
                ajaib.
              </>,
              <>
                <strong>Fabel:</strong> cerita dengan tokoh binatang yang berperilaku seperti manusia.
              </>,
              <>
                <strong>Legenda:</strong> cerita rakyat tentang asal-usul suatu tempat, peristiwa, atau tokoh yang oleh
                masyarakat pendukungnya dianggap pernah terjadi.
              </>,
            ]}
          />
          <h3 className="pt-4 font-serif text-2xl font-medium">Mengenal legenda</h3>
          <p>
            Legenda adalah cerita rakyat yang diwariskan turun-temurun, mula-mula secara lisan (tradisi lisan).
            Masyarakat pendukungnya sering memercayai bahwa kisah itu pernah terjadi, tetapi kebenarannya tidak dapat
            dibuktikan secara sejarah. Ciri-cirinya:
          </p>
          <Daftar
            butir={[
              "Berkaitan dengan asal-usul nama tempat atau peristiwa.",
              "Tokohnya sering raja, pahlawan, atau tokoh sakti.",
              "Memuat unsur luar biasa atau ajaib.",
              "Berkembang dari mulut ke mulut dan memiliki banyak versi.",
              "Mengandung nilai atau pesan bagi masyarakat.",
            ]}
          />
          <Kotak warna="sungai">
            <p>
              Legenda dibaca sebagai karya fiksi karena memuat unsur rekaan dan kejadian ajaib yang tidak dapat dibuktikan.
              Namun, kepercayaan masyarakat terhadap sebuah legenda tidak sama dengan fakta sejarah yang didukung bukti,
              seperti prasasti, dokumen, atau catatan tertulis.
            </p>
          </Kotak>
          <h3 className="pt-4 font-serif text-2xl font-medium">Fiksi, legenda, dan fakta sejarah</h3>
          <p>Ketiganya sering tertukar. Perhatikan perbedaannya agar legenda tidak keliru dianggap catatan sejarah.</p>
          <Tabel
            caption="Perbedaan fiksi, legenda, dan fakta sejarah"
            kepala={["Pembeda", "Karya fiksi", "Legenda", "Fakta sejarah"]}
            baris={[
              ["Asal cerita", "Imajinasi pengarang", "Tradisi lisan masyarakat yang diwariskan turun-temurun", "Peristiwa yang benar-benar terjadi"],
              [
                "Cara memandang isinya",
                "Pembaca tahu ceritanya rekaan",
                "Masyarakat pendukungnya sering memercayai ceritanya pernah terjadi",
                "Dibuktikan dengan data dan bukti, misalnya dokumen atau prasasti",
              ],
              ["Unsur ajaib", "Boleh ada", "Sering ada", "Tidak dijadikan dasar karena tidak dapat dibuktikan"],
              ["Contoh", "Cerpen dan novel", "Legenda Asal Usul Bojonegoro", "Penetapan resmi hari jadi suatu daerah"],
            ]}
          />
          <p>
            <strong>Contoh:</strong> Dalam legenda, Prabu Anglingdarma dapat mengerti bahasa semua binatang. Hal itu tidak
            dapat dibuktikan, jadi kita membacanya sebagai cerita. Sebaliknya, hari jadi sebuah kabupaten ditetapkan
            lewat keputusan resmi yang dapat diperiksa dokumennya.
          </p>
          <Kotak warna="api" judul="Perhatian">
            <p>
              Legenda Asal Usul Bojonegoro menjelaskan asal nama Bojonegoro menurut cerita rakyat. Catatan sejarah daerah
              memiliki penjelasan sendiri: menurut sejumlah sumber, nama Bojonegoro mulai ditetapkan secara resmi pada masa
              pemerintahan Hindia Belanda pada tahun 1828. Karena itu, kita membaca penjelasan dalam legenda sebagai kisah
              masyarakat, bukan sebagai bukti sejarah.
            </p>
          </Kotak>
        </>
      }
      judulContoh="Ayo Membaca Legenda"
      contohKertas
      contoh={blokLegenda("Bacalah legenda berikut dengan saksama. Cermati juga pelajaran apa yang dapat diambil. Ingat, legenda ini adalah cerita rakyat, bukan catatan sejarah.")}
      judulCoba="Ayo Mencoba: Pilah Kartu"
      coba={<PilahKartu />}
      tantangan={
        <>
          <p>
            Baca dua pernyataan berikut. Tentukan mana yang termasuk isi legenda dan mana yang termasuk fakta sejarah yang
            dapat diperiksa, lalu jelaskan alasan kalian dengan kalimat sendiri.
          </p>
          <Daftar
            bernomor
            butir={[
              "Prabu Anglingdarma mengerti bahasa semua binatang.",
              "Hari jadi Kabupaten Bojonegoro diperingati setiap tanggal 20 Oktober.",
            ]}
          />
          <JawabanTantangan id="a" pemandu="Pernyataan 1 termasuk …, karena …. Pernyataan 2 termasuk …, karena …." />
          <PetunjukJawaban>
            <p>
              Pernyataan pertama adalah isi legenda karena tidak dapat dibuktikan. Pernyataan kedua adalah fakta yang dapat
              diperiksa lewat penetapan dan dokumen pemerintah daerah.
            </p>
          </PetunjukJawaban>
        </>
      }
      rangkuman={[
        "Karya fiksi adalah cerita rekaan hasil imajinasi pengarang yang sering memuat pelajaran hidup.",
        "Jenis karya fiksi antara lain cerpen, novel, dongeng, fabel, dan legenda.",
        "Legenda adalah cerita rakyat (tradisi lisan) tentang asal-usul tempat atau tokoh, memuat unsur luar biasa, dan diwariskan turun-temurun.",
        "Legenda Asal Usul Bojonegoro adalah contoh karya fiksi sastra lokal.",
        "Legenda dibaca sebagai karya fiksi, tetapi berbeda dengan fakta sejarah yang dapat dibuktikan.",
      ]}
    />
  );
}

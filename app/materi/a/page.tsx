import type { Metadata } from "next";
import { PilahKartu } from "@/components/interaktif/pilah-kartu";
import { blokLegenda } from "@/components/legenda-blok";
import { SubbabShell } from "@/components/subbab-shell";
import { Daftar, Kotak, Tabel } from "@/components/ui";

export const metadata: Metadata = { title: "A. Mengenal Karya Fiksi" };

export default function SubbabA() {
  return (
    <SubbabShell
      id="a"
      bacaUlang={false}
      cicak={[
        "Legenda tetap termasuk karya fiksi karena isinya tidak dapat dibuktikan sebagai fakta sejarah.",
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
                <strong>Legenda:</strong> cerita rakyat tentang asal-usul suatu tempat, peristiwa, atau tokoh.
              </>,
            ]}
          />
          <h3 className="pt-4 font-serif text-2xl font-medium">Mengenal legenda</h3>
          <p>Legenda adalah cerita rakyat yang diwariskan turun-temurun dan dipercaya masyarakat pernah terjadi. Ciri-cirinya:</p>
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
            <p>Legenda tetap termasuk karya fiksi karena isinya tidak dapat dibuktikan sebagai fakta sejarah.</p>
          </Kotak>
        </>
      }
      judulContoh="Ayo Membaca Legenda"
      contohKertas
      contoh={
        <>
          <p className="italic text-tinta/75">
            Bacalah legenda berikut dengan saksama. Cermati juga pelajaran apa yang dapat diambil.
          </p>
          {blokLegenda()}
        </>
      }
      judulCoba="Ayo Mencoba: Pilah Kartu"
      coba={<PilahKartu />}
      rangkuman={[
        "Karya fiksi adalah cerita rekaan hasil imajinasi pengarang yang sering memuat pelajaran hidup.",
        "Jenis karya fiksi antara lain cerpen, novel, dongeng, fabel, dan legenda.",
        "Legenda berkaitan dengan asal-usul tempat atau tokoh, memuat unsur luar biasa, dan diwariskan turun-temurun.",
        "Legenda Asal Usul Bojonegoro adalah contoh karya fiksi sastra lokal.",
      ]}
    />
  );
}

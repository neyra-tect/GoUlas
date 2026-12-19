import type { Metadata } from "next";
import { RangkaiPenilaian } from "@/components/interaktif/rangkai-penilaian";
import { TombolBacaUlang } from "@/components/legenda";
import { SubbabShell } from "@/components/subbab-shell";
import { JawabanTantangan } from "@/components/tantangan";
import { Kotak, Tabel } from "@/components/ui";

export const metadata: Metadata = { title: "C. Melakukan Penilaian terhadap Karya Fiksi" };

const penilaian = [
  {
    unsur: "Tokoh",
    lebih:
      "Tokoh Anglingdarma digambarkan lengkap. Penulis menyebut kedudukannya sebagai raja Malowopati, sifatnya yang bijaksana dan sakti, serta kelebihannya yang mengerti bahasa binatang. Batikmadrim juga mudah dikenali: ia pemuda berani, jujur, dan setia, terbukti dari caranya mengakui kekalahan.",
    kurang:
      "Latar belakang Dewi Setyowati kurang rinci. Kita hanya tahu ia putri seorang resi dan kakak Batikmadrim, sedangkan sifatnya baru terlihat menjelang akhir cerita. Akibatnya, alasan ia bersikeras terasa kurang dipahami.",
  },
  {
    unsur: "Latar",
    lebih:
      "Tempat dan waktu jelas, yaitu zaman dahulu, Kerajaan Malowopati di utara Pegunungan Kendeng, dan padepokan Sang Resi. Pembaca tahu ke mana cerita berpindah.",
    kurang:
      "Latar belum digambarkan dengan pancaindra. Tidak ada penjelasan tentang suara, aroma, atau pemandangan di kerajaan maupun padepokan, sehingga pembaca sulit membayangkan suasananya secara mendalam.",
  },
  {
    unsur: "Tema",
    lebih:
      "Tema kesetiaan dan pengorbanan dapat dipahami dengan jelas. Seluruh peristiwa mengarah pada penamaan Bojonegara sebagai kekasih yang setia.",
    kurang:
      "Karena ceritanya legenda, peristiwa mati obong perlu dipahami sebagai bagian dari kisah, bukan teladan. Pembaca perlu membedakan kisah dalam legenda dengan cara menyelesaikan masalah di kehidupan nyata, yaitu dengan berbicara, mendengarkan nasihat, dan berpikir jernih.",
  },
  {
    unsur: "Alur",
    lebih:
      "Alur runtut dan saling berkaitan. Percakapan dua cicak membuat Anglingdarma tertawa, lalu Setyowati salah paham, meminta diajari bahasa binatang, dan akhirnya mengambil keputusan besar. Setiap peristiwa menjadi sebab peristiwa berikutnya.",
    kurang:
      "Sebagian peristiwa berjalan cepat. Pertemuan pertama, pertarungan, dan pernikahan diceritakan singkat, sehingga perubahan perasaan tokoh kurang terasa.",
  },
];

export default function SubbabC() {
  return (
    <SubbabShell
      id="c"
      cicak={[
        "Penilaian yang baik tidak berhenti pada kesan. Pakai kalimat pemandu: Menurutku …, karena …, terbukti dari ….",
        "Kita menilai cara penulis menyajikan cerita, bukan membenarkan atau menyalahkan keputusan tokoh.",
      ]}
      ayoBerpikir={
        <p>
          Biasanya setelah membaca cerita, kita langsung punya kesan: “Bagus!” atau “Kurang menarik.” Tetapi sebuah
          penilaian akan lebih meyakinkan kalau disertai alasan. Cobalah bertanya pada diri sendiri, “Apa yang membuat
          cerita ini bagus, atau kurang bagus?” Jawabannya dapat kalian temukan dengan mengamati unsur-unsur cerita yang
          sudah dipelajari pada subbab B. Penilaian yang kalian latih di sini akan menjadi isi bagian penilaian pada
          resensi di Subbab E.
        </p>
      }
      penjelasan={
        <>
          <h3 className="font-serif text-2xl font-medium">Cara menilai karya fiksi</h3>
          <p>Menilai cerita berarti mengamati dua hal:</p>
          <ul className="list-disc space-y-2 pl-6 marker:text-api">
            <li>
              <strong>Kelengkapan informasi:</strong> apakah penulis memberi informasi yang cukup sehingga kita bisa
              membayangkan ceritanya?
            </li>
            <li>
              <strong>Cara penyajian:</strong> apakah penulis menyajikan informasi itu dengan runtut dan menarik sehingga
              cerita enak dibaca?
            </li>
          </ul>
          <p>Penilaian yang baik tidak berhenti pada kesan. Gunakan tiga langkah berikut.</p>
          <Tabel
            caption="Tiga langkah menilai"
            kepala={["Langkah", "Isi", "Contoh"]}
            baris={[
              ["1. Pendapat", "Sampaikan penilaianmu", "“Menurutku, tokoh Anglingdarma digambarkan dengan jelas”"],
              ["2. Alasan", "Jelaskan mengapa", "“karena penulis menyebutkan kedudukan dan sifatnya”"],
              ["3. Bukti", "Ambil dari teks", "“Ia disebut raja Malowopati yang bijaksana dan sakti”"],
            ]}
          />
          <Kotak warna="api" judul="Kalimat pemandu">
            <p className="text-lg font-semibold">Menurutku …, karena …, terbukti dari ….</p>
          </Kotak>
          <h3 className="pt-4 font-serif text-2xl font-medium">Kriteria penilaian</h3>
          <Tabel
            caption="Kriteria penilaian"
            kepala={["Unsur", "Hal yang diamati"]}
            baris={[
              ["Tokoh", "Apakah data diri, latar belakang, dan sifat tokoh digambarkan dengan jelas?"],
              ["Latar", "Apakah tempat dan waktu jelas? Apakah penulis membantu pembaca merasakan suasananya, misalnya lewat pancaindra?"],
              ["Tema", "Apakah maksud penulis dan pesan cerita dapat dipahami?"],
              ["Alur", "Apakah rangkaian peristiwa runtut dan saling berkaitan? Apakah ada perubahan pada tokoh?"],
            ]}
          />
          <Kotak warna="lampu" judul="Perhatian">
            <p>
              Kita menilai cara penulis menyajikan cerita, bukan membenarkan atau menyalahkan keputusan tokoh. Kita boleh
              membahas apakah keputusan tokoh digambarkan dengan alasan yang jelas, tetapi tidak menjadikannya contoh
              perilaku yang ditiru. Peristiwa mati obong dalam legenda adalah bagian dari kisah, bukan perilaku yang patut
              ditiru.
            </p>
          </Kotak>
          <h3 className="pt-4 font-serif text-2xl font-medium">Mengembangkan pendapat menjadi paragraf</h3>
          <p>
            Satu kalimat penilaian dapat dikembangkan menjadi satu paragraf. Paragraf yang baik berisi pendapat sebagai
            kalimat utama, alasan dan bukti sebagai kalimat penjelas, serta akibat atau simpulan sebagai penutup.
          </p>
          <Tabel
            caption="Contoh pengembangan (unsur tokoh)"
            kepala={["Bagian paragraf", "Isi"]}
            baris={[
              ["Pendapat (kalimat utama)", "Menurutku, latar belakang Dewi Setyowati kurang digambarkan secara rinci."],
              ["Alasan", "Penulis hanya menyebutkan bahwa ia putri seorang resi dan kakak Batikmadrim."],
              [
                "Bukti dari teks",
                "Sifat keras pendiriannya baru terlihat menjelang akhir cerita: “Anglingdarma berulang kali menasihatinya, tetapi pendiriannya tidak berubah.”",
              ],
              [
                "Akibat dan penutup",
                "Pembaca sulit memahami alasan keputusannya. Cerita akan lebih meyakinkan jika sifatnya diperlihatkan sejak awal.",
              ],
            ]}
          />
          <Kotak warna="api" judul="Paragraf utuh dari catatan di atas">
            <p>
              Menurutku, latar belakang Dewi Setyowati dalam legenda ini kurang digambarkan secara rinci. Penulis hanya
              menyebutkan bahwa ia putri seorang resi dan kakak Batikmadrim. <strong>Selain itu</strong>, sifat keras
              pendiriannya baru terlihat menjelang akhir cerita, terbukti dari kalimat “Anglingdarma berulang kali
              menasihatinya, tetapi pendiriannya tidak berubah.” <strong>Akibatnya</strong>, pembaca sulit memahami alasan
              di balik keputusannya. <strong>Oleh karena itu</strong>, cerita akan lebih meyakinkan jika sifat Dewi
              Setyowati diperlihatkan sejak awal.
            </p>
            <p className="text-sm text-redup">
              Perhatikan kata penghubung yang dicetak tebal. Kata-kata itu membuat gagasan mengalir dan akan kalian
              pelajari lebih lanjut di Subbab E.
            </p>
          </Kotak>
          <Kotak warna="sungai" judul="Contoh lain (unsur latar)">
            <p>
              Menurutku, latar tempat dalam legenda ini jelas, karena penulis menyebut Kerajaan Malowopati di utara
              Pegunungan Kendeng, terbukti dari kalimat “berdiri sebuah kerajaan bernama Malowopati.”{" "}
              <strong>Namun</strong>, suasananya belum digambarkan dengan pancaindra. <strong>Akibatnya</strong>, pembaca
              sulit membayangkan suara dan pemandangan di kerajaan itu.
            </p>
          </Kotak>
        </>
      }
      judulContoh="Contoh: Penilaian terhadap Legenda Asal Usul Bojonegoro"
      contoh={
        <div className="space-y-4">
          {penilaian.map((p, i) => (
            <div key={p.unsur} className="kaca-tipis overflow-hidden rounded-2xl">
              <h3 className="border-b border-kabut/10 bg-api/12 px-5 py-3 font-serif text-xl text-api">
                {i + 1}. {p.unsur}
              </h3>
              <div className="grid gap-0 sm:grid-cols-2">
                <div className="border-b border-kabut/10 p-5 sm:border-b-0 sm:border-r">
                  <p className="text-sm font-bold uppercase tracking-wider text-jati">Kelebihan</p>
                  <p className="mt-1">{p.lebih}</p>
                </div>
                <div className="p-4">
                  <p className="text-sm font-bold uppercase tracking-wider text-bata">Kekurangan</p>
                  <p className="mt-1">{p.kurang}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      }
      judulCoba="Ayo Mencoba: Rangkai Penilaian"
      coba={<RangkaiPenilaian />}
      tantangan={
        <>
          <p>
            Pilih satu unsur selain tokoh dan alur (latar atau tema). Tulis satu kalimat penilaian dengan pola Menurutku …,
            karena …, terbukti dari …. Lalu kembangkan menjadi satu paragraf pendek (tiga sampai lima kalimat) dengan kata
            penghubung yang tepat.
          </p>
          <div>
            <TombolBacaUlang />
          </div>
          <JawabanTantangan id="c" baris={7} pemandu="Menurutku, latar … karena …, terbukti dari …." />
        </>
      }
      rangkuman={[
        "Menilai karya fiksi berarti mengamati kelengkapan informasi dan cara penyajiannya.",
        "Penilaian yang baik berisi pendapat, alasan, dan bukti dari teks.",
        "Unsur yang dinilai meliputi tokoh, latar, tema, dan alur.",
        "Kita menilai cara penulis menyajikan cerita, bukan membenarkan atau menyalahkan keputusan tokoh.",
        "Setiap cerita memiliki kelebihan dan kekurangan yang dapat diuraikan dengan alasan.",
        "Satu penilaian dapat dikembangkan menjadi paragraf yang terdiri atas pendapat, alasan, bukti, dan penutup.",
      ]}
    />
  );
}

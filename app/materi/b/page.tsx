import type { Metadata } from "next";
import { PetikUnsur } from "@/components/interaktif/petik-unsur";
import { SubbabShell } from "@/components/subbab-shell";
import { Daftar, Kotak, Tabel } from "@/components/ui";

export const metadata: Metadata = { title: "B. Menemukan Unsur Karya Fiksi" };

export default function SubbabB() {
  return (
    <SubbabShell
      id="b"
      cicak={[
        "Untuk menemukan tokoh, tanyakan: siapa saja yang terlibat dalam peristiwa ini?",
        "Untuk menemukan tema, tanyakan: cerita ini sebenarnya berbicara tentang apa?",
        "Untuk menemukan amanat, tanyakan: pelajaran apa yang dapat kuambil dari cerita ini?",
      ]}
      ayoBerpikir={
        <p>
          Saat membaca sebuah cerita, mungkin kalian menyukai tokohnya, tempat kejadiannya, atau jalan ceritanya. Hal-hal
          yang membentuk sebuah cerita itu disebut unsur intrinsik. Cara penulis mengolah unsur-unsur ini menentukan
          apakah sebuah cerita terasa menarik atau tidak. Bacalah kembali legenda lewat tombol Baca Ulang Legenda sebelum
          melanjutkan.
        </p>
      }
      penjelasan={
        <>
          <h3 className="font-serif text-2xl font-medium">1. Tokoh dan penokohan</h3>
          <p>Tokoh adalah pelaku dalam cerita. Penokohan adalah cara penulis menggambarkan watak tokoh.</p>
          <Daftar
            butir={[
              "Tokoh utama: paling sering muncul dan menjadi pusat cerita.",
              "Tokoh tambahan: membantu menggerakkan cerita.",
              "Watak tokoh ditemukan lewat penjelasan penulis, ucapan tokoh, perbuatan tokoh, dan pendapat tokoh lain.",
            ]}
          />
          <h3 className="pt-4 font-serif text-2xl font-medium">2. Latar</h3>
          <p>Latar adalah keterangan tentang tempat, waktu, dan suasana terjadinya peristiwa.</p>
          <Daftar
            butir={[
              "Tempat: cari nama tempat atau keterangan lokasi.",
              "Waktu: cari kata yang menunjukkan waktu, misalnya zaman dahulu, suatu malam, esok hari.",
              "Suasana: rasakan keadaan yang tergambar, misalnya meriah, tegang, atau haru.",
            ]}
          />
          <h3 className="pt-4 font-serif text-2xl font-medium">3. Tema dan amanat</h3>
          <p>
            Tema adalah gagasan pokok yang mendasari cerita. Amanat adalah pesan yang ingin disampaikan penulis kepada
            pembaca. Untuk menemukan tema, temukan masalah utama, tanyakan “Cerita ini sebenarnya berbicara tentang
            apa?”, lalu rumuskan jawabannya dalam satu atau dua kata.
          </p>
          <h3 className="pt-4 font-serif text-2xl font-medium">4. Alur</h3>
          <p>Alur adalah rangkaian peristiwa dari awal sampai akhir.</p>
          <Tabel
            caption="Tahap alur"
            kepala={["Tahap", "Isi"]}
            baris={[
              ["Perkenalan", "Pengenalan tokoh dan latar"],
              ["Munculnya konflik", "Masalah mulai muncul"],
              ["Klimaks", "Puncak masalah, paling menegangkan"],
              ["Penyelesaian", "Masalah diselesaikan dan cerita ditutup"],
            ]}
          />
          <Daftar
            butir={[
              "Alur maju: peristiwa disusun urut dari awal ke akhir.",
              "Alur mundur: cerita diawali dari akhir lalu kembali ke peristiwa sebelumnya.",
              "Alur campuran: gabungan alur maju dan mundur.",
            ]}
          />
        </>
      }
      judulContoh="Contoh: Unsur dalam Legenda Asal Usul Bojonegoro"
      contoh={
        <>
          <h3 className="font-serif text-2xl font-medium">Tokoh dan penokohan</h3>
          <Tabel
            caption="Tokoh dan penokohan dalam legenda"
            kepala={["Pertanyaan", "Jawaban", "Bukti dalam cerita"]}
            baris={[
              ["Siapa tokoh utama?", "Prabu Anglingdarma dan Dewi Setyowati", "Keduanya paling banyak berperan dalam peristiwa"],
              ["Siapa tokoh tambahan?", "Batikmadrim, Sang Resi, para brahmana", "Membantu menggerakkan cerita"],
              [
                "Bagaimana watak Anglingdarma?",
                "Bijaksana, sakti, rendah hati",
                "Penulis menyebutnya bijaksana dan sakti; ia memaafkan Batikmadrim dan menasihati istrinya",
              ],
              [
                "Bagaimana watak Batikmadrim?",
                "Berani, jujur, setia",
                "Berani menantang, mengakui kekalahan dengan jujur, lalu berjanji mengabdi",
              ],
              [
                "Bagaimana watak Dewi Setyowati?",
                "Teguh pendirian, bahkan keras kepala",
                "Tetap pada keinginannya walau berulang kali dinasihati",
              ],
            ]}
          />
          <h3 className="pt-4 font-serif text-2xl font-medium">Latar</h3>
          <Tabel
            caption="Latar dalam legenda"
            kepala={["Jenis", "Jawaban", "Bukti"]}
            baris={[
              ["Tempat", "Kerajaan Malowopati, padepokan Sang Resi, kamar tempat cicak berbincang", "Disebut dalam cerita"],
              ["Waktu", "Zaman dahulu; suatu malam", "“Pada zaman dahulu”, “suatu malam”"],
              [
                "Suasana",
                "Meriah (pernikahan), tegang (permintaan Setyowati), haru (kisah akhirnya)",
                "Pesta pernikahan, keputusan Setyowati, penyebutan Bojonegara",
              ],
            ]}
          />
          <Kotak warna="jati" judul="Tema dan amanat">
            <p>
              <strong>Tema:</strong> kesetiaan dan pengorbanan.
            </p>
            <p>
              <strong>Amanat:</strong> kejujuran dan kesetiaan patut dihargai. Keinginan yang dipaksakan tanpa memikirkan
              akibatnya bisa berujung pada keputusan yang berat, jadi bicarakanlah masalah dengan hati tenang.
            </p>
          </Kotak>
          <h3 className="pt-4 font-serif text-2xl font-medium">Alur</h3>
          <Tabel
            caption="Alur legenda"
            kepala={["Tahap", "Peristiwa"]}
            baris={[
              ["Perkenalan", "Kerajaan Malowopati dan Prabu Anglingdarma dengan kelebihannya"],
              [
                "Munculnya konflik",
                "Anglingdarma bertemu Dewi Setyowati, lalu bertarung dengan Batikmadrim; kemudian Setyowati meminta diajari bahasa binatang",
              ],
              ["Klimaks", "Setyowati bersikeras dengan keputusannya, meski telah dinasihati"],
              ["Penyelesaian", "Anglingdarma menyebutnya Ibu Negara atau Bojonegara, asal nama Bojonegoro"],
            ]}
          />
          <p>
            <strong>Jenis alur:</strong> alur maju, karena peristiwa disusun berurutan dari awal ke akhir.
          </p>
        </>
      }
      judulCoba="Ayo Mencoba: Petik Unsur"
      coba={<PetikUnsur />}
      rangkuman={[
        "Unsur intrinsik karya fiksi meliputi tokoh dan penokohan, latar, tema dan amanat, serta alur.",
        "Watak tokoh dapat ditemukan lewat penjelasan penulis, ucapan, perbuatan, dan pendapat tokoh lain.",
        "Latar terdiri atas tempat, waktu, dan suasana.",
        "Alur terdiri atas perkenalan, konflik, klimaks, dan penyelesaian.",
        "Legenda Asal Usul Bojonegoro bertema kesetiaan dan pengorbanan, dengan alur maju.",
      ]}
    />
  );
}

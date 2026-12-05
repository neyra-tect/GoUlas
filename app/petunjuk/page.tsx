import type { Metadata } from "next";
import { Panggung } from "@/components/panggung";
import { Reveal } from "@/components/reveal";
import { SimulasiTombol } from "@/components/simulasi-tombol";
import { Daftar, KartuLangkah, Kotak, PageHero } from "@/components/ui";
import { Kisi, bab } from "@/lib/layar";

export const metadata: Metadata = { title: "Petunjuk" };

const langkah = [
  { judul: "Baca Tujuan", isi: "Lihat apa yang akan kalian kuasai di setiap subbab." },
  { judul: "Buka peta Materi", isi: "Pilih perhentian A di peta Bengawan Solo, lalu lanjutkan berurutan sampai E." },
  {
    judul: "Ikuti urutan subbab",
    isi: "Tujuan, Ayo Berpikir, Penjelasan, Contoh Legenda, Ayo Mencoba, Latihan, lalu Rangkuman.",
  },
  { judul: "Kerjakan latihan", isi: "Isi Google Form di akhir subbab. Skor dan pembahasan langsung muncul." },
  { judul: "Tandai Selesai", isi: "Lentera subbab itu menyala dan perahumu bergeser ke perhentian berikutnya di peta." },
  { judul: "Tulis resensi", isi: "Setelah subbab E, masuk ke Ruang Menulis dan kirim resensimu." },
];

export default function Petunjuk() {
  return (
    <Panggung
      pembuka={
        <PageHero warna="sungai" label="Sebelum mulai" judul="Petunjuk Belajar">
          <p>Enam langkah untuk menyusuri GoUlas dari awal sampai menulis resensi.</p>
        </PageHero>
      }
      bab={[
        bab(
          "langkah",
          "Langkah belajar",
          "Langkah belajar",
          <Kisi>
            {langkah.map((l, i) => (
              <Reveal key={l.judul} jeda={i * 0.05} className="h-full">
                <KartuLangkah nomor={i + 1} judul={l.judul}>
                  {l.isi}
                </KartuLangkah>
              </Reveal>
            ))}
          </Kisi>,
        ),
        bab("coba-tombol", "Coba tombol", "Coba tombol-tombol penting", <SimulasiTombol />),
        bab(
          "google-form",
          "Google Form",
          "Cara mengisi Google Form",
          <>
            <Daftar
              bernomor
              butir={[
                "Tulis nama lengkap dan nomor absen.",
                "Jawab setiap soal dengan memilih satu jawaban.",
                "Tekan Kirim. Skor dan pembahasan langsung muncul.",
                "Form tidak meminta masuk akun Google. Jika Form tidak muncul, tekan tautan Buka di tab baru di bawahnya.",
              ]}
            />
            <Kotak warna="api" judul="Untuk guru">
              <p>
                Jawaban latihan dan resensi siswa masuk ke Google Sheets yang terhubung dengan setiap Form. Gunakan tombol
                Jeda Animasi saat menayangkan materi di proyektor.
              </p>
            </Kotak>
          </>,
        ),
      ]}
      sesudah={{ href: "/tujuan", label: "Tujuan Pembelajaran" }}
    />
  );
}

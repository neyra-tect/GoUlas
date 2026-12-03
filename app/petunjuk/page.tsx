import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SimulasiTombol } from "@/components/simulasi-tombol";
import { Bagian, Daftar, KartuLangkah, Kotak, PageHero, PanelIsi } from "@/components/ui";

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
    <>
      <PageHero warna="sungai" label="Sebelum mulai" judul="Petunjuk Belajar">
        <p>Enam langkah untuk menyusuri GoUlas dari awal sampai menulis resensi.</p>
      </PageHero>

      <div className="px-3 sm:px-5">
        <PanelIsi>
          <div className="space-y-20">
            <Bagian judul="Langkah belajar">
              <ol className="grid gap-3 sm:grid-cols-2">
                {langkah.map((l, i) => (
                  <li key={l.judul}>
                    <Reveal jeda={i * 0.05} className="h-full">
                      <KartuLangkah nomor={i + 1} judul={l.judul}>
                        {l.isi}
                      </KartuLangkah>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </Bagian>

            <Bagian judul="Coba tombol-tombol penting">
              <SimulasiTombol />
            </Bagian>

            <Bagian judul="Cara mengisi Google Form">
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
                  Jawaban latihan dan resensi siswa masuk ke Google Sheets yang terhubung dengan setiap Form. Gunakan
                  tombol Jeda Animasi saat menayangkan materi di proyektor.
                </p>
              </Kotak>
            </Bagian>

            <Link href="/tujuan" className="tombol tombol-api min-h-14 px-7 text-lg">
              Lanjut ke Tujuan Pembelajaran
              <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
          </div>
        </PanelIsi>
      </div>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Panggung } from "@/components/panggung";
import { Reveal } from "@/components/reveal";
import { SimulasiTombol } from "@/components/simulasi-tombol";
import { Daftar, KartuLangkah, Kotak, PageHero } from "@/components/ui";
import { Kisi, bab } from "@/lib/layar";

export const metadata: Metadata = { title: "Petunjuk" };

const langkah = [
  { judul: "Masuk dengan Nama & Sekolah", isi: "Isi nama lengkap dan asal sekolah tanpa kata sandi agar nilaimu tersimpan ke sistem." },
  { judul: "Susuri Peta Materi", isi: "Mulai dari perhentian A sampai E di peta Bengawan Solo sesuai urutan." },
  {
    judul: "Ikuti 6 bagian subbab",
    isi: "Pengantar, Penjelasan, Contoh Legenda, Ayo Mencoba & Tantangan, Latihan, lalu Rangkuman.",
  },
  { judul: "Kerjakan kuis di web", isi: "Pilih jawaban langsung di layar. Skor, pembahasan, dan nyala lentera muncul otomatis." },
  { judul: "Tulis resensi & ceklis", isi: "Setelah Subbab E, buka Ruang Menulis untuk menulis resensi terlebih dahulu, memeriksa checklist, lalu mengirimnya." },
  { judul: "Pantau Nilai Saya", isi: "Klik namamu di kanan atas, lalu pilih Nilai Saya untuk melihat skor kuis, hasil tantangan, dan nilai resensi dari pengajar." },
];

export default function Petunjuk() {
  return (
    <Panggung
      pembuka={
        <PageHero warna="sungai" label="Panduan penggunaan" judul="Petunjuk Belajar">
          <p>Enam langkah menyusuri GoUlas dari masuk akun sampai menerima penilaian pengajar.</p>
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
          "penilaian",
          "Penilaian sistem",
          "Cara kerja penilaian sistem",
          <>
            <Daftar
              bernomor
              butir={[
                "Masuk sekali lewat menu Masuk dengan Nama Lengkap dan Sekolah.",
                "Kerjakan soal latihan pilihan ganda di akhir setiap subbab. Skor dan pembahasan tampil otomatis setelah mengirim jawaban.",
                "Jawaban Tantangan Berpikir Kritis dan draf Resensi di Ruang Menulis tersimpan ke akunmu untuk diperiksa pengajar.",
                "Resensi yang memuat 8 unsur langsung mendapat nilai 85 (sangat baik) setelah dikirim. Pengajar dapat mengubahnya lewat rubrik.",
                "Klik namamu di kanan atas (di HP, tekan tombol Menu dulu), lalu pilih Nilai Saya untuk melihat rekap skor kuis A sampai E, nilai resensi, dan komentar pengajar.",
              ]}
            />
            <Kotak warna="api" judul="Untuk pengajar">
              <p>
                Daftar akun pengajar dengan nama, sekolah, dan kata sandi. Setelah masuk, pengajar dapat memantau
                progres siswa di sekolahnya, memeriksa jawaban tantangan, menilai resensi dengan rubrik,
                serta mengunduh rekap nilai CSV langsung dari Dasbor Pengajar. Gunakan tombol Jeda Animasi saat menayangkan
                materi di proyektor.
              </p>
              <Link href="/guru/masuk" className="tombol tombol-api mt-3 text-sm">
                Buka Dasbor Pengajar
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Kotak>
          </>,
        ),
      ]}
      sesudah={{ href: "/materi", label: "Peta Materi" }}
    />
  );
}

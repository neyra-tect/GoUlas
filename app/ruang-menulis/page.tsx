import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ChecklistKirimResensi, FormResensi } from "@/components/form-resensi";
import { Panggung } from "@/components/panggung";
import { TombolBacaUlang } from "@/components/legenda";
import { Reveal } from "@/components/reveal";
import { Kotak, PageHero } from "@/components/ui";
import { kolomResensi } from "@/lib/kontrak";
import { Kisi, bab } from "@/lib/layar";

export const metadata: Metadata = { title: "Ruang Menulis" };

export default function RuangMenulis() {
  return (
    <Panggung
      pembuka={
        <PageHero warna="api" label="Akhir perjalanan" judul="Ruang Menulis">
          <p>Tulis resensi Legenda Asal Usul Bojonegoro terlebih dahulu, lalu periksa dengan checklist sebelum mengirim.</p>
          <div className="mt-6">
            <TombolBacaUlang />
          </div>
        </PageHero>
      }
      bab={[
        bab(
          "yang-diisi",
          "Yang diisi",
          "Yang akan kalian isi",
          <>
            <p>
              Formulir resensi terdiri atas 8 bagian sesuai lembar penilaian di Subbab E. Identitasmu terhubung otomatis
              dari akun siswa.
            </p>
            <Kisi>
              {kolomResensi.map((k, i) => (
                <Reveal key={k.kunci} jeda={(i % 3) * 0.05} className="h-full">
                  <div className="kaca-tipis h-full rounded-2xl p-5">
                    <span className="label-kecil text-api">Bagian {i + 1}</span>
                    <span className="mt-1 block font-serif text-xl">{k.nama}</span>
                    <span className="mt-1 block text-[15px] italic text-redup">{k.pemandu}</span>
                  </div>
                </Reveal>
              ))}
            </Kisi>
          </>,
          { kolom: "sm:grid-cols-2 lg:grid-cols-4" },
        ),
        bab(
          "form-resensi",
          "Tulis resensi",
          "Formulir resensi",
          <FormResensi />,
        ),
        bab(
          "checklist",
          "Checklist & Kirim",
          "Checklist sebelum mengirim",
          <>
            <p>Baca ulang tulisan yang sudah kalian buat. Nyalakan semua api sebelum menekan Kirim Resensi.</p>
            <ChecklistKirimResensi />
            <Kotak warna="sungai" judul="Setelah mengirim">
              <p>
                Resensi yang memuat 8 unsur langsung mendapat nilai 85 (sangat baik). Pengajar dapat mengubah nilai itu lewat
                rubrik dan menambahkan komentar. Lihat hasilnya di halaman Nilai.
              </p>
              <Link href="/nilai" className="tombol tombol-kaca mt-3 min-h-11 text-sm">
                Buka Halaman Nilai
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Kotak>
          </>,
        ),
      ]}
      sebelum={{ href: "/materi/e", label: "Subbab E" }}
      sesudah={{ href: "/nilai", label: "Nilai Saya" }}
    />
  );
}

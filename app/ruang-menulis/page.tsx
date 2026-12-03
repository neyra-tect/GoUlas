import type { Metadata } from "next";
import { BukuPena } from "@/components/doodles";
import { FormLatihan } from "@/components/form-latihan";
import { ChecklistApi } from "@/components/interaktif/checklist-api";
import { TombolBacaUlang } from "@/components/legenda";
import { Bagian, Kotak, PageHero } from "@/components/ui";
import { formResensi } from "@/lib/subbab";

export const metadata: Metadata = { title: "Ruang Menulis" };

const kolom = [
  { nama: "Nama dan nomor absen", pemandu: "" },
  { nama: "Identitas karya", pemandu: "Judul, sumber, dan penyadur." },
  { nama: "Ringkasan cerita", pemandu: "Tiga sampai empat kalimat. Ceritanya berkisah tentang …" },
  { nama: "Tokoh dan sifatnya", pemandu: "Tokoh … digambarkan …, terbukti ketika …" },
  { nama: "Latar", pemandu: "Cerita berlatar di … pada …, dengan suasana …" },
  { nama: "Tema dan alur", pemandu: "Cerita ini bertema …. Alurnya … karena …" },
  { nama: "Penilaian", pemandu: "Menurutku …, karena …, terbukti dari …. Namun, …" },
  { nama: "Pilihan kata", pemandu: "Satu kata denotatif dan satu konotatif beserta maknanya." },
  { nama: "Kesimpulan dan rekomendasi", pemandu: "Secara keseluruhan, legenda ini … cocok dibaca oleh …" },
];

export default function RuangMenulis() {
  return (
    <>
      <PageHero
        warna="api"
        label="Akhir perjalanan"
        judul="Ruang Menulis"
        hiasan={<BukuPena className="hidden h-24 w-32 shrink-0 text-kayu sm:block" />}
      >
        <p>Tulis resensi Legenda Asal Usul Bojonegoro dengan pendapatmu sendiri.</p>
        <div className="mt-5">
          <TombolBacaUlang />
        </div>
      </PageHero>

      <div className="mx-auto max-w-3xl space-y-14 px-4 pt-10">
        <Bagian judul="Yang akan kalian isi">
          <p>Form resensi mengikuti lembar penilaian di Subbab E. Setiap kolom punya kalimat pemandu.</p>
          <ol className="grid gap-2 sm:grid-cols-2">
            {kolom.map((k, i) => (
              <li key={k.nama} className="rounded-2xl border-2 border-kayu bg-white p-4">
                <span className="text-sm font-bold text-aksen">Kolom {i + 1}</span>
                <span className="block font-extrabold">{k.nama}</span>
                {k.pemandu ? <span className="mt-1 block text-[15px] italic text-redup">{k.pemandu}</span> : null}
              </li>
            ))}
          </ol>
        </Bagian>

        <Bagian judul="Checklist sebelum mengirim">
          <p>Baca ulang tulisanmu. Nyalakan semua api sebelum menekan Kirim.</p>
          <ChecklistApi />
        </Bagian>

        <Bagian judul="Form resensi">
          <FormLatihan url={formResensi} judul="Form Resensi" tinggi={1400} />
          <Kotak warna="sungai" judul="Setelah mengirim">
            <p>
              Guru membaca resensimu lewat Google Sheets, lalu memberi komentar di kelas. Tidak ada skor otomatis untuk
              resensi.
            </p>
          </Kotak>
        </Bagian>
      </div>
    </>
  );
}

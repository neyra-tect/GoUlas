import type { Metadata } from "next";
import { FormLatihan } from "@/components/form-latihan";
import { ChecklistApi } from "@/components/interaktif/checklist-api";
import { TombolBacaUlang } from "@/components/legenda";
import { Reveal } from "@/components/reveal";
import { Bagian, Kotak, PageHero, PanelIsi } from "@/components/ui";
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
      <PageHero warna="api" label="Akhir perjalanan" judul="Ruang Menulis">
        <p>Tulis resensi Legenda Asal Usul Bojonegoro dengan pendapatmu sendiri.</p>
        <div className="mt-6">
          <TombolBacaUlang />
        </div>
      </PageHero>

      <div className="px-3 sm:px-5">
        <PanelIsi>
          <div className="space-y-20">
            <Bagian judul="Yang akan kalian isi">
              <p>Form resensi mengikuti lembar penilaian di Subbab E. Setiap kolom punya kalimat pemandu.</p>
              <ol className="grid gap-3 sm:grid-cols-2">
                {kolom.map((k, i) => (
                  <li key={k.nama}>
                    <Reveal jeda={(i % 2) * 0.05} className="h-full">
                      <div className="kaca-tipis h-full rounded-2xl p-5">
                        <span className="label-kecil text-api">Kolom {i + 1}</span>
                        <span className="mt-1 block font-serif text-xl">{k.nama}</span>
                        {k.pemandu ? <span className="mt-1 block text-[15px] italic text-redup">{k.pemandu}</span> : null}
                      </div>
                    </Reveal>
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
                  Guru membaca resensimu lewat Google Sheets, lalu memberi komentar di kelas. Tidak ada skor otomatis
                  untuk resensi.
                </p>
              </Kotak>
            </Bagian>
          </div>
        </PanelIsi>
      </div>
    </>
  );
}

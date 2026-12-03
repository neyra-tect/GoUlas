import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TujuanTab } from "@/components/tujuan-tab";
import { Bagian, Kotak, PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Tujuan Pembelajaran" };

export default function Tujuan() {
  return (
    <>
      <PageHero warna="api" label="Kurikulum Merdeka · Fase D" judul="Tujuan Pembelajaran">
        <p>Apa yang akan kalian kuasai setelah menyusuri kelima perhentian.</p>
      </PageHero>

      <div className="mx-auto max-w-3xl space-y-14 px-4 pt-10">
        <Bagian judul="Capaian Pembelajaran">
          <Kotak warna="lampu" judul="Elemen Menulis (CP 4.4 Fase D)">
            <p>
              Menulis gagasan, pandangan, arahan, pesan, pengalaman, dan/atau imajinasi dalam berbagai tipe teks secara
              logis, kritis, kreatif, menarik, dan/atau indah; menulis ungkapan kepedulian dan/atau pendapat pro/kontra
              dalam berbagai tipe teks berbentuk teks multimodal; dan menggunakan kosakata baru yang memiliki makna
              denotatif, konotatif, dan kiasan untuk menulis.
            </p>
          </Kotak>
          <p>
            GoUlas menekankan dua bagian: menulis gagasan atau pandangan secara logis dan kritis, serta menggunakan
            kosakata denotatif, konotatif, dan kiasan.
          </p>
        </Bagian>

        <Bagian judul="Tujuan tiap subbab">
          <p>Ketuk huruf di daun jati untuk membuka tujuan subbab itu.</p>
          <TujuanTab />
        </Bagian>

        <Link
          href="/materi"
          className="stiker inline-flex min-h-13 items-center gap-2 rounded-full bg-api px-7 text-lg font-extrabold"
        >
          Buka Peta Materi
          <ArrowRight className="size-5" aria-hidden="true" />
        </Link>
      </div>
    </>
  );
}

import type { Metadata } from "next";
import { Panggung } from "@/components/panggung";
import { TujuanTab } from "@/components/tujuan-tab";
import { Kotak, PageHero } from "@/components/ui";
import { bab } from "@/lib/layar";

export const metadata: Metadata = { title: "Tujuan Pembelajaran" };

export default function Tujuan() {
  return (
    <Panggung
      pembuka={
        <PageHero warna="api" label="Kurikulum Merdeka · Fase D" judul="Tujuan Pembelajaran">
          <p>Apa yang akan kalian kuasai setelah menyusuri kelima perhentian.</p>
        </PageHero>
      }
      bab={[
        bab(
          "capaian",
          "Capaian",
          "Capaian Pembelajaran",
          <>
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
          </>,
        ),
        bab(
          "tujuan-subbab",
          "Tujuan tiap subbab",
          "Tujuan tiap subbab",
          <>
            <p>Ketuk huruf lentera untuk membuka tujuan subbab itu.</p>
            <TujuanTab />
          </>,
        ),
      ]}
      sebelum={{ href: "/petunjuk", label: "Petunjuk" }}
      sesudah={{ href: "/materi", label: "Peta Materi" }}
    />
  );
}

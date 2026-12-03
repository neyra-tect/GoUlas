import type { Metadata } from "next";
import { PetaMateri } from "@/components/peta-materi";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Peta Materi" };

export default function Materi() {
  return (
    <>
      <PageHero warna="sungai" label="Materi" judul="Peta Bengawan Solo">
        <p>
          Susuri sungai dari hulu ke hilir. Setiap perhentian adalah satu subbab. Ketuk perhentian untuk membukanya.
        </p>
      </PageHero>
      <div className="mx-auto max-w-3xl px-4 pt-10">
        <PetaMateri />
      </div>
    </>
  );
}

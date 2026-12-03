import type { Metadata } from "next";
import { DaftarPerhentian, PetaHero } from "@/components/peta-materi";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = { title: "Peta Materi" };

export default function Materi() {
  return (
    <>
      <PetaHero />
      <section aria-labelledby="judul-perhentian" className="mx-auto max-w-6xl px-3 sm:px-5">
        <Reveal>
          <h2 id="judul-perhentian" className="px-2 font-serif text-[clamp(1.8rem,4vw,2.6rem)] font-medium">
            Lima perhentian
          </h2>
          <p className="mt-2 px-2 text-redup">Singgahi berurutan dari A sampai E, lalu tulis resensimu di Ruang Menulis.</p>
        </Reveal>
        <div className="mt-6">
          <DaftarPerhentian />
        </div>
      </section>
    </>
  );
}

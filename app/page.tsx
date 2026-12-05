import Link from "next/link";
import { ArrowRight, Map as IkonPeta } from "lucide-react";
import { ApiBeranda } from "@/components/api-beranda";

export default function Beranda() {
  return (
    <>
      <section data-dunia className="relative flex h-full flex-col overflow-y-auto">
        <div aria-hidden="true" className="selubung-hero pointer-events-none absolute inset-0" />
        <div className="relative mx-auto mt-auto w-full max-w-6xl px-5 pb-10 pt-28 sm:pb-16">
          <div data-teks className="papan-hero max-w-2xl">
            <p className="label-kecil flex items-center gap-3 text-emas">
              <span className="h-px w-10 bg-emas" />
              Mengulas Legenda Bojonegoro
            </p>
            <h1
              className="mt-4 font-serif text-[clamp(3.5rem,min(15vw,17svh),9rem)] font-medium leading-[0.9] tracking-tight"
              translate="no"
            >
              Go<span className="teks-api italic">Ulas</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-krem sm:text-xl">
              Belajar mengulas karya fiksi bersama Legenda Asal Usul Bojonegoro. Baca legendanya, temukan unsurnya, nilai
              ceritanya, lalu tulis resensimu sendiri.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/petunjuk" className="tombol tombol-api min-h-14 px-7 text-lg">
                Mulai Belajar
                <ArrowRight className="size-5" aria-hidden="true" />
              </Link>
              <Link href="/materi" className="tombol tombol-kaca min-h-14 px-6 text-lg">
                <IkonPeta className="size-5" aria-hidden="true" />
                Peta Materi
              </Link>
            </div>
            <div className="mt-8">
              <ApiBeranda />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import { Map as IkonPeta } from "lucide-react";
import { Suspense } from "react";
import { ApiBeranda } from "@/components/api-beranda";
import { TombolMulai } from "@/components/tombol-mulai";

export default function Beranda() {
  return (
    <>
      <section data-dunia className="relative flex h-full flex-col overflow-y-auto">
        <div aria-hidden="true" className="selubung-hero pointer-events-none absolute inset-0" />
        <div className="relative mx-auto mt-auto w-full max-w-6xl px-5 pb-4 pt-24 sm:pb-16 sm:pt-28">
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
            <p className="mt-4 max-w-xl text-lg text-krem sm:mt-6 sm:text-xl">
              Belajar mengulas karya fiksi bersama Legenda Asal Usul Bojonegoro. Baca legendanya, temukan unsurnya, nilai
              ceritanya, lalu tulis resensimu sendiri.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
              <Suspense
                fallback={
                  <Link href="/masuk" className="tombol tombol-api min-h-12 px-5 text-base sm:min-h-14 sm:px-7 sm:text-lg">
                    Mulai Belajar
                  </Link>
                }
              >
                <TombolMulai />
              </Suspense>
              <Link href="/materi" className="tombol tombol-kaca min-h-12 px-5 text-base sm:min-h-14 sm:px-6 sm:text-lg">
                <IkonPeta className="size-5" aria-hidden="true" />
                Peta Materi
              </Link>
            </div>
            <div className="mt-5 sm:mt-8">
              <ApiBeranda />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import { PanelNilai } from "@/components/panel-nilai";

export const metadata: Metadata = { title: "Nilai Saya" };

export default function NilaiPage() {
  return (
    <section
      data-dunia
      className="relative mx-auto flex h-full max-w-[calc(72rem+1.5rem)] flex-col px-3 pb-3 pt-[5.25rem] sm:max-w-[calc(72rem+2.5rem)] sm:px-5 sm:pb-4 sm:pt-[5.75rem]"
    >
      <div className="kaca flex min-h-0 flex-1 flex-col overflow-hidden rounded-[2rem]">
        <div className="border-b border-kabut/10 px-5 py-4 sm:px-10 sm:py-6">
          <p className="label-kecil flex items-center gap-3 text-emas">
            <span className="h-px w-10 bg-emas" />
            Rekap Hasil Belajar
          </p>
          <h1 className="mt-2 font-serif text-[clamp(1.6rem,3.5vw,2.4rem)] font-medium leading-tight tracking-tight">
            Progres & Nilai Saya
          </h1>
        </div>
        <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-5 [scrollbar-gutter:stable] sm:px-10 sm:py-8">
          <Suspense fallback={<p className="text-redup">Memuat rekap nilai…</p>}>
            <PanelNilai />
          </Suspense>
        </div>
      </div>
    </section>
  );
}

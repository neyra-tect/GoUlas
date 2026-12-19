import type { Metadata } from "next";
import { Suspense } from "react";
import { GuruDasbor } from "@/components/guru-dasbor";

export const metadata: Metadata = { title: "Dasbor Pengajar" };

export default function GuruPage() {
  return (
    <section
      data-dunia
      className="relative mx-auto flex h-full max-w-[calc(72rem+1.5rem)] flex-col px-3 pb-3 pt-[5.25rem] sm:max-w-[calc(72rem+2.5rem)] sm:px-5 sm:pb-4 sm:pt-[5.75rem]"
    >
      <div className="kaca flex min-h-0 flex-1 flex-col overflow-hidden rounded-[2rem]">
        <div className="border-b border-kabut/10 px-5 py-4 sm:px-10 sm:py-6">
          <p className="label-kecil flex items-center gap-3 text-sungai">
            <span className="h-px w-10 bg-sungai" />
            Portal Pengajar
          </p>
          <h1 className="mt-2 font-serif text-[clamp(1.6rem,3.5vw,2.4rem)] font-medium leading-tight tracking-tight">
            Dasbor Rekap & Penilaian Pengajar
          </h1>
        </div>
        <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-5 [scrollbar-gutter:stable] sm:px-10 sm:py-8">
          <Suspense fallback={<p className="text-redup">Memuat daftar siswa…</p>}>
            <GuruDasbor />
          </Suspense>
        </div>
      </div>
    </section>
  );
}

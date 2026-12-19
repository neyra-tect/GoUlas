import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { FormMasukGuru } from "@/components/form-masuk-guru";

export const metadata: Metadata = { title: "Masuk Dasbor Pengajar" };

export default function GuruMasukPage() {
  return (
    <section
      data-dunia
      className="relative mx-auto flex h-full max-w-[calc(72rem+1.5rem)] flex-col justify-center px-3 pb-4 pt-[5.25rem] sm:max-w-[calc(72rem+2.5rem)] sm:px-5 sm:pt-[5.75rem]"
    >
      <div className="kaca mx-auto w-full max-w-xl overflow-y-auto rounded-[2rem] p-6 sm:p-10">
        <p className="label-kecil flex items-center gap-3 text-sungai">
          <span className="h-px w-10 bg-sungai" />
          Portal Pengajar
        </p>
        <h1 className="mt-3 font-serif text-[clamp(1.85rem,4vw,2.75rem)] font-medium leading-tight tracking-tight">
          Masuk Dasbor Pengajar
        </h1>
        <p className="mt-2 text-redup">
          Kelola rekap nilai kuis, periksa jawaban Tantangan Berpikir Kritis, nilai resensi siswa dengan rubrik, dan
          unduh rekap CSV.
        </p>
        <div className="mt-6">
          <FormMasukGuru />
        </div>
        <div className="mt-6 border-t border-kabut/10 pt-4">
          <Link href="/" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-redup hover:text-krem">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </section>
  );
}

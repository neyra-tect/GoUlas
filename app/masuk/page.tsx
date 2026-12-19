import type { Metadata } from "next";
import { Suspense } from "react";
import { FormMasuk } from "@/components/form-masuk";

export const metadata: Metadata = { title: "Masuk Akun Siswa" };

export default function Masuk() {
  return (
    <section
      data-dunia
      className="relative mx-auto flex h-full max-w-[calc(72rem+1.5rem)] flex-col justify-center px-3 pb-4 pt-[5.25rem] sm:max-w-[calc(72rem+2.5rem)] sm:px-5 sm:pt-[5.75rem]"
    >
      <div className="kaca mx-auto w-full max-w-xl overflow-y-auto rounded-[2rem] p-6 sm:p-10">
        <p className="label-kecil flex items-center gap-3 text-emas">
          <span className="h-px w-10 bg-emas" />
          Akun Belajar
        </p>
        <h1 className="mt-3 font-serif text-[clamp(1.85rem,4vw,2.75rem)] font-medium leading-tight tracking-tight">
          Masuk ke GoUlas
        </h1>
        <p className="mt-2 text-redup">
          Identitasmu dipakai untuk menyimpan skor kuis, jawaban tantangan, dan resensi langsung ke sistem.
        </p>
        <div className="mt-6">
          <Suspense fallback={<p className="text-redup">Menyiapkan formulir masuk…</p>}>
            <FormMasuk />
          </Suspense>
        </div>
      </div>
    </section>
  );
}

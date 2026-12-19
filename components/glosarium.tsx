"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { BookA, X } from "lucide-react";
import { useId, useLayoutEffect, useState } from "react";
import { glosarium } from "@/lib/glosarium";
import { cn } from "@/lib/cn";

/*
 * Glosarium dibuka dari header, jadi siswa bisa mencari istilah di layar mana pun tanpa kehilangan posisi bacanya.
 * Panelnya memakai lembar kertas yang sama dengan Baca Ulang Legenda.
 */
export function TombolGlosarium({ className }: { className?: string }) {
  const [buka, setBuka] = useState(false);
  const [cari, setCari] = useState("");
  const idCari = useId();
  useLayoutEffect(() => () => setBuka(false), []);

  const kata = cari.trim().toLowerCase();
  const hasil = kata
    ? glosarium.filter((g) => g.istilah.toLowerCase().includes(kata) || g.arti.toLowerCase().includes(kata))
    : glosarium;

  return (
    <Dialog.Root
      open={buka}
      onOpenChange={(b) => {
        setBuka(b);
        if (!b) setCari("");
      }}
    >
      <Dialog.Trigger
        title="Glosarium"
        className={cn(
          "inline-flex size-11 items-center justify-center rounded-full text-krem transition-colors hover:bg-kabut/8",
          className,
        )}
      >
        <BookA className="size-5 text-emas" aria-hidden="true" />
        <span className="sr-only">Glosarium</span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-malam/80" />
        <Dialog.Content className="kertas fixed inset-y-2 right-2 z-50 flex w-[calc(100%-1rem)] max-w-xl flex-col overflow-hidden focus:outline-none">
          <div className="border-b border-tinta/10 px-6 pb-4 pt-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <Dialog.Title className="font-serif text-2xl font-medium">Glosarium</Dialog.Title>
                <Dialog.Description className="text-sm text-tinta/70">
                  Arti kata-kata penting dalam materi GoUlas, urut abjad.
                </Dialog.Description>
              </div>
              <Dialog.Close
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-tinta/15 hover:bg-tinta/5"
                aria-label="Tutup glosarium"
              >
                <X className="size-5" aria-hidden="true" />
              </Dialog.Close>
            </div>
            <label htmlFor={idCari} className="mt-4 block text-sm font-bold">
              Cari istilah
            </label>
            <input
              id={idCari}
              type="search"
              value={cari}
              onChange={(e) => setCari(e.target.value)}
              placeholder="misalnya kohesi atau amanat"
              autoComplete="off"
              className="mt-1.5 block min-h-11 w-full rounded-xl border border-tinta/20 bg-white/60 px-4 text-tinta placeholder:text-tinta/65 focus-visible:outline-[#a8470f]"
            />
          </div>
          <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-5">
            <p className="sr-only" aria-live="polite">
              {kata ? `${hasil.length} istilah ditemukan` : ""}
            </p>
            {hasil.length > 0 ? (
              <dl className="divide-y divide-tinta/10">
                {hasil.map((g) => (
                  <div key={g.istilah} className="py-3 first:pt-0">
                    <dt className="font-serif text-lg font-semibold text-[#a8470f]">{g.istilah}</dt>
                    <dd className="mt-0.5 leading-relaxed">{g.arti}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="text-tinta/80">
                Tidak ada istilah yang cocok dengan “{cari.trim()}”. Coba kata lain, atau baca ulang bagian Penjelasan di
                subbab yang sedang kalian pelajari.
              </p>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

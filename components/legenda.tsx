"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { BookOpen, X } from "lucide-react";
import { useLayoutEffect, useState } from "react";
import { judulLegenda, paragrafLegenda, sumberLegenda } from "@/lib/legenda";

function IsiLegenda() {
  return (
    <>
      {paragrafLegenda.map((p, i) => (
        <p key={i} className={i === 0 ? "first-letter:float-left first-letter:mr-2 first-letter:font-serif first-letter:text-6xl first-letter:leading-[0.9] first-letter:text-[#a8470f]" : undefined}>
          {p}
        </p>
      ))}
    </>
  );
}

export function TombolBacaUlang() {
  const [buka, setBuka] = useState(false);
  useLayoutEffect(() => () => setBuka(false), []);

  return (
    <Dialog.Root open={buka} onOpenChange={setBuka}>
      <Dialog.Trigger className="tombol tombol-kaca">
        <BookOpen className="size-5" aria-hidden="true" />
        Baca Ulang Legenda
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-malam/80" />
        <Dialog.Content className="kertas fixed inset-y-2 right-2 z-50 flex w-[calc(100%-1rem)] max-w-xl flex-col overflow-hidden focus:outline-none">
          <div className="flex items-start justify-between gap-4 border-b border-tinta/10 px-6 py-5">
            <div>
              <Dialog.Title className="font-serif text-2xl font-medium">{judulLegenda}</Dialog.Title>
              <Dialog.Description className="text-sm text-tinta/65">{sumberLegenda}</Dialog.Description>
            </div>
            <Dialog.Close
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-tinta/15 hover:bg-tinta/5"
              aria-label="Tutup legenda"
            >
              <X className="size-5" aria-hidden="true" />
            </Dialog.Close>
          </div>
          <div className="flex-1 space-y-5 overflow-y-auto overscroll-contain px-6 py-6 font-serif text-[1.1rem] leading-[1.85]">
            <IsiLegenda />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { motion, useScroll } from "motion/react";
import { BookOpen, X } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";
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

/* Selendang sutra ungu Dewi Setyowati memanjang mengikuti seberapa jauh legenda dibaca. */
function Selendang({ progres }: { progres: ReturnType<typeof useScroll>["scrollYProgress"] }) {
  return (
    <div className="sticky top-[9rem] z-10 -mx-6 border-b border-tinta/10 bg-kertas/95 px-6 py-2.5 sm:top-[9.5rem] sm:-mx-12 sm:px-12">
      <div className="flex items-center gap-3">
        <span className="label-kecil shrink-0 text-tinta/75">Selendang baca</span>
        <div className="relative h-3 flex-1 overflow-hidden rounded-full bg-tinta/10">
          <motion.div
            className="absolute inset-0 origin-left rounded-full bg-gradient-to-r from-[#6b3fa0] via-[#9b5de5] to-[#c77dff]"
            style={{ scaleX: progres }}
          />
        </div>
      </div>
    </div>
  );
}

export function LegendaBaca() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.7"] });

  return (
    <article ref={ref} aria-labelledby="judul-legenda" className="kertas px-6 pb-10 sm:px-12">
      <Selendang progres={scrollYProgress} />
      <p className="label-kecil pt-8 text-[#a8470f]">Cerita rakyat Bojonegoro</p>
      <h3 id="judul-legenda" className="mt-2 font-serif text-3xl font-medium sm:text-4xl">
        {judulLegenda}
      </h3>
      <p className="mt-2 text-sm text-tinta/65">({sumberLegenda})</p>
      <div className="mt-6 max-w-[66ch] space-y-5 font-serif text-[1.15rem] leading-[1.85]">
        <IsiLegenda />
      </div>
    </article>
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

"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { motion, useScroll } from "motion/react";
import { BookOpen, X } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";
import { Mahkota } from "./doodles";
import { judulLegenda, paragrafLegenda, sumberLegenda } from "@/lib/legenda";

function IsiLegenda() {
  return (
    <>
      {paragrafLegenda.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </>
  );
}

/* Selendang sutra ungu Dewi Setyowati memanjang mengikuti seberapa jauh legenda dibaca. */
function Selendang({ progres }: { progres: ReturnType<typeof useScroll>["scrollYProgress"] }) {
  return (
    <div className="sticky top-16 z-10 -mx-5 border-b-2 border-kayu bg-white/95 px-5 py-2 sm:-mx-8 sm:px-8">
      <div className="flex items-center gap-3">
        <span className="shrink-0 text-xs font-bold uppercase tracking-wider text-redup">Selendang baca</span>
        <div className="relative h-4 flex-1 overflow-hidden rounded-full bg-pasir-tua">
          <motion.div className="absolute inset-0 origin-left" style={{ scaleX: progres }}>
            <svg viewBox="0 0 200 16" preserveAspectRatio="none" className="size-full" aria-hidden="true">
              <path d="M0 4Q25 0 50 5T100 5T150 5T200 4V12Q175 16 150 11T100 11T50 11T0 12Z" className="fill-ungu" />
            </svg>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export function LegendaBaca() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.7"] });

  return (
    <article ref={ref} aria-labelledby="judul-legenda" className="panel-baca px-5 pb-8 sm:px-8">
      <Selendang progres={scrollYProgress} />
      <div className="flex items-center gap-3 pt-6">
        <Mahkota className="h-8 w-10 text-aksen" />
        <h3 id="judul-legenda" className="text-2xl font-extrabold">
          {judulLegenda}
        </h3>
      </div>
      <p className="mt-1 text-sm text-redup">({sumberLegenda})</p>
      <div className="mt-5 max-w-[68ch] space-y-4 text-[17px] leading-[1.8]">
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
      <Dialog.Trigger className="stiker inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 font-bold text-kayu">
        <BookOpen className="size-5" aria-hidden="true" />
        Baca Ulang Legenda
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-kayu/50" />
        <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-full max-w-xl flex-col border-l-2 border-kayu bg-white focus:outline-none">
          <div className="flex items-start justify-between gap-4 border-b-2 border-kayu bg-pasir px-5 py-4">
            <div>
              <Dialog.Title className="text-xl font-extrabold">{judulLegenda}</Dialog.Title>
              <Dialog.Description className="text-sm text-redup">{sumberLegenda}</Dialog.Description>
            </div>
            <Dialog.Close
              className="stiker inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-white"
              aria-label="Tutup legenda"
            >
              <X className="size-5" aria-hidden="true" />
            </Dialog.Close>
          </div>
          <div className="flex-1 space-y-4 overflow-y-auto overscroll-contain px-5 py-6 text-[17px] leading-[1.8]">
            <IsiLegenda />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

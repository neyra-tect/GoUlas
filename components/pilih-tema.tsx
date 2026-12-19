"use client";

import { Check, Clock, Moon, Sun, Sunset } from "lucide-react";
import { useId } from "react";
import { usePopover } from "@/lib/pakai-popover";
import { temaJam, useTema, type Tema } from "@/lib/tema";
import { cn } from "@/lib/cn";

const namaTema: Record<Tema, string> = { siang: "Siang", sore: "Sore", malam: "Malam" };

/* Pemilih tema di header. Bawaannya mengikuti jam perangkat; pilihan siswa disimpan di perangkat ini. */
export function PilihTema({ className }: { className?: string }) {
  const { pilihan, tema, siap, atur } = useTema();
  const { buka, setBuka, wadah } = usePopover();
  const idPanel = useId();

  const pilih = (p: Tema | null) => {
    atur(p);
    setBuka(false);
  };

  const opsi: { nilai: Tema | null; label: string; Ikon: typeof Sun; ket?: string }[] = [
    { nilai: "siang", label: "Siang", Ikon: Sun },
    { nilai: "sore", label: "Sore", Ikon: Sunset },
    { nilai: "malam", label: "Malam", Ikon: Moon },
    /* Jam dibaca hanya saat panel terbuka, yaitu setelah siswa menekan tombol, bukan saat halaman dirender. */
    { nilai: null, label: "Ikuti jam", Ikon: Clock, ket: buka ? `Sekarang ${namaTema[temaJam()].toLowerCase()}` : "" },
  ];

  return (
    <div ref={wadah} className={cn("relative", className)}>
      <button
        type="button"
        aria-expanded={buka}
        aria-controls={idPanel}
        title="Ganti tema"
        onClick={() => setBuka((b) => !b)}
        className="inline-flex size-11 items-center justify-center rounded-full text-krem transition-colors hover:bg-kabut/8"
      >
        <span className="sr-only">{siap ? `Tema tampilan: ${namaTema[tema]}. Ganti tema` : "Ganti tema"}</span>
        {/* Ikon dipilih oleh CSS dari atribut data-tema, jadi sudah benar sejak halaman pertama digambar. */}
        <Sun className="hidden size-5 text-emas [[data-tema=siang]_&]:block" aria-hidden="true" />
        <Sunset className="hidden size-5 text-api [[data-tema=sore]_&]:block" aria-hidden="true" />
        <Moon className="hidden size-5 text-emas [[data-tema=malam]_&]:block" aria-hidden="true" />
      </button>

      {buka ? (
        <div
          id={idPanel}
          role="group"
          aria-label="Pilih tema"
          className="kaca-pekat absolute right-0 bg-(--pekat-pekat) top-full z-50 mt-4 w-56 rounded-3xl p-1.5"
        >
          {opsi.map(({ nilai, label, Ikon: I, ket }) => {
            const dipilih = pilihan === nilai;
            return (
              <button
                key={label}
                type="button"
                aria-pressed={dipilih}
                onClick={() => pilih(nilai)}
                className={cn(
                  "flex min-h-11 w-full items-center gap-3 rounded-2xl px-3 text-left text-sm font-semibold transition-colors",
                  dipilih ? "bg-kabut/10 text-krem" : "text-redup hover:bg-kabut/6 hover:text-krem",
                )}
              >
                <I className="size-4 shrink-0" aria-hidden="true" />
                <span className="flex-1">
                  {label}
                  {ket ? <span className="block text-xs font-medium text-redup">{ket}</span> : null}
                </span>
                {dipilih ? <Check className="size-4 shrink-0 text-api" aria-hidden="true" /> : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

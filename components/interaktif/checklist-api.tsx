"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import { ApiKayangan } from "../doodles";
import { useGoUlas, useSudahTerbaca } from "@/lib/store";
import { checklistRevisi } from "@/lib/subbab";
import { cn } from "@/lib/cn";

/* Setiap butir yang dicentang menyalakan satu nyala api kecil. Centang disimpan di peramban. */
export function ChecklistApi() {
  const terbaca = useSudahTerbaca();
  const tersimpan = useGoUlas((s) => s.checklist);
  const centang = useGoUlas((s) => s.centang);
  const isi = terbaca ? tersimpan : checklistRevisi.map(() => false);
  const jumlah = isi.filter(Boolean).length;
  const penuh = jumlah === checklistRevisi.length;

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border-2 border-kayu bg-kayu px-4 pb-3 pt-4 text-white">
        <div className="flex h-16 items-end justify-center gap-1 sm:gap-3" aria-hidden="true">
          {isi.map((nyala, i) => (
            <div key={i} className="flex h-full w-8 items-end justify-center sm:w-10">
              <AnimatePresence>
                {nyala ? (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 14 }}
                    style={{ originY: 1 }}
                  >
                    <ApiKayangan className="h-14 w-10" bara={penuh} />
                  </motion.div>
                ) : (
                  <span className="mb-1 block h-2 w-6 rounded-full bg-white/25" />
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
        <p className="mt-3 text-center font-semibold" aria-live="polite">
          {penuh
            ? "Api Kayangan Api menyala penuh. Resensimu siap dikirim."
            : `${jumlah} dari ${checklistRevisi.length} nyala menyala`}
        </p>
      </div>

      <ul className="space-y-2">
        {checklistRevisi.map((butir, i) => (
          <li key={butir}>
            <label
              className={cn(
                "flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border-2 border-kayu bg-white px-4 py-2 has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-sungai",
                isi[i] && "bg-api-muda",
              )}
            >
              <input type="checkbox" className="peer sr-only" checked={isi[i]} onChange={() => centang(i)} />
              <span
                aria-hidden="true"
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-lg border-2 border-kayu",
                  isi[i] ? "bg-api" : "bg-white",
                )}
              >
                {isi[i] ? <Check className="size-5" /> : null}
              </span>
              <span>{butir}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}

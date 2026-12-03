"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import { LogoApi } from "../doodles";
import { useGoUlas, useSudahTerbaca } from "@/lib/store";
import { checklistRevisi } from "@/lib/subbab";
import { cn } from "@/lib/cn";

/* Setiap butir yang dicentang menyalakan satu nyala api. Centang disimpan di peramban. */
export function ChecklistApi() {
  const terbaca = useSudahTerbaca();
  const tersimpan = useGoUlas((s) => s.checklist);
  const centang = useGoUlas((s) => s.centang);
  const isi = terbaca ? tersimpan : checklistRevisi.map(() => false);
  const jumlah = isi.filter(Boolean).length;
  const penuh = jumlah === checklistRevisi.length;

  return (
    <div className="space-y-4">
      <div
        className={cn(
          "relative overflow-hidden rounded-3xl border px-4 pb-4 pt-6 transition-colors duration-700",
          penuh ? "border-api/50 bg-api/10" : "border-white/12 bg-black/25",
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-[radial-gradient(60%_100%_at_50%_100%,rgb(255_120_50/0.35),transparent)] transition-opacity duration-700"
          style={{ opacity: jumlah / checklistRevisi.length }}
        />
        <div className="relative flex h-20 items-end justify-center gap-2 sm:gap-4" aria-hidden="true">
          {isi.map((nyala, i) => (
            <div key={i} className="flex h-full w-9 items-end justify-center sm:w-11">
              <AnimatePresence mode="wait" initial={false}>
                {nyala ? (
                  <motion.div
                    key="nyala"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 320, damping: 14 }}
                    style={{ originY: 1 }}
                  >
                    <LogoApi className="animate-melayang h-16 w-12 drop-shadow-[0_0_16px_rgb(255_138_61/0.9)]" />
                  </motion.div>
                ) : (
                  <motion.div key="padam" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <LogoApi redup className="h-10 w-8" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
        <p className="relative mt-3 text-center font-semibold" aria-live="polite">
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
                "flex min-h-13 cursor-pointer items-center gap-3 rounded-2xl border px-4 py-2.5 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-emas",
                isi[i] ? "border-api/40 bg-api/10" : "border-white/12 bg-white/4 hover:border-white/25",
              )}
            >
              <input type="checkbox" className="peer sr-only" checked={isi[i]} onChange={() => centang(i)} />
              <span
                aria-hidden="true"
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-lg border transition-colors",
                  isi[i] ? "border-api bg-api text-malam" : "border-white/25",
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

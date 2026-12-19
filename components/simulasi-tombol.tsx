"use client";

import { AnimatePresence, motion } from "motion/react";
import { Award, BookA, BookOpen, Pause } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/cn";

const tombol = [
  {
    id: "baca",
    ikon: BookOpen,
    label: "Baca Ulang Legenda",
    hasil: "Panel legenda terbuka dari samping. Kalian bisa membaca ulang tanpa meninggalkan subbab. Tutup dengan tombol X atau Esc.",
  },
  {
    id: "glosarium",
    ikon: BookA,
    label: "Glosarium",
    hasil: "Daftar arti istilah penting terbuka dari samping. Ketik kata yang dicari, misalnya kohesi. Tombolnya ada di bagian atas setiap halaman.",
  },
  {
    id: "nilai",
    ikon: Award,
    label: "Kuis & Lentera Otomatis",
    hasil: "Setelah mengirim latihan pilihan ganda di akhir subbab, skor dan pembahasan langsung muncul dan lentera di sungai menyala otomatis.",
  },
  {
    id: "jeda",
    ikon: Pause,
    label: "Jeda Animasi",
    hasil: "Semua gerak berhenti. Gunakan saat membaca lama atau saat gerak terasa mengganggu.",
  },
] as const;

export function SimulasiTombol() {
  const [pilih, setPilih] = useState<string | null>(null);
  const aktif = tombol.find((t) => t.id === pilih);

  return (
    <div className="rounded-3xl border border-sungai/30 bg-sungai/8 p-6">
      <p className="font-bold">Coba tekan tombol di bawah. Ini hanya latihan, tidak mengubah apa pun.</p>
      <div className="mt-4 flex flex-wrap gap-3">
        {tombol.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={pilih === t.id}
            onClick={() => setPilih(t.id)}
            className={cn("tombol", pilih === t.id ? "tombol-api" : "tombol-kaca")}
          >
            <t.ikon className="size-5" aria-hidden="true" />
            {t.label}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="mt-4 min-h-20">
        <AnimatePresence mode="wait">
          {aktif ? (
            <motion.p
              key={aktif.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="rounded-2xl border border-kabut/12 bg-malam/50 px-4 py-3"
            >
              <strong>{aktif.label}:</strong> {aktif.hasil}
            </motion.p>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}

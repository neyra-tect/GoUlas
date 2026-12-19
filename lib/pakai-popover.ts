"use client";

import { useEffect, useRef, useState } from "react";

/* Panel kecil di header: tertutup saat menekan di luar atau Escape. Escape mengembalikan fokus ke tombol pembuka. */
export function usePopover() {
  const [buka, setBuka] = useState(false);
  const wadah = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!buka) return;
    const luar = (e: PointerEvent) => {
      if (!wadah.current?.contains(e.target as Node)) setBuka(false);
    };
    const tekan = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setBuka(false);
      wadah.current?.querySelector("button")?.focus();
    };
    document.addEventListener("pointerdown", luar);
    document.addEventListener("keydown", tekan);
    return () => {
      document.removeEventListener("pointerdown", luar);
      document.removeEventListener("keydown", tekan);
    };
  }, [buka]);

  return { buka, setBuka, wadah };
}

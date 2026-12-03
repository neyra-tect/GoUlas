"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

/* Navigasi lompat antarbagian. Bagian yang sedang dibaca disorot, sehingga siswa tahu posisinya. */
export function NavBagian({ bagian }: { bagian: readonly (readonly [string, string])[] }) {
  const [aktif, setAktif] = useState(bagian[0][0]);

  useEffect(() => {
    const amati = new IntersectionObserver(
      (entri) => {
        const terlihat = entri.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (terlihat[0]) setAktif(terlihat[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    bagian.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) amati.observe(el);
    });
    return () => amati.disconnect();
  }, [bagian]);

  useEffect(() => {
    document.getElementById(`nav-${aktif}`)?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [aktif]);

  return (
    <nav aria-label="Bagian di halaman ini" className="sticky top-[5.5rem] z-20 mx-auto max-w-4xl px-1 sm:top-24">
      <ul className="kaca-pekat flex gap-1 overflow-x-auto rounded-full p-1.5 [scrollbar-width:none]">
        {bagian.map(([id, label]) => (
          <li key={id} className="shrink-0">
            <a
              id={`nav-${id}`}
              href={`#${id}`}
              aria-current={aktif === id ? "location" : undefined}
              className={cn(
                "relative isolate inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold transition-colors",
                aktif === id ? "text-malam" : "text-redup hover:text-krem",
              )}
            >
              {aktif === id ? (
                <motion.span
                  layoutId="bagian-aktif"
                  className="absolute inset-0 -z-10 rounded-full bg-gradient-to-br from-emas to-api"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              ) : null}
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Pause, Play, X } from "lucide-react";
import { useLayoutEffect, useState } from "react";
import { LogoApi } from "./doodles";
import { PilihTema } from "./pilih-tema";
import { useGoUlas, useSudahTerbaca } from "@/lib/store";
import { cn } from "@/lib/cn";

const menu = [
  { href: "/", label: "Beranda" },
  { href: "/petunjuk", label: "Petunjuk" },
  { href: "/tujuan", label: "Tujuan" },
  { href: "/materi", label: "Materi" },
  { href: "/ruang-menulis", label: "Ruang Menulis" },
  { href: "/profil", label: "Profil" },
] as const;

function aktif(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function TombolJeda({ className }: { className?: string }) {
  const terbaca = useSudahTerbaca();
  const jeda = useGoUlas((s) => s.jedaAnimasi);
  const aturJeda = useGoUlas((s) => s.aturJeda);
  const dijeda = terbaca && jeda;

  return (
    <button
      type="button"
      onClick={() => aturJeda(!jeda)}
      aria-pressed={dijeda}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors",
        dijeda
          ? "border-emas/50 bg-emas/15 text-emas"
          : "border-kabut/12 text-redup hover:border-kabut/25 hover:text-krem",
        className,
      )}
    >
      {dijeda ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
      <span>{dijeda ? "Putar Animasi" : "Jeda Animasi"}</span>
    </button>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [buka, setBuka] = useState(false);

  /* Menu ponsel ditutup saat halaman disembunyikan oleh navigasi. */
  useLayoutEffect(() => () => setBuka(false), []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4">
      <a
        href="#isi"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-emas focus:px-4 focus:py-2 focus:font-bold focus:text-malam"
      >
        Lompat ke isi
      </a>
      <div className="kaca-pekat mx-auto flex h-16 max-w-6xl items-center gap-2 rounded-full pl-4 pr-2 sm:pl-5">
        <Link href="/" className="group flex min-h-11 items-center gap-2.5 rounded-full" onNavigate={() => setBuka(false)}>
          <LogoApi className="h-8 w-6 drop-shadow-[0_0_10px_rgb(255_138_61/0.7)] transition-transform group-hover:-translate-y-0.5" />
          <span className="font-serif text-2xl font-semibold tracking-tight" translate="no">
            GoUlas
          </span>
        </Link>

        <nav aria-label="Menu utama" className="ml-auto hidden lg:block">
          <ul className="flex items-center">
            {menu.map((m) => {
              const sedang = aktif(pathname, m.href);
              return (
                <li key={m.href}>
                  <Link
                    href={m.href}
                    aria-current={sedang ? "page" : undefined}
                    className={cn(
                      "relative isolate inline-flex min-h-11 items-center rounded-full px-3.5 text-[15px] font-semibold transition-colors",
                      sedang ? "text-malam" : "text-redup hover:text-krem",
                    )}
                  >
                    {sedang ? (
                      <motion.span
                        layoutId="menu-aktif"
                        className="absolute inset-0 -z-10 rounded-full bg-gradient-to-br from-emas to-api"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    ) : null}
                    {m.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <PilihTema className="ml-auto lg:ml-2" />
        <TombolJeda className="hidden sm:inline-flex" />

        <button
          type="button"
          className="inline-flex size-12 items-center justify-center rounded-full border border-kabut/12 text-krem lg:hidden"
          aria-expanded={buka}
          aria-controls="menu-ponsel"
          aria-label={buka ? "Tutup menu" : "Buka menu"}
          onClick={() => setBuka((b) => !b)}
        >
          {buka ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {buka ? (
          <motion.nav
            id="menu-ponsel"
            aria-label="Menu utama"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="kaca-pekat mx-auto mt-2 max-w-6xl rounded-3xl p-2 lg:hidden"
          >
            <ul className="grid gap-1">
              {menu.map((m, i) => (
                <motion.li
                  key={m.href}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.03 * i }}
                >
                  <Link
                    href={m.href}
                    onNavigate={() => setBuka(false)}
                    aria-current={aktif(pathname, m.href) ? "page" : undefined}
                    className={cn(
                      "flex min-h-13 items-center rounded-2xl px-4 font-serif text-xl",
                      aktif(pathname, m.href) ? "bg-gradient-to-br from-emas to-api text-malam" : "hover:bg-kabut/6",
                    )}
                  >
                    {m.label}
                  </Link>
                </motion.li>
              ))}
              <li className="px-2 pb-1 pt-2 sm:hidden">
                <TombolJeda />
              </li>
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

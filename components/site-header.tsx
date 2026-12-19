"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { GraduationCap, Menu, Pause, Play, X } from "lucide-react";
import { Suspense, useLayoutEffect, useState } from "react";
import { AkunHeader, AkunMenuPonsel } from "./akun-header";
import { LogoApi } from "./doodles";
import { TombolGlosarium } from "./glosarium";
import { PilihTema } from "./pilih-tema";
import { useGoUlas, useSudahTerbaca } from "@/lib/store";
import { cn } from "@/lib/cn";

const menu = [
  { href: "/", label: "Beranda" },
  { href: "/materi", label: "Materi" },
  { href: "/ruang-menulis", label: "Ruang Menulis" },
  { href: "/petunjuk", label: "Petunjuk" },
  { href: "/tujuan", label: "Tujuan" },
  { href: "/profil", label: "Profil" },
] as const;

function aktif(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function TombolJeda({ className, denganLabel = false }: { className?: string; denganLabel?: boolean }) {
  const terbaca = useSudahTerbaca();
  const jeda = useGoUlas((s) => s.jedaAnimasi);
  const aturJeda = useGoUlas((s) => s.aturJeda);
  const dijeda = terbaca && jeda;
  const label = dijeda ? "Putar Animasi" : "Jeda Animasi";

  return (
    <button
      type="button"
      onClick={() => aturJeda(!jeda)}
      title={denganLabel ? undefined : label}
      className={cn(
        "inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full text-sm font-semibold transition-colors",
        denganLabel && "border border-kabut/12 px-4",
        dijeda ? "bg-emas/15 text-emas" : "text-krem hover:bg-kabut/8",
        className,
      )}
    >
      {dijeda ? <Play className="size-5 shrink-0" aria-hidden="true" /> : <Pause className="size-5 shrink-0" aria-hidden="true" />}
      <span className={denganLabel ? "" : "sr-only"}>{label}</span>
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
      <div className="kaca-pekat mx-auto flex h-16 max-w-6xl items-center rounded-full pl-4 pr-2 sm:pl-5 sm:pr-2.5">
        <Link href="/" className="group flex min-h-11 shrink-0 items-center gap-2 rounded-full" onNavigate={() => setBuka(false)}>
          <LogoApi className="h-8 w-6 drop-shadow-[0_0_10px_rgb(255_138_61/0.7)] transition-transform group-hover:-translate-y-0.5" />
          <span className="font-serif text-xl font-semibold tracking-tight sm:text-2xl" translate="no">
            GoUlas
          </span>
        </Link>

        <nav aria-label="Menu utama" className="ml-4 hidden lg:block xl:ml-8">
          <ul className="flex items-center">
            {menu.map((m) => {
              const sedang = aktif(pathname, m.href);
              return (
                <li key={m.href}>
                  <Link
                    href={m.href}
                    aria-current={sedang ? "page" : undefined}
                    className={cn(
                      "relative inline-flex min-h-11 items-center whitespace-nowrap px-2 text-sm font-semibold transition-colors xl:px-3 xl:text-[15px]",
                      sedang ? "text-krem" : "text-redup hover:text-krem",
                    )}
                  >
                    {sedang ? (
                      <motion.span
                        layoutId="menu-aktif"
                        className="absolute inset-x-2 bottom-1 h-0.5 rounded-full bg-api xl:inset-x-3"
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

        <div className="ml-auto flex items-center">
          <TombolGlosarium />
          <PilihTema />
          <TombolJeda className="hidden sm:inline-flex" />
        </div>
        <div className="ml-2 hidden border-l border-kabut/20 pl-2 sm:block xl:ml-3 xl:pl-3">
          <Suspense fallback={<span className="block h-10 w-24 rounded-full bg-kabut/8" />}>
            <AkunHeader />
          </Suspense>
        </div>

        <button
          type="button"
          className="ml-1 inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 rounded-full px-2.5 text-sm font-semibold text-krem transition-colors hover:bg-kabut/8 sm:ml-2 lg:hidden"
          aria-expanded={buka}
          aria-controls="menu-ponsel"
          aria-label={buka ? "Tutup menu" : "Buka menu"}
          onClick={() => setBuka((b) => !b)}
        >
          {buka ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          <span className="hidden min-[375px]:inline">Menu</span>
        </button>
      </div>

      <AnimatePresence initial={false}>
        {buka ? (
          <motion.div
            id="menu-ponsel"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="kaca-pekat mx-auto mt-2 bg-(--pekat-pekat) max-h-[calc(100dvh-6rem)] max-w-6xl overflow-y-auto overscroll-contain rounded-3xl p-2 lg:hidden"
          >
            <nav aria-label="Menu utama">
              <ul className="grid gap-0.5 sm:grid-cols-2">
                {menu.map((m) => {
                  const sedang = aktif(pathname, m.href);
                  return (
                    <li key={m.href}>
                      <Link
                        href={m.href}
                        onNavigate={() => setBuka(false)}
                        aria-current={sedang ? "page" : undefined}
                        className={cn(
                          "flex min-h-11 items-center rounded-2xl px-3 text-base font-semibold transition-colors",
                          sedang ? "bg-kabut/10 text-krem" : "text-redup hover:bg-kabut/6 hover:text-krem",
                        )}
                      >
                        {m.label}
                        {sedang ? <span className="ml-auto size-2 rounded-full bg-api" aria-hidden="true" /> : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <section aria-labelledby="judul-akun-ponsel" className="mt-2 border-t border-kabut/15 pt-2 sm:hidden">
              <h2 id="judul-akun-ponsel" className="px-3 pb-1.5 text-sm font-semibold text-redup">
                Akun
              </h2>
              <Suspense fallback={null}>
                <AkunMenuPonsel onPilih={() => setBuka(false)} />
              </Suspense>
            </section>
            <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-kabut/15 px-1 pb-1 pt-3">
              <span className="sm:hidden">
                <TombolJeda denganLabel />
              </span>
              <Link
                href="/guru"
                onNavigate={() => setBuka(false)}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-kabut/12 px-4 text-sm font-semibold text-krem hover:bg-kabut/8"
              >
                <GraduationCap className="size-5" aria-hidden="true" />
                Portal Pengajar
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

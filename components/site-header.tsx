"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Pause, Play, X } from "lucide-react";
import { useLayoutEffect, useState } from "react";
import { ApiKayangan } from "./doodles";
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
        "stiker inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-3 text-sm font-bold",
        dijeda && "bg-lampu",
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
    <header className="sticky top-0 z-40 border-b-2 border-kayu bg-pasir/95 backdrop-blur">
      <a
        href="#isi"
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-lampu focus:px-4 focus:py-2 focus:font-bold"
      >
        Lompat ke isi
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
        <Link href="/" className="flex min-h-11 items-center gap-2 rounded-lg" onNavigate={() => setBuka(false)}>
          <ApiKayangan className="h-9 w-7" bara={false} />
          <span className="text-xl font-extrabold tracking-tight" translate="no">
            GoUlas
          </span>
        </Link>

        <nav aria-label="Menu utama" className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-1">
            {menu.map((m) => (
              <li key={m.href}>
                <Link
                  href={m.href}
                  aria-current={aktif(pathname, m.href) ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-11 items-center rounded-full px-3 text-[15px] font-semibold text-redup hover:bg-pasir-tua hover:text-kayu",
                    aktif(pathname, m.href) && "bg-lampu text-kayu hover:bg-lampu",
                  )}
                >
                  {m.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <TombolJeda className="ml-auto hidden sm:inline-flex lg:ml-2" />

        <button
          type="button"
          className="stiker ml-auto inline-flex size-11 items-center justify-center rounded-xl bg-white sm:ml-0 lg:hidden"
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
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="border-t-2 border-kayu bg-pasir lg:hidden"
          >
            <ul className="mx-auto grid max-w-6xl gap-1 px-4 py-3">
              {menu.map((m) => (
                <li key={m.href}>
                  <Link
                    href={m.href}
                    onNavigate={() => setBuka(false)}
                    aria-current={aktif(pathname, m.href) ? "page" : undefined}
                    className={cn(
                      "flex min-h-12 items-center rounded-xl px-4 text-lg font-bold",
                      aktif(pathname, m.href) ? "bg-lampu" : "hover:bg-pasir-tua",
                    )}
                  >
                    {m.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2 sm:hidden">
                <TombolJeda />
              </li>
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

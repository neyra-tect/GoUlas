import Link from "next/link";
import { BukitKendeng, DaunJati, Gelombang } from "./doodles";
import { PompaAngguk } from "./pompa-angguk";

export function SiteFooter() {
  return (
    <footer className="mt-20 text-white">
      <div className="relative">
        <BukitKendeng className="block h-12 w-full text-jati" />
        <PompaAngguk className="absolute bottom-8 right-[8%] h-20 w-28 text-jati sm:h-24 sm:w-32" />
      </div>
      <div className="bg-jati">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 pb-10 pt-6 sm:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="text-2xl font-extrabold" translate="no">
              GoUlas
            </p>
            <p className="mt-1 max-w-md text-white/90">
              Media belajar mengulas karya fiksi untuk siswa kelas VIII SMP, bersama Legenda Asal Usul Bojonegoro.
            </p>
            <Gelombang className="mt-4 h-4 w-40 text-white/60" />
          </div>
          <nav aria-label="Tautan kaki halaman">
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1 font-semibold">
              {[
                ["/petunjuk", "Petunjuk"],
                ["/tujuan", "Tujuan"],
                ["/materi", "Materi"],
                ["/ruang-menulis", "Ruang Menulis"],
                ["/profil", "Profil dan Pustaka"],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="border-t border-white/20">
          <div className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-4 text-sm text-white/85">
            <DaunJati className="h-5 w-4 text-white/70" />
            <span>Legenda disadur dari Perpustakaan Digital Budaya Indonesia.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

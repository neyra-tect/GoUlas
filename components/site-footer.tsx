import Link from "next/link";
import { LogoApi } from "./doodles";

export function SiteFooter() {
  return (
    <footer className="relative z-10 mt-28 px-3 pb-4 sm:px-5">
      <div className="kaca mx-auto max-w-6xl rounded-[2rem] px-6 py-10 sm:px-10">
        <div className="grid gap-10 sm:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="flex items-center gap-2.5">
              <LogoApi className="h-9 w-7" />
              <span className="font-serif text-3xl font-semibold" translate="no">
                GoUlas
              </span>
            </p>
            <p className="mt-3 max-w-md text-redup">
              Media belajar mengulas karya fiksi untuk siswa kelas VIII SMP, bersama Legenda Asal Usul Bojonegoro.
            </p>
          </div>
          {/* <nav aria-label="Tautan kaki halaman">
            <ul className="grid grid-cols-2 gap-x-4 font-semibold">
              {[
                ["/petunjuk", "Petunjuk"],
                ["/tujuan", "Tujuan"],
                ["/materi", "Materi"],
                ["/ruang-menulis", "Ruang Menulis"],
                ["/profil", "Profil dan Pustaka"],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="inline-flex min-h-11 items-center text-redup transition-colors hover:text-emas"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav> */}
        </div>
        <p className="mt-10 border-t border-kabut/10 pt-5 text-sm text-redup">
          Legenda disadur dari Perpustakaan Digital Budaya Indonesia.
        </p>
      </div>
    </footer>
  );
}

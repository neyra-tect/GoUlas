"use client";

import { ExternalLink, LoaderCircle, WifiOff } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useTinggiLayar } from "./panggung";

type Status = "menunggu" | "memuat" | "siap" | "lambat";

/*
 * Google Form tertanam, plus tautan cadangan untuk jaringan yang memblokir sematan.
 * Iframe lintas domain tidak melaporkan kegagalan, jadi Form yang belum tampil 15 detik setelah terlihat dianggap bermasalah.
 */
export function FormLatihan({ url, judul, tinggi: tinggiAsli = 900 }: { url: string; judul: string; tinggi?: number }) {
  /* Di dalam <Panggung>, Form dibuat setinggi layar dan soal digulir di dalam kotak Form itu sendiri. */
  const ruang = useTinggiLayar();
  const tinggi = ruang ? Math.min(tinggiAsli, ruang) : tinggiAsli;
  const [status, setStatus] = useState<Status>("menunggu");
  const wadah = useRef<HTMLDivElement>(null);
  const tautan = `${url}?usp=sf_link`;

  useEffect(() => {
    const el = wadah.current;
    if (!el || status !== "menunggu") return;
    const amati = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setStatus((s) => (s === "menunggu" ? "memuat" : s));
        amati.disconnect();
      }
    });
    amati.observe(el);
    return () => amati.disconnect();
  }, [status]);

  useEffect(() => {
    if (status !== "memuat") return;
    const waktu = window.setTimeout(() => setStatus((s) => (s === "memuat" ? "lambat" : s)), 15000);
    return () => window.clearTimeout(waktu);
  }, [status]);

  return (
    <div className="space-y-3">
      <div ref={wadah} className="rounded-3xl border border-kabut/12 bg-kabut/5 p-2">
        <div className="relative overflow-hidden rounded-2xl bg-white" style={{ height: tinggi }}>
          {/* Iframe baru dipasang saat terlihat, supaya onLoad pasti tertangkap setelah React aktif. */}
          {status !== "menunggu" ? (
            <iframe
              src={`${url}?embedded=true`}
              title={judul}
              className="block w-full"
              style={{ height: tinggi }}
              onLoad={() => setStatus("siap")}
            >
              Memuat…
            </iframe>
          ) : null}

          {status !== "siap" ? (
            <div
              role="status"
              className="absolute inset-x-0 top-0 flex flex-col items-center gap-3 bg-white px-6 pb-10 pt-16 text-center text-tinta"
            >
              {status === "lambat" ? (
                <>
                  <WifiOff className="size-8 text-[#a8470f]" aria-hidden="true" />
                  <p className="text-lg font-bold">{judul} belum muncul.</p>
                  <p className="max-w-sm text-tinta/80">
                    Jaringan mungkin lambat atau memblokir Google Form. Tunggu sebentar lagi, atau buka Form di tab baru.
                  </p>
                  <a
                    href={tautan}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tombol mt-1 bg-tinta text-kertas hover:bg-[#3d2e22]"
                  >
                    Buka {judul} di tab baru
                    <ExternalLink className="size-4" aria-hidden="true" />
                    <span className="sr-only">(membuka tab baru)</span>
                  </a>
                </>
              ) : (
                <>
                  <LoaderCircle className="size-8 animate-spin text-[#a8470f] motion-reduce:animate-none" aria-hidden="true" />
                  <p className="text-lg font-bold">Memuat {judul}…</p>
                  <p className="max-w-sm text-tinta/80">Soal akan muncul di kotak ini. Biasanya beberapa detik.</p>
                </>
              )}
            </div>
          ) : null}
        </div>
      </div>
      <p className="flex flex-wrap items-center gap-x-2 text-[15px] text-redup">
        Form tidak muncul?
        <a
          href={tautan}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-1 font-bold text-emas underline underline-offset-4"
        >
          Buka {judul} di tab baru
          <ExternalLink className="size-4" aria-hidden="true" />
          <span className="sr-only">(membuka tab baru)</span>
        </a>
      </p>
    </div>
  );
}

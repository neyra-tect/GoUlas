"use client";

import Link from "next/link";
import { animate, motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { Bab, Tujuan } from "@/lib/layar";
import { useDunia } from "@/lib/dunia";
import { useGoUlas, useSudahTerbaca } from "@/lib/store";
import { cn } from "@/lib/cn";

/*
 * Panggung: halaman tanpa gulir. Layar pertama adalah pembuka di atas dunia 3D,
 * lalu isi tiap bab ditampilkan satu layar demi satu layar.
 *
 * Blok-blok bab diukur di perangkat siswa, lalu disusun ke layar sebanyak yang muat.
 * Semua blok tetap terpasang dan hanya disembunyikan, supaya jawaban di latihan interaktif tidak hilang saat berpindah layar.
 * Blok yang lebih tinggi dari satu layar (misalnya tabel panjang di HP) mendapat layar sendiri dan bisa digulir di dalam panel.
 */

type Halaman = { bab: number; blok: number[]; ke: number; dari: number };

/* Tinggi ruang isi satu layar, dipakai Google Form agar pas di dalam layar. */
const TinggiLayar = createContext<number | null>(null);
export function useTinggiLayar() {
  return useContext(TinggiLayar);
}

function susunHalaman(atasBawah: { atas: number; bawah: number }[], ikat: boolean[], tersedia: number) {
  const hasil: number[][] = [];
  let i = 0;
  while (i < atasBawah.length) {
    const awal = i;
    const t0 = atasBawah[i].atas;
    let j = i;
    while (j < atasBawah.length && atasBawah[j].bawah - t0 <= tersedia + 1) j++;
    if (j === awal) {
      j = awal + 1;
    } else if (j < atasBawah.length) {
      /* Jangan memotong satu baris kisi: mundur ke awal baris blok yang tidak muat. */
      let r = j;
      while (r > awal && Math.abs(atasBawah[r - 1].atas - atasBawah[j].atas) < 1) r--;
      if (r > awal) j = r;
      /* Subjudul ikut ke layar berikutnya bersama isinya. */
      if (j - 1 > awal && ikat[j - 1]) j--;
    }
    hasil.push(Array.from({ length: j - awal }, (_, k) => awal + k));
    i = j;
  }
  return hasil;
}

function bisaGulirMendatar(target: EventTarget | null, batas: Element | null) {
  let el = target instanceof Element ? target : null;
  while (el && el !== batas) {
    if (el.scrollWidth > el.clientWidth + 1) {
      const ox = getComputedStyle(el).overflowX;
      if (ox === "auto" || ox === "scroll") return true;
    }
    el = el.parentElement;
  }
  return false;
}

function abaikanTombol(target: EventTarget | null) {
  const el = target instanceof Element ? target : null;
  if (!el) return false;
  if (el.closest("input,textarea,select,[contenteditable],[role=dialog],[role=tablist],[role=radiogroup],[role=listbox],[role=slider]"))
    return true;
  return document.querySelector("[role=dialog][data-state=open]") !== null;
}

export function Panggung({
  pembuka,
  bab,
  sebelum,
  sesudah,
}: {
  pembuka: React.ReactNode;
  bab: Bab[];
  sebelum?: Tujuan;
  sesudah?: Tujuan;
}) {
  const akar = useRef<HTMLDivElement>(null);
  const badan = useRef<HTMLDivElement>(null);
  const [posisi, setPosisi] = useState(0);
  const [versiUkur, setVersiUkur] = useState(0);
  const [hasil, setHasil] = useState<{ versi: number; halaman: Halaman[] } | null>(null);
  const [tinggiForm, setTinggiForm] = useState<number | null>(null);
  const arah = useRef(1);
  const sasaran = useRef<{ bab: number; blok: number | null } | null>(null);
  const sudahMulai = useRef(false);

  const terbaca = useSudahTerbaca();
  const jeda = useGoUlas((s) => s.jedaAnimasi);
  const aturGulir = useDunia((s) => s.aturGulir);

  const mengukur = hasil?.versi !== versiUkur;
  const halaman = useMemo(() => hasil?.halaman ?? [], [hasil]);
  const kini = posisi > 0 ? (halaman[posisi - 1] ?? null) : null;
  const total = halaman.length;
  const kiniRef = useRef(kini);
  useEffect(() => {
    kiniRef.current = kini;
  });

  /* Ukur blok lalu susun layar. Berjalan sebelum layar digambar, jadi siswa tidak melihat susunan sementara. */
  useLayoutEffect(() => {
    if (!mengukur) return;
    const el = badan.current;
    if (!el) return;
    const gaya = getComputedStyle(el);
    const ruang = el.clientHeight - parseFloat(gaya.paddingTop) - parseFloat(gaya.paddingBottom);
    const susunan: Halaman[] = [];
    let ruangTerbesar = 0;

    bab.forEach((b, bi) => {
      const bagian = el.querySelector<HTMLElement>(`[data-bab="${bi}"]`);
      const isi = bagian?.querySelector<HTMLElement>("[data-isi]");
      if (!bagian || !isi) return;
      const kotakBagian = bagian.getBoundingClientRect();
      const kotakIsi = isi.getBoundingClientRect();
      const tersedia = ruang - (kotakIsi.top - kotakBagian.top) - (kotakBagian.bottom - kotakIsi.bottom);
      if (!b.kertas) ruangTerbesar = Math.max(ruangTerbesar, tersedia);
      const ukuran = Array.from(isi.children).map((c) => {
        const r = c.getBoundingClientRect();
        return { atas: r.top - kotakIsi.top, bawah: r.bottom - kotakIsi.top };
      });
      const kelompok = susunHalaman(
        ukuran,
        b.blok.map((k) => k.ikat),
        tersedia,
      );
      kelompok.forEach((blok, ke) => susunan.push({ bab: bi, blok, ke: ke + 1, dari: kelompok.length }));
    });

    if (!sudahMulai.current) {
      sudahMulai.current = true;
      const id = decodeURIComponent(window.location.hash.slice(1));
      const bi = bab.findIndex((b) => b.id === id);
      if (bi >= 0) sasaran.current = { bab: bi, blok: null };
    }

    setHasil({ versi: versiUkur, halaman: susunan });

    /* Kembalikan siswa ke layar yang memuat blok yang sedang dibacanya. */
    const s = sasaran.current;
    if (s) {
      const ke = susunan.findIndex((h) => h.bab === s.bab && (s.blok === null || h.blok.includes(s.blok)));
      if (ke >= 0) setPosisi(ke + 1);
      sasaran.current = null;
    } else {
      setPosisi((p) => Math.min(p, susunan.length));
    }

    const tf = Math.max(240, Math.round(ruangTerbesar - 210));
    if (tf !== tinggiForm) {
      setTinggiForm(tf);
      setVersiUkur((v) => v + 1);
    }
  }, [mengukur, versiUkur, bab, tinggiForm]);

  /* Ukur ulang saat ukuran layar berubah, juga setelah huruf selesai dimuat. */
  useEffect(() => {
    const el = badan.current;
    if (!el) return;
    let lebar = el.clientWidth;
    let tinggi = el.clientHeight;
    const minta = () => {
      if (kiniRef.current) sasaran.current = { bab: kiniRef.current.bab, blok: kiniRef.current.blok[0] };
      setVersiUkur((v) => v + 1);
    };
    const pengamat = new ResizeObserver(() => {
      if (el.clientWidth === lebar && el.clientHeight === tinggi) return;
      lebar = el.clientWidth;
      tinggi = el.clientHeight;
      minta();
    });
    pengamat.observe(el);
    document.fonts?.ready.then(minta);
    return () => pengamat.disconnect();
  }, []);

  const pergi = useCallback(
    (ke: number) => {
      const tujuan = Math.max(0, Math.min(ke, total));
      if (tujuan === posisi) return;
      arah.current = tujuan > posisi ? 1 : -1;
      setPosisi(tujuan);
    },
    [posisi, total],
  );

  const keBab = (bi: number) => {
    const ke = halaman.findIndex((h) => h.bab === bi);
    if (ke >= 0) pergi(ke + 1);
  };

  const maju = useCallback(() => pergi(posisi + 1), [pergi, posisi]);
  const mundur = useCallback(() => pergi(posisi - 1), [pergi, posisi]);

  /* Setelah pindah layar: alamat, posisi baca, kamera dunia 3D, dan gerak masuk. */
  const posisiLalu = useRef(posisi);
  useEffect(() => {
    if (posisiLalu.current === posisi) return;
    posisiLalu.current = posisi;
    const b = kini ? bab[kini.bab] : null;
    window.history.replaceState(null, "", b ? `#${b.id}` : window.location.pathname + window.location.search);
    const el = badan.current;
    if (el) {
      el.scrollTop = 0;
      const tenang = (terbaca && jeda) || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!tenang && posisi > 0) {
        animate(el, { opacity: [0, 1], x: [arah.current * 20, 0] }, { duration: 0.28, ease: "easeOut" });
      }
    }
  }, [posisi, kini, bab, terbaca, jeda]);

  useEffect(() => {
    aturGulir(posisi === 0 ? 0 : Math.min(1.5, 0.9 + 0.6 * ((posisi - 1) / Math.max(1, total - 1))));
  }, [posisi, total, aturGulir]);
  useEffect(() => () => aturGulir(0), [aturGulir]);

  /* Tautan #bab dari luar atau tombol Kembali di browser. */
  useEffect(() => {
    const ubah = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const bi = bab.findIndex((b) => b.id === id);
      if (bi < 0) return;
      const ke = halaman.findIndex((h) => h.bab === bi);
      if (ke >= 0) setPosisi(ke + 1);
    };
    window.addEventListener("hashchange", ubah);
    return () => window.removeEventListener("hashchange", ubah);
  }, [bab, halaman]);

  /* Tombol panah dan Page Up/Down untuk pindah layar. */
  useEffect(() => {
    const tekan = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (abaikanTombol(e.target)) return;
      if (e.key === "ArrowRight" || e.key === "PageDown") {
        e.preventDefault();
        maju();
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        mundur();
      }
    };
    window.addEventListener("keydown", tekan);
    return () => window.removeEventListener("keydown", tekan);
  }, [maju, mundur]);

  /*
   * Roda mouse: jika isi layar masih bisa digulir, gulir dulu isinya. Di ujungnya, pindah layar.
   * Satu dorongan roda hanya memindahkan satu layar, walau trackpad terus mengirim gerak lanjutan.
   */
  const roda = useRef({ akhir: 0, jumlah: 0, sudah: false, pindah: 0 });
  const onWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
    const r = roda.current;
    const now = performance.now();
    if (now - r.akhir > 180) {
      r.jumlah = 0;
      r.sudah = false;
    }
    r.akhir = now;
    const el = badan.current;
    if (posisi > 0 && el && el.contains(e.target as Node)) {
      const turun = e.deltaY > 0;
      const sisa = turun ? el.scrollHeight - el.clientHeight - el.scrollTop > 1 : el.scrollTop > 0;
      if (sisa) {
        r.jumlah = 0;
        return;
      }
    }
    if (r.sudah || now - r.pindah < 450) return;
    r.jumlah += e.deltaY;
    if (Math.abs(r.jumlah) > 60) {
      r.sudah = true;
      r.pindah = now;
      if (r.jumlah > 0) maju();
      else mundur();
    }
  };

  /* Usap ke kiri atau kanan di layar sentuh. */
  const sentuh = useRef<{ x: number; y: number; abai: boolean } | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    sentuh.current = {
      x: t.clientX,
      y: t.clientY,
      abai: e.touches.length > 1 || abaikanTombol(e.target) || bisaGulirMendatar(e.target, akar.current),
    };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const s = sentuh.current;
    sentuh.current = null;
    if (!s || s.abai) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - s.x;
    const dy = t.clientY - s.y;
    if (Math.abs(dx) < 70 || Math.abs(dx) < Math.abs(dy) * 1.6) return;
    if (dx < 0) maju();
    else mundur();
  };

  const babKini = kini ? bab[kini.bab] : null;
  const pengumuman = babKini
    ? `${babKini.judul}${kini && kini.dari > 1 ? `, bagian ${kini.ke} dari ${kini.dari}` : ""}. Layar ${posisi + 1} dari ${total + 1}.`
    : "";

  return (
    <div
      ref={akar}
      data-dunia={posisi === 0 ? "" : undefined}
      onWheel={onWheel}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="relative h-full"
    >
      <div
        aria-hidden="true"
        className={cn(
          "selubung-hero pointer-events-none fixed inset-0 transition-opacity duration-500",
          posisi === 0 ? "opacity-100" : "opacity-0",
        )}
      />

      {/* Lebar sama dengan header: 72rem ditambah jarak tepi layar. */}
      <div className="relative mx-auto flex h-full max-w-[calc(72rem+1.5rem)] flex-col px-3 pb-3 pt-[5.25rem] sm:max-w-[calc(72rem+2.5rem)] sm:px-5 sm:pb-4 sm:pt-[5.75rem]">
        <div className="relative min-h-0 flex-1">
          <div
            aria-hidden={posisi !== 0}
            inert={posisi !== 0}
            className={cn(
              "absolute inset-0 flex flex-col overflow-y-auto px-2 pb-4 transition-[opacity,visibility] duration-300 sm:px-5 sm:pb-8",
              posisi === 0 ? "visible opacity-100" : "invisible opacity-0",
            )}
          >
            <div className="mt-auto">{pembuka}</div>
          </div>

          <div
            aria-hidden={posisi === 0}
            inert={posisi === 0}
            className={cn(
              "kaca absolute inset-0 overflow-hidden rounded-[2rem] transition-[opacity,visibility] duration-300",
              posisi === 0 ? "invisible opacity-0" : "visible opacity-100",
            )}
          >
            <TinggiLayar.Provider value={tinggiForm}>
              <div
                ref={badan}
                className="h-full overflow-y-auto overscroll-contain px-5 py-6 [scrollbar-gutter:stable] sm:px-10 sm:py-8 [&_p]:max-w-[70ch]"
              >
                {bab.map((b, bi) => (
                  <section key={b.id} data-bab={bi} aria-labelledby={`judul-${b.id}`} hidden={!mengukur && kini?.bab !== bi}>
                    <h2
                      id={`judul-${b.id}`}
                      className="flex items-center gap-3 font-serif text-[clamp(1.5rem,3vw,2.1rem)] font-medium leading-tight tracking-tight"
                    >
                      {b.ikon ? (
                        <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-2xl border border-emas/30 bg-emas/10 text-emas">
                          {b.ikon}
                        </span>
                      ) : null}
                      {b.judul}
                    </h2>
                    <div className={cn("mt-5", b.kertas && "kertas px-6 pb-8 pt-4 sm:px-12")}>
                      {b.kertas ? (
                        <Selendang isi={kini && kini.bab === bi ? kini.ke / kini.dari : 0} />
                      ) : null}
                      <div
                        data-isi
                        className={cn("grid grid-cols-1 gap-x-4 gap-y-5", b.kolom ?? "sm:grid-cols-2", b.kertas && "mt-6")}
                      >
                        {b.blok.map((k, ki) => (
                          <div
                            key={ki}
                            hidden={!mengukur && !(kini?.bab === bi && kini.blok.includes(ki))}
                            className={cn("min-w-0", !k.kisi && "col-span-full")}
                          >
                            {k.isi}
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>
                ))}
              </div>
            </TinggiLayar.Provider>
          </div>
        </div>

        <nav
          aria-label="Layar halaman ini"
          data-teks
          className="kaca-pekat mt-3 flex items-center gap-2 rounded-full p-1.5"
        >
          {posisi > 0 ? (
            <TombolArah arah="mundur" label="Sebelumnya" onClick={mundur} />
          ) : sebelum ? (
            <TombolArah arah="mundur" label={sebelum.label} href={sebelum.href} />
          ) : (
            <span className="size-11 shrink-0 sm:w-36" />
          )}

          <ol className="hidden min-w-0 flex-1 items-center justify-center gap-1 overflow-x-auto [scrollbar-width:none] lg:flex">
            {bab.map((b, bi) => {
              const aktif = kini?.bab === bi;
              return (
                <li key={b.id} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => keBab(bi)}
                    aria-current={aktif ? "step" : undefined}
                    className={cn(
                      "relative isolate inline-flex min-h-11 items-center gap-1.5 rounded-full px-3.5 text-sm font-semibold transition-colors",
                      aktif ? "text-malam" : "text-redup hover:text-krem",
                    )}
                  >
                    {aktif ? (
                      <motion.span
                        layoutId="bab-aktif"
                        className="absolute inset-0 -z-10 rounded-full bg-gradient-to-br from-emas to-api"
                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                      />
                    ) : null}
                    {b.label}
                    {aktif && kini && kini.dari > 1 ? (
                      <span className="text-xs font-bold opacity-75">
                        {kini.ke}/{kini.dari}
                      </span>
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="flex min-w-0 flex-1 items-center justify-center gap-2 lg:hidden">
            <label className="sr-only" htmlFor="pilih-bab">
              Pilih bagian
            </label>
            <select
              id="pilih-bab"
              value={kini?.bab ?? -1}
              onChange={(e) => {
                const bi = Number(e.target.value);
                if (bi < 0) pergi(0);
                else keBab(bi);
              }}
              className="min-h-11 min-w-0 max-w-full cursor-pointer truncate rounded-full bg-transparent px-3 text-sm font-semibold text-krem"
            >
              <option value={-1}>Pembuka</option>
              {bab.map((b, bi) => (
                <option key={b.id} value={bi}>
                  {b.label}
                </option>
              ))}
            </select>
            <span className="shrink-0 text-xs font-bold text-redup">
              {posisi + 1}/{total + 1}
            </span>
          </div>

          {posisi < total ? (
            <TombolArah arah="maju" label={posisi === 0 ? "Mulai" : "Berikutnya"} onClick={maju} utama={posisi === 0} />
          ) : sesudah ? (
            <TombolArah arah="maju" label={sesudah.label} href={sesudah.href} utama />
          ) : (
            <span className="size-11 shrink-0 sm:w-36" />
          )}
        </nav>
      </div>

      <p className="sr-only" aria-live="polite">
        {pengumuman}
      </p>
    </div>
  );
}

/* Selendang sutra ungu Dewi Setyowati memanjang mengikuti seberapa jauh legenda dibaca. */
function Selendang({ isi }: { isi: number }) {
  return (
    <div className="flex items-center gap-3 border-b border-tinta/10 py-2.5">
      <span className="label-kecil shrink-0 text-tinta/75">Selendang baca</span>
      <div className="relative h-3 flex-1 overflow-hidden rounded-full bg-tinta/10">
        <motion.div
          className="absolute inset-0 origin-left rounded-full bg-gradient-to-r from-[#6b3fa0] via-[#9b5de5] to-[#c77dff]"
          initial={false}
          animate={{ scaleX: isi }}
          transition={{ duration: 0.4 }}
        />
      </div>
    </div>
  );
}

function TombolArah({
  arah,
  label,
  onClick,
  href,
  utama = false,
}: {
  arah: "maju" | "mundur";
  label: string;
  onClick?: () => void;
  href?: string;
  utama?: boolean;
}) {
  const Ikon = arah === "maju" ? ArrowRight : ArrowLeft;
  const kelas = cn(
    "inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-full px-3 text-sm font-bold transition-colors sm:max-w-56 sm:px-5",
    utama ? "tombol-api" : "border border-kabut/12 text-krem hover:border-kabut/30",
  );
  const isi = (
    <>
      {arah === "mundur" ? <Ikon className="size-4 shrink-0" aria-hidden="true" /> : null}
      <span className="sr-only sm:not-sr-only sm:truncate">{label}</span>
      {arah === "maju" ? <Ikon className="size-4 shrink-0" aria-hidden="true" /> : null}
    </>
  );
  return href ? (
    <Link href={href} className={kelas}>
      {isi}
    </Link>
  ) : (
    <button type="button" onClick={onClick} className={kelas}>
      {isi}
    </button>
  );
}

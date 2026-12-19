"use client";

import { useReducedMotion } from "motion/react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import type { Dunia, Keadaan } from "./adegan";
import { bolehSentuhDunia, daftarkanProyektor, namaPose, useDunia } from "@/lib/dunia";
import { useProgresSiswa } from "@/lib/layanan-frontend";
import { useGoUlas, useSudahTerbaca } from "@/lib/store";
import { useTema, type Tema } from "@/lib/tema";
import { daftarSubbab } from "@/lib/subbab";
import { cn } from "@/lib/cn";

/*
 * Dunia 3D yang menetap di belakang seluruh situs. Kamera berpindah ke sudut pandang tiap halaman.
 * Jika WebGL tidak tersedia, latar gradasi CSS tetap tampil dan semua isi tetap bisa dipakai.
 * Saat animasi dijeda atau gerak dikurangi, adegan hanya digambar ulang ketika ada perubahan.
 */
export function DuniaLatar() {
  const pathname = usePathname();
  const router = useRouter();
  const host = useRef<HTMLDivElement>(null);
  const tip = useRef<HTMLDivElement>(null);
  const dunia = useRef<Dunia | null>(null);
  const kotor = useRef(true);

  const terbaca = useSudahTerbaca();
  const jeda = useGoUlas((s) => s.jedaAnimasi);
  const selesaiMap = useProgresSiswa();
  const kurang = useReducedMotion();
  const diam = (terbaca && jeda) || kurang === true;

  const apiBesar = useDunia((s) => s.apiBesar);
  const sorot = useDunia((s) => s.sorot);
  const siap = useDunia((s) => s.siap);

  const pose = namaPose(pathname);
  const selesai = daftarSubbab.map((s) => Boolean(selesaiMap[s.id]));
  const kunciSelesai = selesai.join();

  const poseRef = useRef(pose);
  const diamRef = useRef(diam);
  const keadaanRef = useRef<Keadaan>({ selesai, apiBesar, sorot });
  const routerRef = useRef(router);

  useEffect(() => {
    routerRef.current = router;
  }, [router]);

  useEffect(() => {
    const wadah = host.current;
    if (!wadah) return;
    let mati = false;
    let raf = 0;
    let lalu = performance.now();
    let lewati = false;
    const ringan =
      window.matchMedia("(max-width: 767px)").matches || (navigator.hardwareConcurrency ?? 8) <= 4;
    const kanvas = document.createElement("canvas");
    kanvas.className = "block size-full";
    wadah.appendChild(kanvas);

    const ukur = () => {
      dunia.current?.ukur(window.innerWidth, window.innerHeight);
      kotor.current = true;
    };
    /* Halaman tidak digulir lagi; posisi layar di <Panggung> yang menggerakkan kamera. */
    const gulir = (g: number) => {
      dunia.current?.aturGulir(g);
      kotor.current = true;
    };
    let lepasGulir = () => {};
    let lepasTema = () => {};
    const gerak = (e: PointerEvent) => {
      const d = dunia.current;
      if (!d) return;
      if (e.pointerType === "mouse") {
        d.aturPenunjuk((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
        const s = bolehSentuhDunia(e.target) ? d.sentuh(e.clientX, e.clientY) : null;
        useDunia.getState().aturSorot(s);
        document.body.style.cursor = s ? "pointer" : "";
        if (tip.current) tip.current.style.transform = `translate(${e.clientX + 18}px, ${e.clientY + 14}px)`;
      }
      kotor.current = true;
    };
    const klik = (e: MouseEvent) => {
      const d = dunia.current;
      if (!d || !bolehSentuhDunia(e.target)) return;
      const s = d.sentuh(e.clientX, e.clientY);
      if (s === "api") {
        const st = useDunia.getState();
        st.aturApi(!st.apiBesar);
      } else if (s) {
        routerRef.current.push(`/materi/${s}`);
      }
    };
    const keluar = () => {
      useDunia.getState().aturSorot(null);
      document.body.style.cursor = "";
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const d = dunia.current;
      if (!d || document.hidden) {
        lalu = now;
        return;
      }
      if (diamRef.current) {
        lalu = now;
        if (!kotor.current) return;
        kotor.current = false;
        d.frame(now / 1000, 0, true);
        return;
      }
      /* Saat pembaca jauh di dalam isi, adegan cukup digambar setengah laju untuk menghemat baterai. */
      if (useDunia.getState().gulir > 1.4) {
        lewati = !lewati;
        if (lewati) return;
      }
      const dt = Math.min((now - lalu) / 1000, 0.06);
      lalu = now;
      d.frame(now / 1000, dt, false);
    };

    import("./adegan").then(({ buatDunia }) => {
      if (mati) return;
      const tema = (document.documentElement.dataset.tema as Tema | undefined) ?? useTema.getState().tema;
      const d = buatDunia(kanvas, ringan, tema);
      if (!d) {
        kanvas.remove();
        return;
      }
      dunia.current = d;
      daftarkanProyektor((i) => d.proyeksiLentera(i));
      d.ukur(window.innerWidth, window.innerHeight);
      d.aturPose(poseRef.current, true);
      d.aturGulir(useDunia.getState().gulir);
      d.aturKeadaan(keadaanRef.current);
      window.addEventListener("resize", ukur);
      lepasGulir = useDunia.subscribe((st, lalu) => {
        if (st.gulir !== lalu.gulir) gulir(st.gulir);
      });
      /* Ganti tema: langit bergeser perlahan, atau langsung saat animasi dijeda. */
      lepasTema = useTema.subscribe((st, lalu) => {
        if (st.tema === lalu.tema) return;
        d.aturSuasana(st.tema, diamRef.current);
        kotor.current = true;
      });
      window.addEventListener("pointermove", gerak, { passive: true });
      document.addEventListener("pointerleave", keluar);
      window.addEventListener("click", klik);
      raf = requestAnimationFrame(loop);
      useDunia.getState().aturSiap(true);
    });

    return () => {
      mati = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", ukur);
      lepasGulir();
      lepasTema();
      window.removeEventListener("pointermove", gerak);
      document.removeEventListener("pointerleave", keluar);
      window.removeEventListener("click", klik);
      daftarkanProyektor(null);
      dunia.current?.buang();
      dunia.current = null;
      kanvas.remove();
      document.body.style.cursor = "";
      useDunia.getState().aturSiap(false);
    };
  }, []);

  useEffect(() => {
    poseRef.current = pose;
    dunia.current?.aturPose(pose, diamRef.current);
    useDunia.getState().aturSorot(null);
    document.body.style.cursor = "";
    kotor.current = true;
  }, [pose]);

  useEffect(() => {
    diamRef.current = diam;
    kotor.current = true;
  }, [diam]);

  useEffect(() => {
    keadaanRef.current = { selesai: kunciSelesai.split(",").map((s) => s === "true"), apiBesar, sorot };
    dunia.current?.aturKeadaan(keadaanRef.current);
    kotor.current = true;
  }, [kunciSelesai, apiBesar, sorot]);

  const subbab = daftarSubbab.find((s) => s.id === sorot);
  const teksTip = sorot === "api" ? "Api abadi Kayangan Api · ketuk" : subbab ? `${subbab.huruf}. ${subbab.judulPendek} · buka` : "";

  return (
    <>
      <div
        ref={host}
        aria-hidden="true"
        className={cn(
          "pointer-events-none fixed inset-0 z-0 transition-opacity duration-1000",
          siap ? "opacity-100" : "opacity-0",
        )}
      />
      <div aria-hidden="true" className="selubung-dunia pointer-events-none fixed inset-0 z-[1]" />
      <div
        ref={tip}
        aria-hidden="true"
        className={cn(
          "pointer-events-none fixed left-0 top-0 z-50 whitespace-nowrap rounded-full border border-kabut/15 bg-malam/95 px-3 py-1.5 text-sm font-semibold text-krem transition-opacity",
          teksTip ? "opacity-100" : "opacity-0",
        )}
      >
        {teksTip}
      </div>
    </>
  );
}

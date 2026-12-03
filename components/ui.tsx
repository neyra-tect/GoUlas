import type { LucideIcon } from "lucide-react";
import { BukitKendeng, DaunJati, Gelombang } from "./doodles";
import { cn } from "@/lib/cn";
import { warnaKelas, type Warna } from "@/lib/subbab";

export function PageHero({
  warna,
  label,
  judul,
  huruf,
  children,
  hiasan,
}: {
  warna: Warna;
  label: string;
  judul: string;
  huruf?: string;
  children?: React.ReactNode;
  hiasan?: React.ReactNode;
}) {
  const w = warnaKelas[warna];
  return (
    <section className={cn("relative overflow-hidden", w.blok, w.teks)}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-20">
        <DaunJati className="absolute -left-3 top-6 h-20 w-14 -rotate-12" />
        <Gelombang className="absolute bottom-16 left-[30%] h-5 w-48" />
        <DaunJati className="absolute right-[38%] top-3 h-12 w-9 rotate-45" />
      </div>
      <div className="relative mx-auto flex max-w-6xl items-end gap-6 px-4 pb-14 pt-10 sm:pb-16 sm:pt-14">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold uppercase tracking-wider opacity-90">{label}</p>
          <h1 className="mt-2 text-[clamp(2rem,6vw,3.5rem)] font-extrabold tracking-tight">{judul}</h1>
          {children ? <div className="mt-3 max-w-2xl text-lg opacity-95">{children}</div> : null}
        </div>
        {huruf ? (
          <span
            aria-hidden="true"
            className="hidden select-none text-[9rem] font-extrabold leading-none opacity-25 sm:block"
          >
            {huruf}
          </span>
        ) : null}
        {hiasan}
      </div>
      <BukitKendeng className="absolute inset-x-0 -bottom-px block h-8 w-full text-pasir" />
    </section>
  );
}

export function Bagian({
  id,
  ikon: Ikon,
  judul,
  children,
  className,
}: {
  id?: string;
  ikon?: LucideIcon;
  judul: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-judul` : undefined} className={cn("scroll-mt-24", className)}>
      <h2 id={id ? `${id}-judul` : undefined} className="flex items-center gap-3 text-2xl font-extrabold sm:text-3xl">
        {Ikon ? (
          <span className="stiker inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-lampu">
            <Ikon className="size-5" aria-hidden="true" />
          </span>
        ) : null}
        {judul}
      </h2>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}

export function Tabel({ kepala, baris, caption }: { kepala: string[]; baris: React.ReactNode[][]; caption?: string }) {
  return (
    <div className="overflow-x-auto rounded-2xl border-2 border-kayu bg-white">
      <table className="w-full min-w-[32rem] border-collapse text-left text-[15px]">
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <thead className="bg-pasir-tua">
          <tr>
            {kepala.map((k) => (
              <th key={k} scope="col" className="border-b-2 border-kayu px-4 py-3 font-bold">
                {k}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {baris.map((b, i) => (
            <tr key={i} className="border-b border-kayu/15 last:border-0 align-top">
              {b.map((sel, j) => (
                <td key={j} className={cn("px-4 py-3", j === 0 && "font-semibold")}>
                  {sel}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Kotak({
  warna = "lampu",
  judul,
  children,
}: {
  warna?: "lampu" | "jati" | "sungai" | "api";
  judul?: string;
  children: React.ReactNode;
}) {
  const latar = {
    lampu: "bg-lampu/40",
    jati: "bg-jati-muda",
    sungai: "bg-sungai-muda",
    api: "bg-api-muda",
  }[warna];
  return (
    <div className={cn("rounded-2xl border-2 border-kayu p-5", latar)}>
      {judul ? <p className="font-extrabold">{judul}</p> : null}
      <div className={cn("space-y-2", judul && "mt-1")}>{children}</div>
    </div>
  );
}

export function Daftar({ butir, bernomor = false }: { butir: React.ReactNode[]; bernomor?: boolean }) {
  const Tag = bernomor ? "ol" : "ul";
  return (
    <Tag className={cn("space-y-2 pl-6", bernomor ? "list-decimal" : "list-disc marker:text-aksen")}>
      {butir.map((b, i) => (
        <li key={i} className="pl-1">
          {b}
        </li>
      ))}
    </Tag>
  );
}

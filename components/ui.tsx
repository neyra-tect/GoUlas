import { cn } from "@/lib/cn";
import { warnaKelas, type Warna } from "@/lib/subbab";

/*
 * Judul layar pembuka halaman dalam. <Panggung> menaruhnya di bawah kiri, di atas dunia 3D,
 * dan area di sekitarnya bisa disentuh untuk berinteraksi dengan lentera atau api.
 */
export function PageHero({
  warna,
  label,
  judul,
  huruf,
  children,
}: {
  warna: Warna;
  label: string;
  judul: string;
  huruf?: string;
  children?: React.ReactNode;
}) {
  const w = warnaKelas[warna];
  return (
    <div data-teks className="papan-hero max-w-2xl">
      <p className={cn("label-kecil flex items-center gap-3", w.teks)}>
        {huruf ? (
          <span
            className={cn(
              "inline-flex size-9 items-center justify-center rounded-full font-serif text-lg tracking-normal",
              w.isi,
              w.cahaya,
            )}
          >
            {huruf}
          </span>
        ) : (
          <span className={cn("h-px w-10", w.isi)} />
        )}
        {label}
      </p>
      <h1 className="mt-4 font-serif text-[clamp(2rem,min(7vw,9svh),4.75rem)] font-medium leading-[1.05] tracking-tight">
        {judul}
      </h1>
      {children ? <div className="mt-4 text-lg text-krem sm:text-xl">{children}</div> : null}
    </div>
  );
}

export function Tabel({ kepala, baris, caption }: { kepala: string[]; baris: React.ReactNode[][]; caption?: string }) {
  return (
    <div className="kaca-tipis overflow-x-auto rounded-2xl">
      <table className="w-full min-w-[32rem] border-collapse text-left text-[15px]">
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <thead>
          <tr className="bg-kabut/5">
            {kepala.map((k) => (
              <th key={k} scope="col" className="label-kecil border-b border-kabut/10 px-4 py-3 text-emas">
                {k}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {baris.map((b, i) => (
            <tr key={i} className="border-b border-kabut/6 align-top last:border-0">
              {b.map((sel, j) => (
                <td key={j} className={cn("px-4 py-3", j === 0 ? "font-semibold text-krem" : "text-krem/85")}>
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

const nadaKotak = {
  lampu: "border-emas/35 bg-emas/8 [--aksen:var(--color-emas)]",
  jati: "border-jati/35 bg-jati/8 [--aksen:var(--color-jati)]",
  sungai: "border-sungai/35 bg-sungai/8 [--aksen:var(--color-sungai)]",
  api: "border-api/35 bg-api/8 [--aksen:var(--color-api)]",
};

export function Kotak({
  warna = "lampu",
  judul,
  children,
}: {
  warna?: keyof typeof nadaKotak;
  judul?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("relative max-w-[70ch] overflow-hidden rounded-2xl border p-5 pl-6", nadaKotak[warna])}>
      <span aria-hidden="true" className="absolute inset-y-4 left-0 w-1 rounded-full bg-[var(--aksen)]" />
      {judul ? <p className="font-bold text-[var(--aksen)]">{judul}</p> : null}
      <div className={cn("space-y-2", judul && "mt-1")}>{children}</div>
    </div>
  );
}

/* `mulai` dipakai saat <Panggung> memecah daftar per butir ke beberapa layar, supaya nomornya tetap berlanjut. */
export function Daftar({
  butir,
  bernomor = false,
  mulai = 0,
}: {
  butir: React.ReactNode[];
  bernomor?: boolean;
  mulai?: number;
}) {
  const Tag = bernomor ? "ol" : "ul";
  return (
    <Tag className="max-w-[70ch] space-y-3" start={bernomor && mulai > 0 ? mulai + 1 : undefined}>
      {butir.map((b, i) => (
        <li key={i} className="flex gap-3">
          {bernomor ? (
            <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-kabut/8 text-sm font-bold text-emas">
              {mulai + i + 1}
            </span>
          ) : (
            <span
              aria-hidden="true"
              className="mt-[0.7em] size-2 shrink-0 rounded-full bg-api shadow-[0_0_10px_2px_rgb(255_138_61/0.6)]"
            />
          )}
          <span>{b}</span>
        </li>
      ))}
    </Tag>
  );
}

/* Kartu nomor-langkah dipakai di Petunjuk dan Subbab E. */
export function KartuLangkah({ nomor, judul, children }: { nomor: number; judul: string; children: React.ReactNode }) {
  return (
    <div className="kaca-tipis flex gap-4 rounded-2xl p-5">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emas to-api font-serif text-lg font-semibold text-malam">
        {nomor}
      </span>
      <span>
        <span className="block text-lg font-bold">{judul}</span>
        <span className="block text-krem/80">{children}</span>
      </span>
    </div>
  );
}

import { ExternalLink } from "lucide-react";

/* Google Form tertanam dengan tinggi tetap, ditambah tautan cadangan untuk jaringan yang memblokir sematan. */
export function FormLatihan({ url, judul, tinggi = 900 }: { url: string; judul: string; tinggi?: number }) {
  return (
    <div className="space-y-3">
      <div className="overflow-hidden rounded-2xl border-2 border-kayu bg-white">
        <iframe
          src={`${url}?embedded=true`}
          title={judul}
          loading="lazy"
          className="block w-full"
          style={{ height: tinggi }}
        >
          Memuat…
        </iframe>
      </div>
      <p className="flex flex-wrap items-center gap-x-2 text-[15px] text-redup">
        Form tidak muncul?
        <a
          href={`${url}?usp=sf_link`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-1 font-bold text-aksen underline underline-offset-4"
        >
          Buka {judul} di tab baru
          <ExternalLink className="size-4" aria-hidden="true" />
          <span className="sr-only">(membuka tab baru)</span>
        </a>
      </p>
    </div>
  );
}

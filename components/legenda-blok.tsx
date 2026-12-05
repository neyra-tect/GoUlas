import { judulLegenda, paragrafLegenda, sumberLegenda } from "@/lib/legenda";

/*
 * Legenda sebagai rangkaian blok, supaya <Panggung> bisa membaginya ke beberapa layar seperti halaman buku.
 * Dipanggil sebagai fungsi, bukan komponen, agar setiap paragraf menjadi blok sendiri.
 */
export function blokLegenda(pengantar?: string) {
  return (
    <>
      <header>
        {pengantar ? <p className="mb-4 italic text-tinta/75">{pengantar}</p> : null}
        <p className="label-kecil text-[#a8470f]">Cerita rakyat Bojonegoro</p>
        <h3 className="mt-2 font-serif text-3xl font-medium sm:text-4xl">{judulLegenda}</h3>
        <p className="mt-2 text-sm text-tinta/65">({sumberLegenda})</p>
      </header>
      {paragrafLegenda.map((p, i) => (
        <p
          key={i}
          className={
            i === 0
              ? "font-serif text-[1.05rem] leading-[1.75] sm:text-[1.15rem] sm:leading-[1.85] first-letter:float-left first-letter:mr-2 first-letter:font-serif first-letter:text-6xl first-letter:leading-[0.9] first-letter:text-[#a8470f]"
              : "font-serif text-[1.05rem] leading-[1.75] sm:text-[1.15rem] sm:leading-[1.85]"
          }
        >
          {p}
        </p>
      ))}
    </>
  );
}

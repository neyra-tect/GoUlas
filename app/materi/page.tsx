import type { Metadata } from "next";
import { Panggung } from "@/components/panggung";
import { KartuPerhentian, PetaHero } from "@/components/peta-materi";
import { Kisi, bab } from "@/lib/layar";
import { daftarSubbab } from "@/lib/subbab";

export const metadata: Metadata = { title: "Peta Materi" };

export default function Materi() {
  return (
    <Panggung
      pembuka={<PetaHero />}
      bab={[
        bab(
          "perhentian",
          "Lima perhentian",
          "Lima perhentian",
          <>
            <p className="text-redup">Singgahi berurutan dari A sampai E, lalu tulis resensimu di Ruang Menulis.</p>
            <Kisi>
              {daftarSubbab.map((s) => (
                <KartuPerhentian key={s.id} id={s.id} />
              ))}
            </Kisi>
          </>,
          { kolom: "sm:grid-cols-2 lg:grid-cols-5" },
        ),
      ]}
      sebelum={{ href: "/tujuan", label: "Tujuan" }}
      sesudah={{ href: "/materi/a", label: "Subbab A" }}
    />
  );
}

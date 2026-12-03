import type { Metadata } from "next";
import { KartuMakna } from "@/components/interaktif/kartu-makna";
import { SubbabShell } from "@/components/subbab-shell";
import { Kotak, Tabel } from "@/components/ui";

export const metadata: Metadata = { title: "D. Membandingkan Kata Denotasi dan Konotasi" };

export default function SubbabD() {
  return (
    <SubbabShell
      id="d"
      cicak={[
        "Apakah kata itu bisa dipahami sesuai artinya di kamus? Jika ya, maknanya denotatif.",
        "Apakah kata itu punya makna lain yang lebih halus atau berupa perumpamaan? Jika ya, maknanya konotatif.",
      ]}
      ayoBerpikir={
        <>
          <p>Bandingkan dua kalimat ini:</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <p className="rounded-2xl border-2 border-kayu bg-white p-4 text-lg font-semibold">“Kotak itu berat.”</p>
            <p className="rounded-2xl border-2 border-kayu bg-white p-4 text-lg font-semibold">
              “Ia mengizinkannya dengan berat hati.”
            </p>
          </div>
          <p>
            Kata <em>berat</em> muncul di keduanya, tetapi maknanya berbeda. Di kalimat pertama, berat berarti bobotnya
            besar. Di kalimat kedua, berat hati berarti enggan atau terpaksa. Dalam cerita, kita sering menemukan kata yang
            punya lebih dari satu makna.
          </p>
        </>
      }
      penjelasan={
        <>
          <h3 className="text-xl font-extrabold">Denotasi dan konotasi</h3>
          <p>
            <strong>Makna denotatif</strong> adalah makna yang sebenarnya, lugas, dan sesuai yang tertulis di kamus.
          </p>
          <p>
            <strong>Makna konotatif</strong> adalah makna tambahan atau makna kiasan yang berbeda dari makna sebenarnya.
            Makna ini muncul dari perasaan atau pengalaman yang menyertai kata tersebut.
          </p>
          <p>
            <strong>Kata atau ungkapan kiasan</strong> adalah kata yang dipakai bukan dengan makna sebenarnya, melainkan
            sebagai perumpamaan. Maknanya termasuk makna konotatif.
          </p>
          <Tabel
            caption="Contoh denotasi dan konotasi"
            kepala={["Kata atau ungkapan", "Makna denotatif", "Makna konotatif"]}
            baris={[
              ["kepala", "bagian tubuh di atas leher", "pemimpin (misalnya “kepala desa”)"],
              ["membanting tulang", "mematahkan tulang", "bekerja sangat keras"],
              ["buah hati", "buah dari bagian tubuh", "anak yang disayangi"],
            ]}
          />
          <p>Penulis memakai makna konotatif agar kalimat dalam cerita lebih hidup, menarik, dan menyentuh perasaan pembaca.</p>
        </>
      }
      judulContoh="Contoh: Kata dalam Legenda Asal Usul Bojonegoro"
      contoh={
        <>
          <Tabel
            caption="Kata dalam legenda"
            kepala={["Kata atau ungkapan dalam cerita", "Makna denotatif", "Makna konotatif (dalam cerita)"]}
            baris={[
              ["“Dalam hatinya ia berjanji …”", "hati: bagian tubuh di rongga perut", "di dalam batin, pikiran, dan perasaannya"],
              ["“Dengan berat hati, Anglingdarma mengizinkan …”", "berat: bobotnya besar; hati: bagian tubuh", "enggan atau terpaksa"],
              ["Anglingdarma menyebutnya “Ibu Negara”", "istri kepala negara", "perempuan setia yang dihormati karena kesetiaannya"],
              ["Sebutan “Bojonegara” (bojo, pasangan hidup, dan negara)", "pasangan hidup negara", "kekasih yang setia, sebagaimana dijelaskan dalam cerita"],
            ]}
          />
          <Kotak warna="sungai">
            <p>
              Dua yang terakhir bermakna khusus karena menjadi asal nama Bojonegoro. Dari situlah makna konotatif sebuah
              kata dapat membawa pesan budaya.
            </p>
          </Kotak>
        </>
      }
      judulCoba="Ayo Mencoba: Kartu Dua Sisi"
      coba={<KartuMakna />}
      rangkuman={[
        "Makna denotatif adalah makna sebenarnya yang lugas.",
        "Makna konotatif adalah makna tambahan atau kiasan.",
        "Kata atau ungkapan kiasan dipakai sebagai perumpamaan dan termasuk makna konotatif.",
        "Penulis memakai makna konotatif agar cerita lebih hidup dan menarik.",
        "Dalam Legenda Asal Usul Bojonegoro, berat hati, Ibu Negara, dan Bojonegara adalah contoh makna konotatif.",
      ]}
    />
  );
}

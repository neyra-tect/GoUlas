import type { Metadata } from "next";
import { KartuMakna } from "@/components/interaktif/kartu-makna";
import { SubbabShell } from "@/components/subbab-shell";
import { JawabanTantangan } from "@/components/tantangan";
import { Kotak, Tabel } from "@/components/ui";

export const metadata: Metadata = { title: "D. Membandingkan Kata Denotasi dan Konotasi" };

export default function SubbabD() {
  return (
    <SubbabShell
      id="d"
      cicak={[
        "Apakah kata itu bisa dipahami sesuai artinya di kamus? Jika ya, maknanya denotatif.",
        "Apakah kata itu punya makna lain yang lebih halus atau berupa perumpamaan? Jika ya, maknanya konotatif.",
        "Periksa arti kata di KBBI dan baca kalimat di sekitarnya sebelum menyimpulkan maknanya.",
      ]}
      ayoBerpikir={
        <>
          <p>Bandingkan dua kalimat ini:</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <p className="kaca-tipis rounded-2xl p-5 font-serif text-xl">“Kotak itu berat.”</p>
            <p className="kaca-tipis rounded-2xl p-5 font-serif text-xl">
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
          <h3 className="font-serif text-2xl font-medium">Denotasi dan konotasi</h3>
          <p>
            <strong>Makna denotatif (makna lugas)</strong> adalah makna kata yang sesuai dengan arti di kamus, misalnya
            Kamus Besar Bahasa Indonesia (KBBI). Makna ini menunjuk hal yang sama bagi semua orang, tanpa tambahan
            perasaan.
          </p>
          <p>
            <strong>Makna konotatif</strong> adalah makna tambahan yang muncul karena perasaan, penilaian, atau
            pengalaman yang menyertai suatu kata. Nilai rasanya dapat positif, negatif, atau lebih halus. Contohnya,{" "}
            <em>kurus</em> dan <em>langsing</em> sama-sama menunjuk badan yang tidak gemuk, tetapi <em>langsing</em> terasa
            lebih positif.
          </p>
          <p>
            <strong>Makna kiasan</strong> adalah makna ketika kata atau ungkapan dipakai bukan dengan arti sebenarnya,
            melainkan sebagai perumpamaan. Contohnya, <em>membanting tulang</em> tidak berarti benar-benar membanting
            tulang, tetapi bekerja sangat keras. Makna kiasan umumnya bersifat konotatif, tetapi tidak semua makna
            konotatif berupa kiasan.
          </p>
          <Tabel
            caption="Contoh denotasi dan konotasi"
            kepala={["Kata atau ungkapan", "Makna lugas (denotatif)", "Makna konotatif atau kiasan"]}
            baris={[
              ["kepala", "bagian tubuh di atas leher", "pemimpin, misalnya pada “kepala desa” (kiasan yang sudah lazim dipakai)"],
              [
                "membanting tulang",
                "arti tiap kata: membanting (menghempaskan sesuatu) dan tulang (bagian kerangka tubuh)",
                "bekerja sangat keras",
              ],
              ["buah hati", "arti tiap kata: buah (hasil tumbuhan) dan hati (organ tubuh)", "anak yang sangat disayangi"],
              ["langsing", "kurus dan ramping", "bernilai rasa positif, lebih halus daripada kurus"],
            ]}
          />
          <p>
            Penulis memakai makna konotatif dan kiasan agar kalimat dalam cerita lebih hidup, menarik, dan menyentuh
            perasaan pembaca. Namun, tidak semua ungkapan dalam cerita bermakna kiasan. Periksa dulu konteks kalimatnya.
          </p>
          <h3 className="pt-4 font-serif text-2xl font-medium">Makna leksikal, gramatikal, dan kontekstual</h3>
          <p>
            Selain denotatif dan konotatif, makna kata dapat ditinjau dari tiga hal berikut. Ketiganya membantu kalian
            menafsirkan ungkapan dalam cerita dengan teliti.
          </p>
          <Tabel
            caption="Tiga jenis makna"
            kepala={["Jenis makna", "Pengertian", "Contoh"]}
            baris={[
              [
                "Makna leksikal",
                "Makna kata menurut kamus ketika kata berdiri sendiri dan belum dipakai dalam kalimat.",
                "rumah: bangunan tempat tinggal",
              ],
              [
                "Makna gramatikal",
                "Makna baru yang muncul karena kata diberi imbuhan, diulang, atau digabung.",
                "menulis (melakukan kegiatan menulis), tulisan (hasil menulis), buku-buku (banyak buku)",
              ],
              [
                "Makna kontekstual",
                "Makna kata yang ditentukan oleh kalimat dan situasi pemakaiannya.",
                "kepala pada “Kepalanya terbentur pintu” berarti bagian tubuh, tetapi pada “kepala desa” berarti pemimpin",
              ],
            ]}
          />
          <p>
            Jadi, saat menafsirkan sebuah ungkapan dalam cerita, periksa arti kata di KBBI (leksikal), bentuk katanya
            (gramatikal), dan kalimat di sekitarnya (kontekstual).
          </p>
        </>
      }
      judulContoh="Contoh: Kata dalam Legenda Asal Usul Bojonegoro"
      contoh={
        <>
          <Tabel
            caption="Kata dalam legenda"
            kepala={[
              "Kata atau ungkapan dalam cerita",
              "Makna lugas (denotatif)",
              "Makna dalam cerita (konotatif atau kontekstual)",
            ]}
            baris={[
              [
                "“Dalam hatinya ia berjanji …”",
                "hati: organ tubuh di rongga perut",
                "batin atau perasaan (kiasan yang sudah lazim: hati sebagai tempat perasaan)",
              ],
              [
                "“Dengan berat hati, Anglingdarma mengizinkan …”",
                "arti tiap kata: berat (bobotnya besar) dan hati (organ tubuh)",
                "enggan atau tidak rela; berat hati adalah ungkapan yang maknanya tidak dapat ditebak dari arti tiap katanya",
              ],
              [
                "Anglingdarma menyebutnya “Ibu Negara”",
                "istri pemimpin negara (sebutan masa kini)",
                "dalam cerita, sebutan kehormatan bagi Dewi Setyowati yang dimaknai legenda sebagai kekasih yang setia (makna kontekstual)",
              ],
              [
                "Sebutan “Bojonegara” (bojo, pasangan hidup dalam bahasa Jawa, dan negara)",
                "pasangan hidup dan negara",
                "menurut legenda, kekasih yang setia (makna kontekstual dalam cerita)",
              ],
            ]}
          />
          <Kotak warna="sungai">
            <p>
              Dua yang terakhir adalah sebutan kehormatan dalam cerita, dan menurut legenda sebutan itu menjadi asal nama
              Bojonegoro. Makna tersebut adalah tafsiran dalam legenda, bukan kesimpulan kebahasaan yang sudah terbukti.
              Karena itu, kita membacanya sebagai bagian dari cerita rakyat.
            </p>
          </Kotak>
        </>
      }
      judulCoba="Ayo Mencoba: Kartu Dua Sisi"
      coba={<KartuMakna />}
      tantangan={
        <>
          <p>
            Cari satu ungkapan dari cerita rakyat atau cerita lain yang kalian kenal. Tulis arti tiap katanya, makna
            ungkapan itu dalam kalimat, dan alasan penulis memilih ungkapan tersebut. Periksa arti katanya di{" "}
            <a
              href="https://kbbi.kemdikbud.go.id/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emas underline underline-offset-4 hover:text-krem"
            >
              KBBI daring
              <span className="sr-only"> (terbuka di tab baru)</span>
            </a>
            .
          </p>
          <JawabanTantangan
            id="d"
            baris={6}
            pemandu={"Ungkapan: …\nArti tiap kata: …\nMakna dalam kalimat: …\nAlasan penulis memilihnya: …"}
          />
        </>
      }
      rangkuman={[
        "Makna denotatif adalah makna lugas yang sesuai dengan arti di kamus.",
        "Makna konotatif adalah makna tambahan yang berupa nilai rasa atau perasaan tertentu.",
        "Makna kiasan adalah pemakaian kata atau ungkapan bukan dengan arti sebenarnya, dan umumnya bersifat konotatif.",
        "Makna leksikal, gramatikal, dan kontekstual membantu kita menentukan makna kata dalam kalimat.",
        "Penulis memakai makna konotatif dan kiasan agar cerita lebih hidup dan menarik.",
        "Dalam Legenda Asal Usul Bojonegoro, berat hati (ungkapan), Ibu Negara, dan Bojonegara (sebutan kehormatan) perlu dipahami menurut konteks ceritanya.",
      ]}
    />
  );
}

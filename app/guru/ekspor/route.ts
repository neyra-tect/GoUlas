import { daftarSubbab } from "@/lib/subbab";
import { rekapKelas } from "@/lib/server/guru";
import { BelumMasuk } from "@/lib/server/sesi";

/* Excel berbahasa Indonesia memakai titik koma sebagai pemisah kolom. */
const PEMISAH = ";";

function sel(nilai: string | number | null): string {
  const teks = nilai === null ? "" : String(nilai);
  /* Cegah formula injection: sel yang diawali = + - @ dijadikan teks. */
  const aman = /^[=+\-@]/.test(teks) ? `'${teks}` : teks;
  return /[";\n\r]/.test(aman) ? `"${aman.replace(/"/g, '""')}"` : aman;
}

export async function GET(request: Request) {
  const sekolah = new URL(request.url).searchParams.get("sekolah") ?? undefined;
  let baris;
  try {
    baris = await rekapKelas(sekolah);
  } catch (e) {
    if (e instanceof BelumMasuk) return new Response("Masuk sebagai pengajar dulu.", { status: 401 });
    console.error("[ekspor]", e);
    return new Response("Server sedang bermasalah.", { status: 500 });
  }

  const kepala = [
    "Nama",
    "Sekolah",
    ...daftarSubbab.map((s) => `Kuis ${s.huruf} (tertinggi)`),
    "Rata-rata kuis",
    "Tantangan terisi",
    "Resensi",
    "Nilai resensi",
    "Komentar pengajar",
  ];
  const isi = baris.map((r) => {
    const tertinggi = daftarSubbab.map((s) => {
      const daftar = r.kuis[s.id] ?? [];
      return daftar.length ? Math.max(...daftar.map((p) => p.skor)) : null;
    });
    const ada = tertinggi.filter((v): v is number => v !== null);
    return [
      r.siswa.nama,
      r.siswa.sekolah,
      ...tertinggi,
      ada.length ? Math.round(ada.reduce((a, b) => a + b, 0) / ada.length) : null,
      `${Object.keys(r.tantangan).length}/5`,
      r.resensi.status,
      r.resensi.total,
      r.resensi.komentarGuru,
    ];
  });
  const csv = "\uFEFF" + [kepala, ...isi].map((r) => r.map(sel).join(PEMISAH)).join("\r\n");
  const tanggal = new Date().toISOString().slice(0, 10);

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="rekap-goulas-${tanggal}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}

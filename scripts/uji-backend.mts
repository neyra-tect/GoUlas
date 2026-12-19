/* Uji cepat logika backend tanpa database: npx -y tsx --conditions=react-server scripts/uji-backend.mts */
import assert from "node:assert/strict";
import type { IsianResensi, KodeOpsi } from "../lib/kontrak";
import type { BarisResensi } from "../lib/server/progres";
process.env.SESSION_SECRET ??= "uji-rahasia-yang-panjangnya-lebih-dari-32-karakter";

const { kunciAkun, kunciSekolah, periksaIdentitas, sekolahDariKunci } = await import("../lib/akun");
const { soalPublik } = await import("../lib/soal-publik");
const { kunciSoal, nilaiKuis } = await import("../lib/server/soal");
const { kolomResensi } = await import("../lib/kontrak");
const { hitungTotalRubrik, kategoriResensi, nilaiSistemResensi, periksaUnsurResensi, rubrikAwal } = await import("../lib/rubrik");
const { cocokSandi, hashSandi } = await import("../lib/server/sandi");
const { segel, buka, sama } = await import("../lib/server/sesi");
const { petakanResensi, susunRekap } = await import("../lib/server/progres");
const { daftarSubbab } = await import("../lib/subbab");

assert.equal(kunciAkun("  Budi   Santoso ", "SMPN 1 Bojonegoro"), kunciAkun("budi santoso", "smpn 1  bojonegoro"));
assert.notEqual(kunciAkun("Budi", "SMPN 1"), kunciAkun("Budi", "SMPN 2"));
/* Variasi ketikan HP: apostrof miring, titik singkatan, dan tanda baca lain mengarah ke akun yang sama. */
assert.equal(kunciAkun("M. Abdul Ghofur", "BELI\u2019IN Sari Kedelai"), kunciAkun("m abdul ghofur", "beli'in sari kedelai"));
assert.equal(kunciAkun("Siti Nur-Aini", "SMP N 1, Bojonegoro"), kunciAkun("siti nur aini", "smp n 1 bojonegoro"));
assert.ok(periksaIdentitas("Siti", "--").sekolah, "sekolah tanpa huruf atau angka ditolak");
assert.ok(periksaIdentitas("B", "").nama && periksaIdentitas("B", "").sekolah);
assert.deepEqual(periksaIdentitas("Siti Aminah", "SMPN 2 Bojonegoro"), {});

for (const s of daftarSubbab) {
  assert.equal(soalPublik[s.id].length, s.jumlahSoal, `jumlah soal ${s.id}`);
  assert.equal(kunciSoal[s.id].length, s.jumlahSoal, `jumlah kunci ${s.id}`);
  soalPublik[s.id].forEach((q, i) => {
    assert.equal(q.id, `${s.id}-${i + 1}`);
    assert.ok(q.pilihan.some((p) => p.kode === kunciSoal[s.id][i].kunci), `kunci ${q.id} bukan opsi yang ada`);
    assert.ok(!("kunci" in q) && !("pembahasan" in q), `kunci bocor di ${q.id}`);
  });
}
const semuaBenar = Object.fromEntries(kunciSoal.b.map((k, i) => [i + 1, k.kunci])) as Record<number, KodeOpsi>;
assert.equal(nilaiKuis("b", semuaBenar).skor, 100);
const salahSatu: Record<number, KodeOpsi> = { 1: kunciSoal.a[0].kunci, 2: kunciSoal.a[1].kunci === "A" ? "B" : "A", 3: kunciSoal.a[2].kunci };
const hasil = nilaiKuis("a", salahSatu);
assert.deepEqual([hasil.benar, hasil.skor, hasil.hasilPerSoal[1].benar], [2, 67, false]);

assert.equal(
  hitungTotalRubrik({ identitasRingkasan: 4, unsurCerita: 4, penilaianBukti: 4, pilihanKata: 4, kalimatKepaduan: 4 }).skala100,
  100,
);

const resensiBaik: IsianResensi = {
  identitas: "Asal-usul Kayangan Api, cerita rakyat Bojonegoro, disadur oleh penulis buku.",
  ringkasan:
    "Ceritanya berkisah tentang seorang empu yang bertapa di tengah hutan. Ia membuat pusaka di dekat sumber api. Warga lalu menjaga api itu sampai sekarang.",
  tokoh: "Tokoh empu digambarkan tekun, terbukti ketika ia bertapa lama di hutan.",
  latar: "Cerita berlatar di hutan pada zaman dahulu, dengan suasana sunyi.",
  temaAlur: "Cerita ini bertema ketekunan. Alurnya maju karena peristiwanya berurutan.",
  penilaian:
    "Menurutku cerita ini menarik, karena tokohnya tekun, terbukti dari caranya bertapa. Namun, bagian akhirnya terlalu singkat.",
  pilihanKata: "Denotatif: api, nyala panas. Konotatif: buah tangan, artinya oleh-oleh.",
  kesimpulan: "Secara keseluruhan, legenda ini bagus dan cocok dibaca oleh siswa SMP.",
};
assert.deepEqual(periksaUnsurResensi(resensiBaik), {});
assert.equal(nilaiSistemResensi(resensiBaik, "dikirim"), 85);
assert.equal(nilaiSistemResensi(resensiBaik, "draf"), null, "draf belum dinilai");
assert.equal(kategoriResensi(85), "Sangat baik");
assert.equal(hitungTotalRubrik(rubrikAwal()).skala100, 85, "rubrik awal sama dengan nilai sistem");
for (const k of kolomResensi) {
  for (const asal of ["", "   ", "asdf", "api ".repeat(40), "hhhhh ".repeat(40), "... 123 ".repeat(40), k.pemandu]) {
    const isian = { ...resensiBaik, [k.kunci]: asal };
    assert.ok(periksaUnsurResensi(isian)[k.kunci], `${k.kunci} harus menolak "${asal.slice(0, 20)}"`);
    assert.equal(nilaiSistemResensi(isian, "dikirim"), null);
  }
}
const disalin = Object.fromEntries(kolomResensi.map((k) => [k.kunci, resensiBaik.ringkasan])) as IsianResensi;
assert.equal(Object.keys(periksaUnsurResensi(disalin)).length, 7, "teks yang disalin ke semua bagian ditolak");

const barisResensi: BarisResensi = {
  isian: resensiBaik, status: "dikirim", diperbarui: null, dikirim_pada: null, nilai_rubrik: null, total: null, komentar_guru: null, dinilai_pada: null,
};
assert.equal(petakanResensi(barisResensi).total, 85, "nilai sistem muncul tanpa guru");
assert.equal(petakanResensi({ ...barisResensi, isian: { ...resensiBaik, latar: "" } }).total, null, "nilai sistem hilang bila unsur dihapus");
assert.equal(petakanResensi({ ...barisResensi, nilai_rubrik: { ...rubrikAwal(), pilihanKata: 1 }, total: 75 }).total, 75, "nilai guru menggantikan nilai sistem");

const rekap = susunRekap(
  { id: "x", nama: "Budi", sekolah: "SMPN 1", kunci: "budi|smpn 1", dibuat: "2026-12-18T00:00:00Z" },
  [
    { id: 2, subbab: "a", jawaban: {}, hasil_per_soal: [], benar: 3, total: 3, skor: 100, dikirim_pada: "2026-12-18T02:00:00Z" },
    { id: 1, subbab: "a", jawaban: {}, hasil_per_soal: [], benar: 1, total: 3, skor: 33, dikirim_pada: "2026-12-18T01:00:00Z" },
  ],
  [{ subbab: "c", teks: "Menurutku …", diperbarui: "2026-12-18T00:00:00Z", skor_guru: null, komentar_guru: null }],
  null,
);
assert.deepEqual(rekap.kuis.a?.map((p) => p.skor), [33, 100], "percobaan urut dari yang lama");
assert.deepEqual(rekap.selesai, { a: true });
assert.equal(rekap.resensi.status, "belum");
assert.equal(rekap.resensi.isian.kesimpulan, "");
assert.equal(rekap.tantangan.c?.komentarGuru, "");

const exp = Math.floor(Date.now() / 1000) + 60;
const token = segel({ p: "siswa", id: "11111111-1111-1111-1111-111111111111", exp });
assert.deepEqual(buka(token), { p: "siswa", id: "11111111-1111-1111-1111-111111111111", exp });
const [data, tanda] = token.split(".");
const palsu = Buffer.from(JSON.stringify({ p: "guru", exp })).toString("base64url");
assert.equal(buka(`${palsu}.${tanda}`), null, "muatan diubah harus ditolak");
assert.equal(buka(`${data}.${tanda.slice(0, -2)}xx`), null, "tanda diubah harus ditolak");
assert.equal(buka(segel({ p: "guru", id: "x", exp: exp - 120 })), null, "token kedaluwarsa harus ditolak");
assert.equal(buka(undefined), null);
assert.ok(sama("rahasia", "rahasia") && !sama("rahasia", "rahasiA") && !sama("a", "ab"));

/* Pengajar dan siswa dianggap satu sekolah walau ejaan tanda baca dan huruf besarnya beda. */
assert.equal(sekolahDariKunci(kunciAkun("Budi | Andi", "SMP N. 1, Bojonegoro")), kunciSekolah("smp n 1 bojonegoro"));
assert.notEqual(sekolahDariKunci(kunciAkun("Budi", "SMPN 11")), kunciSekolah("SMPN 1"));
assert.ok(!/[%_\\|]/.test(kunciSekolah("100%_SMP\\|1")), "kunci sekolah bebas wildcard like");

/* Awalan pencarian pengajar harus berhenti di batas nama: "Rina" tidak boleh menemukan "Rina Wulandari". */
assert.ok(kunciAkun("Rina  WULANDARI", "SMPN 1").startsWith(kunciAkun("rina wulandari", "")));
assert.ok(!kunciAkun("Rina Wulandari", "SMPN 1").startsWith(kunciAkun("Rina", "")));
const hash = await hashSandi("sandi-pengajar");
assert.ok(!hash.includes("sandi-pengajar") && hash !== (await hashSandi("sandi-pengajar")), "hash bergaram");
assert.ok(await cocokSandi("sandi-pengajar", hash));
for (const [sandi, simpan] of [["sandi-Pengajar", hash], ["", hash], ["sandi-pengajar", null], ["", ""], ["x", "scrypt$$"]] as const) {
  assert.equal(await cocokSandi(sandi, simpan), false);
}

console.log("Semua uji backend lulus.");

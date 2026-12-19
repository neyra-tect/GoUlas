/* Aturan identitas siswa: login cukup nama dan sekolah. Dipakai server (kunci akun) dan form (validasi). */

export function rapikan(teks: string): string {
  return teks.normalize("NFKC").replace(/\s+/g, " ").trim();
}

/*
 * Bentuk pembanding: huruf kecil, tanpa tanda baca, spasi tunggal. Keyboard HP sering mengganti ' menjadi ’,
 * dan siswa menulis "M. Abdul" atau "M Abdul" bergantian; semuanya harus mengarah ke akun yang sama.
 */
function bandingkan(teks: string): string {
  return rapikan(teks)
    .toLowerCase()
    .replace(/[\p{P}\p{S}]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/* Sekolah dalam bentuk pembanding. Hanya berisi huruf, angka, dan spasi, jadi aman dipakai dalam pola like. */
export function kunciSekolah(sekolah: string): string {
  return bandingkan(sekolah);
}

/* Bagian sekolah dari kunciAkun. Tanda | tidak mungkin muncul di nama karena sudah dibuang bandingkan(). */
export function sekolahDariKunci(kunci: string): string {
  return kunci.slice(kunci.lastIndexOf("|") + 1);
}

/* Untuk form pengajar, yang disapa dengan "Anda". */
export function periksaNama(nama: string): string | null {
  return nama.length >= 2 && nama.length <= 80 && /\p{L}/u.test(nama) ? null : "Tulis nama lengkap Anda.";
}

export const SANDI_MIN = 8;
export const SANDI_MAKS = 200;

/* "M. Abdul  Ghofur" + "BELI’IN Sari" dan "m abdul ghofur" + "beli'in sari" adalah akun yang sama. */
export function kunciAkun(nama: string, sekolah: string): string {
  return `${bandingkan(nama)}|${bandingkan(sekolah)}`;
}

export function periksaIdentitas(nama: string, sekolah: string): { nama?: string; sekolah?: string } {
  const galat: { nama?: string; sekolah?: string } = {};
  const n = rapikan(nama);
  const s = rapikan(sekolah);
  if (n.length < 2) galat.nama = "Tulis nama lengkap kalian.";
  else if (n.length > 80) galat.nama = "Nama terlalu panjang.";
  else if (!/\p{L}/u.test(n)) galat.nama = "Nama harus berisi huruf.";
  if (s.length < 2) galat.sekolah = "Tulis nama sekolah kalian.";
  else if (s.length > 120) galat.sekolah = "Nama sekolah terlalu panjang.";
  else if (!/[\p{L}\p{N}]/u.test(s)) galat.sekolah = "Nama sekolah harus berisi huruf atau angka.";
  return galat;
}

import "server-only";
import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";

const PANJANG = 64;

function turunkan(sandi: string, garam: Buffer): Promise<Buffer> {
  return new Promise((ok, gagal) =>
    scrypt(sandi.normalize("NFKC"), garam, PANJANG, (e, hasil) => (e ? gagal(e) : ok(hasil))),
  );
}

export async function hashSandi(sandi: string): Promise<string> {
  const garam = randomBytes(16);
  return `scrypt$${garam.toString("base64url")}$${(await turunkan(sandi, garam)).toString("base64url")}`;
}

/* Tanpa hash tersimpan, scrypt tetap dijalankan supaya lama jawaban tidak membocorkan akun mana yang ada. */
export async function cocokSandi(sandi: string, tersimpan: string | null): Promise<boolean> {
  const [skema, garam, hash] = (tersimpan ?? "").split("$");
  const harap = Buffer.from(hash ?? "", "base64url");
  const hasil = await turunkan(sandi, Buffer.from(garam ?? "", "base64url"));
  return skema === "scrypt" && harap.length === PANJANG && timingSafeEqual(hasil, harap);
}

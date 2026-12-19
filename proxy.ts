import { NextResponse, type NextRequest } from "next/server";

/*
 * Pemeriksaan cepat saja: tanpa cookie guru, /guru dialihkan ke halaman masuk.
 * Keabsahan cookie tetap diperiksa di server (lib/server/sesi.ts) pada setiap data yang diambil.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (pathname === "/guru/masuk" || pathname === "/guru/daftar") return NextResponse.next();
  if (!request.cookies.has("goulas_guru")) {
    const url = new URL("/guru/masuk", request.url);
    url.searchParams.set("lanjut", pathname + search);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/guru", "/guru/:path*"],
};

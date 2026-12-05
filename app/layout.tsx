import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { DuniaLatar } from "@/components/dunia/dunia-latar";
import { Providers } from "@/components/providers";
import { SiteHeader } from "@/components/site-header";
import { skripTema } from "@/lib/tema-skrip";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "opsz"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "GoUlas: Mengulas Legenda Bojonegoro",
    template: "%s · GoUlas",
  },
  description:
    "Media belajar mengulas karya fiksi untuk siswa kelas VIII SMP lewat Legenda Asal Usul Bojonegoro.",
};

export const viewport: Viewport = {
  themeColor: "#05071a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      data-gerak="hidup"
      data-tema="malam"
      suppressHydrationWarning
      className={`${jakarta.variable} ${fraunces.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: skripTema }} />
      </head>
      <body className="h-full overflow-hidden">
        <Providers>
          <DuniaLatar />
          <SiteHeader />
          {/* Setiap halaman pas satu layar; isi panjang dibagi ke beberapa layar oleh <Panggung>. */}
          <main id="isi" className="relative z-10 h-dvh">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}

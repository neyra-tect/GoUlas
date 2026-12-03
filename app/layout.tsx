import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { DuniaLatar } from "@/components/dunia/dunia-latar";
import { Providers } from "@/components/providers";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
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
    <html lang="id" data-gerak="hidup" className={`${jakarta.variable} ${fraunces.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Providers>
          <DuniaLatar />
          <SiteHeader />
          <main id="isi" className="relative z-10 flex-1">
            {children}
          </main>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}

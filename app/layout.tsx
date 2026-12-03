import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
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

export const metadata: Metadata = {
  title: {
    default: "GoUlas: Mengulas Legenda Bojonegoro",
    template: "%s · GoUlas",
  },
  description:
    "Media belajar mengulas karya fiksi untuk siswa kelas VIII SMP lewat Legenda Asal Usul Bojonegoro.",
};

export const viewport: Viewport = {
  themeColor: "#faf5ec",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" data-gerak="hidup" className={`${jakarta.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Providers>
          <SiteHeader />
          <main id="isi" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}

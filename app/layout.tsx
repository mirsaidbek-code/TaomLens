import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { MavzuProvider } from "@/components/MavzuProvider";
import { TilProvider } from "@/components/TilProvider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext", "cyrillic"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "latin-ext", "cyrillic"],
});

export const metadata: Metadata = {
  title: "TaomLens",
  description:
    "Ovqatni rasmga oling — kaloriya va BJU'ni AI hisoblab beradi.",
};

const MAVZU_SKRIPT = `(function(){try{var s=localStorage.getItem('taomlens_mavzu');var d=s?s==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="uz"
      suppressHydrationWarning
      className={`${inter.variable} ${manrope.variable} h-full`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: MAVZU_SKRIPT }} />
      </head>
      <body className="min-h-full flex flex-col">
        <MavzuProvider>
          <TilProvider>{children}</TilProvider>
        </MavzuProvider>
      </body>
    </html>
  );
}

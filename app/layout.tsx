import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uz" className={`${inter.variable} ${manrope.variable} h-full`}>
      <body className="min-h-full flex flex-col">
        <TilProvider>{children}</TilProvider>
      </body>
    </html>
  );
}

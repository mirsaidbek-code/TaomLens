import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "TaomLens — AI Kaloriya Hisoblagich",
    short_name: "TaomLens",
    description:
      "Ovqatni rasmga oling — kaloriya va BJU'ni AI hisoblab beradi.",
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#f7faf5",
    theme_color: "#2e7d4f",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}

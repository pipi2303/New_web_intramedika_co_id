import type { Metadata } from "next";

/** Alamat utama website (dipakai untuk metadata, sitemap, dan robots.txt). */
export const SITE_URL = "https://www.intramedika.co.id";

/** Pengaturan Open Graph bersama, agar halaman turunan tetap membawa gambar pratinjau & nama situs. */
export const OG_BASE: NonNullable<Metadata["openGraph"]> = {
  type: "website",
  locale: "id_ID",
  siteName: "Intramedika",
  images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "Intramedika – Platform Digital Kesehatan Terintegrasi" }],
};

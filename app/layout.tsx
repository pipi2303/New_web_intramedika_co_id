import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { LangProvider, LANG_BOOT_SCRIPT } from "@/lib/i18n";
import { ModalProvider } from "@/components/ModalProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Modals from "@/components/modals";
import WaButton from "@/components/WaButton";
import { SITE_URL } from "@/lib/site";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const DESCRIPTION =
  "Intramedika menghadirkan platform ekosistem digital kesehatan terintegrasi — SIMRS rumah sakit, sistem Puskesmas, klinik, dan Posyandu AI — terhubung dengan SATUSEHAT dan BPJS Kesehatan.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Intramedika – Platform Digital Kesehatan Terintegrasi",
    template: "%s | Intramedika",
  },
  description: DESCRIPTION,
  applicationName: "Intramedika",
  keywords: [
    "Intramedika",
    "SIMRS",
    "sistem informasi rumah sakit",
    "sistem informasi Puskesmas",
    "aplikasi klinik",
    "rekam medis elektronik",
    "SATUSEHAT",
    "BPJS Kesehatan",
    "Posyandu AI",
    "transformasi digital kesehatan",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    siteName: "Intramedika",
    title: "Intramedika – Platform Digital Kesehatan Terintegrasi",
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "Intramedika – Platform Digital Kesehatan Terintegrasi",
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" data-scroll-behavior="smooth" className={jakarta.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: LANG_BOOT_SCRIPT }} />
      </head>
      <body>
        <LangProvider>
          <ModalProvider>
            <Navbar />
            {children}
            <Footer />
            <Modals />
            <WaButton />
          </ModalProvider>
        </LangProvider>
      </body>
    </html>
  );
}

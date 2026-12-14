import Hero from "@/components/sections/Hero";
import Tantangan from "@/components/sections/Tantangan";
import SolusiIntramedika from "@/components/sections/SolusiIntramedika";
import Interoperabilitas from "@/components/sections/Interoperabilitas";
import Ekosistem from "@/components/sections/Ekosistem";
import ArsitekturSolusi from "@/components/sections/ArsitekturSolusi";
import JaringanLayanan from "@/components/sections/JaringanLayanan";
import SolusiPemerintah from "@/components/sections/SolusiPemerintah";
import PlatformDigital from "@/components/sections/PlatformDigital";
import PortofolioProduk from "@/components/sections/PortofolioProduk";
import PengalamanPasien from "@/components/sections/PengalamanPasien";
import InteraksiDigital from "@/components/sections/InteraksiDigital";
import TentangIntramedika from "@/components/sections/TentangIntramedika";
import MengapaIntramedika from "@/components/sections/MengapaIntramedika";
import Faq from "@/components/sections/Faq";

export default function HomePage() {
  return (
    <main id="app">
      <Hero />
      <Tantangan />
      <SolusiIntramedika />
      <Interoperabilitas />
      <Ekosistem />
      {/* <ArsitekturSolusi /> */}
      <JaringanLayanan />
      {/* <SolusiPemerintah /> */}
      <PlatformDigital />
      <PortofolioProduk />
      {/* <PengalamanPasien /> */}
      <InteraksiDigital />
      <TentangIntramedika />
      <MengapaIntramedika />
      <Faq />
    </main>
  );
}

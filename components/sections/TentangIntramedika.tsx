"use client";

import Link from "next/link";
import Icon from "@/components/Icon";
import { useLang } from "@/lib/i18n";

const VALUES = [
  { icon: "heart", label: "Berpusat pada pasien" },
  { icon: "share-2", label: "Kolaborasi berkelanjutan" },
  { icon: "zap", label: "Inovasi berdampak" },
] as const;

export default function TentangIntramedika() {
  const { t } = useLang();

  return (
    <section id="tentang" className="relative overflow-hidden bg-gradient-to-br from-[#e3f8ec] via-[#f3fcf6] to-[#dff6e8]">
      {/* Gelombang dekoratif di bawah */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-28 md:h-40"
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
      >
        <path d="M0 40 C 300 160, 700 180, 1000 120 S 1350 20, 1440 30 V200 H0 Z" fill="#bfeed3" opacity=".55" />
        <path d="M0 140 C 350 90, 800 210, 1100 160 S 1380 110, 1440 120 V200 H0 Z" fill="#9fe3bd" opacity=".6" />
      </svg>

      <div className="relative max-w-7xl mx-auto px-5 py-16 md:py-24 grid lg:grid-cols-[5fr_7fr] gap-12 lg:gap-16 items-center">
        {/* Kiri: ikon dengan lingkaran konsentris */}
        <div className="relative flex flex-col items-center text-center py-10">
          <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
            <span className="absolute w-[300px] h-[300px] md:w-[440px] md:h-[440px] rounded-full border border-g6/10" />
            <span className="absolute w-[230px] h-[230px] md:w-[330px] md:h-[330px] rounded-full border border-g6/15" />
            <span className="absolute w-[160px] h-[160px] md:w-[230px] md:h-[230px] rounded-full border border-g6/20 bg-white/40" />
          </div>
          <div
            aria-hidden="true"
            className="relative flex items-center justify-center w-28 h-28 md:w-36 md:h-36 rounded-[28px] md:rounded-[34px] bg-gradient-to-br from-[#0891b2] to-g6 shadow-[0_18px_40px_rgba(11,93,46,0.25)]"
          >
            <span className="absolute w-14 md:w-[72px] h-4 md:h-5 bg-white rounded-sm" />
            <span className="absolute h-14 md:h-[72px] w-4 md:w-5 bg-white rounded-sm" />
          </div>
          <p className="relative mt-6 text-2xl md:text-[1.9rem] font-extrabold text-g9">{t("Indonesia Lebih Sehat")}</p>
          <p className="relative mt-2 text-base md:text-lg text-slate-600">{t("Bersama teknologi yang menghubungkan")}</p>
        </div>

        {/* Kanan: teks */}
        <div>
          <span className="inline-flex items-center gap-2 text-sm md:text-base font-extrabold tracking-wide text-g6">
            <span aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-g6" />
            {t("TENTANG KAMI")}
          </span>
          <h2 className="mt-4 text-3xl md:text-[2.75rem] font-extrabold leading-[1.2] text-navy">
            {t("Tentang Intramedika: Teknologi untuk", "tentang")}{" "}
            <span className="text-g9">{t("Indonesia", "tentang")}</span>{" "}
            <span className="relative inline-block text-g9">
              {t("Lebih Sehat", "tentang")}
              <svg
                aria-hidden="true"
                className="absolute left-0 -bottom-2 w-full h-3"
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
              >
                <path d="M2 9 C 60 1, 140 1, 198 7" stroke="#22c55e" strokeWidth="3" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </h2>
          <p className="mt-8 text-base md:text-lg leading-relaxed text-[#24406b]">
            {t(
              "Intramedika adalah mitra transformasi digital kesehatan yang menghubungkan fasilitas kesehatan, tenaga medis, pemerintah, dan masyarakat dalam satu ekosistem yang terintegrasi.",
            )}
          </p>
          <p className="mt-4 text-base md:text-lg leading-relaxed text-[#24406b]">
            {t(
              "Kami percaya teknologi harus memudahkan pelayanan, bukan menambah kerumitan. Melalui solusi yang interoperabel, aman, dan relevan dengan kebutuhan Indonesia, kami membantu menghadirkan layanan kesehatan yang lebih baik bagi semua.",
            )}
          </p>
          <ul className="mt-7 flex flex-wrap gap-3">
            {VALUES.map((v) => (
              <li
                key={v.label}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/80 shadow-[0_2px_10px_rgba(15,23,42,0.06)] text-sm font-bold text-g9"
              >
                <Icon name={v.icon} className="w-5 h-5" />
                {t(v.label)}
              </li>
            ))}
          </ul>
          <Link
            href="#beranda"
            className="mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-g9 hover:bg-dk text-white font-bold shadow-[0_10px_24px_rgba(11,93,46,0.3)] transition-colors"
          >
            {t("Kenali Intramedika")}
            <Icon name="arrow-right" className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

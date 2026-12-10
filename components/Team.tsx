"use client";

import { useState, useEffect } from "react";
import { useLang } from "@/lib/i18n";

type Member = {
  photo?: string;
  photoPosition?: string;
  name: string;
  role: string;
  experience: string[];
  hideExperienceHeading?: boolean;
  bio?: string[];
};

export type TeamKey = "manajemen" | "healthcare";

/** Halaman tim di menu Profil (dipakai juga oleh Navbar & Footer). Label = judul halaman. */
export const TEAM_PAGES = [
  { key: "manajemen", href: "/jajaran-manajemen/", label: "Jajaran Manajemen" },
  { key: "healthcare", href: "/healthcare-specialists/", label: "Jajaran Healthcare Specialists" },
] as const;

const TEAMS: Record<TeamKey, { intro: string; members: Member[] }> = {
  manajemen: {
    intro: "Pemimpin berpengalaman yang mendorong transformasi digital kesehatan Indonesia.",
    members: [
      {
        photo: "/assets/tim/rivelino-hasugian-framed.webp",
        name: "Rivelino Hasugian",
        role: "Chief Executive Officer",
        experience: [
          "Sales Director – Technology, Oracle Indonesia (2025–2026).",
          "Head of Sales – Cloud Platform, Public Sector, Oracle Indonesia (2018–2025).",
          "Senior Sales Manager – Middleware, Public Sector, Oracle Indonesia (2011–2018).",
        ],
        bio: [
          "Rivelino Hasugian adalah pemimpin teknologi dan pengembangan bisnis dengan pengalaman lebih dari dua dekade di bidang teknologi informasi, transformasi digital, dan solusi enterprise. Sebagai Direktur Utama sekaligus Pendiri Intramedika, ia memimpin pengembangan ekosistem teknologi kesehatan terintegrasi yang memanfaatkan kecerdasan buatan (AI), komputasi awan, dan analitik data untuk mendukung transformasi layanan kesehatan di Indonesia.",
          "Sebelum mendirikan Intramedika, Rivelino berkarier selama 14 tahun di Oracle Indonesia. Ia pernah mengemban sejumlah posisi strategis, di antaranya Sales Director – Technology (2025–2026), Head of Sales – Cloud Platform, Public Sector (2018–2025), serta Senior Sales Manager – Middleware, Public Sector (2011–2018). Dalam berbagai peran tersebut, ia berkontribusi pada pengembangan bisnis teknologi enterprise dan mendampingi organisasi publik serta pemerintahan dalam merancang peta jalan, desain, arsitektur, dan implementasi sistem inti maupun program teknologi berskala kompleks.",
          "Rivelino juga menaruh perhatian besar pada pengembangan teknologi untuk sektor kesehatan. Selama berkarier di Oracle, ia terlibat dalam diskusi dan forum dan menjadi pembicara bersama Perhimpunan Rumah Sakit Seluruh Indonesia (PERSI) mengenai transformasi dan inovasi digital layanan kesehatan. Topik yang dibahas mencakup kesiapan penerapan rekam medis elektronik (EMR), serta pemanfaatan teknologi, analitik, keamanan data, komputasi awan, dan kecerdasan buatan untuk mendukung modernisasi operasional rumah sakit.",
          "Dengan latar belakang pendidikan teknik dari Institut Teknologi Bandung (ITB) dan pengalaman luas dalam kepemimpinan bisnis serta teknologi enterprise, Rivelino membawa perspektif strategis dalam mendorong inovasi dan membangun kolaborasi lintas sektor.",
          "Di bawah kepemimpinannya, Intramedika berkomitmen menghadirkan ekosistem teknologi kesehatan berstandar enterprise global yang inovatif, berkualitas, terintegrasi, dan adaptif. Melalui pemanfaatan kecerdasan buatan, Intramedika berupaya meningkatkan kualitas layanan, memperluas akses dan kolaborasi dalam ekosistem kesehatan, serta mempercepat transformasi digital layanan kesehatan di Indonesia.",
        ],
      },
      {
        photo: "/assets/tim/bambang-h-purnomo-framed.webp",
        name: "Bambang H. Purnomo",
        role: "Chief of Strategic Business Development & Portfolio",
        experience: [
          "Director at Deloitte Consulting",
          "Director KPMG Consulting",
          "CEO Signet Pratama – TelkomSigma",
          "CEO Sigma Solusi Integrasi – TelkomSigma",
        ],
        bio: [
          "Bambang H. Purnomo merupakan seorang profesional dan pemimpin senior dengan pengalaman panjang lebih dari 35 tahun dalam konsultasi manajemen, layanan advisory, pengembangan bisnis strategis, serta industri teknologi informasi dan telekomunikasi. Saat ini, beliau menjabat sebagai Kepala Pengembangan Bisnis Strategis PT Intramedika, dengan tanggung jawab dalam mengarahkan strategi pertumbuhan perusahaan, pengembangan kemitraan, serta penguatan posisi bisnis dalam ekosistem teknologi kesehatan Indonesia.",
          "Sepanjang perjalanan kariernya, beliau pernah menduduki berbagai posisi kepemimpinan di sejumlah perusahaan terkemuka, termasuk sebagai Direktur Deloitte Consulting dan Direktur KPMG Consulting. Dalam perannya di kedua perusahaan konsultan global tersebut, beliau memiliki pengalaman dalam bidang konsultasi bisnis, advisory, strategi perusahaan, serta pengembangan solusi untuk mendukung transformasi dan peningkatan kinerja organisasi.",
          "Sebelumnya, beliau juga pernah berkiprah di TelkomSigma sebagai Presiden Direktur PT. Signet Pratama, IT Systems Integrator untuk industri Government & Publik Sector, dan Presiden Direktur PT Sigma Solusi Integrasi, Platinum Partner Oracle. Beliau juga pernah memegang sejumlah posisi strategis lainnya di lingkungan industri teknologi informasi. Pengalaman tersebut mencakup kepemimpinan perusahaan, pengembangan bisnis, pemasaran, pengelolaan hubungan pelanggan, serta pengembangan solusi teknologi enterprise. Rekam jejaknya juga mencakup keterlibatan dalam pengembangan bisnis teknologi melalui berbagai perusahaan nasional dan multinasional.",
          "Dengan kombinasi pengalaman di perusahaan konsultan global dan kepemimpinan di industri teknologi, Bambang membawa perspektif strategis dalam mengintegrasikan kebutuhan bisnis, inovasi teknologi, dan pengembangan organisasi. Di Intramedika, beliau berperan dalam memperkuat arah pengembangan bisnis strategis, membangun kolaborasi dengan berbagai pemangku kepentingan, serta mendorong pengembangan ekosistem teknologi kesehatan yang terintegrasi dan berkelanjutan guna mendukung transformasi digital layanan kesehatan di Indonesia.",
        ],
      },
      {
        photo: "/assets/tim/tavri-deviyan-framed.webp",
        name: "Tavri Deviyan",
        role: "Chief of Health Informatics",
        experience: [
          "Chief Information Officer, Pondok Indah Healthcare Group",
          "IT Group Head, RS Pondok Indah",
          "IT Manager, PT Mattel Indonesia",
          "Business Development Manager, Sure Indonesia",
        ],
        bio: [
          "Tavri Deviyan merupakan profesional senior di bidang teknologi informasi dengan pengalaman lebih dari 34 tahun dalam Information Technology Management dan Project Management, dengan fokus keahlian pada industri rumah sakit dan Healthcare Information Technology (Healthcare IT). Beliau memiliki pengalaman dalam merancang, mengembangkan, dan mengimplementasikan solusi teknologi untuk mendukung pengelolaan serta transformasi digital layanan kesehatan, dengan pemahaman yang mencakup kebutuhan operasional rumah sakit, tata kelola TI, dan integrasi sistem.",
          "Dalam perjalanan kariernya, beliau pernah menjabat sebagai Chief (Group Manager) Information Technology di Pondok Indah Health Care Group, serta memimpin dan terlibat dalam berbagai proyek Healthcare IT di sejumlah rumah sakit. Pengalaman profesionalnya juga mencakup peran sebagai Senior Manager – Solution Architecture di PT NEC Indonesia, konsultan independen untuk proyek manajemen dan audit TI rumah sakit serta industri agriculture. Selain sektor kesehatan, beliau memiliki pengalaman kepemimpinan teknologi informasi di industri keuangan melalui jabatannya sebagai Assistant Vice President – System and Technology di PT Bank Duta Tbk., serta di industri manufaktur sebagai Manager – Information Technology di PT Mattel Indonesia dan Senior System Analyst di PT Branta Mulia Tbk.",
          "Portofolio proyek Healthcare IT-nya meliputi RS Pondok Indah, RS Puri Indah, RS YARSI, RSUD dr. Zainoel Abidin, RSUD Subang, RSUD Ainun Habibie, RSUD Raja Ahmad Tabib, RS Citra Arafiq, dan RS Graha Hermine Batam.",
          "Kontribusi beliau mencakup implementasi Integrated Hospital Information System, Hospital ERP, sistem administrasi dan penagihan pasien, appointment, CRM, document management, HRIS, serta integrasi sistem keuangan Oracle. Kompetensinya meliputi solution architecture, presales, project management, fit-gap analysis, implementasi sistem, IT audit, dan tata kelola TI. Beliau juga memiliki sertifikasi Certified Health Consultant dari IKKESINDO/BNSP serta ICT Project Management dari UGM/BNSP, yang memperkuat kapasitasnya dalam mendukung perencanaan dan pelaksanaan inisiatif transformasi digital di lingkungan pelayanan kesehatan.",
        ],
      },
      {
        photo: "/assets/tim/abiathar-framed.webp",
        name: "dr. Abiathar, M.Sc",
        role: "VP Strategy & Healthcare Ecosystem Partnership",
        experience: [
          "Product Manager & National Sales Manager (NSM) · Industri Alat Kesehatan (2000–2021)",
          "Product Manager · PT Mahakam Beta Farma (2006–2011)",
          "Product Manager · Soho Pharmaceutical (2006–2011)",
        ],
        bio: [
          "dr. Abiathar, M.Sc merupakan seorang profesional di bidang kesehatan dengan pengalaman lebih dari dua dekade dalam industri alat kesehatan dan farmasi, khususnya pada pengembangan produk, strategi pemasaran, serta pengelolaan penjualan nasional. Saat ini, beliau menjabat sebagai Vice President Strategi & Kemitraan Ekosistem Layanan Kesehatan PT Intramedika, dengan fokus pada pengembangan strategi ekosistem layanan kesehatan, penguatan kemitraan strategis, serta kolaborasi dengan berbagai pemangku kepentingan dalam industri kesehatan.",
          "Sepanjang perjalanan kariernya, beliau memiliki pengalaman di industri alat kesehatan pada periode 2000 hingga 2021, dengan menduduki posisi strategis sebagai Product Manager dan National Sales Manager (NSM). Dalam peran tersebut, beliau berpengalaman dalam pengelolaan portofolio produk, pengembangan strategi pemasaran, pengelolaan jaringan distribusi, serta pengembangan penjualan di pasar alat kesehatan nasional. Pengalaman ini memberikan pemahaman mengenai dinamika industri alat kesehatan, kebutuhan fasilitas pelayanan kesehatan, serta hubungan antara inovasi produk dan kebutuhan tenaga medis.",
          "Selain industri alat kesehatan, beliau juga memiliki pengalaman di industri farmasi pada periode 2006 hingga 2011 sebagai Product Manager di PT Mahakam Beta Farma dan Soho Pharmaceutical. Pengalaman tersebut memperkuat kompetensinya dalam pengelolaan produk farmasi, strategi pemasaran, pengembangan pasar, serta pemahaman terhadap kebutuhan industri farmasi dan ekosistem pelayanan kesehatan.",
          "Dengan kombinasi pengalaman lebih dari dua dekade di industri alat kesehatan dan farmasi, beliau membawa perspektif strategis yang menghubungkan kebutuhan klinis, pengembangan produk, industri kesehatan, dan pengembangan pasar. Di Intramedika, beliau berperan dalam mengembangkan strategi kemitraan dan kolaborasi lintas sektor, mencakup fasilitas pelayanan kesehatan, tenaga medis, industri farmasi, perusahaan alat kesehatan, serta mitra teknologi. Melalui pendekatan tersebut, beliau turut mendorong terbentuknya ekosistem layanan kesehatan yang kolaboratif, terintegrasi, dan berkelanjutan guna mendukung percepatan transformasi digital serta peningkatan kualitas pelayanan kesehatan di Indonesia.",
        ],
      },
    ],
  },
  healthcare: {
    intro: "Para spesialis kesehatan kami yang mendukung transformasi layanan kesehatan digital Indonesia.",
    members: [
      {
        photo: "/assets/tim/lucy-widasari-framed.webp",
        name: "Dr. dr. Lucy Widasari, M.Si",
        role: "Strategic Healthcare Innovation Advisor – Intramedika Board of Healthcare Excellence",
        experience: ["Peneliti, Dosen, Penulis, Dokter Medis"],
        hideExperienceHeading: true,
        bio: [
          "Dr. dr. Lucy Widasari, M.Si merupakan seorang dokter, akademisi, peneliti, dan praktisi kesehatan masyarakat dengan pengalaman dalam bidang ilmu gizi, kesehatan ibu dan anak, serta pengembangan program kesehatan berbasis bukti. Saat ini, beliau menjabat sebagai Penasihat Inovasi Strategis Layanan Kesehatan pada Dewan Keunggulan Kesehatan Intramedika, dengan peran dalam memberikan perspektif keilmuan, rekomendasi strategis, serta arahan inovasi untuk pengembangan ekosistem layanan kesehatan yang terintegrasi dan berorientasi pada peningkatan kualitas kesehatan masyarakat.",
          "Dalam perjalanan akademiknya, beliau menyelesaikan pendidikan kedokteran di Fakultas Kedokteran Universitas Kristen Indonesia (UKI), meraih gelar Magister Sains Ilmu Gizi dari Universitas Sebelas Maret (UNS), serta memperoleh gelar Doktor Ilmu Kesehatan Masyarakat dengan fokus ilmu gizi dari Universitas Hasanuddin (UNHAS). Beliau juga memperoleh penghargaan sebagai Alumni Terbaik Program Doktor Universitas Hasanuddin pada periode akademik 2018/2019. Saat ini, beliau aktif sebagai dosen tetap di Universitas Aufa Royhan Padangsidimpuan dan terus mengembangkan kontribusi akademik melalui penelitian, publikasi ilmiah, serta penulisan berbagai bahan ajar dan buku kesehatan.",
          "Di tingkat nasional, beliau memiliki pengalaman sebagai tenaga ahli dan konsultan dalam berbagai program strategis kesehatan masyarakat, khususnya percepatan pencegahan dan penurunan stunting. Beliau pernah terlibat dalam Tim Percepatan Pencegahan Anak Kerdil (TP2AK) di Sekretariat Wakil Presiden Republik Indonesia, berkontribusi dalam evaluasi Strategi Nasional Percepatan Pencegahan Stunting periode 2019–2021, serta menjadi tenaga ahli dalam program percepatan penurunan stunting yang dikoordinasikan oleh BKKBN. Beliau juga dipercaya sebagai Pelatih Utama Riset Kesehatan Dasar (Riskesdas) 2018 oleh Badan Penelitian dan Pengembangan Kesehatan Kementerian Kesehatan Republik Indonesia.",
          "Sebagai peneliti dan penulis, bidang keahlian beliau mencakup gizi masyarakat, gizi klinis, kesehatan ibu dan anak, serta intervensi gizi pada periode 1.000 Hari Pertama Kehidupan (HPK). Penelitiannya antara lain mencakup pendekatan longitudinal dalam pemantauan status gizi sejak masa prakonsepsi hingga kehamilan dan outcome kelahiran. Beliau juga aktif menghasilkan bahan ajar kedokteran, buku referensi, serta berbagai publikasi ilmiah yang mendukung pengembangan ilmu pengetahuan dan praktik kesehatan berbasis bukti.",
          "Dengan latar belakang kedokteran, keilmuan gizi, pengalaman penelitian, serta keterlibatan dalam pengembangan kebijakan kesehatan nasional, beliau membawa perspektif multidisipliner dalam mendorong inovasi layanan kesehatan. Melalui perannya di Intramedika, beliau berkontribusi dalam memberikan arahan strategis terhadap pengembangan solusi kesehatan berbasis ilmu pengetahuan, penguatan kualitas layanan klinis, serta integrasi inovasi teknologi dan kecerdasan buatan guna mendukung pembangunan ekosistem kesehatan Indonesia yang lebih berkualitas, inklusif, dan berkelanjutan.",
        ],
      },
      {
        photo: "/assets/tim/tommy-p-sibuea-framed.webp",
        name: "dr. Tommy P Sibuea, Sp. PD, FINASIM",
        role: "Strategic Healthcare Innovation Advisor – Intramedika Board of Healthcare Excellence",
        experience: ["Dokter Medis"],
        hideExperienceHeading: true,
        bio: [
          "dr. Tommy P. Sibuea, Sp. PD, FINASIM merupakan seorang dokter spesialis penyakit dalam dengan pengalaman di bidang pelayanan medis, penanganan penyakit dewasa, serta pengembangan praktik kedokteran berbasis ilmu pengetahuan. Saat ini, beliau menjabat sebagai Penasihat Inovasi Strategis Layanan Kesehatan pada Dewan Keunggulan Kesehatan Intramedika, dengan peran dalam memberikan perspektif medis dan klinis untuk mendukung pengembangan inovasi serta peningkatan kualitas ekosistem layanan kesehatan.",
          "Dalam perjalanan profesionalnya, beliau mengembangkan pengalaman di bidang kedokteran penyakit dalam melalui praktik pelayanan kesehatan dan keterlibatan dalam lingkungan akademik medis. Beliau tercatat memiliki afiliasi dengan Departemen Ilmu Penyakit Dalam, Fakultas Kedokteran Universitas Kristen Indonesia, serta menjalankan praktik pelayanan medis di sejumlah fasilitas kesehatan, termasuk Rumah Sakit Tebet dan Klinik Utama Hayandra. Pengalaman tersebut memberikan landasan dalam memahami kebutuhan pelayanan klinis, pendekatan diagnostik, serta pengelolaan pasien secara komprehensif.",
          "Selain menjalankan praktik kedokteran, beliau juga terlibat dalam kegiatan penelitian dan publikasi ilmiah di bidang kesehatan. Salah satu kontribusinya adalah sebagai penulis dalam publikasi ilmiah mengenai Colonic Tuberculosis and Chronic Diarrhea, yang membahas aspek diagnosis dan penanganan tuberkulosis kolon. Beliau juga terlibat dalam penelitian mengenai kualitas hidup pasien kanker setelah terapi sel imun autologus, yang dipublikasikan dalam Journal of Health Science and Medical Research pada tahun 2026. Keterlibatan tersebut mencerminkan kontribusinya dalam pengembangan pengetahuan medis dan praktik kesehatan berbasis bukti.",
          "Dengan latar belakang sebagai spesialis penyakit dalam, pengalaman pelayanan klinis, serta keterlibatan dalam penelitian medis, beliau membawa perspektif profesional dalam mendukung pengembangan inovasi layanan kesehatan. Melalui perannya di Intramedika, beliau berkontribusi dalam memberikan pertimbangan klinis dan masukan strategis terhadap pengembangan solusi kesehatan digital, integrasi kebutuhan medis dalam sistem informasi kesehatan, serta pemanfaatan teknologi untuk mendukung pelayanan kesehatan yang lebih berkualitas, aman, dan berorientasi pada kebutuhan pasien.",
        ],
      },
      {
        photo: "/assets/tim/golda-naomi-framed.webp",
        name: "dr. Golda Naomi, Sp. KP",
        role: "Intramedika Board of Healthcare Excellence",
        experience: [
          "Dokter pemeriksa di Fullerton Health Indonesia di Jakarta",
          "Spesialis Kedokteran Penerbangan, Koordinator MCU, Dokter Medis",
        ],
        bio: [
          "dr. Golda Naomi Sinambela, Sp.KP merupakan seorang dokter spesialis kedokteran penerbangan dengan pengalaman dalam pelayanan kesehatan, pemeriksaan kesehatan menyeluruh (Medical Check-Up/MCU), serta pengelolaan kesehatan dan keselamatan personel penerbangan. Beliau merupakan bagian dari Dewan Keunggulan Kesehatan Intramedika, yang berkontribusi dalam memberikan perspektif medis dan keahlian profesional untuk mendukung pengembangan inovasi serta peningkatan kualitas ekosistem layanan kesehatan.",
          "Dalam perjalanan profesionalnya, beliau mengembangkan keahlian di bidang kedokteran penerbangan, yang mencakup evaluasi kondisi kesehatan individu dalam kaitannya dengan persyaratan medis dan keselamatan penerbangan. Beliau merupakan lulusan pendidikan kedokteran dan program spesialis Kedokteran Penerbangan Universitas Indonesia. Bidang keahliannya memiliki keterkaitan erat dengan pemeriksaan kesehatan personel penerbangan, penilaian kondisi medis, serta penerapan prinsip kesehatan preventif dan keselamatan dalam lingkungan kerja dengan risiko khusus.",
          "Selain praktik sebagai dokter spesialis, beliau memiliki pengalaman dalam pengelolaan pelayanan Medical Check-Up. Beliau tercatat pernah menjalankan peran sebagai Koordinator MCU di Eka Hospital dan Mayapada Hospital, serta sebagai Medical Check-Up Coordinator di Paragon Hospital. Pengalaman tersebut mencakup pengelolaan pelayanan pemeriksaan kesehatan, koordinasi tim medis, serta penyelenggaraan layanan kesehatan preventif yang berorientasi pada deteksi dini dan pemantauan kondisi kesehatan individu.",
          "Beliau juga memiliki kontribusi dalam penelitian ilmiah di bidang kedokteran penerbangan. Salah satu penelitiannya yang dipublikasikan dalam Health Science Indones membahas hubungan jam terbang, kebiasaan konsumsi makanan manis, dan risiko hiperglikemia pada pilot sipil di Indonesia. Penelitian tersebut mencerminkan perhatian beliau terhadap faktor risiko kesehatan yang dapat memengaruhi kondisi medis personel penerbangan serta implikasinya terhadap keselamatan penerbangan.",
          "Dengan latar belakang kedokteran penerbangan, pengalaman koordinasi layanan MCU, serta keterlibatan dalam penelitian kesehatan, beliau membawa perspektif preventif dan keselamatan medis dalam Dewan Keunggulan Kesehatan Intramedika. Keahlian tersebut menjadi bagian penting dalam mendukung pengembangan pendekatan layanan kesehatan yang menitikberatkan pada pemeriksaan komprehensif, deteksi dini, pemantauan kesehatan, serta penguatan standar kualitas pelayanan medis.",
        ],
      },
    ],
  },
};

/** Inisial dari nama, tanpa gelar "Dr." / "dr." di depan. */
const initials = (name: string) =>
  name
    .replace(/^(Dr\.\s*)?(dr\.\s*)?/i, "")
    .split(/[\s,]+/)
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

export default function Team({ team }: { team: TeamKey }) {
  const { t } = useLang();
  const { intro, members } = TEAMS[team];
  const alignRoles = team === "healthcare";
  const title = TEAM_PAGES.find((p) => p.key === team)!.label;
  const [active, setActive] = useState<Member | null>(null);

  useEffect(() => {
    document.body.style.overflow = active ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [active]);

  return (
    <div className="pt-28 lg:pt-[8.5vw] pb-20 bg-gradient-to-b from-white via-white to-mint/40 min-h-screen">
      <section className="max-w-6xl mx-auto px-5">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="mt-5 text-4xl md:text-5xl font-extrabold text-[#1d2b6b] tracking-tight leading-tight">{t(title)}</h1>
          <p className="mt-5 text-base md:text-lg text-slate-600">{t(intro)}</p>
        </div>
        <div className={`mt-14 grid grid-cols-2 gap-6 lg:gap-8 ${members.length <= 3 ? "md:grid-cols-3 max-w-3xl mx-auto" : "md:grid-cols-3 lg:grid-cols-4"}`}>
          {members.map((m, i) => {
            const lastOdd = members.length % 4 !== 0 && i === members.length - 1;
            return (
              <article
                key={m.name}
                onClick={() => m.bio && setActive(m)}
                className={`${alignRoles ? "row-span-3 grid grid-rows-subgrid gap-y-0" : "flex flex-col items-center"} text-center group transition-transform duration-300 ease-out hover:-translate-y-2${m.bio ? " cursor-pointer" : ""}${lastOdd ? " md:col-start-2 lg:col-start-auto" : ""}`}
              >
                <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-[#f0f0f0] border-2 border-[#e0e0e0] grid place-items-center text-white text-4xl font-extrabold group-hover:shadow-lg transition-shadow duration-300" style={{boxShadow: "0 2px 8px rgba(0,0,0,0.08)"}}>
                  <span aria-hidden="true">{initials(m.name)}</span>
                  {m.photo && (
                    // eslint-disable-next-line @next/next/no-img-element -- foto statis, static export tanpa optimasi gambar
                    <img src={m.photo} alt={`${t("Foto")} ${m.name}`} className={`absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${m.photoPosition ?? "object-top"}`} />
                  )}
                  {m.bio && (
                    <div className="absolute inset-0 bg-white/0 group-hover:bg-white/30 transition-colors duration-300 flex items-end justify-center pb-4">
                      <span className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 text-xs font-bold text-[#0b5d2e] bg-white/80 backdrop-blur-sm px-4 py-1.5 rounded-full border border-[#0b5d2e]/20">Lihat Profil</span>
                    </div>
                  )}
                </div>
                <div className={alignRoles ? "contents" : "mt-4 px-1"}>
                  <h2 className={`text-base font-extrabold text-[#1d2b6b] leading-snug${alignRoles ? " mt-4 px-1" : ""}`}>{m.name}</h2>
                  <p className={`mt-1.5 text-[13px] font-medium text-[#1f5fd0] leading-snug${alignRoles ? " px-1" : ""}`}>{t(m.role)}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Profile Modal */}
      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
          onClick={() => setActive(null)}
        >
          <div
            className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#1d2b6b] to-[#0b5d2e] px-8 py-4 flex flex-col items-center text-center shrink-0">
              <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-white/20 grid place-items-center text-white text-2xl font-extrabold shadow-lg">
                <span aria-hidden="true">{initials(active.name)}</span>
                {active.photo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={active.photo} alt={active.name} className="absolute inset-0 w-full h-full object-cover object-top" />
                )}
              </div>
              <p className="mt-2 text-xs font-bold tracking-widest text-white/60 uppercase">Professional Executive Profile</p>
              <h3 className="mt-1 text-lg font-extrabold text-white leading-tight">{active.name}</h3>
              <p className="mt-1 text-sm text-white/80 font-medium leading-snug max-w-sm">{t(active.role)}</p>
            </div>
            {/* Body */}
            <div className="overflow-y-auto px-8 py-7 space-y-5 text-[15px] text-slate-600 leading-relaxed text-justify">
              {active.experience.length > 0 && (
                <div className="bg-slate-50 rounded-2xl px-5 py-4">
                  {!active.hideExperienceHeading && (
                    <p className="text-xs font-extrabold tracking-widest text-[#1d2b6b] uppercase mb-3">Career Highlights</p>
                  )}
                  <ul className="space-y-2">
                    {active.experience.map((x, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#0b5d2e] shrink-0" />
                        <span>{x}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {active.bio!.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
            {/* Close */}
            <button
              onClick={() => setActive(null)}
              aria-label="Tutup"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 hover:bg-white/40 text-white grid place-items-center transition"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

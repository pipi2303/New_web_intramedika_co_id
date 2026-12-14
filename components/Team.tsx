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
  bioEn?: string[];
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
        bioEn: [
          "Rivelino Hasugian is a technology and business development leader with more than two decades of experience in information technology, digital transformation, and enterprise solutions. As the President Director and Founder of Intramedika, he leads the development of an integrated healthcare technology ecosystem leveraging artificial intelligence (AI), cloud computing, and data analytics to support the transformation of healthcare services in Indonesia.",
          "Before founding Intramedika, Rivelino built a 14-year career at Oracle Indonesia, where he held several strategic positions including Sales Director – Technology (2025–2026), Head of Sales – Cloud Platform, Public Sector (2018–2025), and Senior Sales Manager – Middleware, Public Sector (2011–2018). In these roles, he contributed to enterprise technology business development and guided public and government organizations in designing roadmaps, architectures, and implementing core systems and complex technology programs.",
          "Rivelino is also deeply committed to developing technology for the healthcare sector. During his career at Oracle, he participated in discussions and forums as a speaker alongside the Indonesian Hospital Association (PERSI) on digital transformation and innovation in healthcare. Topics covered included the readiness to implement Electronic Medical Records (EMR) and the use of technology, analytics, data security, cloud computing, and artificial intelligence to support the modernization of hospital operations.",
          "With an engineering background from the Bandung Institute of Technology (ITB) and extensive experience in business leadership and enterprise technology, Rivelino brings a strategic perspective to driving innovation and building cross-sector collaboration.",
          "Under his leadership, Intramedika is committed to delivering an innovative, high-quality, integrated, and adaptive healthcare technology ecosystem built to global enterprise standards. Through the application of artificial intelligence, Intramedika aims to improve service quality, expand access and collaboration within the healthcare ecosystem, and accelerate the digital transformation of healthcare services in Indonesia.",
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
        bioEn: [
          "Bambang H. Purnomo is a senior professional and leader with more than 35 years of extensive experience in management consulting, advisory services, strategic business development, and the information technology and telecommunications industries. He currently serves as Chief of Strategic Business Development & Portfolio at PT Intramedika, with responsibility for directing the company's growth strategy, partnership development, and strengthening its business position within Indonesia's healthcare technology ecosystem.",
          "Throughout his career, he has held various leadership positions at several prominent organizations, including Director at Deloitte Consulting and Director at KPMG Consulting. In his roles at both global consulting firms, he gained experience in business consulting, advisory, corporate strategy, and developing solutions to support organizational transformation and performance improvement.",
          "Previously, he also served at TelkomSigma as President Director of PT Signet Pratama, an IT Systems Integrator for the Government & Public Sector industry, and as President Director of PT Sigma Solusi Integrasi, a Platinum Oracle Partner. He has also held several other strategic positions within the information technology industry, encompassing company leadership, business development, marketing, customer relationship management, and enterprise technology solution development. His track record also includes involvement in technology business development through various national and multinational companies.",
          "With a combination of experience at global consulting firms and leadership in the technology industry, Bambang brings a strategic perspective to integrating business needs, technology innovation, and organizational development. At Intramedika, he plays a key role in strengthening the direction of strategic business development, building collaboration with various stakeholders, and driving the development of an integrated and sustainable healthcare technology ecosystem to support the digital transformation of healthcare services in Indonesia.",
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
        bioEn: [
          "Tavri Deviyan is a senior information technology professional with more than 34 years of experience in Information Technology Management and Project Management, with a core expertise in the hospital industry and Healthcare Information Technology (Healthcare IT). He has experience designing, developing, and implementing technology solutions to support the management and digital transformation of healthcare services, with a thorough understanding of hospital operational needs, IT governance, and system integration.",
          "Throughout his career, he served as Chief (Group Manager) of Information Technology at Pondok Indah Health Care Group, and led and contributed to various Healthcare IT projects at numerous hospitals. His professional experience also includes the role of Senior Manager – Solution Architecture at PT NEC Indonesia and independent consultant for hospital IT management and audit projects as well as the agriculture industry. Beyond healthcare, he has IT leadership experience in the financial industry as Assistant Vice President – System and Technology at PT Bank Duta Tbk., and in manufacturing as Manager – Information Technology at PT Mattel Indonesia and Senior System Analyst at PT Branta Mulia Tbk.",
          "His Healthcare IT project portfolio includes RS Pondok Indah, RS Puri Indah, RS YARSI, RSUD dr. Zainoel Abidin, RSUD Subang, RSUD Ainun Habibie, RSUD Raja Ahmad Tabib, RS Citra Arafiq, and RS Graha Hermine Batam.",
          "His contributions include the implementation of Integrated Hospital Information Systems, Hospital ERP, patient administration and billing systems, appointment management, CRM, document management, HRIS, and Oracle financial system integration. His competencies cover solution architecture, presales, project management, fit-gap analysis, system implementation, IT audit, and IT governance. He also holds the Certified Health Consultant certification from IKKESINDO/BNSP and an ICT Project Management certification from UGM/BNSP, strengthening his capacity to support the planning and execution of digital transformation initiatives in healthcare settings.",
        ],
      },
      {
        photo: "/assets/tim/abiathar-framed.webp",
        name: "dr. Abiathar N., M.Sc",
        role: "VP Strategy & Healthcare Ecosystem Partnership",
        experience: [
          "Product Manager & National Sales Manager (NSM) · Industri Alat Kesehatan (2000–2021)",
          "Product Manager · PT Mahakam Beta Farma (2006–2011)",
          "Product Manager · Soho Pharmaceutical (2006–2011)",
        ],
        bio: [
          "dr. Abiathar N., M.Sc merupakan seorang profesional di bidang kesehatan dengan pengalaman lebih dari dua dekade dalam industri alat kesehatan dan farmasi, khususnya pada pengembangan produk, strategi pemasaran, serta pengelolaan penjualan nasional. Saat ini, beliau menjabat sebagai Vice President Strategi & Kemitraan Ekosistem Layanan Kesehatan PT Intramedika, dengan fokus pada pengembangan strategi ekosistem layanan kesehatan, penguatan kemitraan strategis, serta kolaborasi dengan berbagai pemangku kepentingan dalam industri kesehatan.",
          "Sepanjang perjalanan kariernya, beliau memiliki pengalaman di industri alat kesehatan pada periode 2000 hingga 2021, dengan menduduki posisi strategis sebagai Product Manager dan National Sales Manager (NSM). Dalam peran tersebut, beliau berpengalaman dalam pengelolaan portofolio produk, pengembangan strategi pemasaran, pengelolaan jaringan distribusi, serta pengembangan penjualan di pasar alat kesehatan nasional. Pengalaman ini memberikan pemahaman mengenai dinamika industri alat kesehatan, kebutuhan fasilitas pelayanan kesehatan, serta hubungan antara inovasi produk dan kebutuhan tenaga medis.",
          "Selain industri alat kesehatan, beliau juga memiliki pengalaman di industri farmasi pada periode 2006 hingga 2011 sebagai Product Manager di PT Mahakam Beta Farma dan Soho Pharmaceutical. Pengalaman tersebut memperkuat kompetensinya dalam pengelolaan produk farmasi, strategi pemasaran, pengembangan pasar, serta pemahaman terhadap kebutuhan industri farmasi dan ekosistem pelayanan kesehatan.",
          "Dengan kombinasi pengalaman lebih dari dua dekade di industri alat kesehatan dan farmasi, beliau membawa perspektif strategis yang menghubungkan kebutuhan klinis, pengembangan produk, industri kesehatan, dan pengembangan pasar. Di Intramedika, beliau berperan dalam mengembangkan strategi kemitraan dan kolaborasi lintas sektor, mencakup fasilitas pelayanan kesehatan, tenaga medis, industri farmasi, perusahaan alat kesehatan, serta mitra teknologi. Melalui pendekatan tersebut, beliau turut mendorong terbentuknya ekosistem layanan kesehatan yang kolaboratif, terintegrasi, dan berkelanjutan guna mendukung percepatan transformasi digital serta peningkatan kualitas pelayanan kesehatan di Indonesia.",
        ],
        bioEn: [
          "dr. Abiathar N., M.Sc is a healthcare professional with more than two decades of experience in the medical device and pharmaceutical industries, specifically in product development, marketing strategy, and national sales management. He currently serves as Vice President of Strategy & Healthcare Ecosystem Partnership at PT Intramedika, focusing on developing healthcare ecosystem strategies, strengthening strategic partnerships, and collaborating with various stakeholders across the healthcare industry.",
          "Throughout his career, he accumulated experience in the medical device industry from 2000 to 2021, holding strategic positions as Product Manager and National Sales Manager (NSM). In these roles, he gained expertise in product portfolio management, marketing strategy development, distribution network management, and national sales development in the medical device market. This experience provided him with a thorough understanding of medical device industry dynamics, the needs of healthcare facilities, and the relationship between product innovation and the requirements of medical professionals.",
          "In addition to the medical device industry, he also gained experience in the pharmaceutical industry from 2006 to 2011 as Product Manager at PT Mahakam Beta Farma and Soho Pharmaceutical. This experience further strengthened his competencies in pharmaceutical product management, marketing strategy, market development, and an understanding of the pharmaceutical industry and healthcare service ecosystem.",
          "With a combination of more than two decades of experience in the medical device and pharmaceutical industries, he brings a strategic perspective that bridges clinical needs, product development, the healthcare industry, and market development. At Intramedika, he plays a role in developing partnership and cross-sector collaboration strategies encompassing healthcare facilities, medical professionals, the pharmaceutical industry, medical device companies, and technology partners — contributing to a collaborative, integrated, and sustainable healthcare ecosystem to support the acceleration of digital transformation and the improvement of healthcare service quality in Indonesia.",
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
        bioEn: [
          "Dr. dr. Lucy Widasari, M.Si is a physician, academic, researcher, and public health practitioner with experience in nutritional science, maternal and child health, and evidence-based health program development. She currently serves as Strategic Healthcare Innovation Advisor on the Intramedika Board of Healthcare Excellence, providing scientific perspectives, strategic recommendations, and innovation guidance for the development of an integrated healthcare ecosystem oriented toward improving community health quality.",
          "In her academic journey, she completed her medical education at the Faculty of Medicine, Universitas Kristen Indonesia (UKI), earned a Master of Science in Nutritional Science from Universitas Sebelas Maret (UNS), and obtained a Doctorate in Public Health with a focus on nutritional science from Universitas Hasanuddin (UNHAS). She also received the award for Best Graduate of the Doctoral Program at Universitas Hasanuddin for the 2018/2019 academic year. She is currently an active permanent lecturer at Universitas Aufa Royhan Padangsidimpuan and continues to develop her academic contributions through research, scientific publications, and the writing of health textbooks and reference books.",
          "At the national level, she has experience as an expert and consultant in various strategic public health programs, particularly in the acceleration of stunting prevention and reduction. She was involved with the Team for the Acceleration of Prevention of Stunted Children (TP2AK) at the Secretariat of the Vice President of the Republic of Indonesia, contributed to the evaluation of the National Strategy for Accelerating Stunting Prevention for 2019–2021, and served as an expert in the stunting reduction acceleration program coordinated by BKKBN. She was also appointed Lead Trainer for the 2018 Basic Health Research (Riskesdas) by the National Institute of Health Research and Development of the Ministry of Health of the Republic of Indonesia.",
          "As a researcher and author, her areas of expertise include community nutrition, clinical nutrition, maternal and child health, and nutritional interventions during the 1,000 Critical Days of Life. Her research includes longitudinal approaches in monitoring nutritional status from the pre-conception period through pregnancy and birth outcomes. She is also prolific in producing medical teaching materials, reference books, and scientific publications supporting the advancement of knowledge and evidence-based health practice.",
          "With a background in medicine, nutritional science, research experience, and involvement in national health policy development, she brings a multidisciplinary perspective to advancing healthcare innovation. Through her role at Intramedika, she contributes strategic guidance on the development of science-based health solutions, strengthening clinical service quality, and integrating technological innovation and artificial intelligence to support building a higher-quality, more inclusive, and more sustainable Indonesian healthcare ecosystem.",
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
        bioEn: [
          "dr. Tommy P. Sibuea, Sp. PD, FINASIM is an internal medicine specialist with experience in medical services, the management of adult diseases, and the development of evidence-based medical practice. He currently serves as Strategic Healthcare Innovation Advisor on the Intramedika Board of Healthcare Excellence, providing medical and clinical perspectives to support the development of innovation and the improvement of healthcare ecosystem quality.",
          "In his professional journey, he developed experience in internal medicine through clinical healthcare practice and involvement in the medical academic environment. He has an affiliation with the Department of Internal Medicine, Faculty of Medicine, Universitas Kristen Indonesia, and runs medical practice at several healthcare facilities, including Rumah Sakit Tebet and Klinik Utama Hayandra. This experience has provided a foundation for understanding clinical care needs, diagnostic approaches, and comprehensive patient management.",
          "In addition to clinical practice, he has also been involved in research and scientific publication in the health field. Among his contributions is authorship of a scientific publication on Colonic Tuberculosis and Chronic Diarrhea, addressing the diagnosis and management of colonic tuberculosis. He was also involved in research on the quality of life of cancer patients following autologous immune cell therapy, published in the Journal of Health Science and Medical Research in 2026. This involvement reflects his contribution to advancing medical knowledge and evidence-based health practice.",
          "With a background as an internal medicine specialist, clinical service experience, and involvement in medical research, he brings a professional perspective to supporting the development of healthcare innovation. Through his role at Intramedika, he contributes clinical considerations and strategic input for the development of digital health solutions, integrating medical needs into health information systems, and leveraging technology to support higher-quality, safer, and more patient-centered healthcare services.",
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
        bioEn: [
          "dr. Golda Naomi Sinambela, Sp.KP is an aviation medicine specialist with experience in healthcare services, comprehensive Medical Check-Ups (MCU), and the management of the health and safety of aviation personnel. She is a member of the Intramedika Board of Healthcare Excellence, contributing her medical perspective and professional expertise to support the development of innovation and the improvement of healthcare ecosystem quality.",
          "In her professional journey, she developed expertise in aviation medicine, which encompasses the evaluation of an individual's health condition in relation to medical requirements and aviation safety. She is a graduate of the medical education program and the Aviation Medicine specialist program at Universitas Indonesia. Her area of expertise is closely related to health examinations of aviation personnel, medical condition assessment, and the application of preventive health and safety principles in work environments with specific risks.",
          "In addition to practicing as a specialist, she has experience in managing Medical Check-Up services. She has served as MCU Coordinator at Eka Hospital and Mayapada Hospital, as well as Medical Check-Up Coordinator at Paragon Hospital. This experience encompasses managing health examination services, coordinating medical teams, and providing preventive health services oriented toward early detection and monitoring of individual health conditions.",
          "She has also contributed to scientific research in the field of aviation medicine. One of her published studies, in Health Science Indones, examines the relationship between flight hours, the habit of consuming sweet foods, and the risk of hyperglycemia in civilian pilots in Indonesia. This research reflects her attention to health risk factors that can affect the medical condition of aviation personnel and their implications for flight safety.",
          "With a background in aviation medicine, experience in coordinating MCU services, and involvement in health research, she brings a preventive and medical safety perspective to the Intramedika Board of Healthcare Excellence. This expertise forms an important part of supporting the development of a healthcare service approach focused on comprehensive examination, early detection, health monitoring, and the strengthening of medical service quality standards.",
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
  const { t, lang } = useLang();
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
                      <span className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 text-xs font-bold text-[#0b5d2e] bg-white/80 backdrop-blur-sm px-4 py-1.5 rounded-full border border-[#0b5d2e]/20">{t("Lihat Profil")}</span>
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
                        <span>{t(x)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {(lang === "en" && active.bioEn ? active.bioEn : active.bio!).map((para, i) => (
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

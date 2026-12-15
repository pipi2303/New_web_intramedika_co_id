import provinces from "./provinces.json";

export const benefits = [
  "Pelaksanaan program CKG end-to-end",
  "Deteksi dini faktor risiko kesehatan",
  "Tindak lanjut dan rujukan terintegrasi",
  "Monitoring cakupan dan kinerja program",
  "Dasar perencanaan program kesehatan masyarakat",
];

export const features = [
  ["Manajemen Peserta", "Registrasi dan pencatatan riwayat pemeriksaan peserta."],
  ["Skrining & Pemeriksaan", "Pencatatan hasil skrining dan pemeriksaan klinis."],
  ["Tindak Lanjut & Rujukan", "Pemantauan jadwal kunjungan lanjutan dan status rujukan."],
  ["Monitoring & Evaluasi", "Perbandingan capaian fasilitas dengan target program."],
  ["Analitik Populasi", "Sebaran temuan menurut kelompok usia dan wilayah."],
  ["Manajemen Program", "Pengaturan jadwal, fasilitas, dan target pemeriksaan."],
  ["Integrasi Ekosistem", "Persiapan pertukaran data dengan layanan kesehatan nasional."],
];

export const integrations = [
  { name: "SATUSEHAT", description: "Pertukaran data kesehatan.", visible: true },
  { name: "BPJS Kesehatan", description: "Verifikasi kepesertaan dan rujukan.", visible: true },
  { name: "Mobile JKN", description: "Layanan dan informasi peserta.", visible: true },
].filter((item) => item.visible);

export const screenings = ["Tanpa risiko terdeteksi", "Perlu pemantauan", "Prioritas tindak lanjut"];
export const ages = ["0–5", "6–17", "18–39", "40–59", "≥60"];
export const findings = [
  "Tekanan darah meningkat",
  "Gula darah meningkat",
  "Status gizi tidak ideal",
  "Kesehatan gigi dan mulut",
  "Kolesterol meningkat",
];
export const facilities = ["Puskesmas Cempaka", "Puskesmas Melati", "Puskesmas Anggrek", "Klinik Pratama Sehat", "Puskesmas Kenanga"];
export const levels = ["≥ 10.000", "5.000 – 9.999", "1.000 – 4.999", "< 1.000"];
export const integer = (n: number) => n.toLocaleString("id-ID");
export const decimal = (n: number) => n.toFixed(1).replace(".", ",");
export const percent = (n: number) => decimal(n) + "%";

const weights: Record<string, number> = {
  "Jawa Barat": 21500,
  "Jawa Timur": 18700,
  "Jawa Tengah": 17200,
  "Jakarta Raya": 8100,
  "Sumatera Utara": 7600,
  Banten: 6420,
  "Sulawesi Selatan": 5300,
  Lampung: 4900,
  "Sumatera Selatan": 4600,
  "Kalimantan Utara": 480,
  "Papua Barat": 560,
  "Papua Barat Daya": 430,
  "Papua Selatan": 420,
  Gorontalo: 870,
};
const shares = provinces.map(({ name }, i) => weights[name] ?? 1100 + i * 39);
const sum = shares.reduce((a, b) => a + b, 0);
function distribute(total: number) {
  let cumulative = 0;
  return provinces.map((province, i) => {
    const before = Math.round((total * cumulative) / sum);
    cumulative += shares[i];
    const count = Math.round((total * cumulative) / sum) - before;
    return { ...province, count, level: count >= 10000 ? 0 : count >= 5000 ? 1 : count >= 1000 ? 2 : 3 };
  });
}

const total = 128450;
const coverage = 72.8;
export const dashboard = {
  total,
  done: 110982,
  risk: 24319,
  follow: 17892,
  coverage,
  trend: [48, 54, 60, 65, coverage].map((value, i) => ({
    date: new Date(Date.UTC(2026, 7 + i, 1)),
    value,
  })),
  growth: 12.6,
  distribution: [78.1, 16.2, 5.7],
  ageRates: [68.5, 71.9, 74.8, 77.6, 69.3],
  findingRates: [18.4, 11.9, 11.6, 8.9, 6.8],
  performance: [95.2, 92.6, 88.4, 86.1, 83.7],
  regions: distribute(total),
};
export type Report = typeof dashboard;

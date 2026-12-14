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

// Fixed snapshot keeps the demo reproducible across time zones and static exports.
export const snapshot = "2026-12-14";
export const periods = [
  ["Hari Ini", snapshot],
  ["7 Hari Terakhir", "2026-12-08"],
  ["Bulan Ini", "2026-12-01"],
  ["3 Bulan Terakhir", "2026-09-15"],
  ["Tahun Ini", "2026-01-01"],
  ["Rentang Kustom", "2026-12-01"],
];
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

const day = 86400000;
export function dashboard(start: string, end: string) {
  const days = 1 + (Date.parse(end) - Date.parse(start)) / day;
  const offset = (Date.parse(snapshot) - Date.parse(end)) / day;
  const change = Math.log2(days / 14) - offset / 60;
  const total = Math.round(((128450 * days) / 14) * (1 - offset / 1200));
  const done = Math.round(total * (110982 / 128450 + change * 0.004));
  const risk = Math.round(done * (24319 / 110982 - change * 0.002));
  const follow = Math.round(risk * (17892 / 24319 + change * 0.006));
  const coverage = 72.8 + change * 1.6;
  const riskTenths = Math.round((risk / done) * 1000);
  const priority = Math.round(57 - change * 0.6);
  const trend = [48, 54, 60, 65, 72.8].map((value, i) => {
    const date = new Date(end);
    date.setUTCDate(1);
    date.setUTCMonth(date.getUTCMonth() + i - 4);
    return { date, value: value + change * 1.6 };
  });
  return {
    total,
    done,
    risk,
    follow,
    coverage,
    trend,
    growth: 12.6 + change * 0.8,
    distribution: [1000 - riskTenths, riskTenths - priority, priority].map((v) => v / 10),
    ageRates: [68.5, 71.9, 74.8, 77.6, 69.3].map((v) => v + change * 1.6),
    findingRates: [18.4, 11.9, 11.6, 8.9, 6.8].map((v) => v - change * 0.2),
    performance: [95.2, 92.6, 88.4, 86.1, 83.7].map((v) => v + change * 0.7),
    regions: distribute(total),
  };
}
export type Report = ReturnType<typeof dashboard>;

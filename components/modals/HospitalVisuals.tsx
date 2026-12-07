"use client";

/**
 * Visual popup Hospital (dashboard KPI, rekam pasien terpadu, laptop IntraHospital) dibuat ulang dengan HTML/SVG
 * agar teks tetap tajam di semua ukuran layar (sebelumnya potongan gambar beresolusi rendah).
 */
import { useEffect, useRef, useState } from "react";
import {
  Activity,
  Armchair,
  ArrowDown,
  ArrowUp,
  BedDouble,
  BedSingle,
  Building2,
  CalendarDays,
  ChartColumn,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  CloudUpload,
  Coins,
  CreditCard,
  Database,
  FileChartColumn,
  FileText,
  FlaskConical,
  HandHeart,
  HeartPulse,
  LayoutDashboard,
  Microscope,
  Pill,
  Scissors,
  Settings,
  ShieldPlus,
  Siren,
  Stethoscope,
  TestTube,
  TriangleAlert,
  UserCheck,
  UserRound,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

/** Menggambar konten pada ukuran desain tetap (px) lalu menskalakannya ke lebar wadah — teks tetap vektor/tajam. */
function ScaleBox({ w, h, children, className = "" }: { w: number; h: number; children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / w));
    ro.observe(el);
    return () => ro.disconnect();
  }, [w]);
  return (
    <div ref={ref} className={`relative w-full overflow-hidden ${className}`} style={{ aspectRatio: `${w}/${h}` }}>
      <div className="absolute left-0 top-0 origin-top-left" style={{ width: w, height: h, transform: `scale(${scale})` }}>
        {children}
      </div>
    </div>
  );
}

/** Cincin persentase sederhana (SVG). */
function Ring({
  value,
  size,
  stroke,
  color,
  segments,
}: {
  value?: number;
  size: number;
  stroke: number;
  color?: string;
  segments?: { v: number; c: string }[];
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const segs = segments ?? [{ v: value ?? 0, c: color ?? "#16a34a" }];
  const starts = segs.map((_, i) => segs.slice(0, i).reduce((a, x) => a + (x.v / 100) * c, 0));
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90 shrink-0" aria-hidden="true">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#e5efe8" strokeWidth={stroke} />
      {segs.map((s, i) => {
        const len = (s.v / 100) * c;
        const el = (
          <circle
            key={i}
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={s.c}
            strokeWidth={stroke}
            strokeDasharray={`${len} ${c - len}`}
            strokeDashoffset={-starts[i]}
          />
        );
        return el;
      })}
    </svg>
  );
}

function Trend({ up, children, good = true }: { up: boolean; children: React.ReactNode; good?: boolean }) {
  const A = up ? ArrowUp : ArrowDown;
  return (
    <span className={`flex items-center gap-1 whitespace-nowrap text-[11.5px] font-semibold ${good ? "text-[#15803d]" : "text-[#dc2626]"}`}>
      <A className="w-3.5 h-3.5" strokeWidth={2.6} />
      {children}
    </span>
  );
}

/* ============================== Dashboard KPI ============================== */

type Metric = { icon: LucideIcon | "cmi"; color: string; label: string; value: string; trend: string; up: boolean };

const METRICS: Metric[] = [
  {
    icon: BedDouble,
    color: "#0891b2",
    label: "Rata-rata Lama Rawat (ALOS)",
    value: "4,2 hari",
    trend: "-0,3 hari vs minggu lalu",
    up: false,
  },
  { icon: Scissors, color: "#16a34a", label: "Total Tindakan Operasi (OR)", value: "124 operasi", trend: "+8% vs minggu lalu", up: true },
  {
    icon: Armchair,
    color: "#16a34a",
    label: "Rata-rata Waktu Tunggu Poliklinik",
    value: "12 menit",
    trend: "-4 menit vs minggu lalu",
    up: false,
  },
  { icon: UserCheck, color: "#16a34a", label: "Kepuasan Pasien", value: "93%", trend: "+2% vs bulan lalu", up: true },
  { icon: "cmi", color: "#16a34a", label: "Case Mix Index (CMI)", value: "1,28", trend: "+0,06 vs bulan lalu", up: true },
  { icon: HandHeart, color: "#0891b2", label: "Kepatuhan Kebersihan Tangan", value: "95,1%", trend: "+1,9% vs target", up: true },
  { icon: Coins, color: "#16a34a", label: "Pendapatan Layanan", value: "8,4 M", trend: "+6% vs bulan lalu", up: true },
  { icon: ChartColumn, color: "#16a34a", label: "Efisiensi Biaya Operasional", value: "24,6 M", trend: "-3% vs bulan lalu", up: false },
  { icon: Users, color: "#16a34a", label: "Tingkat Retensi Pasien", value: "92%", trend: "+1% vs bulan lalu", up: true },
];

export function KpiDashboard() {
  return (
    <ScaleBox w={960} h={540} className="rounded-2xl">
      <div className="w-full h-full rounded-2xl bg-[#f4faf6] border border-[#d9ebe0] overflow-hidden text-navy">
        {/* Header */}
        <div className="h-[72px] px-5 flex items-center gap-4 bg-gradient-to-r from-[#0b5d2e] to-[#15803d] text-white">
          <span className="w-12 h-12 rounded-xl bg-white/15 grid place-items-center">
            <ShieldPlus className="w-7 h-7" />
          </span>
          <div className="leading-tight">
            <span className="block text-[13px] font-semibold text-white/85">Dashboard KPI</span>
            <span className="block text-[22px] font-extrabold">Departemen Rumah Sakit</span>
          </div>
          <span className="ml-auto flex items-center gap-2 px-4 py-2 rounded-xl bg-white/15 text-[14px] font-semibold">
            <CalendarDays className="w-4 h-4" /> Hari Ini <ChevronDown className="w-4 h-4" />
          </span>
        </div>

        <div className="p-4 flex flex-col gap-3 h-[468px]">
          {/* Ringkasan atas */}
          <div className="h-[96px] rounded-xl bg-white border border-[#e3eee7] shadow-sm grid grid-cols-4 divide-x divide-[#e3eee7]">
            <div className="flex items-center gap-3 px-4">
              <Building2 className="w-10 h-10 text-[#16a34a] shrink-0" strokeWidth={1.6} />
              <div className="leading-tight">
                <span className="block text-[12.5px] font-bold">Kunjungan Pasien Rawat Inap</span>
                <span className="block text-[24px] font-extrabold">1.286</span>
                <span className="block text-[12px] text-slate-500">kunjungan</span>
              </div>
            </div>
            <div className="flex items-center justify-between gap-2 px-4">
              <div className="leading-tight">
                <span className="block text-[12.5px] font-bold">Bed Occupancy (BOR)</span>
                <span className="block text-[24px] font-extrabold text-[#15803d]">84%</span>
                <Trend up>+5% vs kemarin</Trend>
              </div>
              <Ring value={84} size={54} stroke={8} color="#16a34a" />
            </div>
            <div className="px-4 flex flex-col justify-center gap-1">
              <span className="text-[12.5px] font-bold">Status Operasional</span>
              {[
                ["Normal", 12, "#16a34a"],
                ["Waspada", 3, "#f59e0b"],
                ["Kritis", 1, "#ef4444"],
              ].map(([n, v, c]) => (
                <span key={n as string} className="flex items-center gap-2 text-[12.5px]">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: c as string }} />
                  {n}
                  <b className="ml-auto">{v}</b>
                </span>
              ))}
            </div>
            <div className="flex items-center gap-3 px-4">
              <Ring
                size={54}
                stroke={8}
                segments={[
                  { v: 88, c: "#16a34a" },
                  { v: 5, c: "#f59e0b" },
                  { v: 2, c: "#ef4444" },
                ]}
              />
              <div className="leading-tight">
                <span className="block text-[12.5px] font-bold">Kepatuhan Layanan</span>
                <span className="block text-[24px] font-extrabold text-[#15803d]">95%</span>
                <Trend up>+3% vs target</Trend>
              </div>
            </div>
          </div>

          <div className="flex-1 grid grid-cols-[210px_1fr] gap-3 min-h-0">
            {/* Panel perhatian */}
            <div className="rounded-xl bg-[#fdecec] border border-[#f8d0d0] p-3 flex flex-col">
              <span className="flex items-center gap-1.5 text-[13px] font-extrabold text-[#dc2626]">
                <TriangleAlert className="w-4 h-4" /> Perhatian Operasional
              </span>
              <div className="mt-2 text-center">
                <Siren className="w-9 h-9 mx-auto text-[#dc2626]" />
                <span className="block mt-1 text-[12.5px] font-bold">Tingkat Keterisian IGD</span>
                <span className="block text-[22px] font-extrabold text-[#dc2626] leading-tight">18,3 pasien</span>
                <span className="flex justify-center">
                  <Trend up good={false}>
                    +22% vs kemarin
                  </Trend>
                </span>
                <span className="inline-block mt-1.5 px-3 py-0.5 rounded-full bg-[#dc2626] text-white text-[11.5px] font-bold">
                  Melebihi Ambang
                </span>
              </div>
              <div className="mt-auto rounded-lg bg-white/70 p-2.5">
                <span className="block text-[11.5px] font-extrabold text-[#dc2626]">TINDAKAN DIBERIKAN</span>
                <ul className="mt-1 space-y-0.5 text-[10.5px] leading-snug">
                  {[
                    "Tambah tenaga pada shift ini",
                    "Optimalkan alur triase pasien",
                    "Koordinasi dengan unit rawat inap",
                    "Monitoring antrean tiap 30 menit",
                  ].map((x) => (
                    <li key={x} className="flex gap-1.5">
                      <span className="mt-[5px] w-1.5 h-1.5 rounded-full bg-[#dc2626] shrink-0" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Kartu metrik */}
            <div className="grid grid-cols-3 grid-rows-3 gap-3">
              {METRICS.map((m) => {
                const I = m.icon;
                return (
                  <div key={m.label} className="rounded-xl bg-white border border-[#e3eee7] shadow-sm px-3 flex items-center gap-3">
                    {I === "cmi" ? (
                      <span className="w-10 h-10 rounded-full border-[3px] border-[#16a34a] grid place-items-center text-[11px] font-extrabold text-[#15803d] shrink-0">
                        CMI
                      </span>
                    ) : (
                      <I className="w-10 h-10 shrink-0" style={{ color: m.color }} strokeWidth={1.6} />
                    )}
                    <div className="leading-tight min-w-0">
                      <span className="block text-[12px] font-bold">{m.label}</span>
                      <span className="block text-[20px] font-extrabold text-[#15803d]">{m.value}</span>
                      <Trend up={m.up} good>
                        {m.trend}
                      </Trend>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </ScaleBox>
  );
}

/* ============================ Rekam Pasien Terpadu ============================ */

const RECORD_NODES: { icon: LucideIcon; label: string; x: number; y: number; side: "l" | "r" | "t" | "b" }[] = [
  { icon: FileText, label: "Riwayat Medis", x: 245, y: 155, side: "l" },
  { icon: TriangleAlert, label: "Alergi & Intoleransi", x: 215, y: 225, side: "l" },
  { icon: Pill, label: "Obat-obatan", x: 245, y: 295, side: "l" },
  { icon: UserRound, label: "Status Pasien & Tindakan", x: 380, y: 130, side: "t" },
  { icon: TestTube, label: "Rujukan", x: 380, y: 318, side: "b" },
  { icon: HeartPulse, label: "Rencana Perawatan (Care Plan)", x: 515, y: 155, side: "r" },
  { icon: FlaskConical, label: "Pemeriksaan", x: 545, y: 225, side: "r" },
  { icon: CreditCard, label: "Billing & Asuransi", x: 515, y: 295, side: "r" },
];

export function PatientRecordDiagram() {
  const cx = 380,
    cy = 225;
  return (
    <ScaleBox w={760} h={392}>
      <div className="relative w-full h-full text-navy">
        <h4 className="absolute top-3 inset-x-0 text-center text-[26px] font-extrabold tracking-[-0.01em]">
          Unified Patient Record. <span className="text-[#15803d]">Continuous Care.</span>
        </h4>
        <svg className="absolute inset-0" width={760} height={392} aria-hidden="true">
          <defs>
            <marker id="upr-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0L10 5L0 10z" fill="#22c55e" />
            </marker>
          </defs>
          <ellipse cx={cx} cy={cy} rx={165} ry={100} fill="none" stroke="#86efac" strokeWidth={2} strokeDasharray="6 6" />
          {RECORD_NODES.map((n) => {
            const dx = cx - n.x,
              dy = cy - n.y,
              d = Math.hypot(dx, dy);
            const sx = n.x + (dx / d) * 34,
              sy = n.y + (dy / d) * 34,
              ex = cx - (dx / d) * 70,
              ey = cy - (dy / d) * 70;
            return (
              <line
                key={n.label}
                x1={sx}
                y1={sy}
                x2={ex}
                y2={ey}
                stroke="#22c55e"
                strokeWidth={2}
                strokeDasharray="5 5"
                markerEnd="url(#upr-arrow)"
              />
            );
          })}
        </svg>
        {/* Pusat */}
        <div
          className="absolute rounded-full bg-[radial-gradient(circle,#dcfce7_0%,#bbf7d0_60%,#dcfce7_100%)] grid place-items-center shadow-[0_0_0_10px_rgba(34,197,94,0.12)]"
          style={{ left: cx - 62, top: cy - 62, width: 124, height: 124 }}
        >
          <ClipboardList className="w-16 h-16 text-[#15803d]" strokeWidth={1.8} />
        </div>
        {/* Simpul */}
        {RECORD_NODES.map((n) => {
          const I = n.icon;
          const label = (
            <span className="text-[17px] font-extrabold leading-tight" style={{ maxWidth: 190 }}>
              {n.label}
            </span>
          );
          return (
            <div key={n.label}>
              <span
                className="absolute w-[64px] h-[64px] rounded-full bg-white border border-[#d9ebe0] shadow-md grid place-items-center"
                style={{ left: n.x - 32, top: n.y - 32 }}
              >
                <I className="w-8 h-8 text-[#16a34a]" strokeWidth={2} />
              </span>
              {n.side === "l" && (
                <span
                  className="absolute flex justify-end text-right"
                  style={{ right: 760 - n.x + 44, top: n.y - 22, width: 190, height: 44, alignItems: "center" }}
                >
                  {label}
                </span>
              )}
              {n.side === "r" && (
                <span className="absolute flex" style={{ left: n.x + 44, top: n.y - 22, width: 220, height: 44, alignItems: "center" }}>
                  {label}
                </span>
              )}
              {n.side === "t" && (
                <span
                  className="absolute text-center text-[14px] font-extrabold leading-tight"
                  style={{ left: n.x - 100, top: n.y - 76, width: 200 }}
                >
                  {n.label}
                </span>
              )}
              {n.side === "b" && (
                <span className="absolute text-center text-[17px] font-extrabold" style={{ left: n.x - 100, top: n.y + 36, width: 200 }}>
                  {n.label}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </ScaleBox>
  );
}

/* ============================ Laptop IntraHospital ============================ */

const MENU: { icon: LucideIcon; label: string }[] = [
  { icon: LayoutDashboard, label: "Dashboard" },
  { icon: Stethoscope, label: "Rawat Jalan" },
  { icon: BedSingle, label: "Rawat Inap" },
  { icon: Activity, label: "IGD" },
  { icon: Microscope, label: "Penunjang" },
  { icon: Wallet, label: "Keuangan" },
  { icon: FileChartColumn, label: "Laporan" },
  { icon: Settings, label: "Pengaturan" },
];

const TREND = [1180, 1240, 1220, 1300, 1270, 1400];

export function LaptopDashboard() {
  const cw = 330,
    ch = 120,
    min = 1100,
    max = 1450;
  const pts = TREND.map((v, i) => [10 + (i * (cw - 20)) / (TREND.length - 1), ch - ((v - min) / (max - min)) * ch] as const);
  const line = pts.map((p) => p.join(",")).join(" ");
  return (
    <ScaleBox w={880} h={400}>
      <div className="relative w-full h-full">
        {/* Latar dekoratif */}
        <span className="absolute left-[240px] top-[16px] w-[520px] h-[360px] rounded-[45%] bg-[#dcfce7]" />
        <span className="absolute right-[40px] top-[60px] w-[200px] h-[300px] rounded-[45%] bg-[#ecfdf3]" />
        <svg className="absolute right-[4px] top-[4px]" width="70" height="70" viewBox="0 0 70 70" aria-hidden="true">
          <path d="M18 8 L22 30 M40 22 L58 10 M44 42 L66 44" stroke="#15803d" strokeWidth="6" strokeLinecap="round" />
        </svg>

        {/* Laptop */}
        <div className="absolute left-[230px] top-[36px] w-[580px]">
          <div className="rounded-t-[22px] bg-[#1f2937] p-[10px] pb-[12px] shadow-2xl">
            <div className="h-[316px] rounded-[10px] bg-[#f7faf8] overflow-hidden grid grid-cols-[132px_1fr]">
              {/* Sidebar */}
              <div className="bg-gradient-to-b from-[#0b5d2e] to-[#14532d] text-white px-2.5 py-3">
                <span className="flex items-center gap-1.5 px-1 text-[13px] font-extrabold">
                  <ShieldPlus className="w-4 h-4" /> IntraHospital
                </span>
                <ul className="mt-3 space-y-1">
                  {MENU.map((m, i) => (
                    <li
                      key={m.label}
                      className={`flex items-center gap-2 px-2 py-[5px] rounded-md text-[11.5px] font-semibold ${i === 0 ? "bg-[#22c55e]" : "text-white/85"}`}
                    >
                      <m.icon className="w-3.5 h-3.5" />
                      {m.label}
                      {i > 3 && <ChevronRight className="w-3 h-3 ml-auto opacity-70" />}
                    </li>
                  ))}
                </ul>
              </div>
              {/* Konten */}
              <div className="p-3 text-navy">
                <div className="flex items-center justify-between">
                  <span className="text-[16px] font-extrabold">Dashboard</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#dcfce7] text-[#15803d]">● Online</span>
                </div>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {[
                    [UserRound, "Kunjungan", "1.286", "+5%"],
                    [UserCheck, "Pasien Aktif", "312", "+3%"],
                    [Database, "BOR", "97%", "+2%"],
                  ].map(([I, l, v, tr]) => {
                    const Ic = I as LucideIcon;
                    return (
                      <div key={l as string} className="rounded-lg bg-white border border-[#e3eee7] shadow-sm p-2 flex gap-2">
                        <Ic className="w-6 h-6 text-[#16a34a] shrink-0" />
                        <div className="leading-tight">
                          <span className="block text-[10px] font-semibold text-slate-600">{l as string}</span>
                          <span className="block text-[17px] font-extrabold">{v as string}</span>
                          <span className="block text-[9.5px] font-semibold text-[#15803d]">↑ {tr as string}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-2 grid grid-cols-[1fr_150px] gap-2">
                  <div className="rounded-lg bg-white border border-[#e3eee7] shadow-sm p-2">
                    <span className="block text-[11.5px] font-extrabold">Tren Kunjungan</span>
                    <svg width={cw} height={ch + 22} viewBox={`0 -6 ${cw} ${ch + 28}`} className="mt-1 w-full h-auto" aria-hidden="true">
                      {[0, 1, 2, 3].map((i) => (
                        <line key={i} x1="0" x2={cw} y1={(i * ch) / 3} y2={(i * ch) / 3} stroke="#eef2f0" />
                      ))}
                      <polygon points={`10,${ch} ${line} ${cw - 10},${ch}`} fill="#bbf7d0" opacity=".55" />
                      <polyline points={line} fill="none" stroke="#16a34a" strokeWidth="2.5" />
                      {pts.map(([x, y], i) => (
                        <circle key={i} cx={x} cy={y} r="3.5" fill="#16a34a" />
                      ))}
                      {["Jan", "Feb", "Mar", "Apr", "Mei", "Jun"].map((m, i) => (
                        <text key={m} x={pts[i][0]} y={ch + 18} textAnchor="middle" fontSize="10" fill="#64748b">
                          {m}
                        </text>
                      ))}
                    </svg>
                  </div>
                  <div className="flex flex-col gap-2">
                    {[
                      [Siren, "Antrean IGD", "18 pasien"],
                      [Users, "Antrean RJ", "24 pasien"],
                      [Scissors, "Jadwal Operasi", "6 pasien"],
                    ].map(([I, l, v]) => {
                      const Ic = I as LucideIcon;
                      return (
                        <div
                          key={l as string}
                          className="flex-1 rounded-lg bg-white border border-[#e3eee7] shadow-sm px-2 flex items-center gap-2"
                        >
                          <Ic className="w-5 h-5 text-[#16a34a] shrink-0" />
                          <div className="leading-tight">
                            <span className="block text-[10.5px] font-bold">{l as string}</span>
                            <span className="block text-[13px] font-extrabold">{v as string}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Alas laptop */}
          <div className="relative -mx-[40px] h-[16px] rounded-b-[16px] bg-gradient-to-b from-[#d1d5db] to-[#9ca3af] shadow-lg">
            <span className="absolute left-1/2 -translate-x-1/2 top-0 w-[110px] h-[6px] rounded-b-md bg-[#9ca3af]" />
          </div>
        </div>

        {/* Label cloud */}
        <div className="absolute left-[8px] top-[44px] flex items-center gap-3 px-5 py-3 rounded-2xl bg-white shadow-[0_10px_30px_rgba(15,37,55,0.12)] border border-[#e3eee7]">
          <CloudUpload className="w-9 h-9 text-[#16a34a]" />
          <span className="text-[19px] font-semibold leading-tight text-navy">
            Platform
            <br />
            berbasis cloud
          </span>
        </div>
      </div>
    </ScaleBox>
  );
}

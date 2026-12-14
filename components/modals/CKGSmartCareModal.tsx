"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import {
  CalendarCheck,
  ChartColumnIncreasing,
  Check,
  ChevronDown,
  ClipboardCheck,
  ClipboardList,
  HeartPulse,
  BriefcaseMedical,
  Settings,
  ShieldCheck,
  Target,
  TriangleAlert,
  UserRound,
  UsersRound,
  X,
} from "lucide-react";
import Modal from "@/components/Modal";
import { useModal } from "@/components/ModalProvider";
import { useLang } from "@/lib/i18n";
import { benefits, features, integrations, dashboard, periods, snapshot, integer, decimal, percent, type Report } from "./ckg/data";
import Analytics from "./ckg/Analytics";
import s from "./ckg/modal.module.css";

function Narrative() {
  const { t } = useLang();
  return (
    <aside className={s.story}>
      <h2 id="ckg-title">
        <HeartPulse size={30} />
        CKG SMART CARE PLATFORM
      </h2>
      <h3>
        {t("Transformasi pemeriksaan kesehatan menuju")} <em>{t("deteksi dini dan kesehatan masyarakat")}</em> {t("yang berkelanjutan.")}
      </h3>
      <p>
        {t("Platform digital terintegrasi yang mendukung pelaksanaan program")} <b>{t("Cek Kesehatan Gratis (CKG)")}</b>
        {t(
          ", mulai dari registrasi peserta, skrining kesehatan, pemeriksaan klinis, hingga pemantauan dan tindak lanjut hasil pemeriksaan.",
        )}
      </p>
      <p>
        {t(
          "Dirancang untuk membantu fasilitas pelayanan kesehatan dan pemangku kebijakan dalam mengidentifikasi faktor risiko, memantau cakupan pemeriksaan, serta menentukan prioritas intervensi kesehatan masyarakat secara terukur dan berbasis data.",
        )}
      </p>
      <ul>
        {benefits.map((name) => (
          <li key={name}>
            <Check />
            {t(name)}
          </li>
        ))}
      </ul>
      <div className={s.photo}>
        <Image src="/assets/ckg-konsultasi.webp" width={960} height={640} alt={t("Dokter berkonsultasi dengan peserta CKG")} />
        <svg viewBox="0 0 450 56" preserveAspectRatio="none" aria-hidden="true">
          <path fill="#16a34a" opacity=".85" d="M0 4 Q95 27 180 56H0Z" />
          <path fill="#b2f0cf" opacity=".9" d="M215 56 Q350 51 450 3V56Z" />
        </svg>
      </div>
    </aside>
  );
}

function Summary({ data: d, monthly }: { data: Report; monthly: boolean }) {
  const { t } = useLang();
  const cards = [
    [
      UsersRound,
      t("Total Peserta"),
      integer(d.total),
      "↑ " + percent(d.growth) + " " + (monthly ? t("vs bulan lalu") : t("vs periode lalu")),
    ],
    [ClipboardCheck, t("Pemeriksaan Selesai"), integer(d.done), percent((d.done / d.total) * 100) + " " + t("dari peserta")],
    [
      Target,
      t("Cakupan Program"),
      percent(d.coverage),
      (d.coverage >= 66.9 ? "↑ " : "↓ ") + decimal(Math.abs(d.coverage - 66.9)) + " " + t("poin persentase vs target"),
    ],
    [TriangleAlert, t("Risiko Terdeteksi"), integer(d.risk), percent((d.risk / d.done) * 100) + " " + t("dari pemeriksaan")],
    [BriefcaseMedical, t("Tindak Lanjut"), integer(d.follow), percent((d.follow / d.risk) * 100) + " " + t("dari peserta berisiko")],
  ] as const;
  return (
    <div className={s.summary} aria-live="polite">
      {cards.map(([Icon, label, value, detail]) => (
        <article key={label}>
          <Icon />
          <h4>{label}</h4>
          <b>{value}</b>
          <span>{detail}</span>
        </article>
      ))}
    </div>
  );
}

const featureIcons = [UserRound, ClipboardCheck, ClipboardList, ChartColumnIncreasing, UsersRound, Settings, ShieldCheck];
function Features() {
  const { t } = useLang();
  const [selected, set] = useState<number | null>(null);
  return (
    <>
      <h4>{t("Fitur Utama Platform CKG")}</h4>
      <div className={s.features}>
        {features.map(([name, info], i) => {
          const Icon = featureIcons[i];
          return (
            <button key={name} aria-expanded={selected === i} onBlur={() => set(null)} onClick={() => set(selected === i ? null : i)}>
              <Icon />
              {t(name)}
              <span>{t(info)}</span>
            </button>
          );
        })}
      </div>
      {integrations.length > 0 && (
        <div className={s.banner}>
          <h4>{t("Kesiapan Integrasi dengan Ekosistem Kesehatan Nasional")}</h4>
          {integrations.map((item) => (
            <div key={item.name}>
              <b>{item.name}</b>
              {t(item.description)}
            </div>
          ))}
        </div>
      )}
    </>
  );
}

function Dashboard() {
  const { lang, t } = useLang();
  const [period, setPeriod] = useState(2);
  const [range, setRange] = useState([periods[2][1], snapshot]);
  const custom = period === 5;
  const [start, end] = custom ? range : [periods[period][1], snapshot];
  const data = dashboard(start, end);
  const date = new Intl.DateTimeFormat(lang, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  return (
    <section className={s.dashboard}>
      <header>
        <HeartPulse />
        <div>
          {t("Dashboard Program")} <small>{t("Data Ilustratif")}</small>
          <h3>{t("Cek Kesehatan Gratis (CKG)")}</h3>
        </div>
        <label>
          <CalendarCheck size={19} />
          <select aria-label={t("Periode laporan")} value={period} onChange={(e) => setPeriod(Number(e.target.value))}>
            {periods.map(([name, from], i) => (
              <option key={name} value={i}>
                {t(name)}
                {i === 2 ? " (1–" + date.format(new Date(snapshot)) + ")" : i === 0 ? " (" + date.format(new Date(from)) + ")" : ""}
              </option>
            ))}
          </select>
          <ChevronDown size={16} />
        </label>
      </header>
      {custom && (
        <div className={s.dates}>
          {range.map((value, i) => (
            <label key={i}>
              {i ? t("Sampai") : t("Dari")}
              <input
                type="date"
                min={i ? start : "2026-01-01"}
                max={i ? snapshot : end}
                value={value}
                onChange={(e) => {
                  if (e.target.validity.valid && e.target.value) setRange(i ? [start, e.target.value] : [e.target.value, end]);
                }}
              />
            </label>
          ))}
        </div>
      )}
      <Summary data={data} monthly={period === 2} />
      <Analytics data={data} />
      <Features />
    </section>
  );
}

export default function CKGSmartCareModal() {
  const { openId, closeModal } = useModal();
  const body = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (openId === "m-ckg") body.current?.scrollTo(0, 0);
  }, [openId]);
  const { t } = useLang();
  return (
    <Modal id="m-ckg" className={s.dialog} aria-labelledby="ckg-title">
      <button className={s.close} aria-label={t("Tutup")} onClick={() => closeModal("m-ckg")}>
        <X />
      </button>
      <div className={s.layout} ref={body}>
        <Narrative />
        <Dashboard />
      </div>
    </Modal>
  );
}

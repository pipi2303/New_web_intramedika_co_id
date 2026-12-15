"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import {
  ChartColumnIncreasing,
  Check,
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
} from "lucide-react";
import PlatformCloseButton from "./PlatformCloseButton";
import Modal from "@/components/Modal";
import { useModal } from "@/components/ModalProvider";
import { useLang } from "@/lib/i18n";
import { benefits, features, integrations, dashboard, integer, decimal, percent, type Report } from "./ckg/data";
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

function Summary({ data: d }: { data: Report }) {
  const { t } = useLang();
  const cards = [
    [UsersRound, t("Total Peserta"), integer(d.total), "↑ " + percent(d.growth) + " " + t("vs bulan lalu")],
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
  const { t } = useLang();
  return (
    <section className={s.dashboard}>
      <header>
        <HeartPulse />
        <div>
          {t("Dashboard Program")} <small>{t("Data Ilustratif")}</small>
          <h3>{t("Cek Kesehatan Gratis (CKG)")}</h3>
        </div>
      </header>
      <Summary data={dashboard} />
      <Analytics data={dashboard} />
      <Features />
    </section>
  );
}

export default function CKGSmartCareModal() {
  const { openId } = useModal();
  const body = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (openId === "m-ckg") body.current?.scrollTo(0, 0);
  }, [openId]);
  return (
    <Modal id="m-ckg" className={s.dialog} aria-labelledby="ckg-title">
      <PlatformCloseButton compact />
      <div className={s.layout} ref={body}>
        <Narrative />
        <Dashboard />
      </div>
    </Modal>
  );
}

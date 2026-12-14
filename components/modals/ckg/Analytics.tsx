import { useState } from "react";
import { Hospital, HeartPulse, Droplet, Scale, Smile, Network } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { type Report, screenings, ages, findings, facilities, levels, integer, percent } from "./data";
import s from "./modal.module.css";

const colors = ["#16a34a", "#facc15", "#dc2626"];
const greens = ["#065f36", "#35ad59", "#79cf8b", "#c8efd2"];
const icons = [HeartPulse, Droplet, Scale, Smile, Network];

function Screening({ data }: { data: Report }) {
  const { t } = useLang();
  const [active, set] = useState<number | null>(null);
  const label = (i: number) => t(screenings[i]) + " · " + percent(data.distribution[i]);
  return (
    <div className={s.screen} onMouseLeave={() => set(null)} onBlur={() => set(null)}>
      <div className={s.ring}>
        <svg viewBox="0 0 100 100" aria-hidden="true">
          {data.distribution.map((v, i) => (
            <circle
              key={i}
              cx="50"
              cy="50"
              r="43"
              fill="none"
              stroke={colors[i]}
              strokeWidth={active === i ? 14 : 12}
              pathLength="100"
              strokeDasharray={v + " 100"}
              strokeDashoffset={-data.distribution.slice(0, i).reduce((a, b) => a + b, 0)}
              transform="rotate(-90 50 50)"
              onMouseEnter={() => set(i)}
              onClick={() => set(i)}
            />
          ))}
        </svg>
        <span>
          <b>{integer(data.done)}</b>
          {t("Pemeriksaan")}
        </span>
      </div>
      <div>
        {screenings.map((name, i) => (
          <button key={name} onFocus={() => set(i)} onMouseEnter={() => set(i)} onClick={() => set(i)}>
            <i style={{ background: colors[i] }} />
            {t(name)}
            <strong>{percent(data.distribution[i])}</strong>
          </button>
        ))}
      </div>
      {active !== null && <output>{label(active)}</output>}
    </div>
  );
}

function Trend({ data }: { data: Report }) {
  const { lang } = useLang();
  const [active, set] = useState<number | null>(null);
  const points = data.trend.map(({ value, date }, i) => ({
    x: 42 + i * 54,
    y: 134 - value * 1.14,
    value,
    month: date.toLocaleDateString(lang, { month: "short", timeZone: "UTC" }),
  }));
  const path = points.map((p) => p.x + "," + p.y).join(" ");
  return (
    <div className={s.plot} onMouseLeave={() => set(null)} onBlur={() => set(null)}>
      <svg viewBox="-7 0 293 158">
        <defs>
          <linearGradient id="ckg-fill" x2="0" y2="1">
            <stop stopColor="#16a34a" stopOpacity=".36" />
            <stop offset="1" stopColor="#16a34a" stopOpacity=".03" />
          </linearGradient>
        </defs>
        {[0, 20, 40, 60, 80, 100].map((v) => (
          <g key={v} transform={`translate(0 ${134 - v * 1.14})`}>
            <path d="M32 0H280" stroke="#dce9e3" />
            <text x="29" y="4" textAnchor="end">
              {v}%
            </text>
          </g>
        ))}
        <polygon points={"42,134 " + path + " 258,134"} fill="url(#ckg-fill)" />
        <polyline points={path} stroke="#098d32" strokeWidth="2.6" fill="none" />
        {points.map(({ x, y, month, value }, i) => (
          <g
            key={i}
            tabIndex={0}
            role="img"
            aria-label={month + " " + percent(value)}
            onFocus={() => set(i)}
            onMouseEnter={() => set(i)}
            onClick={() => set(i)}
          >
            <circle cx={x} cy={y} r={i === active || i === 4 ? 5 : 3.8} fill="white" stroke="#098d32" strokeWidth="2.3" />
            <text x={x} y="152" textAnchor="middle">
              {month}
            </text>
            <rect x={x - 24} y="8" width="48" height="130" fill="transparent" />
          </g>
        ))}
        <g transform={`translate(230 ${points[4].y - 36})`} pointerEvents="none">
          <rect width="55" height="25" rx="6" fill="#065f46" />
          <text x="27" y="17" textAnchor="middle" style={{ fill: "white", fontSize: 14 }}>
            {percent(data.coverage)}
          </text>
        </g>
      </svg>
      {active !== null && (
        <output>
          {points[active].month} · {percent(points[active].value)}
        </output>
      )}
    </div>
  );
}

function Regions({ data }: { data: Report }) {
  const { t } = useLang();
  const [active, set] = useState<number | null>(null);
  const selected = active === null ? null : data.regions[active];
  return (
    <div className={s.map}>
      <svg viewBox="0 0 960 375" onMouseLeave={() => set(null)} aria-hidden="true">
        {data.regions.map(({ name, path, level }, i) => (
          <path
            key={name}
            d={path}
            fill={greens[level]}
            stroke={active === i ? "#102536" : "white"}
            strokeWidth={active === i ? 3 : 1}
            onMouseEnter={() => set(i)}
            onClick={() => set(i)}
          />
        ))}
      </svg>
      <div className={s.legend}>
        {levels.map((l, i) => (
          <span key={l}>
            <i style={{ background: greens[i] }} />
            {l}
          </span>
        ))}
      </div>
      <select
        aria-label={t("Pilih provinsi")}
        value={active ?? ""}
        onChange={(e) => set(e.target.value === "" ? null : Number(e.target.value))}
      >
        <option value="">{t("Pilih provinsi")}</option>
        {data.regions.map(({ name, count }, i) => (
          <option key={name} value={i}>
            {name} · {integer(count)}
          </option>
        ))}
      </select>
      {selected && (
        <output>
          {selected.name} · {integer(selected.count)} {t("peserta")}
        </output>
      )}
    </div>
  );
}

export default function Analytics({ data }: { data: Report }) {
  const { t } = useLang();
  return (
    <div className={s.analytics}>
      <article>
        <h4>{t("Hasil Skrining Kesehatan")}</h4>
        <Screening data={data} />
      </article>
      <article>
        <h4>{t("Cakupan Pemeriksaan per Kelompok Usia")}</h4>
        <div className={s.bars}>
          {ages.map((age, i) => (
            <div key={age}>
              {age} {t("tahun")}
              <progress max="100" value={data.ageRates[i]} aria-label={age} />
              <strong>{percent(data.ageRates[i])}</strong>
            </div>
          ))}
        </div>
      </article>
      <article>
        <h4>{t("Tren Cakupan Program")}</h4>
        <Trend data={data} />
      </article>
      <article>
        <h4>{t("Temuan Faktor Risiko Terbanyak")}</h4>
        <div className={s.bars}>
          {findings.map((name, i) => {
            const Icon = icons[i];
            return (
              <div key={name}>
                <Icon />
                <span>
                  {t(name)}
                  <progress max="25" value={data.findingRates[i]} aria-label={t(name)} />
                </span>
                <strong>{percent(data.findingRates[i])}</strong>
              </div>
            );
          })}
        </div>
      </article>
      <article>
        <h4>{t("Sebaran Peserta per Wilayah")}</h4>
        <Regions data={data} />
      </article>
      <article>
        <h4>{t("Kinerja Fasilitas Kesehatan")}</h4>
        <table>
          <thead>
            <tr>
              <th>
                <Hospital />
                {t("Fasilitas Kesehatan")}
              </th>
              <th>{t("Cakupan")}</th>
            </tr>
          </thead>
          <tbody>
            {facilities.map((name, i) => (
              <tr key={name}>
                <td>
                  <Hospital />
                  {name}
                </td>
                <td>
                  <i />
                  {percent(data.performance[i])}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </article>
    </div>
  );
}

import { fetchCurrentStats } from "@/lib/stat";
import { getLocale, getTranslations } from "next-intl/server";

function Table({
  caption,
  rows,
}: {
  caption: string;
  rows: { name: string; value: string }[];
}) {
  return (
    <table className="w-full text-left">
      <caption className="pb-2 text-left font-semibold">{caption}</caption>
      <tbody>
        {rows.map((row) => (
          <tr key={row.name}>
            <th scope="row" className="py-1 pr-4 font-normal">
              {row.name}
            </th>
            <td className="muted py-1 text-right tabular-nums">{row.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default async function Wakatime() {
  const [t, locale, stats] = await Promise.all([
    getTranslations("wakatime"),
    getLocale(),
    fetchCurrentStats(),
  ]);

  if (!stats?.data) return null;

  const {
    languages = [],
    editors = [],
    operating_systems = [],
    ai_model_breakdown: agents = [],
    total_seconds = 0,
  } = stats.data;
  const hours = (seconds: number) =>
    new Intl.NumberFormat(locale, {
      style: "unit",
      unit: "hour",
      maximumFractionDigits: 1,
    }).format(seconds / 3600);
  const names = (items: { name: string }[]) =>
    items.map((item) => item.name).join(", ");

  return (
    <div className="mt-8 space-y-8">
      {languages.length > 0 && (
        <Table
          caption={`${t("breakdown_title")}, ${hours(total_seconds)} ${t("last_7_days")}`}
          rows={languages.slice(0, 5).map((lang) => ({
            name: lang.name,
            value: hours(lang.total_seconds),
          }))}
        />
      )}
      {agents.length > 0 && (
        <Table
          caption={t("agents_breakdown_title")}
          rows={agents.slice(0, 4).map((agent) => ({
            name: agent.name,
            value: `${agent.lines.toLocaleString(locale)} ${t("lines_label").toLowerCase()}, $${agent.cost.toFixed(2)}`,
          }))}
        />
      )}
      <p className="muted text-sm leading-6">
        {[names(editors), names(operating_systems)].filter(Boolean).join(". ")}.{" "}
        {t("last_updated_label")}{" "}
        {new Date(stats.last_fetched).toLocaleString(locale, {
          dateStyle: "medium",
          timeStyle: "short",
          timeZone: "UTC",
        })}{" "}
        {"UTC"}
      </p>
    </div>
  );
}

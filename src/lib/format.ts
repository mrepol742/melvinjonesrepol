/** Minutes as a short, localised duration, such as "2 days 19 hr 54 min". */
export function formatPlaytime(minutes: number, locale: string) {
  const parts = [
    { unit: "day", value: Math.floor(minutes / 1440) },
    { unit: "hour", value: Math.floor((minutes % 1440) / 60) },
    { unit: "minute", value: Math.floor(minutes % 60) },
  ].filter(({ value }) => value > 0);

  return (parts.length ? parts : [{ unit: "minute", value: 0 }])
    .map(({ unit, value }) =>
      new Intl.NumberFormat(locale, {
        style: "unit",
        unit,
        unitDisplay: "short",
      }).format(value),
    )
    .join(" ");
}

/** Unix seconds as a localised relative time, such as "3 months ago". */
export function formatTimeAgo(unixSeconds: number, locale: string) {
  const elapsed = unixSeconds - Date.now() / 1000;
  const units = [
    ["year", 31536000],
    ["month", 2592000],
    ["day", 86400],
    ["hour", 3600],
    ["minute", 60],
  ] as const;
  const [unit, size] =
    units.find(([, seconds]) => Math.abs(elapsed) >= seconds) ?? units[4];

  return new Intl.RelativeTimeFormat(locale, { numeric: "auto" }).format(
    Math.trunc(elapsed / size),
    unit,
  );
}

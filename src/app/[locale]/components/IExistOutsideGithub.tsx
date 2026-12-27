import { getTranslations } from "next-intl/server";
type Item = {
  title: string;
  summary: string;
  link: string;
};

// ive no idea what to name this function so it is what it is
export default async function IExistOutsideGithub() {
  const t = await getTranslations("home");
  const items: Item[] = [
    {
      title: "Strava",
      summary: t("outside_strava"),
      link: "https://strava.app.link/nYjhFm8jj7b",
    },
    {
      title: "Steam",
      summary: t("outside_steam"),
      link: "https://steamcommunity.com/id/mrepol742",
    },
    {
      title: "LiveChart.me",
      summary: t("outside_livechart"),
      link: "https://www.livechart.me/users/mrepol742/library",
    },
  ];

  return (
    <ul className="max-w-2xl space-y-3 text-lg leading-8">
      {items.map((item) => (
        <li key={item.title}>
          <a
            href={item.link}
            target="_blank"
            rel="noopener"
            className="link font-semibold"
          >
            {item.title}
          </a>
          . {item.summary}
        </li>
      ))}
    </ul>
  );
}

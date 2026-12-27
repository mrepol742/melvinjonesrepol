import { Metadata } from "next";
import { fetchSteamLibrary, GameType } from "@/lib/library";
import GameCard from "@/app/[locale]/gaming/components/GameCard";
import { pageMetadata } from "@/lib/metadata";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Header from "@/components/ui/Header";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  const nav = await getTranslations({ locale, namespace: "components.nav" });

  return pageMetadata({
    locale,
    path: "/gaming",
    title: `${nav("nav_gaming")} - Melvin Jones Repol`,
    description: t("gaming"),
    keywords: [
      "Gaming",
      "Melvin Jones Repol",
      "Steam Games",
      "Gaming Achievements",
      "Gaming Activities",
      "Gamer Profile",
      "Gaming Community",
      "Video Games",
      "PC Gaming",
    ],
  });
}

export default async function Gaming({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  setRequestLocale((await params).locale);
  const t = await getTranslations("gaming");
  const nav = await getTranslations("components.nav");
  const steam = await fetchSteamLibrary();
  const steamActivities: GameType[] =
    "games" in steam
      ? [...steam.games].sort((a, b) => b.playtime_forever - a.playtime_forever)
      : [];

  // inject games that are not in the steam library but are still relevant
  steamActivities.push({
    appid: 0,
    name: "Minecraft",
    img_icon_url: "",
    cover_url:
      "https://www.minecraft.net/content/dam/minecraftnet/games/minecraft/key-art/Vanilla_bundle_1.png",
    playtime_2weeks: undefined,
    playtime_forever: 0,
    playtime_windows_forever: 0,
    playtime_mac_forever: 0,
    playtime_linux_forever: 0,
    playtime_deck_forever: 0,
    rtime_last_played: 0,
    playtime_disconnected: 0,
    content_descriptorids: undefined,
    has_community_visible_stats: undefined,
  });

  return (
    <>
      <Header title={nav("nav_gaming")} intro={t("hero_description")} />

      <section className="page pb-24">
        <div className="grid grid-cols-2 gap-x-5 gap-y-9 md:grid-cols-3 lg:grid-cols-4">
          {steamActivities.map((game: GameType) => (
            <GameCard key={game.appid} game={game} />
          ))}
        </div>

        <p className="mt-14 text-sm leading-6 text-stone-600 dark:text-stone-400">
          {t("data_source_note")}
          <br />
          {t("titles_disclaimer")}
        </p>
      </section>
    </>
  );
}

import { fetchSteamLibrary } from "@/lib/library";
import { formatPlaytime } from "@/lib/format";
import { getLocale, getTranslations } from "next-intl/server";
import GameCover from "@/components/ui/GameCover";
import Link from "next/link";

const favoritePatterns =
  /asphalt|forza|need for speed|the crew|truck simulator|wrc/i;

export default async function Steam() {
  const [t, locale, steam] = await Promise.all([
    getTranslations("steam"),
    getLocale(),
    fetchSteamLibrary(),
  ]);

  if (!("games" in steam)) return null;

  const favorites = [...steam.games]
    .filter((game) => favoritePatterns.test(game.name))
    .sort((a, b) => b.playtime_forever - a.playtime_forever)
    .slice(0, 4);

  if (!favorites.length) return null;

  return (
    <div>
      <div className="grid grid-cols-2 gap-x-8 gap-y-8 lg:grid-cols-4">
        {favorites.map((game) => (
          <article key={game.appid}>
            <div className="relative aspect-[460/215] overflow-hidden rounded-md">
              <GameCover src={game.cover_url} title={game.name} />
            </div>
            <h3 className="mt-3 leading-snug">{game.name}</h3>
            <p className="muted text-sm">
              {formatPlaytime(game.playtime_forever, locale)}
            </p>
          </article>
        ))}
      </div>
      <p className="mt-8">
        <Link href="/gaming" className="link">
          {t("library_link")}
        </Link>
      </p>
    </div>
  );
}

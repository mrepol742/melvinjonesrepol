import { GameType } from "@/lib/library";
import { formatPlaytime, formatTimeAgo } from "@/lib/format";
import { useLocale, useTranslations } from "next-intl";
import GameCover from "@/components/ui/GameCover";

const explicitPattern = /🔞|sexy|nsfw|adult|sex|xxx/i;

export default function GameCard({ game }: { game: GameType }) {
  const t = useTranslations("gaming");
  const locale = useLocale();
  const duration = (minutes: number) => formatPlaytime(minutes, locale);
  const isPrivate = explicitPattern.test(game.name);
  const platforms = [
    { label: "Mac", minutes: game.playtime_mac_forever },
    { label: "Linux", minutes: game.playtime_linux_forever },
    { label: "Deck", minutes: game.playtime_deck_forever },
  ].filter(({ minutes }) => minutes > 0);

  return (
    <article className="[contain-intrinsic-size:auto_16rem] [content-visibility:auto]">
      <div className="relative aspect-[460/215] w-full overflow-hidden rounded-md bg-stone-300/50 dark:bg-white/5">
        {isPrivate ? (
          <span className="flex h-full items-center justify-center text-sm text-stone-600 dark:text-stone-400">
            {t("private")}
          </span>
        ) : (
          <GameCover src={game.cover_url} title={game.name} />
        )}
      </div>
      <h2 className="mt-3 line-clamp-2 font-semibold leading-snug">
        {isPrivate ? t("private") : game.name}
      </h2>
      <div className="mt-1 space-y-0.5 text-sm text-stone-600 dark:text-stone-400">
        {game.playtime_forever > 0 && (
          <p>{t("played", { duration: duration(game.playtime_forever) })}</p>
        )}
        {(game.playtime_2weeks ?? 0) > 0 && (
          <p className="font-semibold">
            {t("two_weeks", { duration: duration(game.playtime_2weeks!) })}
          </p>
        )}
        {platforms.map(({ label, minutes }) => (
          <p key={label}>{`${label}: ${duration(minutes)}`}</p>
        ))}
        {game.rtime_last_played > 0 && (
          <p>
            {t("last_played", {
              time: formatTimeAgo(game.rtime_last_played, locale),
            })}
          </p>
        )}
      </div>
    </article>
  );
}

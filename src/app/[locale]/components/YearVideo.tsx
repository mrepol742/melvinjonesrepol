import { getTranslations } from "next-intl/server";
import YoutubeVideo from "@/components/ui/YoutubeVideo";

const video = { id: "AKdxwUjcSbY", year: "2026" };

export default async function YearVideo() {
  const t = await getTranslations("home");
  const caption = t("year_video", { year: video.year });

  return (
    <section className="page pt-20 md:pt-28">
      <h2 className="section-title">{t("year_title")}</h2>
      <p className="mt-4 text-lg leading-8">{caption}</p>
      <div className="mt-10 aspect-video overflow-hidden rounded-md bg-stone-300 dark:bg-stone-800">
        {video.id && (
          <YoutubeVideo
            videoId={video.id}
            title={caption}
          />
        )}
      </div>
    </section>
  );
}

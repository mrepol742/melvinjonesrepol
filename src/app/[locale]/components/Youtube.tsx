import YoutubeVideo from "@/components/ui/YoutubeVideo";
import { fetchYoutubeLatestVideos } from "@/lib/latest-videos";

type Video = {
  id?: { videoId?: string };
  snippet?: { title?: string };
};

export default async function Youtube() {
  const data = await fetchYoutubeLatestVideos();
  const videos: Video[] = (data.items ?? [])
    .filter((video: Video) => video.id?.videoId)
    .slice(0, 3);

  if (!videos.length) return null;

  return (
    <div className="grid gap-x-8 gap-y-10 sm:grid-cols-3">
      {videos.map((video) => (
        <article key={video.id!.videoId}>
          <div className="overflow-hidden rounded-md">
            <YoutubeVideo
              videoId={video.id!.videoId!}
              title={video.snippet?.title || "YouTube video"}
            />
          </div>
          <h3 className="mt-3 line-clamp-2 leading-snug">
            {video.snippet?.title}
          </h3>
        </article>
      ))}
    </div>
  );
}

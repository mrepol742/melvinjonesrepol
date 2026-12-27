"use client";

import LiteYouTubeEmbed from "react-lite-youtube-embed";

export default function YoutubeVideo({
  videoId,
  title,
  poster,
}: {
  videoId: string;
  title: string;
  /** Large embeds need "maxresdefault"; the default image is 480px wide. */
  poster?: "hqdefault" | "maxresdefault";
}) {
  return <LiteYouTubeEmbed id={videoId} title={title} poster={poster} />;
}

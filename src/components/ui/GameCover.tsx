"use client";

import Image from "next/image";
import { useState } from "react";

/** Newer Steam games have no header.jpg, so fall back to the title. */
export default function GameCover({
  src,
  title,
}: {
  src: string;
  title: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center bg-stone-300 p-4 text-center text-stone-700 dark:bg-stone-800 dark:text-stone-300"
      >
        {title}
      </span>
    );
  }

  return (
    <Image
      // Catches images that already failed before hydration.
      ref={(img) => {
        if (img?.complete && img.naturalWidth === 0) setFailed(true);
      }}
      src={src}
      alt=""
      fill
      onError={() => setFailed(true)}
      className="object-cover"
    />
  );
}

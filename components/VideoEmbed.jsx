"use client";

import { useState } from "react";

// Shows a still image with a play button and only loads the video player
// (several MB from Loom) when the visitor asks for it. Saves data on slow
// or metered connections.
export default function VideoEmbed({
  src,
  poster,
  title,
  playLabel,
  note,
  className = "relative mt-3 aspect-[4/3] w-full border border-border bg-card",
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={className}>
      {playing ? (
        <iframe
          src={`${src}${src.includes("?") ? "&" : "?"}autoplay=1`}
          title={title}
          allow="autoplay; fullscreen"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 flex h-full w-full cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight"
        >
          {poster && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={poster}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
          <span className="relative border border-border bg-background px-4 py-2 font-semibold text-highlight group-hover:underline">
            ▶ {playLabel}
            <span className="sr-only">: {title}. {note}</span>
          </span>
        </button>
      )}
    </div>
  );
}

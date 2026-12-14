"use client";

import VideoModal, { useVideoModal } from "@/components/minbar/VideoModal";
import type { VideoCard } from "./video-cards";

function Play() {
  return (
    <span aria-hidden="true" className="absolute inset-0 grid place-items-center">
      <span className="grid h-14 w-14 place-items-center rounded-full bg-white/95 text-pink shadow-lift">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M8 5.5v13l11-6.5-11-6.5Z" /></svg>
      </span>
    </span>
  );
}

/**
 * Video cards in the design's grid (16:9 photo, title under it). An embeddable video
 * plays in the site's player overlay; any other opens its own page in a new tab.
 */
export default function VideoGrid({ videos, watchLabel, columns = 3 }: { videos: VideoCard[]; watchLabel: string; columns?: 3 | 4 }) {
  const player = useVideoModal();
  const grid = columns === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3";

  return (
    <>
      <ul className={`m-0 grid list-none grid-cols-1 gap-6 p-0 ${grid}`}>
        {videos.map((video) => {
          const body = (
            <>
              <span className="relative block aspect-video overflow-hidden bg-navy">
                {video.image ? (
                  // eslint-disable-next-line @next/next/no-img-element -- YouTube stills are not an optimizer host
                  <img src={video.image} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                ) : null}
                <Play />
              </span>
              <span className="flex flex-col gap-1 p-4 text-start">
                <b className="text-[17px] leading-snug">{video.title}</b>
                <span className="text-sm font-bold text-green">{watchLabel}</span>
              </span>
            </>
          );
          const card = "block w-full overflow-hidden rounded-[22px] bg-white shadow-card transition hover:shadow-lift";
          return (
            <li key={video.id}>
              {video.embed ? (
                <button type="button" className={card} onClick={() => player.open(video.embed!)} aria-label={`${watchLabel}: ${video.title}`}>{body}</button>
              ) : (
                <a href={video.watchUrl!} target="_blank" rel="noopener noreferrer" className={card} aria-label={`${watchLabel}: ${video.title}`}>{body}</a>
              )}
            </li>
          );
        })}
      </ul>
      <VideoModal embed={player.embed} onClose={player.close} />
    </>
  );
}

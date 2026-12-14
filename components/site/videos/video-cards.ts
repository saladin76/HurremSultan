import { describeVideoSource } from "@/lib/content/video-platform";
import type { CmsVideo } from "@/lib/minbar/cms";

/** One video as a card shows it: plain data, so it crosses from the server to the grid. */
export interface VideoCard {
  id: string;
  title: string;
  image: string | null;
  /** In-page player URL (autoplay on), when the source can be embedded. */
  embed: string | null;
  /** Otherwise the page that plays it, opened in a new tab. */
  watchUrl: string | null;
}

function withAutoplay(src: string): string {
  try {
    const url = new URL(src);
    url.searchParams.set("autoplay", "1");
    return url.toString();
  } catch {
    return src;
  }
}

/** Cards for the videos that can be played somewhere; a row with no usable source is left out. */
export function videoCards(videos: readonly CmsVideo[]): VideoCard[] {
  return videos.flatMap((video) => {
    const media = describeVideoSource({ youtubeId: video.youtubeId, url: video.url, startSeconds: video.startSeconds });
    const embed = media.embedUrl ? (media.provider === "youtube" ? withAutoplay(media.embedUrl) : media.embedUrl) : null;
    const watchUrl = embed ? null : media.watchUrl ?? null;
    if (!embed && !watchUrl) return [];
    const image = video.thumbnail || (media.youtubeId ? `https://i.ytimg.com/vi/${media.youtubeId}/hqdefault.jpg` : null);
    return [{ id: video.id, title: video.title, image, embed, watchUrl }];
  });
}

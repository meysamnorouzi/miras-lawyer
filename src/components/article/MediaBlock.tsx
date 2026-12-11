import { SmartImage } from "@/components/ui/SmartImage";
import { VideoPlayer } from "@/components/sections/VideoPlayer";
import type { Media } from "@/lib/types";

export function MediaBlock({ media }: { media: Media }) {
  if (media.kind === "video") {
    return <VideoPlayer src={media.src} kind={media.embed ? "embed" : "file"} poster={media.poster} />;
  }
  return (
    <div className="media-parallax overflow-hidden rounded-[2rem] shadow-lift ring-1 ring-navy-900/5">
      <SmartImage image={media.image} preload sizes="(max-width: 1280px) 100vw, 80rem" className="aspect-[16/9] w-full object-cover sm:aspect-[21/9]" />
    </div>
  );
}

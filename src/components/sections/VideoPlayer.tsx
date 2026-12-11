"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import type { Img } from "@/lib/types";

/** Poster first; the video (or iframe) is only loaded after the user presses play. */
export function VideoPlayer({ src, kind, poster }: { src: string; kind: "file" | "embed"; poster: Img }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="glow-border relative aspect-video overflow-hidden rounded-[1.75rem] bg-black shadow-[0_40px_120px_-40px_rgb(63_193_224/0.45)] ring-1 ring-white/10">
      {playing ? (
        kind === "embed" ? (
          <iframe
            src={src}
            title="ویدئو معرفی وکیل میراث"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 size-full"
          />
        ) : (
          <video src={src} autoPlay controls playsInline className="absolute inset-0 size-full object-cover" />
        )
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 size-full" aria-label="پخش ویدئو معرفی">
          <Image
            src={poster.src}
            alt={poster.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 64rem"
            quality={80}
            className="object-cover transition duration-[1.4s] ease-out group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
          <span className="absolute top-1/2 left-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center">
            <span className="absolute size-20 animate-pulse-ring rounded-full bg-glow/50 sm:size-24" />
            <span className="absolute size-20 animate-pulse-ring rounded-full bg-glow/40 [animation-delay:1.2s] sm:size-24" />
            <span className="relative grid size-20 place-items-center rounded-full bg-white text-navy-900 shadow-glow transition duration-500 group-hover:scale-110 sm:size-24">
              <Play aria-hidden="true" className="size-8 translate-x-[-2px] fill-current" />
            </span>
          </span>
          <span className="absolute right-5 bottom-5 flex items-center gap-2 rounded-full bg-black/40 px-4 py-2 text-sm text-ivory backdrop-blur-md sm:right-8 sm:bottom-8">
            <span className="size-2 rounded-full bg-red-500" /> معرفی دپارتمان
          </span>
        </button>
      )}
    </div>
  );
}

import type { Img } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { SmartImage } from "./SmartImage";

/** Dark hero used on inner pages (title + lead + optional image). */
export function PageHero({
  title,
  lead,
  crumbs,
  image,
  eyebrow,
  children,
  overlap = false,
}: {
  title: string;
  lead?: string;
  crumbs: Crumb[];
  image?: Img;
  eyebrow?: string;
  children?: React.ReactNode;
  /** leave room for media overlapping the bottom edge */
  overlap?: boolean;
}) {
  return (
    <section className={cn("on-dark noise relative isolate overflow-hidden bg-navy-950 pt-28 text-ivory sm:pt-36", overlap ? "pb-24 sm:pb-36" : "pb-16 sm:pb-24")}>
      <div className="girih-bg absolute inset-0 -z-10 opacity-[0.06]" />
      <div className="breathe absolute -top-40 -left-40 -z-10 size-[34rem] rounded-full bg-glow/20 blur-3xl" />
      <div className="drift absolute -right-32 bottom-0 -z-10 size-[26rem] rounded-full bg-sea-500/25 blur-3xl" />
      <div className={cn("container-x grid items-center gap-10", image && "lg:grid-cols-[1.15fr_1fr]")}>
        <div>
          <div className="rise">
            <Breadcrumbs items={crumbs} />
          </div>
          {eyebrow && (
            <p className="eyebrow rise mt-6" style={{ "--i": 1 } as React.CSSProperties}>
              {eyebrow}
            </p>
          )}
          <h1
            className="rise mt-4 text-[2rem] leading-[1.4] font-extrabold sm:text-5xl sm:leading-[1.35]"
            style={{ "--i": 2 } as React.CSSProperties}
          >
            {title}
          </h1>
          {lead && (
            <p className="rise mt-5 max-w-2xl text-[1.05rem] leading-[2.05] text-ivory/75" style={{ "--i": 3 } as React.CSSProperties}>
              {lead}
            </p>
          )}
          {children && (
            <div className="rise mt-8" style={{ "--i": 4 } as React.CSSProperties}>
              {children}
            </div>
          )}
        </div>
        {image && (
          <div className="rise relative" style={{ "--i": 3 } as React.CSSProperties}>
            <div className="absolute -inset-3 rounded-[2.2rem] bg-linear-to-br from-glow/40 via-transparent to-sea-500/40 blur-xl" />
            <div className="relative overflow-hidden rounded-[2rem] ring-1 ring-white/15">
              <SmartImage image={image} preload sizes="(max-width: 1024px) 100vw, 45vw" className="aspect-[4/3] w-full object-cover" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

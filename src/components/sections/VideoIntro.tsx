import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/content/images";
import { site } from "@/content/site";
import { VideoPlayer } from "./VideoPlayer";

export function VideoIntro() {
  return (
    <section className="on-dark noise section relative isolate overflow-hidden bg-ink text-ivory">
      <div className="absolute top-1/2 left-1/2 -z-10 h-[30rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-glow/15 blur-[100px]" />
      <div className="container-x">
        <SectionHeading
          align="center"
          eyebrow="ویدئو معرفی"
          title="با دپارتمان وکیل میراث آشنا شوید"
          lead="در کمتر از دو دقیقه ببینید چگونه پرونده‌های ارث را از اولین جلسه تا نتیجه نهایی همراهی می‌کنیم."
        />
        <div className="reveal-scale mx-auto mt-12 max-w-5xl">
          <VideoPlayer src={site.introVideo.src} kind={site.introVideo.kind} poster={images.videoPoster} />
        </div>
      </div>
    </section>
  );
}

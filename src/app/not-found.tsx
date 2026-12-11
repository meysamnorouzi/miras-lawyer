import Link from "next/link";
import { Emblem } from "@/components/brand/Emblem";
import { Icon } from "@/components/ui/Icon";

export default function NotFound() {
  return (
    <section className="on-dark noise relative isolate grid min-h-[85dvh] place-items-center overflow-hidden bg-navy-950 px-5 pt-24 text-center text-ivory">
      <div className="girih-bg absolute inset-0 -z-10 opacity-[0.06]" />
      <div className="breathe absolute top-1/2 left-1/2 -z-10 size-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-glow/20 blur-3xl" />
      <div>
        <Emblem className="rise mx-auto size-24 animate-float text-ivory" />
        <p className="rise mt-6 font-latin text-7xl font-bold text-glow" style={{ "--i": 1 } as React.CSSProperties}>
          404
        </p>
        <h1 className="rise mt-4 text-2xl font-extrabold sm:text-3xl" style={{ "--i": 2 } as React.CSSProperties}>
          صفحه مورد نظر پیدا نشد
        </h1>
        <p className="rise mt-3 text-ivory/65" style={{ "--i": 3 } as React.CSSProperties}>
          شاید آدرس تغییر کرده باشد؛ از صفحه اصلی یا فهرست خدمات ادامه دهید.
        </p>
        <div className="rise mt-8 flex flex-wrap justify-center gap-3" style={{ "--i": 4 } as React.CSSProperties}>
          <Link href="/" className="btn btn-primary">
            صفحه اصلی <Icon name="arrow" className="size-4" />
          </Link>
          <Link href="/services" className="btn btn-ghost">
            خدمات وکیل میراث
          </Link>
        </div>
      </div>
    </section>
  );
}

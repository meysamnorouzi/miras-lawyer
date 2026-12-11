import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Member } from "@/lib/types";
import { stagger } from "@/lib/utils";

export function TeamGrid({ members }: { members: Member[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
      {members.map((m, i) => (
        <li key={m.slug} className="reveal-tilt" style={stagger(i)}>
          <Link href={`/team/${m.slug}`} className="group block">
            <div data-tilt="7" className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem] shadow-soft transition-shadow duration-500 group-hover:shadow-lift">
              <div className="size-full transition duration-[1.2s] ease-out group-hover:scale-105">
                <Avatar member={m} />
              </div>
              <div className="absolute inset-x-0 bottom-0 translate-y-3 bg-linear-to-t from-navy-950/95 via-navy-950/60 to-transparent p-4 pt-14 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <p className="text-xs leading-6 text-ivory/80">{m.education}</p>
              </div>
              <span className="tilt-glare" />
              <span className="absolute inset-0 rounded-[1.6rem] ring-1 ring-inset ring-white/10 transition duration-500 group-hover:ring-glow/40" />
              <span className="absolute top-3 left-3 grid size-9 place-items-center rounded-full bg-white/90 text-navy-900 opacity-0 transition duration-500 group-hover:opacity-100">
                <Icon name="arrow-up" className="size-4" />
              </span>
            </div>
            <h3 className="mt-4 text-[1rem] font-extrabold transition group-hover:text-sea-500 sm:text-lg">{m.name}</h3>
            <p className="mt-0.5 text-xs leading-6 text-navy-900/55 sm:text-sm">{m.role}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function TeamSection({ members, title = "تیم وکلای میراث" }: { members: Member[]; title?: string }) {
  return (
    <section className="section">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading eyebrow="اعضای دپارتمان" title={title} lead="وکلای پایه یک دادگستری و کارشناسان متخصص که تنها در حوزه ارث فعالیت می‌کنند." />
          <Link href="/team" className="btn btn-outline reveal shrink-0 self-start sm:self-auto">
            همه اعضا <Icon name="arrow" className="size-4" />
          </Link>
        </div>
        <div className="mt-12">
          <TeamGrid members={members} />
        </div>
      </div>
    </section>
  );
}

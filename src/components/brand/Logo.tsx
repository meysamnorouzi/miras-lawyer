import Link from "next/link";
import { cn } from "@/lib/utils";
import { Emblem } from "./Emblem";

export function Logo({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  const light = tone === "light";
  return (
    <Link href="/" aria-label="وکیل میراث، صفحه اصلی" className={cn("group inline-flex items-center gap-3", className)}>
      <span
        className={cn(
          "relative grid size-11 place-items-center rounded-2xl transition duration-500 group-hover:rotate-[-4deg]",
          light ? "bg-white/8 text-ivory ring-1 ring-white/15" : "bg-navy-800 text-ivory",
        )}
      >
        <span className="absolute inset-0 rounded-2xl bg-glow/30 opacity-0 blur-md transition duration-500 group-hover:opacity-100" />
        <Emblem className="relative size-8" />
      </span>
      <span className="flex flex-col leading-none">
        <span className={cn("text-[1.2rem] font-extrabold tracking-tight", light ? "text-ivory" : "text-navy-900")}>
          وکیل میراث
        </span>
        <span
          className={cn(
            "ltr mt-1.5 font-latin text-[0.6rem] tracking-[0.32em] uppercase",
            light ? "text-glow-200/70" : "text-sea-500",
          )}
        >
          Miras Lawyer
        </span>
      </span>
    </Link>
  );
}

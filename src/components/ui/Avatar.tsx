import { Emblem } from "@/components/brand/Emblem";
import type { Member } from "@/lib/types";
import { cn, initials } from "@/lib/utils";
import { SmartImage } from "./SmartImage";

/** Lawyer photo, or an elegant monogram card when no photo is set. */
export function Avatar({ member, className, sizes = "(max-width: 768px) 50vw, 25vw" }: { member: Member; className?: string; sizes?: string }) {
  if (member.photo) {
    return <SmartImage image={member.photo} sizes={sizes} className={cn("size-full object-cover", className)} />;
  }
  return (
    <div className={cn("@container relative grid size-full place-items-center overflow-hidden bg-linear-to-b from-navy-700 to-navy-950 text-ivory", className)}>
      <div className="girih-bg absolute inset-0 opacity-[0.1]" />
      <div className="absolute top-1/2 left-1/2 size-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-glow/20 blur-2xl" />
      <svg viewBox="0 0 100 120" className="absolute inset-x-[18%] bottom-0 text-white/10" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M6 120 V58 C6 28 36 14 50 6 C64 14 94 28 94 58 V120" />
      </svg>
      <span className="relative text-[22cqw] font-extrabold tracking-tight text-ivory">{initials(member.name)}</span>
      <Emblem className="absolute bottom-[8%] size-[16cqw] text-ivory/40" />
    </div>
  );
}

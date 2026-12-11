import type { Member } from "@/lib/types";
import { cn, initials } from "@/lib/utils";
import { SmartImage } from "./SmartImage";

/** Lawyer photo, or an elegant monogram when no photo is set. */
export function Avatar({ member, className, sizes = "(max-width: 768px) 50vw, 25vw" }: { member: Member; className?: string; sizes?: string }) {
  if (member.photo) {
    return <SmartImage image={member.photo} sizes={sizes} className={cn("size-full object-cover", className)} />;
  }
  return (
    <div className={cn("relative grid size-full place-items-center overflow-hidden bg-navy-800 text-ivory", className)}>
      <div className="girih-bg absolute inset-0 opacity-[0.12]" />
      <div className="absolute -bottom-1/3 left-1/2 size-[85%] -translate-x-1/2 rounded-full bg-glow/25 blur-2xl" />
      <svg viewBox="0 0 120 120" className="absolute bottom-0 h-[78%] text-navy-600" aria-hidden="true">
        <circle cx="60" cy="44" r="22" fill="currentColor" />
        <path d="M14 120c4-26 22-40 46-40s42 14 46 40Z" fill="currentColor" />
      </svg>
      <span className="relative -mt-[18%] text-3xl font-extrabold tracking-tight text-ivory/95">{initials(member.name)}</span>
    </div>
  );
}

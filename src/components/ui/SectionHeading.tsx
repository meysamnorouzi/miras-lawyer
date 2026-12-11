import { cn } from "@/lib/utils";
import { SplitWords } from "./SplitWords";

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "start",
  className,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  align?: "start" | "center";
  className?: string;
  as?: "h1" | "h2";
}) {
  const split = typeof title === "string";
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <p className={cn("eyebrow reveal", align === "center" && "justify-center")}>{eyebrow}</p>}
      <Tag className={cn("h-section mt-3", !split && "reveal")} style={split ? undefined : ({ "--i": 1 } as React.CSSProperties)}>
        {split ? <SplitWords text={title} /> : title}
      </Tag>
      {lead && (
        <p className="reveal mt-4 text-[1.02rem] leading-[2] opacity-75" style={{ "--i": 2 } as React.CSSProperties}>
          {lead}
        </p>
      )}
    </div>
  );
}

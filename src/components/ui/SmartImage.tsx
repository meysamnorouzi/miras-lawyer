import Image, { type ImageProps } from "next/image";
import type { Img } from "@/lib/types";
import { canOptimize } from "@/lib/wordpress";

/** next/image for local + WordPress media; unoptimised passthrough for unknown hosts. */
export function SmartImage({
  image,
  ...props
}: { image: Img } & Omit<ImageProps, "src" | "alt" | "width" | "height">) {
  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      unoptimized={!canOptimize(image.src)}
      quality={70}
      {...props}
    />
  );
}

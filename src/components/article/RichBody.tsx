import { Icon } from "@/components/ui/Icon";
import { SmartImage } from "@/components/ui/SmartImage";
import type { Block, Body } from "@/lib/types";
import { slugify } from "@/lib/utils";

/** Renders WordPress HTML or local structured blocks with the same typography. */
export function RichBody({ body }: { body: Body }) {
  if (body.kind === "html") {
    return <div className="prose-miras" dangerouslySetInnerHTML={{ __html: body.html }} />;
  }
  return (
    <div className="prose-miras">
      {body.blocks.map((b, i) => (
        <BlockView key={i} block={b} />
      ))}
    </div>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "text":
      return (
        <div className="reveal">
          {block.heading && (
            <h2 id={slugify(block.heading)} className="scroll-mt-28">
              {block.heading}
            </h2>
          )}
          {block.paragraphs?.map((p, i) => <p key={i}>{p}</p>)}
          {block.list && (
            <ul>
              {block.list.map((li, i) => (
                <li key={i}>{li}</li>
              ))}
            </ul>
          )}
        </div>
      );
    case "image":
      return (
        <figure className="reveal-scale !my-10">
          <SmartImage image={block.image} sizes="(max-width: 1024px) 100vw, 48rem" className="!my-0 aspect-[3/2] w-full rounded-3xl object-cover shadow-soft" />
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      );
    case "quote":
      return (
        <blockquote className="reveal relative !my-10 flex gap-4">
          <Icon name="quote" className="mt-1 size-7 shrink-0 text-sea-500" />
          <p className="!mt-0 leading-8">{block.text}</p>
        </blockquote>
      );
  }
}

/** Table of contents for structured bodies */
export function headingsOf(body: Body): { id: string; label: string }[] {
  if (body.kind === "blocks") {
    return body.blocks.flatMap((b) => (b.type === "text" && b.heading ? [{ id: slugify(b.heading), label: b.heading }] : []));
  }
  return [];
}

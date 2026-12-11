import { Fragment } from "react";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/content/site";
import { SmartImage } from "@/components/ui/SmartImage";
import type { Block, Body } from "@/lib/types";
import { slugify, stripHtml } from "@/lib/utils";

/** Renders WordPress HTML or local structured blocks with the same typography. */
export function RichBody({ body, cta }: { body: Body; cta?: React.ReactNode }) {
  if (body.kind === "html") {
    return (
      <>
        <div className="prose-miras" dangerouslySetInnerHTML={{ __html: body.html }} />
        {cta}
      </>
    );
  }
  const at = body.blocks.length > 3 ? 3 : body.blocks.length;
  return (
    <div className="prose-miras">
      {body.blocks.map((b, i) => (
        <Fragment key={i}>
          {i === at && cta}
          <BlockView block={b} />
        </Fragment>
      ))}
      {at === body.blocks.length && cta}
    </div>
  );
}

/** Mid-article consultation prompt */
export function InlineCta({ topic }: { topic: string }) {
  return (
    <aside className="on-dark noise reveal relative isolate !my-10 overflow-hidden rounded-3xl bg-navy-900 p-6 text-ivory sm:p-8">
      <div className="absolute -top-16 -left-16 -z-10 size-48 rounded-full bg-glow/25 blur-3xl" />
      <p className="!mt-0 text-lg leading-8 font-extrabold text-ivory">درباره «{topic}» سوال دارید؟</p>
      <p className="!mt-1 text-sm leading-7 text-ivory/70">شرایط هر پرونده متفاوت است. پیش از هر اقدام، با یک وکیل متخصص ارث مشورت کنید.</p>
      <div className="!mt-5 flex flex-wrap gap-3">
        <a href="#consult" className="btn btn-primary min-h-11 !text-white !no-underline">
          درخواست مشاوره
        </a>
        <a href={site.phone.href} className="btn btn-ghost min-h-11 !text-ivory !no-underline">
          <Icon name="phone" className="size-4 text-glow" /> <span className="ltr">{site.phone.display}</span>
        </a>
      </div>
    </aside>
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
        <figure className="reveal-clip img-zoom !my-10 overflow-hidden rounded-3xl">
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
  // WordPress HTML: ids are added in cleanContent()
  return [...body.html.matchAll(/<h2[^>]*\sid="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/gi)].map((m) => ({ id: m[1], label: stripHtml(m[2]) }));
}

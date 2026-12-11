import { Fragment } from "react";

/**
 * Splits a heading into words that rise in one after another while it
 * scrolls into view (pure CSS, see `.split-word` in globals.css).
 * Persian words stay whole: we only split on spaces, never inside a word.
 */
export function SplitWords({ text, offset = 0 }: { text: string; offset?: number }) {
  const words = text.trim().split(/\s+/);
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="split-word" style={{ "--w": Math.min(i + offset, 10) } as React.CSSProperties}>
            {w}
          </span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </>
  );
}

"use client";

import { useEffect } from "react";

/**
 * Marks the table-of-contents link of the section being read
 * (aria-current="true"). Tiny, no re-renders: it only toggles attributes.
 */
export function TocSpy({ ids }: { ids: string[] }) {
  useEffect(() => {
    const headings = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null);
    if (!headings.length) return;
    const links = [...document.querySelectorAll<HTMLAnchorElement>(".toc-list a[href^='#']")];

    const update = () => {
      // the last heading that has scrolled past 35% of the viewport
      const line = window.innerHeight * 0.35;
      let current = headings[0].id;
      for (const h of headings) if (h.getBoundingClientRect().top <= line) current = h.id;
      for (const a of links) a.setAttribute("aria-current", String(a.hash === `#${encodeURIComponent(current)}` || a.hash === `#${current}`));
    };

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ids]);
  return null;
}

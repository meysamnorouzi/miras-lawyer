"use client";

import { useEffect } from "react";

/** Everything the CSS animates on scroll; mirrored by the IntersectionObserver fallback. */
const REVEAL =
  ".reveal,.reveal-scale,.reveal-side,.reveal-tilt,.reveal-clip,.reveal-pop,.split-word,.draw-line,.fill-x,.fill-y,.counter,.dial";

/**
 * One tiny client island for pointer-driven polish. It writes CSS custom
 * properties only; every visual lives in globals.css.
 *
 *  [data-spotlight]   --mx / --my  pointer position inside the element
 *  [data-tilt]        --rx / --ry / --gx / --gy  3D tilt + glare position
 *  [data-magnetic]    --tx / --ty  element leans toward the pointer
 *  [data-depth-scope] --px / --py  -1…1 pointer offset, children use [data-depth]
 *
 * Browsers without scroll-driven animations (Firefox) get `.no-sda` on <html>
 * and an IntersectionObserver adds `.in` to reveal elements as they appear.
 */
export function MotionFx() {
  useEffect(() => {
    const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer) return;

    let frame = 0;
    let last: PointerEvent | null = null;
    const active = { tilt: null as HTMLElement | null, magnet: null as HTMLElement | null };

    const reset = (el: HTMLElement | null, props: string[]) => props.forEach((p) => el?.style.removeProperty(p));

    const apply = () => {
      frame = 0;
      const e = last;
      if (!e) return;
      const target = e.target instanceof Element ? e.target : null;

      const spot = target?.closest<HTMLElement>("[data-spotlight]");
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty("--mx", `${e.clientX - r.left}px`);
        spot.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
      if (reduce) return;

      const tilt = target?.closest<HTMLElement>("[data-tilt]") ?? null;
      if (active.tilt && active.tilt !== tilt) reset(active.tilt, ["--rx", "--ry"]);
      active.tilt = tilt;
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        const max = Number(tilt.dataset.tilt) || 8;
        tilt.style.setProperty("--ry", `${(x - 0.5) * max * 2}deg`);
        tilt.style.setProperty("--rx", `${(0.5 - y) * max * 2}deg`);
        tilt.style.setProperty("--gx", `${x * 100}%`);
        tilt.style.setProperty("--gy", `${y * 100}%`);
      }

      const magnet = target?.closest<HTMLElement>("[data-magnetic]") ?? null;
      if (active.magnet && active.magnet !== magnet) reset(active.magnet, ["--tx", "--ty"]);
      active.magnet = magnet;
      if (magnet) {
        const r = magnet.getBoundingClientRect();
        magnet.style.setProperty("--tx", `${(e.clientX - (r.left + r.width / 2)) * 0.22}px`);
        magnet.style.setProperty("--ty", `${(e.clientY - (r.top + r.height / 2)) * 0.3}px`);
      }

      const scope = document.querySelector<HTMLElement>("[data-depth-scope]");
      if (scope) {
        const r = scope.getBoundingClientRect();
        if (r.bottom > 0 && r.top < innerHeight) {
          scope.style.setProperty("--px", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
          scope.style.setProperty("--py", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
        }
      }
    };

    const onMove = (e: PointerEvent) => {
      last = e;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      reset(active.tilt, ["--rx", "--ry"]);
      reset(active.magnet, ["--tx", "--ty"]);
      active.tilt = active.magnet = null;
    };

    addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  // Reveal fallback for browsers without scroll-driven animations.
  useEffect(() => {
    if (CSS.supports("animation-timeline: view()") || !("IntersectionObserver" in window)) return;
    const root = document.documentElement;
    root.classList.add("no-sda");

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 },
    );
    const watch = (node: ParentNode) => node.querySelectorAll(REVEAL).forEach((el) => el.classList.contains("in") || io.observe(el));
    watch(document);

    // New routes mount new content: observe it too.
    const mo = new MutationObserver((records) => {
      for (const r of records) r.addedNodes.forEach((n) => n instanceof Element && (n.matches(REVEAL) ? io.observe(n) : watch(n)));
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      root.classList.remove("no-sda");
    };
  }, []);

  return null;
}

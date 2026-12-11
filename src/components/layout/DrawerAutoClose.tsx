"use client";

import { useEffect } from "react";

/** Closes the popover drawer after a link inside it is followed. */
export function DrawerAutoClose({ id }: { id: string }) {
  useEffect(() => {
    const el = document.getElementById(id);
    if (!el) return;
    const onClick = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("a")) el.hidePopover?.();
    };
    el.addEventListener("click", onClick);
    return () => el.removeEventListener("click", onClick);
  }, [id]);
  return null;
}

import { ViewTransition } from "react";

/**
 * Re-mounted on every navigation, so the page content cross-fades between
 * routes (browsers without the View Transitions API simply swap the page).
 * The header is anchored with its own view-transition-name.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}

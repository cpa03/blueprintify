import { useSyncExternalStore } from "react";
import { DOM_EVENTS, MEDIA_QUERIES } from "@blueprint/shared/config";

function subscribeToHoverNone(callback: () => void): () => void {
  const mediaQuery = window.matchMedia(MEDIA_QUERIES.HOVER_NONE);

  if (mediaQuery.addEventListener) {
    mediaQuery.addEventListener(DOM_EVENTS.CHANGE, callback);
    return () => mediaQuery.removeEventListener(DOM_EVENTS.CHANGE, callback);
  } else {
    mediaQuery.addListener(callback);
    return () => mediaQuery.removeListener(callback);
  }
}

function getHoverNoneSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia(MEDIA_QUERIES.HOVER_NONE).matches;
}

function getHoverNoneServerSnapshot(): boolean {
  return false;
}

/**
 * useHoverNone - detect devices that cannot hover (touch-first)
 *
 * Returns true when the primary input cannot hover (`(hover: none)` matches),
 * e.g. phones and tablets. Components use it to keep hover-revealed controls
 * permanently visible so touch users can reach them — a control that only
 * appears on :hover has no touch activation path (WCAG 2.5.1 / 2.1.1).
 *
 * Updates automatically when the capability changes (mouse docked/undocked).
 * SSR-safe (defaults to false, i.e. assume hover is available).
 *
 * @example
 * ```tsx
 * const hoverNone = useHoverNone();
 * const isVisible = isHovered || isFocused || hoverNone;
 * ```
 */
export function useHoverNone(): boolean {
  return useSyncExternalStore(
    subscribeToHoverNone,
    getHoverNoneSnapshot,
    getHoverNoneServerSnapshot
  );
}

export default useHoverNone;

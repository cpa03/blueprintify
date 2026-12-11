/**
 * @fileoverview Hooks for managing focus during wizard step navigation
 *
 * Provides accessibility-focused hooks for multi-step forms/wizards:
 * - Automatic focus management when steps change
 * - Screen reader announcements for step changes
 *
 * @module useFocusOnStepChange
 */

import { useRef, useEffect, useCallback } from "react";
import {
  TIMEOUTS,
  FOCUSABLE_SELECTOR_STRING,
  FOCUS_ANNOUNCER,
  SCROLL_INTO_VIEW_BLOCK,
} from "../config/constants";
import { getScrollBehavior } from "../utils/scroll";
import {
  ARIA_ATOMIC_VALUES,
  ARIA_LIVE_VALUES,
  ARIA_ROLES,
  DOM_ATTRIBUTES,
  DOM_ELEMENT_TAGS,
  HTML_TAG_NAME_COMPARISONS,
} from "@blueprint/shared";

/** Configuration options for step change focus behavior */
interface UseFocusOnStepChangeOptions {
  /** Delay before focusing element (default: TIMEOUTS.FOCUS_DELAY) */
  delay?: number;
  /** Skip focusing on initial mount (default: true) */
  skipInitialMount?: boolean;
}

/**
 * Hook for automatically focusing the first element when a wizard step changes.
 *
 * Improves accessibility by ensuring keyboard users land on the first interactive
 * element of each step. Also scrolls the step container to the top smoothly,
 * preventing disorientation when navigating from a scrolled-down position in
 * the previous step.
 *
 * @param stepId - Unique identifier for the current step (triggers focus when changed)
 * @param options - Configuration options for focus behavior
 * @returns Ref to attach to the step container element
 *
 * @example
 * ```tsx
 * function WizardStep({ stepId }) {
 *   const containerRef = useFocusOnStepChange(stepId);
 *
 *   return (
 *     <div ref={containerRef}>
 *       <input type="text" placeholder="First focusable element" />
 *     </div>
 *   );
 * }
 * ```
 */
export function useFocusOnStepChange(stepId: string, options: UseFocusOnStepChangeOptions = {}) {
  const { delay = TIMEOUTS.FOCUS_DELAY, skipInitialMount = true } = options;
  const containerRef = useRef<HTMLDivElement>(null);
  const previousStepRef = useRef<string | null>(null);
  const isInitialMount = useRef(true);

  /** Scroll the container to top when a new step enters, preventing disorientation
   *  from preserved scroll positions on navigated-from steps. */
  const scrollToTop = useCallback(() => {
    if (!containerRef.current) return;
    containerRef.current.scrollTo({ top: 0, behavior: getScrollBehavior() });
  }, []);

  const focusFirstElement = useCallback(() => {
    if (!containerRef.current) return;

    const focusableElements = containerRef.current.querySelectorAll(FOCUSABLE_SELECTOR_STRING);

    if (focusableElements.length === 0) return;

    const firstElement = focusableElements[0] as HTMLElement;

    setTimeout(() => {
      firstElement.scrollIntoView({
        behavior: getScrollBehavior(),
        block: SCROLL_INTO_VIEW_BLOCK.NEAREST,
      });
      firstElement.focus({ preventScroll: true });

      const inputElement = firstElement as HTMLInputElement;
      if (
        (firstElement.tagName === HTML_TAG_NAME_COMPARISONS.INPUT ||
          firstElement.tagName === HTML_TAG_NAME_COMPARISONS.TEXTAREA) &&
        inputElement.value.length > 0
      ) {
        inputElement.select();
      }
    }, delay);
  }, [delay]);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      previousStepRef.current = stepId;
      if (skipInitialMount) return;
    }

    if (previousStepRef.current !== stepId) {
      previousStepRef.current = stepId;
      // Immediately scroll container to top as the new step enters,
      // then let the delayed focus management handle fine-grained positioning.
      scrollToTop();
      focusFirstElement();
    }
  }, [stepId, skipInitialMount, focusFirstElement, scrollToTop]);

  return containerRef;
}

/**
 * Hook for announcing step changes to screen readers
 *
 * Creates a live region that announces step transitions to screen reader users.
 * The announcement is automatically cleared after a timeout to prevent stale content.
 *
 * @param stepId - Unique identifier for the current step
 * @param stepLabel - Human-readable label for the step (e.g., "Project Details")
 *
 * @example
 * ```tsx
 * function Wizard({ currentStep }) {
 *   useStepAnnouncer(currentStep.id, currentStep.label);
 *   // Screen reader will announce: "Now on Project Details step"
 * }
 * ```
 */
export function useStepAnnouncer(stepId: string, stepLabel: string): void {
  const previousStepRef = useRef<string | null>(null);
  const liveRegionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!liveRegionRef.current) {
      liveRegionRef.current = document.createElement(DOM_ELEMENT_TAGS.DIV);
      liveRegionRef.current.setAttribute(DOM_ATTRIBUTES.ROLE, ARIA_ROLES.STATUS);
      liveRegionRef.current.setAttribute(DOM_ATTRIBUTES.ARIA_LIVE, ARIA_LIVE_VALUES.POLITE);
      liveRegionRef.current.setAttribute(DOM_ATTRIBUTES.ARIA_ATOMIC, ARIA_ATOMIC_VALUES.TRUE);
      liveRegionRef.current.className = FOCUS_ANNOUNCER.LIVE_REGION_CLASS;
      document.body.appendChild(liveRegionRef.current);
    }

    return () => {
      if (liveRegionRef.current) {
        document.body.removeChild(liveRegionRef.current);
        liveRegionRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (previousStepRef.current !== stepId && liveRegionRef.current) {
      previousStepRef.current = stepId;
      liveRegionRef.current.textContent = FOCUS_ANNOUNCER.STEP_CHANGE(stepLabel);

      const timeout = setTimeout(() => {
        if (liveRegionRef.current) {
          liveRegionRef.current.textContent = "";
        }
      }, TIMEOUTS.LIVE_REGION_CLEAR);

      return () => clearTimeout(timeout);
    }
  }, [stepId, stepLabel]);
}

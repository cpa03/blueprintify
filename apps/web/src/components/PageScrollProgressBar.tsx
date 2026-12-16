/**
 * PageScrollProgressBar - Window-level scroll progress indicator
 *
 * A thin gradient progress bar that appears at the top of the page (below the
 * fixed header) showing how far the user has scrolled through the main content.
 * Fades in after scrolling past a threshold and fades out near the top.
 *
 * This complements the editor-level ScrollProgress and provides the same
 * reading-context cue at the page level — helping users gauge how much
 * content remains without needing to scroll to the bottom.
 *
 * Interactive features:
 * - Click/tap anywhere on the bar to jump to that scroll position
 * - Hover reveals a thumb indicator and a scrub label for discoverability
 * - Keyboard focus reveals the same thumb + scrub label (mouse/keyboard parity)
 * - Keyboard accessible with proper ARIA slider role
 * - Visible focus indicator for keyboard users (WCAG 2.4.7)
 * - Stays visible while focused so keyboard users never strand focus on an
 *   invisible bar (WCAG 2.4.7), mirroring ScrollToTop's focus retention
 * - Hidden from assistive technology (aria-hidden) whenever it is not shown,
 *   so screen readers never encounter a phantom invisible slider
 * - The scrub label is visual-only (aria-hidden): the slider's aria-valuetext
 *   already announces the value, so AT never reads a duplicate percentage
 * - Smooth spring-based scroll animation
 * - Window scroll detection (no container ref needed)
 * - Gradient progress bar matching the app's design language
 * - Fade in/out based on scroll position
 * - Respects prefers-reduced-motion
 *
 * @module components/PageScrollProgressBar
 *
 * @example
 * ```tsx
 * // Mount at app root, below the header
 * <PageScrollProgressBar />
 * ```
 */

import { useState, useEffect, useCallback, useRef, memo } from "react";
import { DOM_EVENTS, TAB_INDEX_IDL } from "@blueprint/shared/config";
import * as motion from "framer-motion/m";
import {
  ANIMATION_SCALE,
  ANIMATION_OPACITY,
  ANIMATION_Y_OFFSET,
  DATA_BOOLEAN_VALUES,
} from "@blueprint/shared";
import { useSpring, useTransform } from "framer-motion";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { LAYOUT, SCROLL_PROGRESS_SPRING } from "../config/theme";
import { ANIMATION, EASING, SCROLL_BEHAVIOR } from "../config/constants";
import { ACCESSIBILITY_LABELS } from "../config/constants/content";
import {
  ANIMATION_REPEAT,
  ARIA_HIDDEN_VALUES,
  ARIA_ORIENTATION_VALUES,
  ARIA_ROLES,
  BANNER_STATE_VALUES,
  COLOR_MIX_OPACITY,
  KEYBOARD_EVENT_KEYS,
  PERCENT_SCALE,
  RATIO_LIMITS,
  SCROLL_PROGRESS_DEFAULTS,
  SPRING_SCROLL_HOVER,
} from "@blueprint/shared/config";

interface PageScrollProgressBarProps {
  /**
   * Scroll threshold (in px) before the bar appears.
   * @default 80
   */
  showAfter?: number;
  /**
   * Height of the progress bar in pixels.
   * @default 2
   */
  height?: number;
  /**
   * Additional className for styling.
   */
  className?: string;
}

/**
 * Window-level scroll progress indicator with interactive click-to-scrub.
 *
 * @param props - Component props
 * @returns The rendered progress bar or null when not visible
 */
function PageScrollProgressBarComponent({
  showAfter = SCROLL_PROGRESS_DEFAULTS.PAGE_PROGRESS_SHOW_AFTER_PX,
  height = SCROLL_PROGRESS_DEFAULTS.PAGE_PROGRESS_BAR_HEIGHT_PX,
  className = "",
}: PageScrollProgressBarProps): JSX.Element | null {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [hoverProgress, setHoverProgress] = useState<number | null>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Focus retention (WCAG 2.4.7): scrubbing past the show/hide thresholds
  // would fade the bar to opacity 0 and strip its keyboard handlers while
  // focus is still inside it, stranding keyboard users on an invisible,
  // inert slider. Keep it mounted/visible until focus leaves — the same
  // retention ScrollToTop uses. aria-hidden therefore never applies while focused.
  const isBarVisible = isVisible || isFocused;

  const calculateProgress = useCallback(() => {
    const scrollTop = window.scrollY;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;

    if (scrollHeight <= 0) return 0;

    const progress = (scrollTop / scrollHeight) * PERCENT_SCALE;
    return Math.min(Math.max(progress, 0), PERCENT_SCALE);
  }, []);

  /**
   * Converts a click position on the bar to a scroll position and scrolls there.
   * Calculates the ratio of the click X to the bar width, then maps that
   * ratio to the total scrollable distance of the page.
   */
  const handleBarHover = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const bar = barRef.current;
    if (!bar) return;
    const rect = bar.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    setHoverProgress(Math.round(ratio * PERCENT_SCALE));
  }, []);

  const handleBarHoverEnd = useCallback(() => {
    setHoverProgress(null);
  }, []);

  const handleBarClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement> | React.KeyboardEvent<HTMLDivElement>) => {
      const bar = barRef.current;
      if (!bar) return;

      // Respect vestibular / reduced-motion preference (WCAG 2.3.3):
      // keyboard scrub and click-to-jump must not smooth-animate when
      // the user asked to reduce motion. Mirrors ScrollToTop pattern.
      const behavior = prefersReducedMotion ? SCROLL_BEHAVIOR.AUTO : SCROLL_BEHAVIOR.SMOOTH;

      let clickRatio: number;

      if ("clientX" in e) {
        // Mouse/touch click — calculate position from cursor
        const rect = bar.getBoundingClientRect();
        clickRatio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      } else {
        // Keyboard event — arrow keys nudge by 10%, Home/End go to 0%/100%
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (scrollHeight <= 0) return;

        const currentScroll = window.scrollY;
        const step = scrollHeight * RATIO_LIMITS.SCROLL_STEP;
        let targetScroll = currentScroll;

        switch (e.key) {
          case KEYBOARD_EVENT_KEYS.ENTER:
          case KEYBOARD_EVENT_KEYS.SPACE:
          case KEYBOARD_EVENT_KEYS.ARROW_RIGHT:
          case KEYBOARD_EVENT_KEYS.ARROW_DOWN:
            e.preventDefault();
            targetScroll = Math.min(scrollHeight, currentScroll + step);
            break;
          case KEYBOARD_EVENT_KEYS.ARROW_LEFT:
          case KEYBOARD_EVENT_KEYS.ARROW_UP:
            e.preventDefault();
            targetScroll = Math.max(0, currentScroll - step);
            break;
          case KEYBOARD_EVENT_KEYS.HOME:
            e.preventDefault();
            targetScroll = 0;
            break;
          case KEYBOARD_EVENT_KEYS.END:
            e.preventDefault();
            targetScroll = scrollHeight;
            break;
          default:
            return;
        }

        window.scrollTo({ top: targetScroll, behavior });
        return;
      }

      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight <= 0) return;

      const targetScroll = clickRatio * scrollHeight;
      window.scrollTo({ top: targetScroll, behavior });
    },
    [prefersReducedMotion]
  );

  const springConfig = prefersReducedMotion
    ? SCROLL_PROGRESS_SPRING.PAGE_BAR_REDUCED
    : SCROLL_PROGRESS_SPRING.PAGE_BAR_NORMAL;

  // Scrub label position: hover follows the cursor (the click target);
  // keyboard focus pins to the current scroll position so focus gets the
  // same percentage readout mouse users get (WCAG 2.1.1 / 1.4.13 parity).
  const scrubLabelProgress =
    isHovered && hoverProgress !== null ? hoverProgress : Math.round(scrollProgress);
  const showScrubLabel = isBarVisible && ((isHovered && hoverProgress !== null) || isFocused);

  const smoothProgress = useSpring(0, springConfig);
  const width = useTransform(smoothProgress, [0, PERCENT_SCALE], ["0%", `${PERCENT_SCALE}%`]);

  useEffect(() => {
    const handleScroll = () => {
      const progress = calculateProgress();
      const scrollTop = window.scrollY;

      setScrollProgress(progress);
      setIsVisible(scrollTop > showAfter && progress < PERCENT_SCALE);

      smoothProgress.set(progress);
    };

    window.addEventListener(DOM_EVENTS.SCROLL, handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener(DOM_EVENTS.SCROLL, handleScroll);
    };
  }, [calculateProgress, showAfter, smoothProgress]);

  useEffect(() => {
    smoothProgress.set(scrollProgress);
  }, [scrollProgress, smoothProgress]);

  return (
    <motion.div
      role={ARIA_ROLES.SLIDER}
      aria-orientation={ARIA_ORIENTATION_VALUES.HORIZONTAL}
      aria-valuenow={Math.round(scrollProgress)}
      aria-valuemin={0}
      aria-valuemax={PERCENT_SCALE}
      aria-valuetext={ACCESSIBILITY_LABELS.SCROLL_PROGRESS.PAGE_SCROLL_PERCENT(scrollProgress)}
      aria-label={ACCESSIBILITY_LABELS.SCROLL_PROGRESS.PAGE_SCROLL_POSITION}
      aria-hidden={isBarVisible ? ARIA_HIDDEN_VALUES.FALSE : ARIA_HIDDEN_VALUES.TRUE}
      tabIndex={isBarVisible ? TAB_INDEX_IDL.TABBABLE : TAB_INDEX_IDL.NOT_FOCUSABLE}
      onKeyDown={isBarVisible ? handleBarClick : undefined}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      style={{ marginTop: `${LAYOUT.HEADER_HEIGHT_PX}px` }}
      initial={{ opacity: 0 }}
      animate={{ opacity: isBarVisible ? 1 : 0 }}
      transition={{
        duration: prefersReducedMotion ? 0 : ANIMATION.CHECKMARK_REVEAL,
        ease: EASING.easeOut,
      }}
      className={`fixed top-0 left-0 right-0 z-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/60 ${className}`}
      data-state={isBarVisible ? BANNER_STATE_VALUES.VISIBLE : BANNER_STATE_VALUES.HIDDEN}
      data-progress={Math.round(scrollProgress)}
      data-hovered={isHovered}
      data-focused={isFocused}
      data-reduced-motion={
        prefersReducedMotion ? DATA_BOOLEAN_VALUES.TRUE : DATA_BOOLEAN_VALUES.FALSE
      }
    >
      <div
        ref={barRef}
        className="relative w-full cursor-pointer group"
        style={{ height: `${height + (isHovered || isFocused ? 6 : 0)}px` }}
        onClick={isBarVisible ? handleBarClick : undefined}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          handleBarHoverEnd();
        }}
        onMouseMove={isBarVisible ? handleBarHover : undefined}
      >
        {/* Track background */}
        <div className="absolute inset-0 bg-dark-800/30 backdrop-blur-sm transition-all duration-200 group-hover:bg-dark-800/50" />

        {/* Filled progress */}
        <motion.div
          className="relative h-full bg-gradient-to-r from-primary-500 via-accent-purple to-accent-pink"
          style={{ width }}
          initial={{ opacity: ANIMATION_OPACITY.SUBTLE }}
          animate={
            prefersReducedMotion
              ? { opacity: isBarVisible ? 0.9 : 0.8 }
              : isBarVisible
                ? { opacity: [0.8, 1, 0.8] }
                : { opacity: ANIMATION_OPACITY.SUBTLE }
          }
          transition={
            prefersReducedMotion
              ? { duration: ANIMATION.NORMAL, ease: EASING.easeOut }
              : {
                  opacity: {
                    duration: ANIMATION.BREATH,
                    repeat: ANIMATION_REPEAT.INFINITE,
                    ease: EASING.easeInOut,
                  },
                }
          }
        />

        {/* Hover/focus thumb — a small dot at the leading edge that appears on
            hover or keyboard focus to signal the bar is interactive and
            clickable. Uses a spring pop for a tactile feel. */}
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white shadow-lg shadow-primary-500/40 border-2 border-primary-400 pointer-events-none"
          style={{
            left: `calc(${scrollProgress}% - 6px)`,
          }}
          initial={false}
          animate={{
            scale: (isHovered || isFocused) && isBarVisible ? 1 : 0,
            opacity: (isHovered || isFocused) && isBarVisible ? 1 : 0,
          }}
          transition={SPRING_SCROLL_HOVER}
        />

        {/* Subtle trailing glow — a small gradient flare that follows the
            progress bar's leading edge, giving it a "live" feel as it
            advances. */}
        <motion.div
          className="absolute top-0 h-full w-10 pointer-events-none"
          style={{
            right: `calc(${PERCENT_SCALE - scrollProgress}% - 20px)`,
            background: `linear-gradient(90deg, transparent 0%, color-mix(in srgb, var(--color-primary-500) ${COLOR_MIX_OPACITY.HIGHLIGHT}, transparent) 50%, transparent 100%)`,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: isBarVisible ? 0.6 : 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : ANIMATION.MEDIUM }}
        />

        {/* Scrub label — hover follows the cursor (click target); keyboard
            focus pins to the current position for the same readout. Hidden
            from AT: aria-valuetext already announces the value. */}
        {showScrubLabel && (
          <motion.div
            aria-hidden={ARIA_HIDDEN_VALUES.TRUE}
            className="absolute -top-8 transform -translate-x-1/2 pointer-events-none z-50"
            style={{ left: `${scrubLabelProgress}%` }}
            initial={{
              opacity: 0,
              y: ANIMATION_Y_OFFSET.DROP_TINY,
              scale: ANIMATION_SCALE.MODAL,
            }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: ANIMATION.HOVER_POPUP, ease: EASING.easeOut }}
          >
            <div className="bg-dark-800/90 backdrop-blur-sm border border-dark-600/60 rounded-md px-1.5 py-0.5 shadow-lg shadow-dark-950/40">
              <span className="text-2xs font-semibold tabular-nums text-primary-300">
                {scrubLabelProgress}%
              </span>
            </div>
            {/* Small arrow pointing down to the bar */}
            <div className="flex justify-center -mt-px">
              <div className="w-0 h-0 border-4 border-transparent border-t-dark-600/60" />
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

export const PageScrollProgressBar = memo(PageScrollProgressBarComponent);

export default PageScrollProgressBar;

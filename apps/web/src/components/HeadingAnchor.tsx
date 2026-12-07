/**
 * HeadingAnchor - Adds a hover-visible anchor link to heading elements
 *
 * When hovering over a heading (h1-h6), a subtle link icon appears.
 * Clicking it copies a deep anchor URL to that section to the clipboard
 * and shows a brief "Link copied!" confirmation.
 *
 * This follows the GitHub/Notion pattern where documentation headings
 * are easily linkable for sharing and reference.
 *
 * Features:
 * - Anchor icon appears on hover/focus-within with spring animation
 * - Click copies full anchor URL to clipboard
 * - Brief "Copied!" toast-style feedback near the icon
 * - Proper ARIA labels for accessibility
 * - Reduced motion support
 * - Keyboard accessible (Enter/Space to copy)
 *
 * @module components/HeadingAnchor
 *
 * @example
 * ```tsx
 * <h2 className={MARKDOWN.H2}>
 *   <HeadingAnchor headingText="Installation">
 *     Installation
 *   </HeadingAnchor>
 * </h2>
 * ```
 */

import React, { useState, useCallback, useRef, memo } from "react";
import * as motion from "framer-motion/m";
import { AnimatePresence } from "framer-motion";
import { ANIMATION_SCALE, ANIMATION_X_OFFSET } from "@blueprint/shared";
import { generateSlug } from "../utils/slug";
import {
  ANIMATION_DEFAULTS,
  ANIMATION_ENTRANCE_DELAYS,
  ARIA_ATOMIC_VALUES,
  ARIA_HIDDEN_VALUES,
  ARIA_LIVE_VALUES,
  ARIA_ROLES,
  BANNER_STATE_VALUES,
  COPY_STATE_VALUES,
  CSS_VALUES,
  FRAMER_TYPE,
  TIME_UNITS,
  TOOLTIP_LABELS,
  UI_TIMEOUTS,
  CIRCLE_GEOMETRY,
} from "@blueprint/shared/config";
import {
  ANIMATION,
  EASING,
  SPRING_CONFIG,
  ACCESSIBILITY_LABELS,
  PARTICLE_CONFIG,
  CELEBRATION_COLORS,
  FOCUS_ANNOUNCER,
} from "../config/constants";
import { COLORS } from "../config/theme";
import { copyToClipboard } from "../lib/export";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { useHoverNone } from "../hooks/useHoverNone";
import { SVG_ICON_DEFAULTS, ICON_PATHS } from "@blueprint/shared/config";
import { ANIMATE_PRESENCE_MODES } from "@blueprint/shared/config";

interface Particle {
  id: number;
  x: number;
  y: number;
  angle: number;
  distance: number;
  color: string;
  size: number;
  duration: number;
}

interface HeadingAnchorProps {
  /** Text content of the heading (used to generate the slug) */
  headingText: string;
  /** The heading content (text, inline code, etc.) */
  children: React.ReactNode;
}

export const HeadingAnchor = memo(function HeadingAnchor({
  headingText,
  children,
}: HeadingAnchorProps) {
  const [showCopied, setShowCopied] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [announcement, setAnnouncement] = useState("");
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const particleTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const announcementTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const particleIdRef = useRef(0);
  const shouldReduceMotion = useReducedMotion();
  const hoverNone = useHoverNone();

  React.useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      if (particleTimeoutRef.current) {
        clearTimeout(particleTimeoutRef.current);
      }
      if (announcementTimeoutRef.current) {
        clearTimeout(announcementTimeoutRef.current);
      }
    };
  }, []);

  const announce = useCallback((message: string) => {
    if (announcementTimeoutRef.current) {
      clearTimeout(announcementTimeoutRef.current);
    }
    setAnnouncement(message);
    announcementTimeoutRef.current = setTimeout(() => {
      setAnnouncement("");
      announcementTimeoutRef.current = null;
    }, UI_TIMEOUTS.COPY_FEEDBACK);
  }, []);

  const slug = generateSlug(headingText);

  const createParticles = useCallback(() => {
    if (!buttonRef.current || shouldReduceMotion) return;

    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const newParticles: Particle[] = [];

    for (let i = 0; i < PARTICLE_CONFIG.COUNT; i++) {
      const angle = (i / PARTICLE_CONFIG.COUNT) * CIRCLE_GEOMETRY.FULL_TURN_RAD;
      const distance =
        PARTICLE_CONFIG.BASE_DISTANCE_PX + Math.random() * PARTICLE_CONFIG.RANDOM_DISTANCE_PX;
      const color =
        CELEBRATION_COLORS[Math.floor(Math.random() * CELEBRATION_COLORS.length)] ??
        COLORS.celebration.emeraldLight;
      const size = PARTICLE_CONFIG.BASE_SIZE_PX + Math.random() * PARTICLE_CONFIG.RANDOM_SIZE_PX;
      const duration =
        PARTICLE_CONFIG.BASE_DURATION_MS + Math.random() * PARTICLE_CONFIG.RANDOM_DURATION_MS;

      newParticles.push({
        id: particleIdRef.current++,
        x: centerX,
        y: centerY,
        angle,
        distance,
        color,
        size,
        duration,
      });
    }

    setParticles(newParticles);

    particleTimeoutRef.current = setTimeout(() => {
      setParticles([]);
    }, PARTICLE_CONFIG.CLEANUP_DELAY_MS);
  }, [shouldReduceMotion]);

  const handleCopyLink = useCallback(async () => {
    const url = new URL(window.location.href);
    url.hash = slug;
    const success = await copyToClipboard(url.toString());

    if (success) {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      createParticles();
      setShowCopied(true);
      announce(ACCESSIBILITY_LABELS.HEADING_ANCHOR.COPIED_ANNOUNCEMENT);
      timeoutRef.current = setTimeout(() => {
        setShowCopied(false);
      }, UI_TIMEOUTS.COPY_FEEDBACK);

      // Update URL hash without scrolling
      history.replaceState(null, "", url.toString());
    } else {
      announce(ACCESSIBILITY_LABELS.HEADING_ANCHOR.COPY_FAILED_ANNOUNCEMENT);
    }
  }, [slug, createParticles, announce]);

  // On hover-none (touch) devices the button must be permanently visible:
  // hover/focus reveal gives touch users no activation path, since the
  // hidden state animates width to 0 and removes the hit area entirely.
  const isVisible = isHovered || isFocused || showCopied || hoverNone;

  return (
    <span
      className="relative inline group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
    >
      {children}

      {/* Persistent live region: must exist in the DOM before its text
          changes, otherwise screen readers routinely skip the announcement.
          The visible "Copied!" chip mounts at the same moment as its own
          text, so it cannot serve as a reliable live region itself. */}
      <span
        className={FOCUS_ANNOUNCER.LIVE_REGION_CLASS}
        role={ARIA_ROLES.STATUS}
        aria-live={ARIA_LIVE_VALUES.POLITE}
        aria-atomic={ARIA_ATOMIC_VALUES.TRUE}
      >
        {announcement}
      </span>

      {/* Anchor link button — visible on hover/focus/active */}
      <motion.button
        ref={buttonRef}
        onClick={handleCopyLink}
        initial={false}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: isVisible ? 1 : 0.7,
          width: isVisible ? CSS_VALUES.AUTO : 0,
        }}
        transition={
          shouldReduceMotion
            ? ANIMATION_DEFAULTS.ZERO_DURATION
            : {
                type: FRAMER_TYPE.SPRING,
                ...SPRING_CONFIG.SNAPPY,
              }
        }
        className={`
          /* p-1.5 grows the 14px icon to a 26×26 hit area (WCAG 2.2 SC 2.5.8 AA);
             min-w/min-h avoided — width animates to 0 when hidden. */
          inline-flex items-center gap-1 ml-2 p-1.5
          rounded-md text-xs font-medium
          text-primary-400 hover:text-primary-300
          bg-primary-500/10 hover:bg-primary-500/20
          border border-primary-500/20 hover:border-primary-500/40
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50
          transition-colors duration-150
          -translate-y-px
          relative overflow-hidden
          ${showCopied ? "!border-accent-emerald/50 !bg-accent-emerald/15" : ""}
        `}
        data-state={isVisible ? BANNER_STATE_VALUES.VISIBLE : BANNER_STATE_VALUES.HIDDEN}
        data-copied-state={showCopied ? COPY_STATE_VALUES.COPIED : COPY_STATE_VALUES.IDLE}
        data-slug={slug}
        aria-label={
          showCopied
            ? ACCESSIBILITY_LABELS.HEADING_ANCHOR.COPIED_ARIA
            : ACCESSIBILITY_LABELS.HEADING_ANCHOR.COPY_LINK_ARIA(headingText)
        }
        title={
          showCopied
            ? ACCESSIBILITY_LABELS.HEADING_ANCHOR.COPIED_TITLE
            : ACCESSIBILITY_LABELS.HEADING_ANCHOR.COPY_LINK_TITLE
        }
        // Always Tab-reachable (WCAG 2.1.1). A conditional tabIndex gated on
        // isVisible was a chicken-and-egg trap: focus set isVisible, but
        // tabIndex=0 required isVisible — so keyboard users could never focus
        // the button. onFocus below flips isVisible, fading the button in.
        tabIndex={0}
      >
        <AnimatePresence mode={ANIMATE_PRESENCE_MODES.WAIT}>
          {showCopied ? (
            /* Checkmark icon + "Copied!" — springs in replacing the link icon */
            <motion.span
              key="copied"
              initial={{ opacity: 0, scale: ANIMATION_SCALE.POP_IN, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: ANIMATION_SCALE.POP_IN, rotate: 10 }}
              transition={
                shouldReduceMotion
                  ? ANIMATION_DEFAULTS.ZERO_DURATION
                  : {
                      type: FRAMER_TYPE.SPRING,
                      ...SPRING_CONFIG.SNAPPY,
                    }
              }
              className="flex items-center gap-1"
            >
              <svg
                className="w-3.5 h-3.5 flex-shrink-0 text-accent-emerald"
                fill={SVG_ICON_DEFAULTS.FILL_NONE}
                stroke={SVG_ICON_DEFAULTS.STROKE_CURRENT}
                viewBox={SVG_ICON_DEFAULTS.VIEW_BOX}
                aria-hidden={ARIA_HIDDEN_VALUES.TRUE}
              >
                <motion.path
                  strokeLinecap={SVG_ICON_DEFAULTS.STROKE_LINECAP_ROUND}
                  strokeLinejoin={SVG_ICON_DEFAULTS.STROKE_LINEJOIN_ROUND}
                  strokeWidth={SVG_ICON_DEFAULTS.STROKE_WIDTH_MEDIUM}
                  d={ICON_PATHS.CHECKMARK}
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{
                    pathLength: {
                      duration: ANIMATION.CHECKMARK_REVEAL,
                      ease: EASING.easeOut,
                      delay: ANIMATION_ENTRANCE_DELAYS.VERY_FAST,
                    },
                    opacity: {
                      duration: ANIMATION.QUICK_FADE,
                      delay: ANIMATION_ENTRANCE_DELAYS.VERY_FAST,
                    },
                  }}
                />
              </svg>
              <motion.span
                className="text-accent-emerald font-semibold whitespace-nowrap"
                initial={{ opacity: 0, x: ANIMATION_X_OFFSET.SLIDE_LEFT_TINY }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: shouldReduceMotion
                    ? ANIMATION_DEFAULTS.ZERO_DURATION.duration
                    : ANIMATION.FAST,
                  ease: EASING.easeOut,
                  delay: ANIMATION_ENTRANCE_DELAYS.FAST,
                }}
              >
                {TOOLTIP_LABELS.EDITOR.COPIED}
              </motion.span>
            </motion.span>
          ) : (
            /* Link icon — springs back when copy feedback clears */
            <motion.span
              key="link"
              initial={{ opacity: 0, scale: ANIMATION_SCALE.POP_IN }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: ANIMATION_SCALE.POP_IN }}
              transition={
                shouldReduceMotion
                  ? ANIMATION_DEFAULTS.ZERO_DURATION
                  : {
                      type: FRAMER_TYPE.SPRING,
                      ...SPRING_CONFIG.SNAPPY,
                    }
              }
            >
              <svg
                className="w-3.5 h-3.5 flex-shrink-0"
                fill={SVG_ICON_DEFAULTS.FILL_NONE}
                stroke={SVG_ICON_DEFAULTS.STROKE_CURRENT}
                viewBox={SVG_ICON_DEFAULTS.VIEW_BOX}
                aria-hidden={ARIA_HIDDEN_VALUES.TRUE}
              >
                <path
                  strokeLinecap={SVG_ICON_DEFAULTS.STROKE_LINECAP_ROUND}
                  strokeLinejoin={SVG_ICON_DEFAULTS.STROKE_LINEJOIN_ROUND}
                  strokeWidth={SVG_ICON_DEFAULTS.STROKE_WIDTH_MEDIUM}
                  d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                />
              </svg>
            </motion.span>
          )}
        </AnimatePresence>

        {/* Particle burst on copy — subtle celebration effect */}
        <AnimatePresence>
          {particles.map((particle) => {
            const endX = particle.x + Math.cos(particle.angle) * particle.distance;
            const endY = particle.y + Math.sin(particle.angle) * particle.distance;

            return (
              <motion.span
                key={particle.id}
                className="absolute rounded-full pointer-events-none"
                style={{
                  left: particle.x,
                  top: particle.y,
                  width: particle.size,
                  height: particle.size,
                  backgroundColor: particle.color,
                  boxShadow: `0 0 ${particle.size * 2}px ${particle.color}`,
                }}
                initial={{
                  x: 0,
                  y: 0,
                  opacity: 1,
                  scale: 0,
                }}
                animate={{
                  x: endX - particle.x,
                  y: endY - particle.y,
                  opacity: 0,
                  scale: [0, 1.5, 0.5],
                }}
                exit={{
                  opacity: 0,
                }}
                transition={{
                  duration: particle.duration / TIME_UNITS.MS_PER_SECOND,
                  ease: EASING.PARTICLE_BURST,
                }}
              />
            );
          })}
        </AnimatePresence>
      </motion.button>
    </span>
  );
});

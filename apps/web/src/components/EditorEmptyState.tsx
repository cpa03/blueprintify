/**
 * @fileoverview Empty state display for the editor before content is generated.
 *
 * This component displays:
 * - Animated floating document icons representing the wizard flow
 * - Progress indicator showing current wizard step
 * - Call-to-action message encouraging users to complete the wizard
 * - Current step information
 *
 * @module components/EditorEmptyState
 */

import { memo, useCallback } from "react";
import * as motion from "framer-motion/m";
import { useWizardStore } from "../store";
import {
  WIZARD_STEPS,
  UI_EMOJIS,
  EMPTY_STATE_CONFIG,
  ANIMATION,
  EASING,
  CSS_CLASSES,
} from "../config/constants";
import {
  ANIMATION_ENTRANCE_DELAYS,
  ANIMATION_REPEAT,
  ARIA_ATOMIC_VALUES,
  ARIA_HIDDEN_VALUES,
  ARIA_LIVE_VALUES,
  ARIA_ROLES,
  DISPLAY_SYMBOLS,
  EMPTY_STATE_VALUES,
  HTML_CONTROL_TYPES,
  PERCENT_SCALE,
} from "@blueprint/shared/config";
import { EDITOR_EMPTY_STATE_LABELS } from "../config/constants/content";
import { staggerContainer, fadeInUp, floatingAnimation, pulseAnimation } from "../utils/motion";
import { getModifierLabel, getAltKeyLabel } from "../lib/platform";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { ANIMATION_Y_OFFSET } from "@blueprint/shared";
import { MOTION_VARIANT_STATES } from "@blueprint/shared/config";

interface EditorEmptyStateProps {
  /**
   * Optional callback that opens the keyboard shortcuts modal. When provided,
   * the `?` "Keyboard shortcuts" badge becomes a real button so users can
   * discover shortcuts by click as well as by pressing `?`.
   */
  onShowShortcuts?: () => void;
}

/**
 * Empty state display shown in the editor when no content has been generated.
 * Displays animated documents and wizard progress to encourage users to complete the wizard flow.
 *
 * @param props - Component props
 * @param props.onShowShortcuts - Optional callback to open the shortcuts modal
 * @returns The rendered empty state with animated elements and progress indicator
 *
 * @example
 * <EditorEmptyState />
 * <EditorEmptyState onShowShortcuts={() => setShowShortcutsModal(true)} />
 */

export const EditorEmptyState = memo(function EditorEmptyState({
  onShowShortcuts,
}: EditorEmptyStateProps): JSX.Element {
  const currentStep = useWizardStore((s) => s.currentStep);
  const handleShowShortcuts = useCallback(() => {
    onShowShortcuts?.();
  }, [onShowShortcuts]);
  const currentIndex = WIZARD_STEPS.findIndex((s) => s.key === currentStep);
  const progress = ((currentIndex + 1) / WIZARD_STEPS.length) * PERCENT_SCALE;
  const modifierKey = getModifierLabel();
  const altKey = getAltKeyLabel();
  const shouldReduceMotion = useReducedMotion();

  const isLastStep = currentIndex === WIZARD_STEPS.length - 1;
  const shortcutItems = [
    {
      key: "kb",
      content: (
        <>
          <kbd className={CSS_CLASSES.KEYCAP}>{DISPLAY_SYMBOLS.QUESTION_MARK}</kbd>
          <span>{EDITOR_EMPTY_STATE_LABELS.KEYBOARD_SHORTCUTS}</span>
        </>
      ),
    },
    {
      key: "submit",
      content: (
        <>
          <kbd className={CSS_CLASSES.KEYCAP}>{modifierKey}</kbd>
          <span className="text-dark-500">+</span>
          <kbd className={CSS_CLASSES.KEYCAP}>{DISPLAY_SYMBOLS.ENTER_KEY}</kbd>
          <span>{EDITOR_EMPTY_STATE_LABELS.SUBMIT_WIZARD}</span>
        </>
      ),
    },
    {
      key: "next",
      content: (
        <>
          <kbd className={CSS_CLASSES.KEYCAP}>{altKey}</kbd>
          <span className="text-dark-500">+</span>
          <kbd className={CSS_CLASSES.KEYCAP}>{DISPLAY_SYMBOLS.ARROW_RIGHT}</kbd>
          <span>{EDITOR_EMPTY_STATE_LABELS.NEXT_STEP}</span>
        </>
      ),
    },
  ] as const;

  return (
    <motion.div
      className="h-full flex flex-col items-center justify-center text-dark-500"
      variants={staggerContainer}
      initial={MOTION_VARIANT_STATES.HIDDEN}
      animate={MOTION_VARIANT_STATES.VISIBLE}
      role={ARIA_ROLES.STATUS}
      aria-label={EDITOR_EMPTY_STATE_LABELS.ARIA_LABEL}
      data-state={EMPTY_STATE_VALUES.WAITING}
      data-step={currentStep}
      data-progress={Math.round(progress)}
      data-reduced-motion={shouldReduceMotion}
      data-is-last-step={isLastStep}
      data-shortcut-count={shortcutItems.length}
    >
      <motion.div className="relative mb-8" variants={fadeInUp}>
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-primary-500/20 via-accent-purple/20 to-accent-pink/20 blur-3xl"
          animate={shouldReduceMotion ? {} : pulseAnimation}
          style={{
            width: EMPTY_STATE_CONFIG.EDITOR_GLOW.WIDTH_PX,
            height: EMPTY_STATE_CONFIG.EDITOR_GLOW.HEIGHT_PX,
            marginLeft: EMPTY_STATE_CONFIG.EDITOR_GLOW.MARGIN_LEFT_PX,
            marginTop: EMPTY_STATE_CONFIG.EDITOR_GLOW.MARGIN_TOP_PX,
          }}
        />

        <div className="relative">
          <motion.div
            className="absolute -top-2 -right-4 w-20 h-24 glass-card rounded-lg border-2 border-dashed border-dark-600 flex items-center justify-center"
            animate={shouldReduceMotion ? {} : { ...floatingAnimation, y: [-6, 6, -6] }}
            transition={{ ...floatingAnimation.transition, delay: ANIMATION_ENTRANCE_DELAYS.SLOW }}
          >
            <span className="text-2xl opacity-50">{UI_EMOJIS.DOCUMENT_BLANK}</span>
          </motion.div>

          <motion.div
            className="absolute -top-1 -right-2 w-20 h-24 glass-card rounded-lg border-2 border-dashed border-dark-500 flex items-center justify-center"
            animate={shouldReduceMotion ? {} : { ...floatingAnimation, y: [-4, 8, -4] }}
            transition={{ ...floatingAnimation.transition, delay: ANIMATION_ENTRANCE_DELAYS.FAST }}
          >
            <span className="text-2xl opacity-70">{UI_EMOJIS.DOCUMENT}</span>
          </motion.div>

          <motion.div
            className="relative w-20 h-24 glass-card rounded-lg border border-dark-400 flex flex-col items-center justify-center p-3"
            animate={shouldReduceMotion ? {} : floatingAnimation}
          >
            <motion.div
              className="w-full h-1.5 bg-dark-600 rounded mb-2"
              initial={{ width: "30%" }}
              animate={shouldReduceMotion ? {} : { width: ["30%", "80%", "30%"] }}
              transition={{
                duration: ANIMATION.SLOW_PULSE,
                repeat: ANIMATION_REPEAT.INFINITE,
                ease: EASING.easeInOut,
              }}
            />
            <motion.div
              className="w-full h-1 bg-dark-700 rounded mb-1.5"
              initial={{ width: "60%" }}
              animate={shouldReduceMotion ? {} : { width: ["60%", "40%", "60%"] }}
              transition={{
                duration: ANIMATION.BREATH,
                repeat: ANIMATION_REPEAT.INFINITE,
                ease: EASING.easeInOut,
                delay: ANIMATION_ENTRANCE_DELAYS.SLOW,
              }}
            />
            <motion.div
              className="w-full h-1 bg-dark-700 rounded mb-1.5"
              initial={{ width: "80%" }}
              animate={shouldReduceMotion ? {} : { width: ["80%", "50%", "80%"] }}
              transition={{
                duration: ANIMATION.DRIFT,
                repeat: ANIMATION_REPEAT.INFINITE,
                ease: EASING.easeInOut,
                delay: ANIMATION_ENTRANCE_DELAYS.SLOWEST,
              }}
            />
            <motion.div
              className="w-full h-1 bg-dark-700 rounded"
              initial={{ width: "40%" }}
              animate={shouldReduceMotion ? {} : { width: ["40%", "70%", "40%"] }}
              transition={{
                duration: ANIMATION.DRIFT_SLOW,
                repeat: ANIMATION_REPEAT.INFINITE,
                ease: EASING.easeInOut,
                delay: ANIMATION_ENTRANCE_DELAYS.THREE_QUARTER,
              }}
            />
          </motion.div>
        </div>
      </motion.div>

      <motion.h3 className="text-xl font-semibold text-white mb-2" variants={fadeInUp}>
        {EDITOR_EMPTY_STATE_LABELS.TITLE}
      </motion.h3>

      <motion.p className="text-dark-400 mb-6" variants={fadeInUp}>
        {EDITOR_EMPTY_STATE_LABELS.SUBTITLE}
      </motion.p>

      <motion.div
        className="flex items-center gap-3 glass-card px-6 py-3 rounded-full"
        variants={fadeInUp}
        aria-live={ARIA_LIVE_VALUES.POLITE}
        aria-atomic={ARIA_ATOMIC_VALUES.TRUE}
      >
        {/* Decorative progress dots — purely visual; the "Step X of Y" text
            below conveys the same progress information to screen readers,
            so announcing each dot would be redundant. */}
        <div className="flex items-center gap-1" aria-hidden={ARIA_HIDDEN_VALUES.TRUE}>
          {WIZARD_STEPS.map((step, index) => {
            const isCompleted = index < currentIndex;
            const isCurrent = index === currentIndex;

            return (
              <motion.div
                key={step.key}
                className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                  isCompleted ? "bg-accent-emerald" : isCurrent ? "bg-primary-500" : "bg-dark-600"
                }`}
                animate={!shouldReduceMotion && isCurrent ? { scale: [1, 1.3, 1] } : {}}
                transition={{ duration: ANIMATION.GENTLE_PULSE, repeat: ANIMATION_REPEAT.INFINITE }}
              />
            );
          })}
        </div>
        <span className="text-sm text-dark-300">
          {EDITOR_EMPTY_STATE_LABELS.STEP_PREFIX} {currentIndex + 1} of {WIZARD_STEPS.length}
        </span>
        {/* Percentage badge — decorative duplicate of the step count above;
            aria-hidden prevents the live region from double-announcing
            progress ("Step 2 of 5" then "40%") on every wizard transition. */}
        <motion.span
          key={Math.round(progress)}
          className="text-xs text-dark-500 tabular-nums"
          initial={{ opacity: 0, y: ANIMATION_Y_OFFSET.RISE_TINY }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: ANIMATION.QUICK_FADE, ease: EASING.easeOut }}
          aria-hidden={ARIA_HIDDEN_VALUES.TRUE}
        >
          {Math.round(progress)}%
        </motion.span>
      </motion.div>

      <motion.p
        className="mt-6 text-sm text-primary-400 flex items-center gap-2"
        variants={fadeInUp}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: ANIMATION_ENTRANCE_DELAYS.FULL_SECOND }}
      >
        <motion.span
          animate={shouldReduceMotion ? {} : { x: [0, 4, 0] }}
          transition={{ duration: ANIMATION.FLOAT, repeat: ANIMATION_REPEAT.INFINITE }}
        >
          {DISPLAY_SYMBOLS.ARROW_RIGHT}
        </motion.span>
        {EDITOR_EMPTY_STATE_LABELS.CURRENTLY_ON}{" "}
        <span className="font-medium">
          {WIZARD_STEPS.find((s) => s.key === currentStep)?.label}
        </span>
      </motion.p>

      {/* Keyboard shortcut discovery hints — helps users unlock power-user
          workflows without having to know about the `?` shortcuts modal.
          Shown as subtle, non-intrusive kbd badges at the bottom of the
          empty state, following the same glass-card pattern used elsewhere.
          Each badge cascades in with a staggered delay so the hints reveal
          sequentially rather than all at once, giving a more polished
          discovery moment that matches the app's staggered entrance pattern. */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs text-dark-500">
        {shortcutItems.map((item, index) => {
          const badgeClass =
            "flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-dark-800/50 border border-dark-700/50";
          const badgeMotion = {
            initial: { opacity: 0, y: ANIMATION_Y_OFFSET.DROP_SUBTLE },
            animate: { opacity: 1, y: 0 },
            transition: {
              delay: index * ANIMATION.STAGGER,
              duration: ANIMATION.SUBTLE_MOVE,
              ease: EASING.easeOut,
            },
            "data-shortcut-key": item.key,
          } as const;

          if (item.key === "kb" && onShowShortcuts) {
            return (
              <motion.button
                key={item.key}
                type={HTML_CONTROL_TYPES.BUTTON}
                onClick={handleShowShortcuts}
                {...badgeMotion}
                aria-keyshortcuts={DISPLAY_SYMBOLS.QUESTION_MARK}
                className={`${badgeClass} cursor-pointer text-dark-400 hover:text-dark-200 hover:border-dark-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-dark-950 motion-safe:transition-colors motion-safe:duration-200`}
              >
                {item.content}
              </motion.button>
            );
          }

          return (
            <motion.span key={item.key} {...badgeMotion} className={badgeClass}>
              {item.content}
            </motion.span>
          );
        })}
      </div>
    </motion.div>
  );
});

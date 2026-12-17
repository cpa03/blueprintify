/**
 * @fileoverview Empty state display for markdown preview when the active tab has no content.
 *
 * This component displays a helpful empty state when:
 * - The user switches to a tab (blueprint/tasks) that has no content yet
 * - Content exists on the other tab but not the currently viewed one
 *
 * @module components/PreviewEmptyState
 */

import { memo } from "react";
import * as motion from "framer-motion/m";
import { ANIMATION_SCALE, ANIMATION_Y_OFFSET, DATA_BOOLEAN_VALUES } from "@blueprint/shared";
import type { EditorTab } from "@blueprint/shared/types";
import { Icon } from "./Icon";
import {
  ANIMATION_ENTRANCE_DELAYS,
  ANIMATION_REPEAT,
  ARIA_ATOMIC_VALUES,
  ARIA_HIDDEN_VALUES,
  ARIA_LIVE_VALUES,
  ARIA_ROLES,
  DISPLAY_SYMBOLS,
  EDITOR_FILENAMES,
  EMPTY_STATE_VALUES,
  FRAMER_TYPE,
} from "@blueprint/shared/config";
import { staggerContainer, fadeInUp, floatingAnimation } from "../utils/motion";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { SVG_ICON_DEFAULTS, ICON_PATHS } from "@blueprint/shared/config";
import { MOTION_VARIANT_STATES } from "@blueprint/shared/config";
import {
  EMPTY_STATE_CONFIG,
  SPRING_CONFIG,
  HOVER_SCALE,
  UI_CONTENT,
  EDITOR_TABS,
  EDITOR_LABELS,
  ANIMATION,
  EASING,
  PREVIEW_EMPTY_LABELS,
  CSS_CLASSES,
} from "../config/constants";

interface PreviewEmptyStateProps {
  /** The active editor tab that is empty */
  tab: EditorTab;
  /** Whether content is being generated */
  isGenerating?: boolean;
  /** Whether the other tab has content */
  siblingTabHasContent?: boolean;
  /** Callback to switch to the sibling tab (when sibling tab has content) */
  onSwitchTab?: () => void;
}

const tabLabels: Record<EditorTab, string> = {
  [EDITOR_TABS.BLUEPRINT]: EDITOR_FILENAMES.BLUEPRINT,
  [EDITOR_TABS.TASKS]: EDITOR_FILENAMES.TASKS,
};

export const PreviewEmptyState = memo(function PreviewEmptyState({
  tab,
  isGenerating = false,
  siblingTabHasContent = false,
  onSwitchTab,
}: PreviewEmptyStateProps): JSX.Element {
  const shouldReduceMotion = useReducedMotion();
  const content =
    tab === EDITOR_TABS.BLUEPRINT
      ? UI_CONTENT.PREVIEW_EMPTY.BLUEPRINT
      : UI_CONTENT.PREVIEW_EMPTY.TASKS;
  const label = tabLabels[tab];

  return (
    <motion.div
      className="h-full flex flex-col items-center justify-center text-dark-500 p-8"
      variants={staggerContainer}
      initial={MOTION_VARIANT_STATES.HIDDEN}
      animate={MOTION_VARIANT_STATES.VISIBLE}
      role={ARIA_ROLES.STATUS}
      aria-live={ARIA_LIVE_VALUES.POLITE}
      // aria-atomic: the whole subtree (title, description, CTA) swaps when
      // the active tab flips, so without it screen readers announce only the
      // changed nodes — a fragmented message. Mirrors LastSavedIndicator /
      // TypeIndicator / ShowEditorButton: persistent live regions pair
      // aria-live with aria-atomic so the full status reads as one unit.
      aria-atomic={ARIA_ATOMIC_VALUES.TRUE}
      data-state={isGenerating ? EMPTY_STATE_VALUES.WAITING : EMPTY_STATE_VALUES.EMPTY}
      data-tab={tab}
      data-has-sibling-content={siblingTabHasContent}
      data-reduced-motion={
        shouldReduceMotion ? DATA_BOOLEAN_VALUES.TRUE : DATA_BOOLEAN_VALUES.FALSE
      }
    >
      <motion.div className="relative mb-6" variants={fadeInUp}>
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-primary-500/10 via-accent-purple/10 to-accent-pink/10 blur-2xl"
          style={{
            width: EMPTY_STATE_CONFIG.PREVIEW_GLOW.WIDTH_PX,
            height: EMPTY_STATE_CONFIG.PREVIEW_GLOW.HEIGHT_PX,
            marginLeft: EMPTY_STATE_CONFIG.PREVIEW_GLOW.MARGIN_LEFT_PX,
            marginTop: EMPTY_STATE_CONFIG.PREVIEW_GLOW.MARGIN_TOP_PX,
          }}
        />

        <div className="relative">
          <motion.div
            className="w-20 h-24 glass-card rounded-lg border border-dashed border-dark-500 flex flex-col items-center justify-center"
            animate={shouldReduceMotion ? {} : floatingAnimation}
          >
            <motion.span
              className="mb-1"
              animate={shouldReduceMotion ? {} : { scale: [1, 1.1, 1] }}
              transition={{
                duration: ANIMATION.SLOW_PULSE,
                repeat: shouldReduceMotion ? ANIMATION_REPEAT.NONE : ANIMATION_REPEAT.INFINITE,
                ease: EASING.easeInOut,
              }}
              aria-hidden={ARIA_HIDDEN_VALUES.TRUE}
            >
              <Icon
                name={tab === EDITOR_TABS.BLUEPRINT ? "document" : "clipboard"}
                className="w-8 h-8"
              />
            </motion.span>
            <span className="text-2xs text-dark-500 font-mono">{label}</span>
          </motion.div>

          {siblingTabHasContent && !isGenerating && (
            <motion.div
              className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-accent-emerald/20 flex items-center justify-center"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                delay: ANIMATION_ENTRANCE_DELAYS.SLOWEST,
                type: FRAMER_TYPE.SPRING,
                ...SPRING_CONFIG.SMOOTH,
              }}
              aria-hidden={ARIA_HIDDEN_VALUES.TRUE}
            >
              <svg
                className="w-3.5 h-3.5 text-accent-emerald"
                fill={SVG_ICON_DEFAULTS.FILL_NONE}
                stroke={SVG_ICON_DEFAULTS.STROKE_CURRENT}
                viewBox={SVG_ICON_DEFAULTS.VIEW_BOX}
              >
                <path
                  strokeLinecap={SVG_ICON_DEFAULTS.STROKE_LINECAP_ROUND}
                  strokeLinejoin={SVG_ICON_DEFAULTS.STROKE_LINEJOIN_ROUND}
                  strokeWidth={SVG_ICON_DEFAULTS.STROKE_WIDTH_BOLD}
                  d={ICON_PATHS.CHECKMARK}
                />
              </svg>
            </motion.div>
          )}
        </div>
      </motion.div>

      <motion.h3 className="text-lg font-semibold text-white mb-2 text-center" variants={fadeInUp}>
        {content.TITLE}
      </motion.h3>

      <motion.p
        className="text-dark-400 text-sm text-center max-w-xs leading-relaxed"
        variants={fadeInUp}
      >
        {isGenerating ? (
          <>
            <motion.span
              className="inline-flex"
              animate={shouldReduceMotion ? {} : { opacity: [0.5, 1, 0.5] }}
              transition={{
                duration: ANIMATION.FLOAT,
                repeat: shouldReduceMotion ? ANIMATION_REPEAT.NONE : ANIMATION_REPEAT.INFINITE,
                ease: EASING.easeInOut,
              }}
              aria-hidden={ARIA_HIDDEN_VALUES.TRUE}
            >
              <Icon name="sparkles" className="w-4 h-4" />
            </motion.span>{" "}
            {tab === EDITOR_TABS.TASKS
              ? UI_CONTENT.PREVIEW_EMPTY.GENERATING_TASKS
              : UI_CONTENT.PREVIEW_EMPTY.GENERATING_BLUEPRINT}
          </>
        ) : siblingTabHasContent ? (
          <>
            <motion.button
              onClick={onSwitchTab}
              initial={{ scale: ANIMATION_SCALE.MODAL, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                type: FRAMER_TYPE.SPRING,
                ...SPRING_CONFIG.SNAPPY,
                delay: ANIMATION_ENTRANCE_DELAYS.MODERATE,
              }}
              className={`inline-flex items-center gap-1.5 text-primary-400 hover:text-primary-300 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-dark-950 rounded px-1 -mx-1 ${CSS_CLASSES.ATTENTION_GLOW}`}
              // WCAG 2.5.3 Label in Name: accessible name must contain the
              // visible label verbatim. Visible text shows the filename via
              // tabLabels ("Switch to task.md tab"), so the aria-label must
              // too — "Switch to tasks tab" omitted the ".md" and failed.
              aria-label={`Switch to ${tabLabels[tab === EDITOR_TABS.BLUEPRINT ? EDITOR_TABS.TASKS : EDITOR_TABS.BLUEPRINT]} tab`}
            >
              <motion.span
                aria-hidden={ARIA_HIDDEN_VALUES.TRUE}
                animate={shouldReduceMotion ? {} : { x: [0, -2, 0, 2, 0] }}
                transition={{
                  duration: ANIMATION.FLOATING_DURATION,
                  repeat: ANIMATION_REPEAT.INFINITE,
                  ease: EASING.easeInOut,
                }}
              >
                {DISPLAY_SYMBOLS.ARROW_LEFT}
              </motion.span>
              Switch to{" "}
              <strong>
                {tab === EDITOR_TABS.BLUEPRINT ? (
                  <>
                    <Icon name="clipboard" className="w-4 h-4 inline-block" />{" "}
                    {tabLabels[EDITOR_TABS.TASKS]}
                  </>
                ) : (
                  <>
                    <Icon name="document" className="w-4 h-4 inline-block" />{" "}
                    {tabLabels[EDITOR_TABS.BLUEPRINT]}
                  </>
                )}
              </strong>{" "}
              tab
            </motion.button>
          </>
        ) : (
          content.HINT
        )}
      </motion.p>

      {!isGenerating && (
        <motion.div
          className="mt-6 flex items-center gap-3 text-xs text-dark-500"
          variants={fadeInUp}
        >
          {siblingTabHasContent ? (
            <motion.div
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-dark-800/50 border border-dark-700"
              whileHover={HOVER_SCALE.MICRO}
              initial={{ opacity: 0, y: ANIMATION_Y_OFFSET.DROP_SMALL }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: ANIMATION_ENTRANCE_DELAYS.HALF_SECOND,
                type: FRAMER_TYPE.SPRING,
                ...SPRING_CONFIG.SNAPPY,
              }}
            >
              <kbd className={CSS_CLASSES.KEYCAP}>{DISPLAY_SYMBOLS.ARROW_LEFT}</kbd>
              <span className="text-dark-500">/</span>
              <kbd className={CSS_CLASSES.KEYCAP}>{DISPLAY_SYMBOLS.ARROW_RIGHT}</kbd>
              <span>{EDITOR_LABELS.TAB_NAVIGATION.SWITCH_TABS}</span>
            </motion.div>
          ) : (
            <motion.div
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-dark-800/50 border border-dark-700"
              whileHover={HOVER_SCALE.MICRO}
            >
              <Icon name="lightbulb" className="w-3.5 h-3.5" />
              <span>
                {tab === EDITOR_TABS.BLUEPRINT
                  ? PREVIEW_EMPTY_LABELS.START
                  : PREVIEW_EMPTY_LABELS.COMPLETE}{" "}
                the wizard to generate{" "}
                {tab === EDITOR_TABS.BLUEPRINT ? EDITOR_TABS.BLUEPRINT : EDITOR_TABS.TASKS}
              </span>
            </motion.div>
          )}
        </motion.div>
      )}
    </motion.div>
  );
});

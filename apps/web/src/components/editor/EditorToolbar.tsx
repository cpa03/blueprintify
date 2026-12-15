/**
 * Editor Toolbar Component
 *
 * Provides toolbar actions for the split-pane editor including:
 * view mode switching (edit/preview/split), copy to clipboard,
 * export as ZIP, and new project creation.
 *
 * @module components/editor/EditorToolbar
 * @see {@link EditorTab} - Tab types (blueprint/tasks)
 * @see {@link ViewMode} - View mode types
 *
 * @example
 * ```tsx
 * <EditorToolbar
 *   activeTab="blueprint"
 *   viewMode="split"
 *   setViewMode={(mode) => {}}
 *   onCopy={() => {}}
 *   onExport={() => {}}
 *   onNew={() => {}}
 *   hasContent={true}
 *   copied={null}
 * />
 * ```
 */

import React from "react";
import clsx from "clsx";
import * as motion from "framer-motion/m";
import { AnimatePresence } from "framer-motion";
import { ANIMATION_SCALE, ANIMATION_X_OFFSET, DATA_BOOLEAN_VALUES } from "@blueprint/shared";
import type { EditorTab } from "@blueprint/shared/types";
import {
  ANIMATION_DEFAULTS,
  ANIMATION_ENTRANCE_DELAYS,
  ANIMATION_REPEAT,
  ARIA_BUSY_VALUES,
  ARIA_HIDDEN_VALUES,
  ARIA_ORIENTATION_VALUES,
  ARIA_ROLES,
  CIRCLE_GEOMETRY,
  FRAMER_TYPE,
  KEYBOARD_EVENT_KEYS,
  MODIFIER_KEYS,
  SHORTCUT_LABELS,
  TOOLTIP_DEFAULTS,
  TOOLTIP_LABELS,
  VIEW_MODE_INDICATOR_POSITION,
  VIEW_MODE_LABELS,
  VIEW_MODES as SHARED_VIEW_MODES,
  DIRECTION,
  DOM_ATTRIBUTES,
} from "@blueprint/shared/config";
import { SmartTooltip as Tooltip } from "../SmartTooltip";
import { Icon } from "../Icon";
import { AnimatedCopyButton } from "../AnimatedCopyButton";
import {
  SPRING_CONFIG,
  EDITOR_LABELS,
  ANIMATION,
  EASING,
  ROTATION,
  VIEW_MODE_SHORTCUT_KEYS,
  VIEW_MODE_MODIFIER,
  OPACITY_PULSE,
  KEYBOARD_SHORTCUTS,
  CSS_CLASSES,
} from "../../config/constants";
import { COLORS, EDITOR_ANIMATION, Z_INDEX } from "../../config/theme";
import { ACCESSIBILITY_LABELS } from "../../config/constants/content";
import { getAriaShortcutKey, getModifierLabel } from "../../lib/platform";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import {
  SVG_ICON_DEFAULTS,
  SVG_GRADIENT_AXES,
  SVG_GRADIENT_IDS,
  SVG_GRADIENT_STOP_OFFSETS,
  ICON_PATHS,
} from "@blueprint/shared/config";
import { ANIMATE_PRESENCE_MODES } from "@blueprint/shared/config";

export type ViewMode = (typeof SHARED_VIEW_MODES)[keyof typeof SHARED_VIEW_MODES];

const VIEW_MODES: ViewMode[] = [
  SHARED_VIEW_MODES.EDIT,
  SHARED_VIEW_MODES.SPLIT,
  SHARED_VIEW_MODES.PREVIEW,
];

function computeNextViewIndex(
  e: React.KeyboardEvent,
  modes: readonly ViewMode[],
  currentMode: ViewMode
): number | null {
  const currentIndex = modes.indexOf(currentMode);
  switch (e.key) {
    case KEYBOARD_EVENT_KEYS.ARROW_RIGHT:
      e.preventDefault();
      return (currentIndex + 1) % modes.length;
    case KEYBOARD_EVENT_KEYS.ARROW_LEFT:
      e.preventDefault();
      return (currentIndex - 1 + modes.length) % modes.length;
    case KEYBOARD_EVENT_KEYS.HOME:
      e.preventDefault();
      return 0;
    case KEYBOARD_EVENT_KEYS.END:
      e.preventDefault();
      return modes.length - 1;
    default:
      return null;
  }
}

interface EditorToolbarProps {
  activeTab: EditorTab;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  onCopy: () => void;
  onExport: () => void;
  onNew: () => void;
  hasContent: boolean;
  copied: string | null;
  isExporting?: boolean;
  exportSuccess?: boolean;
}

function EditorToolbarComponent({
  activeTab,
  viewMode,
  setViewMode,
  onCopy,
  onExport,
  onNew,
  hasContent,
  copied,
  isExporting = false,
  exportSuccess = false,
}: EditorToolbarProps) {
  const reducedMotion = useReducedMotion();
  const isCopied = copied === activeTab;

  const viewModeShortcuts: Record<ViewMode, string> = {
    edit: EDITOR_LABELS.VIEW_MODE_SHORTCUTS.EDIT,
    split: EDITOR_LABELS.VIEW_MODE_SHORTCUTS.SPLIT,
    preview: EDITOR_LABELS.VIEW_MODE_SHORTCUTS.PREVIEW,
  };

  const viewModeLabels: Record<ViewMode, string> = {
    edit: EDITOR_LABELS.VIEW_MODES.EDIT,
    split: EDITOR_LABELS.VIEW_MODES.SPLIT,
    preview: EDITOR_LABELS.VIEW_MODES.PREVIEW,
  };

  const handleViewModeKeyDown = (e: React.KeyboardEvent): void => {
    const nextIndex = computeNextViewIndex(e, VIEW_MODES, viewMode);
    if (nextIndex === null) return;
    const nextMode = VIEW_MODES[nextIndex];
    if (nextMode) {
      setViewMode(nextMode);
      const nextButton = document.querySelector<HTMLButtonElement>(
        `[${DOM_ATTRIBUTES.VIEW_MODE}="${nextMode}"]`
      );
      nextButton?.focus();
    }
  };

  return (
    <div
      className="flex items-center gap-2"
      data-reduced-motion={reducedMotion ? DATA_BOOLEAN_VALUES.TRUE : DATA_BOOLEAN_VALUES.FALSE}
      data-has-content={hasContent ? DATA_BOOLEAN_VALUES.TRUE : DATA_BOOLEAN_VALUES.FALSE}
      data-is-exporting={isExporting ? DATA_BOOLEAN_VALUES.TRUE : DATA_BOOLEAN_VALUES.FALSE}
      data-export-success={exportSuccess ? DATA_BOOLEAN_VALUES.TRUE : DATA_BOOLEAN_VALUES.FALSE}
    >
      <div
        className="flex bg-dark-800 p-1 rounded-lg relative"
        role={ARIA_ROLES.RADIOGROUP}
        aria-label={EDITOR_LABELS.VIEW_MODES_ARIA_LABEL}
        // Horizontal orientation: the view-mode radios are arranged in a row
        // and navigated with ArrowLeft/ArrowRight (see handleViewModeKeyDown).
        // Without the explicit attribute the group may be announced as
        // vertical by screen readers, implying wrong arrow-key navigation.
        aria-orientation={ARIA_ORIENTATION_VALUES.HORIZONTAL}
        onKeyDown={handleViewModeKeyDown}
      >
        {VIEW_MODES.map((mode) => (
          <Tooltip
            key={mode}
            content={
              <div className="flex items-center gap-2">
                <span>{viewModeLabels[mode]} view</span>
                <kbd className="px-1.5 py-0.5 bg-dark-700 rounded text-xs font-mono text-dark-300">
                  {viewModeShortcuts[mode]}
                </kbd>
              </div>
            }
            position={DIRECTION.BOTTOM}
            delay={TOOLTIP_DEFAULTS.SHOW_DELAY_MS}
          >
            <button
              onClick={() => setViewMode(mode)}
              data-view-mode={mode}
              role={ARIA_ROLES.RADIO}
              aria-checked={viewMode === mode}
              // Roving tabindex (ARIA radio-group pattern): only the checked
              // radio stays in the tab order; arrow keys move between options.
              tabIndex={viewMode === mode ? 0 : -1}
              className={clsx(
                "px-4 py-2 rounded text-xs font-medium transition-colors duration-200 min-w-11 min-h-11 flex items-center justify-center relative z-10 cursor-pointer",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-dark-950",
                viewMode === mode ? "text-white" : "text-dark-400 hover:text-white"
              )}
              aria-label={ACCESSIBILITY_LABELS.EDITOR.VIEW_MODE(
                viewModeLabels[mode],
                viewModeShortcuts[mode]
              )}
              aria-keyshortcuts={getAriaShortcutKey(
                VIEW_MODE_SHORTCUT_KEYS[mode as keyof typeof VIEW_MODE_SHORTCUT_KEYS],
                VIEW_MODE_MODIFIER
              )}
            >
              <span className="flex items-center gap-1.5">
                {mode === SHARED_VIEW_MODES.EDIT && (
                  <>
                    <Icon name="edit" className="w-4 h-4" />
                    <span className="hidden sm:inline">{VIEW_MODE_LABELS.EDIT}</span>
                  </>
                )}
                {mode === SHARED_VIEW_MODES.SPLIT && (
                  <>
                    <Icon name="columns" className="w-4 h-4" />
                    <span className="hidden sm:inline">{VIEW_MODE_LABELS.SPLIT}</span>
                  </>
                )}
                {mode === SHARED_VIEW_MODES.PREVIEW && (
                  <>
                    <Icon name="eye" className="w-4 h-4" />
                    <span className="hidden sm:inline">{VIEW_MODE_LABELS.PREVIEW}</span>
                  </>
                )}
              </span>
            </button>
          </Tooltip>
        ))}
        <motion.div
          className="absolute top-1 bottom-1 bg-gradient-to-r from-primary-600 to-primary-500 rounded-md shadow-lg shadow-primary-500/20"
          layoutId="viewModeIndicator"
          initial={false}
          animate={{
            left:
              viewMode === SHARED_VIEW_MODES.EDIT
                ? VIEW_MODE_INDICATOR_POSITION.EDIT_LEFT
                : viewMode === SHARED_VIEW_MODES.SPLIT
                  ? VIEW_MODE_INDICATOR_POSITION.SPLIT_LEFT
                  : VIEW_MODE_INDICATOR_POSITION.PREVIEW_LEFT,
            width:
              viewMode === SHARED_VIEW_MODES.SPLIT
                ? VIEW_MODE_INDICATOR_POSITION.SPLIT_WIDTH
                : VIEW_MODE_INDICATOR_POSITION.SINGLE_WIDTH,
          }}
          transition={
            reducedMotion
              ? ANIMATION_DEFAULTS.ZERO_DURATION
              : {
                  type: FRAMER_TYPE.SPRING,
                  ...EDITOR_ANIMATION.VIEW_MODE_INDICATOR,
                }
          }
          style={{
            zIndex: Z_INDEX.base,
          }}
        />
      </div>

      <Tooltip
        content={
          <div className="flex items-center gap-2">
            <span>
              {isCopied
                ? TOOLTIP_LABELS.EDITOR.COPIED
                : hasContent && !!activeTab
                  ? TOOLTIP_LABELS.EDITOR.COPY_TO_CLIPBOARD
                  : TOOLTIP_LABELS.EDITOR.NO_CONTENT_TO_COPY}
            </span>
            <kbd className="px-1.5 py-0.5 bg-dark-700 rounded text-xs font-mono text-dark-300">
              {SHORTCUT_LABELS.COPY}
            </kbd>
          </div>
        }
        position={DIRECTION.BOTTOM}
        delay={TOOLTIP_DEFAULTS.SHOW_DELAY_MS}
      >
        <AnimatedCopyButton
          onCopy={onCopy}
          isCopied={isCopied}
          hasContent={hasContent && !!activeTab}
        />
      </Tooltip>

      {/* Export button */}
      <Tooltip
        content={
          <div className="flex items-center gap-2">
            <span>
              {exportSuccess
                ? TOOLTIP_LABELS.EDITOR.EXPORTED
                : !hasContent
                  ? TOOLTIP_LABELS.EDITOR.NO_CONTENT_TO_EXPORT
                  : isExporting
                    ? TOOLTIP_LABELS.EDITOR.EXPORTING
                    : TOOLTIP_LABELS.EDITOR.EXPORT_AS_ZIP}
            </span>
            <kbd className="px-1.5 py-0.5 bg-dark-700 rounded text-xs font-mono text-dark-300">
              {SHORTCUT_LABELS.EXPORT}
            </kbd>
          </div>
        }
        position={DIRECTION.BOTTOM}
        delay={TOOLTIP_DEFAULTS.SHOW_DELAY_MS}
      >
        <button
          onClick={() => {
            // Re-entry guard. Uses aria-disabled (not native disabled) so
            // keyboard focus stays on the button during export (WCAG 2.4.3).
            if (isExporting || !hasContent) return;
            onExport();
          }}
          aria-disabled={isExporting || !hasContent}
          // Busy state while the ZIP export runs: mirrors RippleButton,
          // TemplateGrid and the Editor panel so assistive tech announces
          // the in-progress operation instead of only a static label swap.
          aria-busy={isExporting ? ARIA_BUSY_VALUES.TRUE : undefined}
          className={`btn-secondary text-sm relative overflow-hidden ${
            isExporting || !hasContent ? CSS_CLASSES.DISABLED_STATE : ""
          }`}
          aria-label={
            exportSuccess
              ? EDITOR_LABELS.BUTTONS.EXPORT_SUCCESS_ARIA
              : !hasContent
                ? EDITOR_LABELS.BUTTONS.EXPORT_NO_CONTENT_ARIA
                : isExporting
                  ? EDITOR_LABELS.BUTTONS.EXPORT_IN_PROGRESS_ARIA
                  : EDITOR_LABELS.BUTTONS.EXPORT_ARIA_LABEL
          }
        >
          <AnimatePresence mode={ANIMATE_PRESENCE_MODES.WAIT}>
            {isExporting ? (
              <motion.span
                key="exporting"
                className="flex items-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <motion.svg
                  className="w-4 h-4 mr-2 flex-shrink-0"
                  viewBox={SVG_ICON_DEFAULTS.VIEW_BOX}
                  fill={SVG_ICON_DEFAULTS.FILL_NONE}
                  animate={
                    reducedMotion ? { rotate: 0 } : { rotate: CIRCLE_GEOMETRY.FULL_TURN_DEG }
                  }
                  transition={
                    reducedMotion
                      ? ANIMATION_DEFAULTS.ZERO_DURATION
                      : {
                          duration: ANIMATION.GENTLE_PULSE,
                          repeat: ANIMATION_REPEAT.INFINITE,
                          ease: EASING.linear,
                        }
                  }
                  aria-hidden={ARIA_HIDDEN_VALUES.TRUE}
                >
                  <defs>
                    <linearGradient
                      id={SVG_GRADIENT_IDS.TOOLBAR_EXPORT_SPINNER}
                      x1={SVG_GRADIENT_AXES.MIN}
                      y1={SVG_GRADIENT_AXES.MIN}
                      x2={SVG_GRADIENT_AXES.MAX}
                      y2={SVG_GRADIENT_AXES.MAX}
                    >
                      <stop
                        offset={SVG_GRADIENT_STOP_OFFSETS.ZERO}
                        stopColor={COLORS.primary[500]}
                      />
                      <stop
                        offset={SVG_GRADIENT_STOP_OFFSETS.FULL}
                        stopColor={COLORS.accent.violet}
                      />
                    </linearGradient>
                  </defs>
                  <circle
                    cx={CIRCLE_GEOMETRY.CENTER_X}
                    cy={CIRCLE_GEOMETRY.CENTER_Y}
                    r={CIRCLE_GEOMETRY.RADIUS}
                    stroke={SVG_ICON_DEFAULTS.STROKE_CURRENT}
                    strokeWidth={SVG_ICON_DEFAULTS.STROKE_WIDTH_BOLD}
                    strokeOpacity={0.15}
                    fill={SVG_ICON_DEFAULTS.FILL_NONE}
                  />
                  <motion.circle
                    cx={CIRCLE_GEOMETRY.CENTER_X}
                    cy={CIRCLE_GEOMETRY.CENTER_Y}
                    r={CIRCLE_GEOMETRY.RADIUS}
                    stroke={`url(#${SVG_GRADIENT_IDS.TOOLBAR_EXPORT_SPINNER})`}
                    strokeWidth={SVG_ICON_DEFAULTS.STROKE_WIDTH_BOLD}
                    strokeLinecap={SVG_ICON_DEFAULTS.STROKE_LINECAP_ROUND}
                    fill={SVG_ICON_DEFAULTS.FILL_NONE}
                    strokeDasharray={CIRCLE_GEOMETRY.CIRCUMFERENCE}
                    strokeDashoffset={CIRCLE_GEOMETRY.STROKE_DASHOFFSET}
                  />
                </motion.svg>
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: OPACITY_PULSE.HALF_BLINK }}
                  transition={{
                    duration: ANIMATION.SPINNER_ROTATION + ANIMATION.NORMAL,
                    repeat: ANIMATION_REPEAT.INFINITE,
                    ease: EASING.easeInOut,
                  }}
                >
                  {EDITOR_LABELS.BUTTONS.EXPORTING}
                </motion.span>
              </motion.span>
            ) : exportSuccess ? (
              <motion.span
                key="exported"
                className="flex items-center text-accent-emerald"
                initial={{ opacity: 0, scale: ANIMATION_SCALE.MODAL }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: ANIMATION_SCALE.MODAL }}
                transition={{ type: FRAMER_TYPE.SPRING, ...SPRING_CONFIG.SNAPPY }}
              >
                <motion.svg
                  className="w-4 h-4 mr-1.5"
                  fill={SVG_ICON_DEFAULTS.FILL_NONE}
                  stroke={SVG_ICON_DEFAULTS.STROKE_CURRENT}
                  viewBox={SVG_ICON_DEFAULTS.VIEW_BOX}
                  aria-hidden={ARIA_HIDDEN_VALUES.TRUE}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: FRAMER_TYPE.SPRING, ...SPRING_CONFIG.CHECKMARK }}
                >
                  <motion.path
                    strokeLinecap={SVG_ICON_DEFAULTS.STROKE_LINECAP_ROUND}
                    strokeLinejoin={SVG_ICON_DEFAULTS.STROKE_LINEJOIN_ROUND}
                    strokeWidth={SVG_ICON_DEFAULTS.STROKE_WIDTH_MEDIUM}
                    d={ICON_PATHS.CHECKMARK}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: ANIMATION.CHECKMARK_REVEAL,
                      delay: ANIMATION_ENTRANCE_DELAYS.VERY_FAST,
                    }}
                  />
                </motion.svg>
                <motion.span
                  initial={{ opacity: 0, x: ANIMATION_X_OFFSET.SLIDE_LEFT_SMALL }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: ANIMATION_ENTRANCE_DELAYS.FAST }}
                >
                  {EDITOR_LABELS.VIEW_MODES.EXPORTED}
                </motion.span>
              </motion.span>
            ) : (
              <motion.span
                key="default"
                className="flex items-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <svg
                  className="w-4 h-4 mr-1.5"
                  fill={SVG_ICON_DEFAULTS.FILL_NONE}
                  stroke={SVG_ICON_DEFAULTS.STROKE_CURRENT}
                  viewBox={SVG_ICON_DEFAULTS.VIEW_BOX}
                  aria-hidden={ARIA_HIDDEN_VALUES.TRUE}
                >
                  <path
                    strokeLinecap={SVG_ICON_DEFAULTS.STROKE_LINECAP_ROUND}
                    strokeLinejoin={SVG_ICON_DEFAULTS.STROKE_LINEJOIN_ROUND}
                    strokeWidth={SVG_ICON_DEFAULTS.STROKE_WIDTH_DEFAULT}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                {EDITOR_LABELS.BUTTONS.EXPORT_ZIP}
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </Tooltip>

      {/* New Project */}
      <Tooltip
        content={
          <div className="flex items-center gap-2">
            <span>{TOOLTIP_LABELS.EDITOR.START_NEW_PROJECT}</span>
            <kbd className="px-1.5 py-0.5 bg-dark-700 rounded text-xs font-mono text-dark-300">
              {SHORTCUT_LABELS.NEW_PROJECT}
            </kbd>
          </div>
        }
        position={DIRECTION.BOTTOM}
        delay={TOOLTIP_DEFAULTS.SHOW_DELAY_MS}
      >
        <button
          onClick={onNew}
          className="btn-ghost text-sm flex items-center gap-1.5"
          aria-label={ACCESSIBILITY_LABELS.EDITOR.START_NEW_PROJECT}
          aria-keyshortcuts={getAriaShortcutKey(
            KEYBOARD_SHORTCUTS.NEW_PROJECT.KEY,
            MODIFIER_KEYS.CMD
          )}
        >
          <motion.svg
            className="w-4 h-4"
            fill={SVG_ICON_DEFAULTS.FILL_NONE}
            stroke={SVG_ICON_DEFAULTS.STROKE_CURRENT}
            viewBox={SVG_ICON_DEFAULTS.VIEW_BOX}
            aria-hidden={ARIA_HIDDEN_VALUES.TRUE}
            // WCAG 2.3.3: the 180° hover spin is decorative, so it is skipped
            // when reduced motion is preferred — matching the export spinner
            // and view-mode indicator guards above.
            whileHover={reducedMotion ? undefined : ROTATION.HALF}
            transition={{ type: FRAMER_TYPE.SPRING, ...SPRING_CONFIG.REFRESH }}
          >
            <path
              strokeLinecap={SVG_ICON_DEFAULTS.STROKE_LINECAP_ROUND}
              strokeLinejoin={SVG_ICON_DEFAULTS.STROKE_LINEJOIN_ROUND}
              strokeWidth={SVG_ICON_DEFAULTS.STROKE_WIDTH_DEFAULT}
              d={ICON_PATHS.REFRESH}
            />
          </motion.svg>
          {EDITOR_LABELS.BUTTONS.NEW_PROJECT}
          <kbd
            className="ml-1.5 px-1 py-0.5 bg-dark-700/80 rounded text-2xs font-mono text-dark-300 border border-dark-600/50 leading-none"
            aria-hidden={ARIA_HIDDEN_VALUES.TRUE}
          >
            {getModifierLabel()}+N
          </kbd>
        </button>
      </Tooltip>
    </div>
  );
}

export const EditorToolbar = React.memo(EditorToolbarComponent);

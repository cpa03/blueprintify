/**
 * UI/Display Module
 * UI string constants, toast configs, tooltips, shortcuts, layout values,
 * keyboard event keys, log/render strings.
 *
 * This module has NO dependencies on other sub-modules.
 */

/**
 * View Mode Indicator Positioning Values
 * Centralized source of truth for the sliding indicator bar position and width
 * in the editor toolbar's view mode toggle (edit/split/preview).
 * These calc() and px values position the animated background indicator
 * behind the active view mode button.
 * Flexy says: No hardcoded "calc(33.33% + 2px)" or "4px" in view mode indicator!
 * Usage: import { VIEW_MODE_INDICATOR_POSITION } from "@blueprint/shared";
 *        animate={{ left: VIEW_MODE_INDICATOR_POSITION.EDIT_LEFT }}
 */
export const VIEW_MODE_INDICATOR_POSITION = {
  /** Left offset for EDIT view mode button indicator */
  EDIT_LEFT: "4px" as const,
  /** Left offset for SPLIT view mode button indicator (centered on middle button) */
  SPLIT_LEFT: "calc(33.33% + 2px)" as const,
  /** Left offset for PREVIEW view mode button indicator (on right button) */
  PREVIEW_LEFT: "calc(66.67% - 0px)" as const,
  /** Width of indicator in SPLIT mode (when middle button is active) */
  SPLIT_WIDTH: "calc(33.33% - 2px)" as const,
  /** Width of indicator in EDIT or PREVIEW mode (single button active) */
  SINGLE_WIDTH: "calc(33.33% - 4px)" as const,
} as const;

/**
 * Editor Tab Identifiers
 * Centralized identifiers for the split-pane editor tabs.
 * Flexy says: No hardcoded "blueprint"/"tasks" strings in editor components!
 * Usage: import { EDITOR_TABS } from "@blueprint/shared";
 *        editor.activeTab === EDITOR_TABS.BLUEPRINT
 */
export const EDITOR_TABS = {
  /** Blueprint/documentation tab identifier */
  BLUEPRINT: "blueprint" as const,
  /** Tasks tab identifier */
  TASKS: "tasks" as const,
} as const;

/**
 * Wizard Step Keys
 * Centralized identifiers for the project setup wizard steps.
 * Flexy says: No hardcoded "info"/"stack"/"features"/"review"/"generating" strings!
 * Usage: import { WIZARD_STEP_KEYS } from "@blueprint/shared";
 *        wizard.currentStep === WIZARD_STEP_KEYS.INFO
 */
export const WIZARD_STEP_KEYS = {
  /** Project info step - name, description, target audience */
  INFO: "info" as const,
  /** Tech stack selection step */
  STACK: "stack" as const,
  /** Features selection step */
  FEATURES: "features" as const,
  /** Review and confirm step */
  REVIEW: "review" as const,
  /** AI generation in progress step */
  GENERATING: "generating" as const,
} as const;

/**
 * Common UI Display Strings
 * Centralized source of truth for frequently-used UI text to avoid hardcoded
 * strings in components. Flexy says: No "Loading editor..." in components!
 */
export const UI_STRINGS = {
  /** Loading display for lazy-loaded editor */
  LOADING_EDITOR: "Loading editor...",
  /** Loading display for lazy-loaded markdown preview */
  LOADING_PREVIEW: "Loading preview...",
  /** Unparsable body fallback for API logging */
  UNPARSABLE_BODY: "[unparsable]",
} as const;

/**
 * Common UI Display Strings
 * Centralized source of truth for frequently-used UI text strings
 * used across both API and Web contexts.
 * Flexy says: No hardcoded status/notification strings in components!
 */
export const UI_MESSAGES = {
  /** Auto-save notification text */
  CHANGES_SAVED: "Changes saved",
  /** Generation cancelled notification */
  GENERATION_CANCELLED: "Generation cancelled",
  /** Generation complete notification */
  COMPLETE: "Complete!",
  /** Document title separator */
  TITLE_SEPARATOR: " | ",
  /** Fallback document title when wizard step label is undefined */
  PROJECT_WIZARD_FALLBACK: "Project Wizard",
  /** Auto-save notification for wizard step 1 (Project Info) */
  WIZARD_STEP_AUTOSAVE: "Project info saved",
} as const;

/**
 * Toast Notification Types
 * Centralized source of truth for all toast notification type strings.
 * Flexy says: No hardcoded "success"/"error"/"warning"/"info" in toast components!
 * Usage: import { TOAST_TYPES } from "@blueprint/shared";
 *        addToast("Done!", TOAST_TYPES.SUCCESS)
 *        type ToastType = (typeof TOAST_TYPES)[keyof typeof TOAST_TYPES];
 */
export const TOAST_TYPES = {
  /** Success toast - green styling, indicates successful operations */
  SUCCESS: "success",
  /** Info toast - blue styling, provides informational messages */
  INFO: "info",
  /** Warning toast - yellow styling, indicates caution or potential issues */
  WARNING: "warning",
  /** Error toast - red styling, indicates errors or failures */
  ERROR: "error",
} as const;

/**
 * Editor View Mode Identifiers
 * Centralized source of truth for editor view mode strings.
 * Flexy says: No hardcoded "edit"/"preview"/"split" in EditorToolbar!
 * Usage: import { VIEW_MODES } from "@blueprint/shared";
 *        type ViewMode = (typeof VIEW_MODES)[keyof typeof VIEW_MODES];
 */
export const VIEW_MODES = {
  /** Full-width code editing view */
  EDIT: "edit" as const,
  /** Full-width markdown preview view */
  PREVIEW: "preview" as const,
  /** Side-by-side editor and preview view */
  SPLIT: "split" as const,
} as const;

/**
 * View Mode Display Labels
 * Centralized source of truth for human-readable view mode button labels.
 * Flexy says: No hardcoded "Edit"/"Split"/"Preview" in toolbar buttons!
 * Usage: import { VIEW_MODE_LABELS } from "@blueprint/shared";
 *        <span>{VIEW_MODE_LABELS.EDIT}</span>
 */
export const VIEW_MODE_LABELS = {
  /** Label for the edit/full-width editor view mode button */
  EDIT: "Edit" as const,
  /** Label for the split/side-by-side view mode button */
  SPLIT: "Split" as const,
  /** Label for the preview/full-width preview view mode button */
  PREVIEW: "Preview" as const,
} as const;

/**
 * Split-Pane Display Labels
 * Centralized source of truth for labels identifying editor and preview panes
 * in split view mode.
 * Flexy says: No hardcoded "Editor"/"Preview" pane labels in Editor.tsx!
 * Usage: import { PANE_LABELS } from "@blueprint/shared";
 *        <span>{PANE_LABELS.EDITOR}</span>
 */
export const PANE_LABELS = {
  /** Label for the code editing pane */
  EDITOR: "Editor" as const,
  /** Label for the markdown preview pane */
  PREVIEW: "Preview" as const,
} as const;

/**
 * Editor File Display Names
 * Centralized source of truth for editor tab filenames shown in UI.
 * Flexy says: No hardcoded "blueprint.md" or "task.md" in editor components!
 * Usage: import { EDITOR_FILENAMES } from "@blueprint/shared";
 *        label === EDITOR_FILENAMES.BLUEPRINT
 */
export const EDITOR_FILENAMES = {
  /** Display label for the blueprint tab */
  BLUEPRINT: "blueprint.md" as const,
  /** Display label for the tasks tab */
  TASKS: "task.md" as const,
  /** Screen reader announcement text for blueprint tab */
  BLUEPRINT_ANNOUNCE: "blueprint.md" as const,
  /** Screen reader announcement text for tasks tab */
  TASKS_ANNOUNCE: "task.md" as const,
  /** Human-readable display name for the blueprint tab (capitalized, no extension) */
  BLUEPRINT_DISPLAY: "Blueprint" as const,
  /** Human-readable display name for the tasks tab (capitalized, no extension) */
  TASKS_DISPLAY: "Tasks" as const,
} as const;

/**
 * Editor Tooltip Labels
 * Centralized source of truth for tooltip text in the editor toolbar.
 * Flexy says: No hardcoded "Copy to clipboard" strings in button tooltips!
 * Usage: import { TOOLTIP_LABELS } from "@blueprint/shared";
 *        tooltip={TOOLTIP_LABELS.EDITOR.COPY_TO_CLIPBOARD}
 */
export const TOOLTIP_LABELS = {
  EDITOR: {
    /** Tooltip when content is ready to copy */
    COPY_TO_CLIPBOARD: "Copy to clipboard",
    /** Tooltip when content has been copied */
    COPIED: "Copied!",
    /** Tooltip for export button default state */
    EXPORT_AS_ZIP: "Export as ZIP",
    /** Tooltip for export button success state */
    EXPORTED: "Exported!",
    /** Tooltip for new project button */
    START_NEW_PROJECT: "Start new project",
    /** Tooltip when there is no content to copy */
    NO_CONTENT_TO_COPY: "No content to copy",
    /** Tooltip when export is disabled because there is no content yet */
    NO_CONTENT_TO_EXPORT: "No content to export",
    /** Tooltip while an export is in progress */
    EXPORTING: "Exporting...",
  },
} as const;

/**
 * Keyboard Shortcut Display Labels
 * Centralized source of truth for keyboard shortcut text shown in tooltips.
 * Flexy says: No hardcoded "Ctrl+C" strings in tooltip kbd elements!
 * Usage: import { SHORTCUT_LABELS } from "@blueprint/shared";
 *        kbd>{SHORTCUT_LABELS.COPY}</kbd>
 */
export const SHORTCUT_LABELS = {
  /** Copy keyboard shortcut display */
  COPY: "Ctrl+C",
  /** Export keyboard shortcut display */
  EXPORT: "Ctrl+Shift+E",
  /** New project keyboard shortcut display */
  NEW_PROJECT: "Ctrl+N",
  /** Keyboard shortcut modal trigger display */
  SHORTCUTS_MODAL: "?",
  /** Dismiss all toast notifications keyboard shortcut display */
  TOAST_DISMISS_ALL: "Shift+Esc",
} as const;

/**
 * Platform-Aware Shortcut Label Resolver
 * Returns platform-appropriate shortcut label string (e.g. ⌘C on Mac vs Ctrl+C elsewhere).
 * Flexy says: Eliminate hardcoded "Ctrl+C" / "Ctrl+N" strings!
 *
 * Platform detection is intentionally NOT performed here: callers pass the result of
 * the app's canonical `isMacOS()` helper (apps/web/src/lib/platform.ts), keeping this
 * shared module free of the deprecated `navigator.platform` API and avoiding a
 * duplicate platform check.
 *
 * @param shortcutKey - Key into SHORTCUT_LABELS
 * @param isMac - Whether the current platform is macOS (pass `isMacOS()`)
 */
export function getPlatformShortcutLabel(
  shortcutKey: keyof typeof SHORTCUT_LABELS,
  isMac: boolean
): string {
  const baseLabel = SHORTCUT_LABELS[shortcutKey];
  if (!baseLabel.startsWith("Ctrl+")) return baseLabel;
  return isMac ? baseLabel.replace(/^Ctrl\+/, "⌘+") : baseLabel;
}

/**
 * Keyboard Shortcut Tooltip Descriptions
 * Centralized source of truth for shortcut tooltip description strings
 * used in KeyboardShortcutTooltip components across the web app.
 * Flexy says: No hardcoded "Toggle editor" strings in component code!
 * Usage: import { SHORTCUT_DESCRIPTIONS } from "@blueprint/shared";
 *        <KeyboardShortcutTooltip description={SHORTCUT_DESCRIPTIONS.TOGGLE_EDITOR} />
 */
export const SHORTCUT_DESCRIPTIONS = {
  /** Toggle the editor pane open/closed */
  TOGGLE_EDITOR: "Toggle editor",
  /** Navigate to the previous wizard step */
  GO_BACK: "Go back",
  /** Proceed to the next wizard step */
  CONTINUE_NEXT_STEP: "Continue to next step",
  /** Confirm a dialog action */
  CONFIRM_ACTION: "Confirm action",
  /** Show or hide the keyboard shortcuts modal */
  SHOW_KEYBOARD_SHORTCUTS: "Show keyboard shortcuts",
} as const;

/**
 * UI Timing Defaults
 * Centralized source of truth for UI timing magic numbers.
 * Flexy says: No hardcoded timeout values in component code!
 * Usage: import { UI_TIMING } from "@blueprint/shared";
 *        setTimeout(fn, UI_TIMING.DISCOVERY_HINT_MS)
 */
export const UI_TIMING = {
  /** Duration in ms for the discovery hint glow animation on keyboard shortcuts button */
  DISCOVERY_HINT_MS: 3000,
  /** Duration in ms for auto-focus delay after editor mounts */
  EDITOR_FOCUS_DELAY_MS: 180,
  /** Duration in ms for editor focus highlight animation (should match CSS animation ~1.8s) */
  EDITOR_FOCUS_HIGHLIGHT_MS: 1900,
  /** Duration in ms for the ShowEditorButton arrival pop animation before removing the CSS class */
  ARRIVAL_POP_DISPLAY_MS: 600,
} as const;

/**
 * Log Type Identifiers
 * Centralized source of truth for structured log type strings used
 * in the logger middleware and secure logging utilities.
 * Flexy says: No hardcoded "request"/"response" strings in logger.ts!
 * Usage: import { LOG_TYPE_STRINGS } from "@blueprint/shared";
 *        type: LOG_TYPE_STRINGS.REQUEST
 */
export const LOG_TYPE_STRINGS = {
  /** Request log entry type */
  REQUEST: "request" as const,
  /** Response log entry type */
  RESPONSE: "response" as const,
} as const;

/**
 * Test Setup Prefix Strings
 * Centralized source of truth for test setup prefix strings.
 * Flexy says: No hardcoded "[test-setup]" prefix strings in test-setup.ts!
 * Usage: import { TEST_SETUP_STRINGS } from "@blueprint/shared";
 *        console.warn(`${TEST_SETUP_STRINGS.PREFIX}some message`);
 */
export const TEST_SETUP_STRINGS = {
  /** Prefix logged before unhandled rejection warnings in test setup */
  UNHANDLED_REJECTION_PREFIX: "[test-setup] ",
} as const;

/**
 * Common UI Timeout Values (milliseconds)
 * Centralized source of truth for setTimeout/interval durations used
 * across the frontend. Single source to eliminate magic number timeouts.
 * Flexy says: No hardcoded 2000/400/100 magic timeout numbers in components!
 * Usage: import { UI_TIMEOUTS } from "@blueprint/shared";
 *        setTimeout(fn, UI_TIMEOUTS.COPY_FEEDBACK)
 */
export const UI_TIMEOUTS = {
  /** Duration to show copy feedback before resetting (2s) */
  COPY_FEEDBACK: 2000,
  /** Duration for shake animation feedback (400ms) */
  SHAKE_ANIMATION: 400,
  /** Duration to show toast notifications (3s, matches TOAST_DEFAULTS.DEFAULT_DURATION_MS) */
  TOAST_NOTIFICATION: 3000,
  /** Delay before focusing element after step change (100ms) */
  FOCUS_DELAY: 100,
  /** Delay before clearing screen-reader live region (1s) */
  LIVE_REGION_CLEAR: 1000,
  /** API health check polling interval (5s) */
  API_HEALTH_CHECK: 5000,
  /** API connection timeout (30s) */
  API_CONNECTION: 30000,
  /** Last saved indicator refresh interval (30s) */
  LAST_SAVED_REFRESH: 30000,
  /** Step-complete flash animation duration (700ms) */
  STEP_COMPLETE_FLASH: 700,
  /** Debounce delay for state persistence (300ms) */
  DEBOUNCE: 300,
  /** Generation check polling interval (100ms) */
  GENERATION_CHECK: 100,
  /** Deferred mount delay — lets non-critical lazy components avoid first-paint (2s) */
  DEFER_MOUNT: 2000,
  /** Templates exiting backup timeout — ensures state resets if onAnimationEnd doesn't fire (350ms) */
  TEMPLATES_EXIT: 350,
  /** Delay before clearing screen-reader dismiss announcement (3s) */
  DISMISS_ANNOUNCEMENT_CLEAR: 3000,
  /** Safety timeout for MutationObserver in Editor component — stops observing after 10s to prevent memory leaks */
  OBSERVER_DISCONNECT: 10000,
  /** Duration to show CircularProgress celebration bounce animation before resetting (700ms) */
  CELEBRATION_DISMISS_MS: 700,
  /** Duration to show saved indicator green glow pulse before clearing (700ms) */
  SAVED_GLOW_MS: 700,
  /** Interval for loading dots animation in StepGenerating (500ms) */
  LOADING_DOTS_INTERVAL: 500,
  /** Duration for OfflineBanner smooth exit animation (300ms) — must match CSS `banner-exit 0.3s` in tailwind.config.js */
  BANNER_EXIT_DURATION_MS: 300,
  /** Duration for form-ready pulse animation on submit buttons (600ms) */
  READY_PULSE_MS: 600,
  /** Duration to show glow-pulse animation on ShowEditorButton before fading (8s).
   * Prevents perpetual pulse distraction — glow draws attention to new content,
   * then settles to a static state after this duration. */
  GLOW_DURATION_MS: 8000,
  /** Interval for elapsed time counter tick in StepGenerating (1s).
   * Used as the setInterval period for the MM:SS elapsed time display during AI generation. */
  ELAPSED_TIMER_INTERVAL_MS: 1000,
  /** Interval for throttled screen-reader announcements of elapsed time in StepGenerating (30s).
   * Announcing every second is an a11y anti-pattern — only the SR live region is throttled,
   * the on-screen timer still ticks at ELAPSED_TIMER_INTERVAL_MS. */
  ELAPSED_ANNOUNCEMENT_INTERVAL_MS: 30000,
  /** Fallback timeout for mono-font stylesheet load when requestIdleCallback is unavailable (2s).
   * Keeps the font-load heuristic off the critical path without waiting forever on slow networks. */
  MONO_FONT_IDLE_FALLBACK_MS: 2000,
} as const;

/**
 * Loading Dots Display Config
 * Centralized count of loading indicator dots in StepGenerating.
 * Flexy says: No hardcoded "3" / "[0, 1, 2]" dot arrays in components!
 * Usage: import { LOADING_DOTS_COUNT } from "@blueprint/shared";
 *        prev >= LOADING_DOTS_COUNT ? 0 : prev + 1
 *        Array.from({ length: LOADING_DOTS_COUNT }, (_, i) => i)
 */
export const LOADING_DOTS_COUNT = 3;

/**
 * Toast Icon Display Characters
 * Centralized source of truth for toast notification icon symbols.
 * Flexy says: No hardcoded "✓" / "✕" icon strings in toast config!
 * Usage: import { TOAST_ICONS } from "@blueprint/shared";
 *        icon: TOAST_ICONS.SUCCESS
 */
export const TOAST_ICONS = {
  /** Success toast checkmark icon */
  SUCCESS: "\u2713",
  /** Error toast X mark icon */
  ERROR: "\u2715",
  /** Warning toast warning sign icon */
  WARNING: "\u26A0",
  /** Info toast info circle icon */
  INFO: "\u2139",
} as const;

/**
 * Toast CSS Style Class Strings
 * Centralized source of truth for toast notification Tailwind style strings.
 * Flexy says: No hardcoded "bg-accent-emerald/10" Tailwind strings in toast config!
 * Usage: import { TOAST_STYLES } from "@blueprint/shared";
 *        className: TOAST_STYLES.SUCCESS
 */
export const TOAST_STYLES = {
  /** Success toast styling — green/emerald theme */
  SUCCESS: "bg-accent-emerald/10 border-accent-emerald/30 text-accent-emerald",
  /** Error toast styling — pink/red theme */
  ERROR: "bg-accent-pink/10 border-accent-pink/30 text-accent-pink",
  /** Warning toast styling — yellow/amber theme */
  WARNING: "bg-yellow-500/10 border-yellow-500/30 text-yellow-400",
  /** Info toast styling — blue/primary theme */
  INFO: "bg-primary-500/10 border-primary-500/30 text-primary-300",
} as const;

/**
 * Toast Display Duration Defaults (milliseconds)
 * Centralized source of truth for toast notification auto-dismiss durations.
 * Flexy says: No hardcoded 3000/2000 magic numbers in toast config!
 * Usage: import { TOAST_DEFAULTS } from "@blueprint/shared";
 *        duration: TOAST_DEFAULTS.DEFAULT_DURATION_MS
 */
export const TOAST_DEFAULTS = {
  /** Default toast display duration (3s) */
  DEFAULT_DURATION_MS: 3000,
  /** Success toast display duration (2s) */
  SUCCESS_DURATION_MS: 2000,
  /** Auto-save notification duration (2s) */
  AUTO_SAVE_DURATION_MS: 2000,
  /** Delay between stacked toast entrance animations (60ms) */
  STAGGER_MS: 60,
  /** Coarse countdown tick (ms) under prefers-reduced-motion — restores the
   *  "time remaining" cue the frozen rAF ring removed, without continuous motion */
  REDUCED_MOTION_PROGRESS_STEP_MS: 500,
} as const;

/**
 * Textarea Dimension Defaults (pixels)
 * Centralized source of truth for textarea height constraints.
 * Flexy says: No hardcoded textarea pixel dimensions in components!
 * Usage: import { TEXTAREA_DEFAULTS } from "@blueprint/shared";
 *        style={{ minHeight: TEXTAREA_DEFAULTS.MIN_HEIGHT_PX }}
 */
export const TEXTAREA_DEFAULTS = {
  /** Default minimum textarea height */
  MIN_HEIGHT_PX: 80,
  /** Default maximum textarea height */
  MAX_HEIGHT_PX: 300,
  /** Extra padding offset for auto-resize calculation */
  EXTRA_PADDING_PX: 2,
  /** Step info section minimum height */
  STEP_INFO_MIN_HEIGHT_PX: 128,
  /** Step info section maximum height */
  STEP_INFO_MAX_HEIGHT_PX: 400,
} as const;

/**
 * Tooltip Configuration Defaults
 * Centralized source of truth for tooltip display timing and sizing.
 * Flexy says: No hardcoded tooltip delay/size magic numbers in components!
 * Usage: import { TOOLTIP_DEFAULTS } from "@blueprint/shared";
 *        delay: TOOLTIP_DEFAULTS.SHOW_DELAY_MS
 */
export const TOOLTIP_DEFAULTS = {
  /** Delay before tooltip shows (400ms) */
  SHOW_DELAY_MS: 400,
  /** Delay before tooltip hides (100ms) */
  HIDE_DELAY_MS: 100,
  /** Maximum tooltip width in pixels */
  MAX_WIDTH_PX: 320,
  /** Delay for keyboard shortcut tooltips (300ms) */
  KEYBOARD_SHORTCUT_DELAY_MS: 300,
  /** Delay for info tooltips (200ms) */
  INFO_DELAY_MS: 200,
  /** Maximum info tooltip width in pixels */
  INFO_MAX_WIDTH_PX: 280,
  /** Estimated tooltip height for position calculation */
  ESTIMATED_HEIGHT_PX: 60,
  /** Viewport edge padding for tooltip positioning */
  VIEWPORT_PADDING_PX: 16,
  /** Auto-hide delay for touch tooltips (3s) */
  TOUCH_AUTO_HIDE_DELAY_MS: 3000,
} as const;

/**
 * UI Layout Defaults
 * Centralized source of truth for common UI layout and spacing values.
 * Flexy says: No hardcoded tooltip delay or scroll offset magic numbers!
 * Usage: import { UI_DEFAULTS } from "@blueprint/shared";
 *        TOOLTIP_DELAY: UI_DEFAULTS.TOOLTIP_DELAY_MS
 */
export const UI_DEFAULTS = {
  /** General tooltip hover delay (500ms) */
  TOOLTIP_DELAY_MS: 500,
  /** Scroll offset for anchor/section navigation (100px) */
  SCROLL_OFFSET_PX: 100,
  /** Scroll threshold to show scroll-to-top button (600px) */
  SCROLL_TO_TOP_THRESHOLD_PX: 600,
} as const;

/**
 * Empty State Component Layout Dimensions (pixels)
 * Centralized source of truth for empty state glow background dimensions.
 * Flexy says: No hardcoded 200/160px glow dimensions in empty state components!
 * Usage: import { EMPTY_STATE_LAYOUT } from "@blueprint/shared";
 *        width: EMPTY_STATE_LAYOUT.EDITOR_GLOW.WIDTH_PX
 */
export const EMPTY_STATE_LAYOUT = {
  /** Editor empty state glow circle dimensions */
  EDITOR_GLOW: {
    /** Glow circle width in pixels */
    WIDTH_PX: 200,
    /** Glow circle height in pixels */
    HEIGHT_PX: 200,
    /** CSS margin-left offset to horizontally center the glow */
    MARGIN_LEFT_PX: -100,
    /** CSS margin-top offset to vertically position the glow */
    MARGIN_TOP_PX: -50,
  } as const,
  /** Preview empty state glow circle dimensions */
  PREVIEW_GLOW: {
    /** Glow circle width in pixels */
    WIDTH_PX: 160,
    /** Glow circle height in pixels */
    HEIGHT_PX: 160,
    /** CSS margin-left offset to horizontally center the glow */
    MARGIN_LEFT_PX: -80,
    /** CSS margin-top offset to vertically position the glow */
    MARGIN_TOP_PX: -40,
  } as const,
} as const;

/**
 * Injected Style Element ID Strings
 * Centralized source of truth for style element IDs injected by components.
 * Flexy says: No hardcoded "offline-banner-animations" or "stack-card-attention-anim" IDs!
 * Usage: import { STYLE_ID_STRINGS } from "@blueprint/shared";
 *        style.id = STYLE_ID_STRINGS.OFFLINE_BANNER
 */
export const STYLE_ID_STRINGS = {
  /** Style element ID for OfflineBanner pulse ring animations */
  OFFLINE_BANNER: "offline-banner-animations" as const,
  /** Style element ID for StepStack card attention animation */
  STACK_CARD_ATTENTION: "stack-card-attention-anim" as const,
} as const;

/**
 * UI Animation Timing Defaults (seconds)
 * Centralized source of truth for simple animation duration values
 * that don't fit the theme ANIMATION_TIMING structure.
 * Flexy says: No hardcoded rotation duration values in spinner components!
 * Usage: import { UI_ANIMATION_DEFAULTS } from "@blueprint/shared";
 *        duration: UI_ANIMATION_DEFAULTS.SPINNER_ROTATION_S
 */
export const UI_ANIMATION_DEFAULTS = {
  /** Duration in seconds for one full spinner rotation */
  SPINNER_ROTATION_S: 1,
} as const;

/**
 * Log Level Identifiers
 * Centralized source of truth for log level strings used in console output filtering.
 * Flexy says: No hardcoded "debug" | "info" | "warn" | "error" union type in logger.ts!
 * Usage: import { LOG_LEVELS } from "@blueprint/shared";
 *        type LogLevel = (typeof LOG_LEVELS)[keyof typeof LOG_LEVELS];
 *        level === LOG_LEVELS.WARN
 */
export const LOG_LEVELS = {
  /** Debug log level — verbose development-only information */
  DEBUG: "debug",
  /** Info log level — general operational information */
  INFO: "info",
  /** Warning log level — potential issues that are not errors */
  WARN: "warn",
  /** Error log level — errors that need attention */
  ERROR: "error",
} as const;

/**
 * Log Timestamp Slice Indices
 * Start/end indices for extracting time portion from ISO 8601 timestamp strings.
 * `new Date().toISOString()` produces "2026-07-10T12:34:56.789Z"
 * Slice(11, 23) extracts "12:34:56.789" (the HH:MM:SS.mmm portion).
 * Flexy says: No hardcoded "11" and "23" magic indices in logger!
 * Usage: import { LOG_TIMESTAMP_SLICE } from "@blueprint/shared";
 */
export const LOG_TIMESTAMP_SLICE = {
  /** Start index for time portion in ISO string (after "2026-07-10T") */
  START: 11,
  /** End index for time portion in ISO string (before "Z") */
  END: 23,
} as const;

/**
 * Context Hook Error Messages
 * Centralized source of truth for React context hook "must be used within"
 * error messages. Eliminates hardcoded error strings in context provider files.
 * Flexy says: No hardcoded "must be used within" strings in context providers!
 * Usage: import { CONTEXT_HOOK_ERRORS } from "@blueprint/shared";
 *        throw new Error(CONTEXT_HOOK_ERRORS.EXPORT_CONTEXT)
 */
export const CONTEXT_HOOK_ERRORS = {
  /** Error thrown when useExportContext is called outside ExportProvider */
  EXPORT_CONTEXT: "useExportContext must be used within an ExportProvider",
  /** Error thrown when useReducedMotionContext is called outside ReducedMotionProvider */
  REDUCED_MOTION_CONTEXT: "useReducedMotionContext must be used within a ReducedMotionProvider",
} as const;

/**
 * Keyboard Event Key Constants
 * Centralized source of truth for DOM KeyboardEvent.key values used in
 * keyboard navigation and shortcut handling. These are the standardized
 * string values returned by `event.key` per the UI Events spec.
 * Flexy says: No hardcoded "Enter" / "Escape" / "ArrowLeft" strings in components!
 * Usage: import { KEYBOARD_EVENT_KEYS } from "@blueprint/shared";
 *        if (e.key === KEYBOARD_EVENT_KEYS.ENTER) { ... }
 */
export const KEYBOARD_EVENT_KEYS = {
  /** Enter/Return key */
  ENTER: "Enter" as const,
  /** Escape key */
  ESCAPE: "Escape" as const,
  /** Spacebar */
  SPACE: " " as const,
  /** Left arrow key */
  ARROW_LEFT: "ArrowLeft" as const,
  /** Right arrow key */
  ARROW_RIGHT: "ArrowRight" as const,
  /** Up arrow key */
  ARROW_UP: "ArrowUp" as const,
  /** Down arrow key */
  ARROW_DOWN: "ArrowDown" as const,
  /** Home key */
  HOME: "Home" as const,
  /** End key */
  END: "End" as const,
  /** Question mark / forward slash key (unshifted) */
  QUESTION_MARK: "?" as const,
  /** F key (for search/find shortcuts) */
  F: "f" as const,
  /** N key (for new project shortcut) */
  N: "n" as const,
  /** E key (for toggle editor shortcut) */
  E: "e" as const,
  /** S key (for save-now shortcut) */
  S: "s" as const,
  /** Tab key (for focus trap and keyboard navigation) */
  TAB: "Tab" as const,
} as const;

/**
 * DOM Event Names
 * Centralized source of truth for standard DOM event type strings passed to
 * `addEventListener` / `removeEventListener` / `dispatchEvent`.
 * Most call sites register a listener and later remove it with the same event
 * string — a bare-literal typo on either side silently leaks the listener or
 * fails to detach it. Pairs must reference the same constant.
 * Flexy says: No hardcoded "keydown" / "scroll" / ... event strings in components!
 * Usage: import { DOM_EVENTS } from "@blueprint/shared/config";
 *        window.addEventListener(DOM_EVENTS.KEYDOWN, handleKeyDown);
 *        return () => window.removeEventListener(DOM_EVENTS.KEYDOWN, handleKeyDown);
 */
export const DOM_EVENTS = {
  /** Key press event — keyboard shortcuts, focus traps, escape handlers */
  KEYDOWN: "keydown" as const,
  /** Scroll event — scroll progress, lazy headers, auto-scroll containers */
  SCROLL: "scroll" as const,
  /** Change event — MediaQueryList matches listener */
  CHANGE: "change" as const,
  /** Resize event — viewport/window resize handlers */
  RESIZE: "resize" as const,
  /** Input event — textarea auto-resize handlers */
  INPUT: "input" as const,
  /** Before-unload event — unsaved-changes navigation guard */
  BEFORE_UNLOAD: "beforeunload" as const,
  /** Online event — network connectivity restored */
  ONLINE: "online" as const,
  /** Offline event — network connectivity lost */
  OFFLINE: "offline" as const,
  /** Mouse-down event — outside-click dismissal handlers */
  MOUSE_DOWN: "mousedown" as const,
  /** Storage event — cross-tab localStorage synchronization */
  STORAGE: "storage" as const,
  /** Unhandled promise rejection event — global error boundary */
  UNHANDLED_REJECTION: "unhandledrejection" as const,
  /** Error event — global runtime error boundary */
  ERROR: "error" as const,
  /** Animation-end event — skeleton removal after exit animation */
  ANIMATION_END: "animationend" as const,
  /** Hash-change event — URL fragment deep-link resolution (#section) */
  HASH_CHANGE: "hashchange" as const,
  /** Visibility-change event — pause decorative loops while the tab is hidden (#3622) */
  VISIBILITY_CHANGE: "visibilitychange" as const,
} as const;

/**
 * Media Query Strings
 * Centralized source of truth for `window.matchMedia(...)` query strings.
 *
 * Pairing contract: every `matchMedia(MEDIA_QUERIES.X)` subscription site and
 * its `.matches` snapshot read MUST reference the same constant entry — a typo
 * or rename on either side silently returns `matches === false` (the feature
 * never matches, but nothing throws). The query string must stay byte-identical
 * to the CSS `@media` feature name/value in `index.css` so JS and CSS always
 * observe the same user preference.
 * Flexy says: No bare "prefers-reduced-motion: reduce" / "prefers-contrast: more"
 * strings in runtime source!
 * Usage: import { MEDIA_QUERIES } from "@blueprint/shared/config";
 *        const mq = window.matchMedia(MEDIA_QUERIES.PREFERS_REDUCED_MOTION);
 */
export const MEDIA_QUERIES = {
  /** User prefers reduced motion — animation/scroll gating across the app */
  PREFERS_REDUCED_MOTION: "(prefers-reduced-motion: reduce)" as const,
  /** User prefers more contrast — high-contrast accessibility preference */
  PREFERS_CONTRAST_MORE: "(prefers-contrast: more)" as const,
  /** Device cannot hover (touch-first) — hover-only affordances must stay
   *  permanently visible so touch users can reach them (WCAG 2.5.1 /
   *  2.1.1: a control that only appears on :hover has no touch path). */
  HOVER_NONE: "(hover: none)" as const,
} as const;

/**
 * ARIA Keyboard Shortcuts
 * Centralized source of truth for `aria-keyshortcuts` attribute values.
 * Derived from KEYBOARD_EVENT_KEYS so the WAI-ARIA key names always stay
 * in sync with the event.key constants — single source of truth.
 * Flexy says: No hardcoded "ArrowLeft ArrowRight Home End" strings in components!
 * Usage: import { ARIA_KEYSHORTCUTS } from "@blueprint/shared";
 *        <div role="tablist" aria-keyshortcuts={ARIA_KEYSHORTCUTS.EDITOR_TABS}>
 */
export const ARIA_KEYSHORTCUTS = {
  /** Editor document tablist — ArrowLeft/ArrowRight cycle tabs, Home/End jump to first/last */
  EDITOR_TABS:
    `${KEYBOARD_EVENT_KEYS.ARROW_LEFT} ${KEYBOARD_EVENT_KEYS.ARROW_RIGHT} ${KEYBOARD_EVENT_KEYS.HOME} ${KEYBOARD_EVENT_KEYS.END}` as const,
  /**
   * Toast container "Dismiss all" button — Shift+Escape clears every visible
   * toast at once. WAI-ARIA requires the full key name ("Escape"), not the
   * abbreviated display label ("Shift+Esc") that SHORTCUT_LABELS.TOAST_DISMISS_ALL
   * renders inside the visual <kbd> hint, so voice-control users can discover
   * the shortcut by asking for "Shift+Escape" by name.
   */
  TOAST_DISMISS_ALL: `Shift+${KEYBOARD_EVENT_KEYS.ESCAPE}` as const,
} as const;

/**
 * Keyboard Display Symbols
 * Centralized source of truth for keyboard display symbols (Unicode characters)
 * used in keyboard shortcut hint labels, kbd elements, and navigation indicators.
 * These are DISPLAY symbols (what users see), not event.key values.
 * Flexy says: No hardcoded "↵" / "→" / "←" Unicode symbols in components!
 * Usage: import { DISPLAY_SYMBOLS } from "@blueprint/shared";
 *        <kbd>{DISPLAY_SYMBOLS.ENTER_KEY}</kbd>
 */
export const DISPLAY_SYMBOLS = {
  /** Enter/Return key display symbol — line feed arrow with hooked shaft */
  ENTER_KEY: "\u21B5" as const,
  /** Right-pointing arrow — navigation forward, next step indicator */
  ARROW_RIGHT: "\u2192" as const,
  /** Left-pointing arrow — navigation backward, previous step indicator */
  ARROW_LEFT: "\u2190" as const,
  /** Question mark — keyboard shortcut modal toggle key */
  QUESTION_MARK: "?" as const,
  /** Middot — visual separator between elements (e.g. elapsed time label) */
  MIDDOT: "\u00B7" as const,
  /** Em dash — used in awaiting indicators and visual separators */
  EM_DASH: "\u2014" as const,
} as const;

/**
 * Scroll Behavior Values
 * Centralized source of truth for ScrollBehavior string values used in
 * scrollTo/scrollIntoView calls. Ensures smooth-scroll behavior is consistent
 * and respects accessibility preferences for reduced motion.
 * Flexy says: No hardcoded "smooth" / "auto" / "instant" in scroll utilities!
 * Usage: import { SCROLL_BEHAVIOR } from "@blueprint/shared";
 *        element.scrollTo({ top: 0, behavior: SCROLL_BEHAVIOR.SMOOTH })
 */
export const SCROLL_BEHAVIOR = {
  /** Smooth scrolling animation — default for non-reduced-motion users */
  SMOOTH: "smooth" as const,
  /** Instant jump without animation — used for reduced-motion or SSR fallback */
  AUTO: "auto" as const,
  /** Jump immediately without animation — explicit instant behavior for reduced motion */
  INSTANT: "instant" as const,
} as const;

/**
 * Scroll Into View Block Values
 * Centralized source of truth for ScrollLogicalPosition string values used
 * in scrollIntoView({ block }) calls.
 * Flexy says: No hardcoded "nearest" / "center" / "start" / "end" in scroll utilities!
 * Usage: import { SCROLL_INTO_VIEW_BLOCK } from "@blueprint/shared";
 *        element.scrollIntoView({ behavior: ..., block: SCROLL_INTO_VIEW_BLOCK.NEAREST })
 */
export const SCROLL_INTO_VIEW_BLOCK = {
  /** Scrolls the element to the nearest edge of the viewport */
  NEAREST: "nearest" as const,
  /** Scrolls the element to the center of the viewport */
  CENTER: "center" as const,
  /** Scrolls the element to the start/top of the viewport */
  START: "start" as const,
  /** Scrolls the element to the end/bottom of the viewport */
  END: "end" as const,
} as const;

/**
 * Direction Values
 * Centralized source of truth for common direction indicator strings used
 * in scroll direction, navigation direction, and animation direction props.
 * Flexy says: No hardcoded "top" / "bottom" / "left" / "right" direction strings!
 * Usage: import { DIRECTION } from "@blueprint/shared";
 *        direction={DIRECTION.TOP}
 */
export const DIRECTION = {
  /** Top/up direction */
  TOP: "top" as const,
  /** Bottom/down direction */
  BOTTOM: "bottom" as const,
  /** Left direction */
  LEFT: "left" as const,
  /** Right direction */
  RIGHT: "right" as const,
} as const;

/**
 * CSS Value Strings
 * Centralized source of truth for commonly-used CSS property value strings
 * used in JavaScript style manipulations. Eliminates hardcoded CSS value
 * strings like "auto" in component logic.
 * Flexy says: No hardcoded CSS value strings like "auto" / "none" / "hidden"
 * in component logic!
 * Pairing contract: every `style.transition` / `style.animation` /
 * `style.boxShadow` / `style.pointerEvents` / `style.overflow` /
 * `style.willChange` / motion `width` write-or-compare site must read the
 * same family member — a typo on either side silently changes rendered
 * behavior with no type error (e.g. reduced-motion `transition: none` that
 * becomes `"onoe"` still parses as an invalid value and the transition
 * stays active).
 * Usage: import { CSS_VALUES } from "@blueprint/shared";
 *        textarea.style.height = CSS_VALUES.AUTO
 *        style={{ transition: shouldReduceMotion ? CSS_VALUES.NONE : … }}
 *        document.body.style.overflow = CSS_VALUES.HIDDEN
 */
export const CSS_VALUES = {
  /** CSS auto value — used for height, width, margin, will-change, etc. */
  AUTO: "auto" as const,
  /** CSS none value — used for transitions, animations, box-shadow, pointer-events, etc. */
  NONE: "none" as const,
  /** CSS hidden value — used for overflow locking (scroll-lock body style) */
  HIDDEN: "hidden" as const,
} as const;

/**
 * Keyboard Modifier Keys
 * Centralized source of truth for keyboard modifier key identifiers used in
 * keyboard shortcut handling and accessibility (aria-keyshortcuts).
 * Flexy says: No hardcoded "cmd" / "ctrl" / "alt" / "none" strings in components!
 * Usage: import { MODIFIER_KEYS } from "@blueprint/shared";
 *        getAriaShortcutKey(key, MODIFIER_KEYS.CMD)
 *        modifier={MODIFIER_KEYS.CMD}
 */
export const MODIFIER_KEYS = {
  /** Command/Meta modifier — auto-detects ⌘ (Mac) or Ctrl (others) */
  CMD: "cmd" as const,
  /** Control modifier — always Control key */
  CTRL: "ctrl" as const,
  /** Alt modifier — always Alt key */
  ALT: "alt" as const,
  /** No modifier — raw key press without modifiers */
  NONE: "none" as const,
} as const;

/**
 * Copy State Values
 * Centralized state tracking values for copy-to-clipboard interactions.
 * Flexy says: No hardcoded "copied"/"idle" strings in copy button components!
 * Usage: import { COPY_STATE_VALUES } from "@blueprint/shared";
 *        data-state={isCopied ? COPY_STATE_VALUES.COPIED : COPY_STATE_VALUES.IDLE}
 */
export const COPY_STATE_VALUES = {
  /** Copied state identifier */
  COPIED: "copied" as const,
  /** Idle / ready to copy state identifier */
  IDLE: "idle" as const,
  /** Clipboard write failed (both API and fallback) state identifier */
  FAILED: "failed" as const,
} as const;

/**
 * Validation State Values
 * Centralized state tracking values for field validation indicators.
 * Flexy says: No hardcoded "valid"/"invalid" strings in validation checkmark components!
 * Usage: import { VALIDATION_STATE_VALUES } from "@blueprint/shared";
 *        data-state={isValid ? VALIDATION_STATE_VALUES.VALID : VALIDATION_STATE_VALUES.INVALID}
 */
export const VALIDATION_STATE_VALUES = {
  /** Valid state identifier */
  VALID: "valid" as const,
  /** Invalid state identifier */
  INVALID: "invalid" as const,
} as const;

/**
 * Banner Display State Values
 * Centralized state tracking values for banner indicators (e.g. OfflineBanner).
 * Flexy says: No hardcoded "visible"/"hidden"/"online"/"offline" strings in banner components!
 * Usage: import { BANNER_STATE_VALUES } from "@blueprint/shared";
 *        data-state={isVisible ? BANNER_STATE_VALUES.VISIBLE : BANNER_STATE_VALUES.HIDDEN}
 */
export const BANNER_STATE_VALUES = {
  /** Visible state identifier */
  VISIBLE: "visible" as const,
  /** Hidden state identifier */
  HIDDEN: "hidden" as const,
  /** Online network state identifier */
  ONLINE: "online" as const,
  /** Offline network state identifier */
  OFFLINE: "offline" as const,
} as const;

/**
 * Tooltip Display State Values
 * Centralized state tracking values for tooltip open/close visibility
 * (e.g. SmartTooltip trigger container + floating panel).
 * Pairing contract: every write of a tooltip `data-state` attribute and every
 * read (CSS selector / test assertion) must use the same constant on both
 * sides — a typo or rename on either side silently breaks styling/tests.
 * Deliberately distinct from BANNER_STATE_VALUES (banner-scoped online/offline
 * family); tooltip open/close is a separate domain even though the
 * "visible"/"hidden" string values coincide.
 * Flexy says: No hardcoded "visible"/"hidden" strings in tooltip components!
 * Usage: import { TOOLTIP_STATE_VALUES } from "@blueprint/shared";
 *        data-state={isVisible ? TOOLTIP_STATE_VALUES.VISIBLE : TOOLTIP_STATE_VALUES.HIDDEN}
 */
export const TOOLTIP_STATE_VALUES = {
  /** Tooltip open / visible state identifier */
  VISIBLE: "visible" as const,
  /** Tooltip closed / hidden state identifier */
  HIDDEN: "hidden" as const,
} as const;

/**
 * Typing Indicator State Values
 * Centralized state tracking values for typing / generating indicator states.
 * Flexy says: No hardcoded "typing"/"idle" strings in TypeIndicator components!
 * Usage: import { TYPING_STATE_VALUES } from "@blueprint/shared";
 *        data-state={isTyping ? TYPING_STATE_VALUES.TYPING : TYPING_STATE_VALUES.IDLE}
 */
export const TYPING_STATE_VALUES = {
  /** Typing / active generation state identifier */
  TYPING: "typing" as const,
  /** Idle state identifier */
  IDLE: "idle" as const,
} as const;

/**
 * Starter Template Selection State Values
 * Centralized state tracking values for starter template cards (TemplateGrid).
 * Flexy says: No hardcoded "selected"/"idle" strings in TemplateGrid!
 * Usage: import { TEMPLATE_STATE_VALUES } from "@blueprint/shared";
 *        data-state={isSelected ? TEMPLATE_STATE_VALUES.SELECTED : TEMPLATE_STATE_VALUES.IDLE}
 */
export const TEMPLATE_STATE_VALUES = {
  /** Selected template state identifier */
  SELECTED: "selected" as const,
  /** Idle/unselected template state identifier */
  IDLE: "idle" as const,
} as const;

/**
 * Save State Display Values
 * Centralized state tracking values for save status indicators (e.g. LastSavedIndicator).
 * Flexy says: No hardcoded "saved"/"unsaved" strings in LastSavedIndicator!
 * Usage: import { SAVE_STATE_VALUES } from "@blueprint/shared";
 *        data-state={hasChanges ? SAVE_STATE_VALUES.UNSAVED : SAVE_STATE_VALUES.SAVED}
 */
export const SAVE_STATE_VALUES = {
  /** Saved state identifier */
  SAVED: "saved" as const,
  /** Unsaved state identifier */
  UNSAVED: "unsaved" as const,
} as const;

/**
 * Progress Display State Values
 * Centralized state tracking values for progress indicators (e.g. CircularProgress).
 * Flexy says: No hardcoded "complete"/"animating"/"idle" strings in progress components!
 * Usage: import { PROGRESS_STATE_VALUES } from "@blueprint/shared";
 *        data-state={isComplete ? PROGRESS_STATE_VALUES.COMPLETE : ...}
 */
export const PROGRESS_STATE_VALUES = {
  /** Complete state identifier */
  COMPLETE: "complete" as const,
  /** Animating state identifier */
  ANIMATING: "animating" as const,
  /** Idle state identifier */
  IDLE: "idle" as const,
} as const;

/**
 * Skip Link Display State Values
 * Centralized state tracking values for skip-to-content navigation (SkipLink).
 * Flexy says: No hardcoded "focused"/"idle" strings in SkipLink!
 * Usage: import { SKIP_LINK_STATE_VALUES } from "@blueprint/shared";
 *        data-state={isFocused ? SKIP_LINK_STATE_VALUES.FOCUSED : SKIP_LINK_STATE_VALUES.IDLE}
 */
export const SKIP_LINK_STATE_VALUES = {
  /** Focused state identifier */
  FOCUSED: "focused" as const,
  /** Idle state identifier */
  IDLE: "idle" as const,
} as const;

/**
 * Character Counter State Values
 * Centralized state tracking values for character limit indicators.
 * Flexy says: No hardcoded "at-limit"/"warning"/"valid"/"default" strings in CharacterCounter components!
 * Usage: import { CHAR_COUNTER_STATE_VALUES } from "@blueprint/shared";
 *        data-state={isAtLimit ? CHAR_COUNTER_STATE_VALUES.AT_LIMIT : ...}
 */
export const CHAR_COUNTER_STATE_VALUES = {
  /** At maximum character limit state */
  AT_LIMIT: "at-limit" as const,
  /** Near maximum character limit warning state */
  WARNING: "warning" as const,
  /** Valid input satisfied state */
  VALID: "valid" as const,
  /** Default normal input state */
  DEFAULT: "default" as const,
} as const;

/**
 * Dialog Display State Values
 * Centralized state tracking values for modal dialogs (e.g. ConfirmDialog).
 * Flexy says: No hardcoded "open"/"closed" strings in dialog components!
 * Usage: import { DIALOG_STATE_VALUES } from "@blueprint/shared";
 *        data-state={isOpen ? DIALOG_STATE_VALUES.OPEN : DIALOG_STATE_VALUES.CLOSED}
 */
export const DIALOG_STATE_VALUES = {
  /** Open modal state identifier */
  OPEN: "open" as const,
  /** Closed modal state identifier */
  CLOSED: "closed" as const,
} as const;

/**
 * Empty State Display State Values
 * Centralized state tracking values for empty state components (e.g. EditorEmptyState).
 * Flexy says: No hardcoded "empty"/"waiting" strings in empty state components!
 * Usage: import { EMPTY_STATE_VALUES } from "@blueprint/shared";
 *        data-state={EMPTY_STATE_VALUES.WAITING}
 */
export const EMPTY_STATE_VALUES = {
  /** Empty content state identifier */
  EMPTY: "empty" as const,
  /** Waiting / initial wizard state identifier */
  WAITING: "waiting" as const,
} as const;

/**
 * Counter Direction Values
 * Centralized state tracking values for animated counter/number directional changes.
 * Flexy says: No hardcoded "up"/"down"/"idle" strings in AnimatedNumber components!
 * Usage: import { COUNTER_DIRECTION_VALUES } from "@blueprint/shared";
 *        data-direction={direction || COUNTER_DIRECTION_VALUES.IDLE}
 */
export const COUNTER_DIRECTION_VALUES = {
  /** Value increased direction */
  UP: "up" as const,
  /** Value decreased direction */
  DOWN: "down" as const,
  /** Idle / steady value direction */
  IDLE: "idle" as const,
} as const;

/**
 * Counter Pulse State Values
 * Centralized state tracking values for animated card counter active/idle states (AnimatedCounter).
 * Flexy says: No hardcoded "active"/"idle" strings in AnimatedCounter!
 * Usage: import { COUNTER_STATE_VALUES } from "@blueprint/shared";
 *        data-state={pulseKey > 0 ? COUNTER_STATE_VALUES.ACTIVE : COUNTER_STATE_VALUES.IDLE}
 */
export const COUNTER_STATE_VALUES = {
  /** Pulse active state identifier */
  ACTIVE: "active" as const,
  /** Counter idle state identifier */
  IDLE: "idle" as const,
} as const;

/**
 * Editor Button Display State Values
 * Centralized state tracking values for editor toggle button (ShowEditorButton).
 * Flexy says: No hardcoded "content-ready"/"idle" strings in ShowEditorButton!
 * Usage: import { EDITOR_BUTTON_STATE_VALUES } from "@blueprint/shared";
 *        data-state={hasContent ? EDITOR_BUTTON_STATE_VALUES.CONTENT_READY : EDITOR_BUTTON_STATE_VALUES.IDLE}
 */
export const EDITOR_BUTTON_STATE_VALUES = {
  /** Content ready state identifier */
  CONTENT_READY: "content-ready" as const,
  /** Idle state identifier */
  IDLE: "idle" as const,
} as const;

/**
 * SVG Icon Rendering Defaults
 * Centralized source of truth for inline SVG icon attributes.
 * Flexy says: No hardcoded "0 0 24 24"/"none"/"currentColor"/"round"/strokeWidth in Icon components!
 * The intrinsic `width`/`height` presentation attributes participate in a
 * two-way silent-failure pairing contract with the `viewBox` choice: the
 * browser fits the viewBox coordinate system into the width×height box, so a
 * typo'd intrinsic size (`width="46"`) or a viewBox/intrinsic-size mismatch
 * does not throw — the icon silently renders at the wrong scale (or is
 * clipped/distorted when the aspect ratios diverge) while the element still
 * looks healthy in the DOM, with zero type errors. Keep `SIZE_PX_*` in step
 * with the `VIEW_BOX_*` family (byte-pinned cross-domain in config.test.ts).
 * Usage: import { SVG_ICON_DEFAULTS } from "@blueprint/shared";
 *        <svg viewBox={SVG_ICON_DEFAULTS.VIEW_BOX} fill={SVG_ICON_DEFAULTS.FILL_NONE} ...>
 */
export const SVG_ICON_DEFAULTS = {
  /** Default viewBox for 24x24 stroke icons */
  VIEW_BOX: "0 0 24 24" as const,
  /** Small viewBox for 16x16 icons (e.g., inline copy buttons, compact UI) */
  VIEW_BOX_SMALL: "0 0 16 16" as const,
  /** Large viewBox for 48x48 celebration/status icons */
  VIEW_BOX_LARGE: "0 0 48 48" as const,
  /** Intrinsic width/height (px) for 16x16 small icons — pairs with VIEW_BOX_SMALL */
  SIZE_PX_SMALL: 16 as const,
  /** Intrinsic width/height (px) for 48x48 large celebration/status icons — pairs with VIEW_BOX_LARGE */
  SIZE_PX_LARGE: 48 as const,
  /** Default fill for stroke-only icons */
  FILL_NONE: "none" as const,
  /** Fill color inheriting surrounding text color (filled glyph variants) */
  FILL_CURRENT: "currentColor" as const,
  /** Default stroke color inheriting surrounding text color */
  STROKE_CURRENT: "currentColor" as const,
  /** Stroke color for invisible/transparent strokes (contrast fills, masks) */
  STROKE_NONE: "none" as const,
  /** Default rounded line caps */
  STROKE_LINECAP_ROUND: "round" as const,
  /** Default rounded line joins */
  STROKE_LINEJOIN_ROUND: "round" as const,
  /** Light stroke width for fine-detail icons (hairline emphasis) */
  STROKE_WIDTH_LIGHT: 1.5 as const,
  /** Default stroke width for regular icons */
  STROKE_WIDTH_DEFAULT: 2 as const,
  /** Medium stroke width for slightly emphasized icons (between default and bold) */
  STROKE_WIDTH_MEDIUM: 2.5 as const,
  /** Bold stroke width for emphasis icons */
  STROKE_WIDTH_BOLD: 3 as const,
  /** Heavy stroke width for progress rings and thick-stroke indicators */
  STROKE_WIDTH_HEAVY: 4 as const,
  /** Default icon size class */
  SIZE_DEFAULT: "w-5 h-5" as const,
  /** Small icon size class */
  SIZE_SMALL: "w-4 h-4" as const,
} as const;

/**
 * SVG Paint-Server Gradient IDs
 * Centralized source of truth for inline `<linearGradient>` element IDs used as
 * SVG paint servers. Each ID participates in a two-way silent-failure pairing
 * contract: the write side is the `<linearGradient id={…}>` definition, while
 * the read side flows through a `url(#…)` paint reference on a consuming
 * `<path>`/`<circle>` element. A typo on either side does not throw — SVG
 * resolves the unmatched fragment to nothing, so the shape renders with no
 * fill/stroke (visually transparent) while the component still looks healthy
 * in the DOM. Compose the read side as `` `url(#${SVG_GRADIENT_IDS.X})` `` so
 * both legs stay byte-identical by construction (Iteration 220 affix pattern).
 *
 * Flexy says: No bare gradient ID string literals in SVG defs or url(#) paint
 * references where a constant family exists!
 * Usage: import { SVG_GRADIENT_IDS } from "@blueprint/shared";
 *        <linearGradient id={SVG_GRADIENT_IDS.GEN_LIGHTNING} …>
 *        <path fill={`url(#${SVG_GRADIENT_IDS.GEN_LIGHTNING})`} …>
 */
export const SVG_GRADIENT_IDS = {
  /** Generation-step lightning bolt gradient (StepGenerating defs × path fill) */
  GEN_LIGHTNING: "gen-lightning-grad" as const,
  /** Editor-toolbar export spinner arc gradient (EditorToolbar defs × circle stroke) */
  TOOLBAR_EXPORT_SPINNER: "toolbar-export-spinner-grad" as const,
} as const;

/**
 * SVG Gradient Axis Coordinates
 * Centralized source of truth for `<linearGradient>` x1/y1/x2/y2 axis endpoint
 * coordinate strings. These are SVG *number* content attributes: a typo'd value
 * (e.g. `"O"` letter-O, `"1."`) is parsed as invalid, the browser falls back to
 * the SVG-spec default bbox coordinates, and the gradient direction silently
 * changes (or collapses) while the element still renders. The diagonal
 * MIN→MAX pair is the default objectBoundingBox direction both app gradients
 * use.
 *
 * Flexy says: No bare "0"/"1" axis coordinate string literals on linearGradient!
 * Usage: import { SVG_GRADIENT_AXES } from "@blueprint/shared";
 *        <linearGradient x1={SVG_GRADIENT_AXES.MIN} y1={SVG_GRADIENT_AXES.MIN}
 *                        x2={SVG_GRADIENT_AXES.MAX} y2={SVG_GRADIENT_AXES.MAX} …>
 */
export const SVG_GRADIENT_AXES = {
  /** Axis start coordinate (objectBoundingBox min edge) */
  MIN: "0" as const,
  /** Axis end coordinate (objectBoundingBox max edge) */
  MAX: "1" as const,
} as const;

/**
 * SVG Gradient Stop Offsets
 * Centralized source of truth for `<stop offset={…}>` percentage strings on
 * inline gradients. These are SVG *percentage* content attributes: a typo'd
 * value (e.g. `"5O%"` letter-O, `"5%"` dropped zero) is parsed as invalid, the
 * stop snaps to the SVG-spec default offset, and the color banding silently
 * shifts while the gradient still renders — with zero type errors. Multi-stop
 * gradients (the three-stop lightning pair) drift band-by-band against their
 * single-source sibling when one offset is bare and another is constant.
 *
 * Flexy says: No bare "0%"/"50%"/"100%" stop offset literals on SVG stops!
 * Usage: import { SVG_GRADIENT_STOP_OFFSETS } from "@blueprint/shared";
 *        <stop offset={SVG_GRADIENT_STOP_OFFSETS.HALF} stopColor={…} />
 */
export const SVG_GRADIENT_STOP_OFFSETS = {
  /** First stop at the axis start */
  ZERO: "0%" as const,
  /** Middle stop (three-stop gradients only) */
  HALF: "50%" as const,
  /** Last stop at the axis end */
  FULL: "100%" as const,
} as const;

/**
 * Icon Path Data
 * Centralized source of truth for inline SVG path `d` attributes.
 * Flexy says: No hardcoded "M9 5l7 7-7 7" chevron paths in components!
 * Usage: import { ICON_PATHS } from "@blueprint/shared";
 *        <path d={ICON_PATHS.CHEVRON_RIGHT} ... />
 */
export const ICON_PATHS = {
  /** Right-pointing chevron (direction arrow) */
  CHEVRON_RIGHT: "M9 5l7 7-7 7" as const,
  /** Left-pointing chevron (back arrow) */
  CHEVRON_LEFT: "M15 19l-7-7 7-7" as const,
  /** Downward-pointing chevron */
  CHEVRON_DOWN: "M19 14l-7 7m0 0l-7-7m7 7V3" as const,
  /** Upward-pointing chevron */
  CHEVRON_UP: "M5 10l7-7m0 0l7 7m-7-7v18" as const,
  /** Checkmark (success/complete indicator) */
  CHECKMARK: "M5 13l4 4L19 7" as const,
  /** Large checkmark for 48×48 celebration/status rings (generation success) */
  CHECKMARK_LARGE: "M14 24L21 31L34 17" as const,
  /** Edit/pencil icon */
  EDIT: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" as const,
  /** Refresh/retry circular arrows */
  REFRESH:
    "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" as const,
  /** Warning/alert triangle with exclamation */
  WARNING:
    "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" as const,
  /** Trash/delete icon */
  TRASH:
    "M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" as const,
  /** Close/X icon */
  CLOSE: "M6 18L18 6M6 6l12 12" as const,
  /** Eye/view icon */
  EYE: "M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" as const,
  /** User/person icon */
  USER: "M15 12a3 3 0 11-6 0 3 3 0 016 0z" as const,
  /** Lightning bolt/energy icon */
  ZAP: "M13 10V3L4 14h7v7l9-11h-7z" as const,
  /** Search/magnifying glass icon */
  SEARCH: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" as const,
  /** Copy/duplicate icon */
  COPY: "M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" as const,
  /** Square-copy icon frame path (composed with the 13×13 rounded rect glyph) */
  COPY_SQUARE: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" as const,
  /** External link icon */
  EXTERNAL_LINK:
    "M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" as const,
  /** Help/question mark circle icon */
  HELP: "M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" as const,
  /** App brand logo layered diamond stack path */
  BRAND_LOGO: "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" as const,
  /** GitHub brand octocat logo path */
  GITHUB:
    "M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" as const,
  /** Right-pointing arrow (skip-link directional cue, 24×24) */
  ARROW_RIGHT: "M13 7l5 5m0 0l-5 5m5-5H6" as const,
  /** External-link chain icon (heading anchor permalink, 24×24) */
  LINK: "M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" as const,
  /** Wi-Fi-off / offline indicator (offline banner, 24×24) */
  WIFI_OFF:
    "M18.364 5.636a9 9 0 010 12.728m-2.829-2.829a5 5 0 000-7.07m-4.243 4.243a1 1 0 010-1.414" as const,
  /** Download-to-disk icon (editor toolbar export, 24×24) */
  DOWNLOAD:
    "M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" as const,
  /** Five-point star (celebration particle burst, 24×24) */
  STAR: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" as const,
  /** Close/X glyph scaled for the 48×48 large viewBox (generation error dismiss) */
  CLOSE_LARGE: "M16 16L32 32M32 16L16 32" as const,
  /** Lightning bolt (generation loading indicator, 24×24 — pairs with ICONS.lightning.path) */
  LIGHTNING: "M13 2L4 14h7l-1 8 9-12h-7l1-8z" as const,
  /** Checkmark scaled for the 16×16 small viewBox (animated copy-button success) */
  CHECKMARK_SMALL: "M3 8L6.5 11.5L13 5" as const,
} as const;

/**
 * SVG Rect Shape Geometry
 * Centralized rect geometry for inline SVG glyphs, designed for JSX spread.
 * Flexy says: No hardcoded rect x/y/width/height/rx literals in components!
 * Usage: import { ICON_RECTS } from "@blueprint/shared";
 *        <rect {...ICON_RECTS.COPY_BODY} />
 */
export const ICON_RECTS = {
  /** Rounded square body of the square-copy glyph (pairs with ICON_PATHS.COPY_SQUARE) */
  COPY_BODY: { x: 9, y: 9, width: 13, height: 13, rx: 2, ry: 2 } as const,
  /** Left bar of the pause-badge glyph */
  PAUSE_LEFT: { x: 6, y: 4, width: 4, height: 16, rx: 1 } as const,
  /** Right bar of the pause-badge glyph */
  PAUSE_RIGHT: { x: 14, y: 4, width: 4, height: 16, rx: 1 } as const,
} as const;

/**
 * Color-Mix Opacity Percentages
 * Centralized source of truth for CSS color-mix() opacity percentages used in
 * box-shadow, gradient, and background styling.
 * Flexy says: No hardcoded "25%" or "12%" in color-mix strings!
 * Usage: import { COLOR_MIX_OPACITY } from "@blueprint/shared";
 *        boxShadow: `inset 0 0 40px 0 color-mix(in srgb, ${color} ${COLOR_MIX_OPACITY.GLOW}, transparent)`
 */
export const COLOR_MIX_OPACITY = {
  /** Subtle glow opacity (10%) */
  SUBTLE: "10%" as const,
  /** Medium glow opacity (12%) */
  MEDIUM: "12%" as const,
  /** Standard glow opacity (18%) */
  GLOW: "18%" as const,
  /** Strong highlight opacity (25%) */
  HIGHLIGHT: "25%" as const,
  /** Prominent accent opacity (30%) */
  PROMINENT: "30%" as const,
} as const;

/**
 * Review Step Display State Values
 * Centralized state tracking values for the wizard review step (StepReview).
 * Flexy says: No hardcoded "generating"/"idle" strings in StepReview!
 * Usage: import { REVIEW_STATE_VALUES } from "@blueprint/shared";
 *        data-state={isGenerating ? REVIEW_STATE_VALUES.GENERATING : REVIEW_STATE_VALUES.IDLE}
 */
export const REVIEW_STATE_VALUES = {
  /** Generation in progress state identifier */
  GENERATING: "generating" as const,
  /** Idle / ready to review state identifier */
  IDLE: "idle" as const,
} as const;

/**
 * Celebration Display State Values
 * Centralized state tracking values for completion celebration animations (GenerationCelebration).
 * Flexy says: No hardcoded "active"/"idle" strings in GenerationCelebration!
 * Usage: import { CELEBRATION_STATE_VALUES } from "@blueprint/shared";
 *        data-state={isComplete ? CELEBRATION_STATE_VALUES.ACTIVE : CELEBRATION_STATE_VALUES.IDLE}
 */
export const CELEBRATION_STATE_VALUES = {
  /** Celebration animation active state identifier */
  ACTIVE: "active" as const,
  /** Celebration animation idle state identifier */
  IDLE: "idle" as const,
} as const;

/**
 * Glow Display State Values
 * Centralized state tracking values for saved indicator green glow pulse state (LastSavedIndicator).
 * Flexy says: No hardcoded "active"/"idle" glow state strings!
 * Usage: import { GLOW_STATE_VALUES } from "@blueprint/shared";
 *        data-saved-glow={showSavedGlow ? GLOW_STATE_VALUES.ACTIVE : GLOW_STATE_VALUES.IDLE}
 */
export const GLOW_STATE_VALUES = {
  /** Glow active state identifier */
  ACTIVE: "active" as const,
  /** Glow idle state identifier */
  IDLE: "idle" as const,
} as const;

/**
 * Step Indicator Display State Values
 * Centralized state tracking values for wizard navigation indicators (StepIndicator).
 * Flexy says: No hardcoded "active"/"completed"/"locked"/"available" strings in StepIndicator!
 * Usage: import { STEP_INDICATOR_STATE_VALUES } from "@blueprint/shared";
 *        data-state={isActive ? STEP_INDICATOR_STATE_VALUES.ACTIVE : ...}
 */
export const STEP_INDICATOR_STATE_VALUES = {
  /** Active step identifier */
  ACTIVE: "active" as const,
  /** Completed step identifier */
  COMPLETED: "completed" as const,
  /** Available step identifier */
  AVAILABLE: "available" as const,
  /** Locked step identifier */
  LOCKED: "locked" as const,
} as const;

/**
 * WAI-ARIA Role Literals
 * Centralized source of truth for `role="..."` attribute values across all
 * web components. Keeps ARIA usage greppable and prevents literal drift.
 * Flexy says: No hardcoded role="status"/"alert"/"dialog" strings in components!
 * Usage: import { ARIA_ROLES } from "@blueprint/shared";
 *        <div role={ARIA_ROLES.STATUS} aria-live={ARIA_LIVE_VALUES.POLITE}>
 */
export const ARIA_ROLES = {
  /** Live status announcer — polite updates for assistive tech */
  STATUS: "status" as const,
  /** Urgent alert announcer — immediately interrupts screen readers */
  ALERT: "alert" as const,
  /** Modal dialog container — traps focus, blocks background */
  DIALOG: "dialog" as const,
  /** Semantic image role for SVG/icon graphics exposed to AT */
  IMG: "img" as const,
  /** Grouped controls/elements container */
  GROUP: "group" as const,
  /** Named landmark region for page sections */
  REGION: "region" as const,
  /** Progress indicator with aria-valuenow/min/max */
  PROGRESSBAR: "progressbar" as const,
  /** Hover/focus tooltip popup */
  TOOLTIP: "tooltip" as const,
  /** Tab panel content container */
  TABPANEL: "tabpanel" as const,
  /** Tab list container */
  TABLIST: "tablist" as const,
  /** Individual tab */
  TAB: "tab" as const,
  /** Slider input role */
  SLIDER: "slider" as const,
  /** Editable search input role */
  SEARCHBOX: "searchbox" as const,
  /** Radio button group container */
  RADIOGROUP: "radiogroup" as const,
  /** Individual radio button */
  RADIO: "radio" as const,
  /** Selectable option in a listbox */
  OPTION: "option" as const,
  /** Plain list item */
  LISTITEM: "listitem" as const,
  /** List container */
  LIST: "list" as const,
  /** Listbox container (selectable list) */
  LISTBOX: "listbox" as const,
} as const;

/**
 * ARIA Live Region Politeness Values
 * Centralized source of truth for `aria-live` attribute values.
 * Flexy says: No hardcoded aria-live="polite"/"assertive" strings in components!
 * Usage: import { ARIA_LIVE_VALUES } from "@blueprint/shared";
 *        <span role={ARIA_ROLES.STATUS} aria-live={ARIA_LIVE_VALUES.POLITE}>
 */
export const ARIA_LIVE_VALUES = {
  /** Polite — waits for a pause before announcing (default for status) */
  POLITE: "polite" as const,
  /** Assertive — interrupts immediately (use for errors/alerts) */
  ASSERTIVE: "assertive" as const,
  /** Off — disables live region announcements */
  OFF: "off" as const,
} as const;

/**
 * ARIA Atomic Values
 * Centralized source of truth for `aria-atomic` attribute values.
 * Flexy says: No hardcoded aria-atomic="true"/"false" strings in components!
 * Usage: import { ARIA_ATOMIC_VALUES } from "@blueprint/shared";
 *        <p role={ARIA_ROLES.STATUS} aria-atomic={ARIA_ATOMIC_VALUES.TRUE}>
 */
export const ARIA_ATOMIC_VALUES = {
  /** Announce the entire live region as a whole */
  TRUE: "true" as const,
  /** Announce only the changed portions */
  FALSE: "false" as const,
} as const;

/**
 * ARIA Modal Values
 * Centralized source of truth for `aria-modal` attribute values.
 * Flexy says: No hardcoded aria-modal="true" strings in components!
 * Usage: import { ARIA_MODAL_VALUES } from "@blueprint/shared";
 *        <div role={ARIA_ROLES.DIALOG} aria-modal={ARIA_MODAL_VALUES.TRUE}>
 */
export const ARIA_MODAL_VALUES = {
  /** Modal dialog — background is inert to assistive tech */
  TRUE: "true" as const,
  /** Non-modal dialog — background remains accessible */
  FALSE: "false" as const,
} as const;

/**
 * ARIA Hidden Values
 * Centralized source of truth for `aria-hidden` attribute values.
 * Flexy says: No hardcoded aria-hidden="true" strings in components!
 * Usage: import { ARIA_HIDDEN_VALUES } from "@blueprint/shared";
 *        <svg aria-hidden={ARIA_HIDDEN_VALUES.TRUE} focusable="false">
 */
export const ARIA_HIDDEN_VALUES = {
  /** Element is hidden from the accessibility tree (decorative content) */
  TRUE: "true" as const,
  /** Element is exposed to assistive tech (visible semantic content) */
  FALSE: "false" as const,
} as const;

/**
 * ARIA Orientation Values
 * Centralized source of truth for `aria-orientation` attribute values
 * used by scrollbars, toolbars, and listbox-style widgets.
 * Flexy says: No hardcoded aria-orientation="horizontal" strings in components!
 * Usage: import { ARIA_ORIENTATION_VALUES } from "@blueprint/shared";
 *        <div role={ARIA_ROLES.SLIDER} aria-orientation={ARIA_ORIENTATION_VALUES.HORIZONTAL}>
 */
export const ARIA_ORIENTATION_VALUES = {
  /** Widget is laid out horizontally (e.g., top toolbars, horizontal sliders) */
  HORIZONTAL: "horizontal" as const,
  /** Widget is laid out vertically (e.g., scrollbars, vertical sliders) */
  VERTICAL: "vertical" as const,
} as const;

/**
 * ARIA Required Values
 * Centralized source of truth for `aria-required` attribute values
 * marking form fields as required inputs.
 * Flexy says: No hardcoded aria-required="true" strings in components!
 * Usage: import { ARIA_REQUIRED_VALUES } from "@blueprint/shared";
 *        <input aria-required={ARIA_REQUIRED_VALUES.TRUE} />
 */
export const ARIA_REQUIRED_VALUES = {
  /** Input is required for successful form submission */
  TRUE: "true" as const,
  /** Input is optional */
  FALSE: "false" as const,
} as const;

/**
 * Data Boolean Values
 * Centralized source of truth for `data-*` boolean state attribute strings
 * (data-reduced-motion, data-state, data-loading, data-active, etc.) and for
 * boolean serialization of localStorage reads/writes.
 * Flexy says: No hardcoded ? "true" : "false" ternaries or bare "true"/"false"
 * boolean strings in components!
 * Usage: import { DATA_BOOLEAN_VALUES } from "@blueprint/shared";
 *        data-loading={isLoading ? DATA_BOOLEAN_VALUES.TRUE : DATA_BOOLEAN_VALUES.FALSE}
 *        localStorage.getItem(KEY) === DATA_BOOLEAN_VALUES.TRUE
 */
export const DATA_BOOLEAN_VALUES = {
  /** Serialized boolean true (DOM attribute / storage representation) */
  TRUE: "true" as const,
  /** Serialized boolean false (DOM attribute / storage representation) */
  FALSE: "false" as const,
} as const;

/**
 * ARIA Busy Values
 * Centralized source of truth for `aria-busy` attribute values
 * marking widgets that are in-progress (loading/updating).
 * Flexy says: No hardcoded aria-busy="true" strings in components!
 * Usage: import { ARIA_BUSY_VALUES } from "@blueprint/shared";
 *        <button aria-busy={isLoading ? ARIA_BUSY_VALUES.TRUE : undefined} />
 */
export const ARIA_BUSY_VALUES = {
  /** Widget is being updated / loading */
  TRUE: "true" as const,
  /** Widget is idle */
  FALSE: "false" as const,
} as const;

/**
 * `aria-current` Attribute Values
 * Centralized source of truth for the `aria-current` content attribute — the
 * "which item is current in this set" flag exposed to assistive tech.
 *
 * Pairing contract: the value must describe the navigation context it marks.
 * A typo'd `"step"` (e.g. `"Stepp"`, `"stpe"`) is an invalid token — the
 * attribute is dropped from the accessibility tree entirely, so screen readers
 * stop announcing the active wizard step while the visible pill styling (driven
 * by the same `isActive` ternary) stays correct, with zero type errors. The
 * `undefined` branch of the same ternary must stay paired with the constant on
 * the active branch: drift one side and the step indicator reports a current
 * item that is not visually current (or vice versa).
 *
 * Flexy says: No bare "step" aria-current value strings in components!
 * Usage: import { ARIA_CURRENT_VALUES } from "@blueprint/shared";
 *        <button aria-current={isActive ? ARIA_CURRENT_VALUES.STEP : undefined}>
 */
export const ARIA_CURRENT_VALUES = {
  /** Current step in a multi-step wizard / process navigation */
  STEP: "step" as const,
} as const;

/**
 * Start From Scratch Divider Button State Values
 * Centralized state tracking values for start-from-scratch divider button (StartFromScratchButton).
 * Flexy says: No hardcoded "idle" strings in StartFromScratchButton!
 * Usage: import { DIVIDER_BUTTON_STATE_VALUES } from "@blueprint/shared";
 *        data-state={DIVIDER_BUTTON_STATE_VALUES.IDLE}
 */
export const DIVIDER_BUTTON_STATE_VALUES = {
  /** Idle state identifier */
  IDLE: "idle" as const,
  /** Hovered state identifier */
  HOVERED: "hovered" as const,
  /** Focused state identifier */
  FOCUSED: "focused" as const,
} as const;

/**
 * HTML Control Type Values
 * Centralized source of truth for the `type` attribute on `<button>` and
 * `<input>` elements. The attribute participates in two silent-failure
 * pairing contracts:
 *
 * 1. **Button submit-behavior contract**: per the HTML spec a `<button>`
 *    with no valid `type` defaults to `type="submit"` — so a typo'd
 *    `type="button"` (e.g. `"botton"`) silently converts a neutral button
 *    into a form submitter inside any enclosing `<form>`, firing
 *    validation + submission with zero type errors. Wizard step forms
 *    pair Next (`SUBMIT`) with Back/secondary actions (`BUTTON`) in the
 *    same form; a drift on either side changes click behavior silently.
 * 2. **Input keyboard/validation contract**: `<input type="text">` is the
 *    HTML default; a typo changes the virtual keyboard layout, autofill
 *    category, and constraint-validation behavior with no type error.
 * 3. **Hidden-input focus-exclusion contract**: CSS/JS focusable-element
 *    selectors must exclude `input[type="hidden"]` (the HTML spec makes
 *    hidden inputs non-focusable / non-rendered). A typo'd `"hidden"`
 *    inside a selector fragment (e.g. `"hiden"`) silently re-includes
 *    hidden inputs in the focusable set — focus traps and roving-tabindex
 *    navigation can land on invisible fields with zero type errors.
 *
 * Flexy says: No hardcoded type="button"/"submit"/"text"/"hidden" strings in components!
 * Usage: import { HTML_CONTROL_TYPES } from "@blueprint/shared";
 *        <button type={HTML_CONTROL_TYPES.BUTTON} onClick={onCancel} />
 *        <input type={HTML_CONTROL_TYPES.TEXT} value={value} />
 *        document.querySelector(`input:not([type="${HTML_CONTROL_TYPES.HIDDEN}"])`)
 */
export const HTML_CONTROL_TYPES = {
  /** Neutral button — never submits an enclosing form (pair: SUBMIT) */
  BUTTON: "button" as const,
  /** Form-submitting button (pair: BUTTON) */
  SUBMIT: "submit" as const,
  /** Single-line text input (HTML default input type) */
  TEXT: "text" as const,
  /** Non-rendered, non-focusable input (pair: TEXT — excluded from focusable selectors) */
  HIDDEN: "hidden" as const,
} as const;

/**
 * HTML Autocomplete Values
 * Centralized source of truth for the `autoComplete` attribute on form
 * controls. Pairs with the sensitive-field privacy contract: wizard inputs
 * (project name, description, target audience, constraints, feature
 * search) deliberately suppress browser autofill so previously-saved
 * personal data never overwrites in-progress wizard state. A typo'd
 * `"off"` (e.g. `"of"`, `"Of"`) silently re-enables browser autofill —
 * a privacy/UX regression with zero type errors.
 * Flexy says: No hardcoded autoComplete="off" strings in components!
 * Usage: import { HTML_AUTOCOMPLETE_VALUES } from "@blueprint/shared";
 *        <input autoComplete={HTML_AUTOCOMPLETE_VALUES.OFF} />
 */
export const HTML_AUTOCOMPLETE_VALUES = {
  /** Browser autofill disabled (privacy contract for sensitive wizard fields) */
  OFF: "off" as const,
} as const;

/**
 * HTML Autocapitalize Values
 * Centralized source of truth for the `autoCapitalize` attribute on text
 * inputs and textareas. The attribute participates in a silent-failure
 * privacy/UX contract paired with `autoComplete`/`autoCorrect`/`spellCheck`:
 *
 * - **Technical fields** (project name, target audience, constraints,
 *   feature search, shortcut search) set `OFF` to stop iOS/Android from
 *   capitalizing the first letter of short technical tokens ("auth",
 *   "SRE", "devops"). A typo'd `"off"` (e.g. `"of"`, `"Of"`) silently
 *   re-enables autocapitalize — mangling the typed identifier with zero
 *   type errors.
 * - **Prose fields** (project description) set `SENTENCES` to keep natural
 *   sentence capitalization on mobile — the intentional opposite of the
 *   technical fields. A drift between the two branches changes how the
 *   soft keyboard transforms user input with no type error.
 *
 * Flexy says: No hardcoded autoCapitalize="off"/"sentences" strings in components!
 * Usage: import { HTML_AUTOCAPITALIZE_VALUES } from "@blueprint/shared";
 *        <input autoCapitalize={HTML_AUTOCAPITALIZE_VALUES.OFF} />
 *        <textarea autoCapitalize={HTML_AUTOCAPITALIZE_VALUES.SENTENCES} />
 */
export const HTML_AUTOCAPITALIZE_VALUES = {
  /** Autocapitalize disabled — technical identifier/token fields (pair: autoComplete OFF) */
  OFF: "off" as const,
  /** Sentence-case capitalization — prose fields (project description) */
  SENTENCES: "sentences" as const,
} as const;

/**
 * HTML Autocorrect Values
 * Centralized source of truth for the `autoCorrect` attribute — a
 * WebKit/Chromium (iOS Safari, Android WebView) text-input extension that
 * controls the platform autocorrect engine. Pairs with the sensitive-field
 * privacy contract: wizard inputs deliberately suppress autocorrect so
 * Safari never rewrites short technical tokens ("cmd" → "Cmd",
 * "auth" → "author", "SRE" → "sore"). A typo'd `"off"` (e.g. `"of"`,
 * `"Of"`) silently re-enables autocorrect — a token-mangling UX regression
 * with zero type errors. Prose fields (description) deliberately omit the
 * attribute so the platform default (enabled) applies alongside
 * `autoCapitalize={SENTENCES}`.
 * Flexy says: No hardcoded autoCorrect="off" strings in components!
 * Usage: import { HTML_AUTOCORRECT_VALUES } from "@blueprint/shared";
 *        <input autoCorrect={HTML_AUTOCORRECT_VALUES.OFF} />
 */
export const HTML_AUTOCORRECT_VALUES = {
  /** Platform autocorrect disabled (privacy/UX contract for technical token fields) */
  OFF: "off" as const,
} as const;

/**
 * Enter Key Hint Values
 * Centralized source of truth for the `enterKeyHint` attribute — the mobile
 * soft-keyboard action hint shown on the Enter/key action key. Pairs with
 * the Enter-behavior contract: the hint MUST match the action Enter will
 * actually trigger (search field → SEARCH, multi-step form → NEXT until
 * submittable then GO, feature add → DONE). A typo silently shows the
 * wrong key icon to mobile users with zero type errors; the wizard form
 * flips NEXT↔GO dynamically with `canProceed` so both sides of the pair
 * must stay byte-identical.
 * Flexy says: No hardcoded enterKeyHint="search"|"next"|"go"|"done" strings in components!
 * Usage: import { ENTER_KEY_HINTS } from "@blueprint/shared";
 *        <input enterKeyHint={canProceed ? ENTER_KEY_HINTS.GO : ENTER_KEY_HINTS.NEXT} />
 */
export const ENTER_KEY_HINTS = {
  /** Search action (search inputs) */
  SEARCH: "search" as const,
  /** Advance to the next field (incomplete multi-step form) */
  NEXT: "next" as const,
  /** Submit/confirm action (submittable form) */
  GO: "go" as const,
  /** Complete/commit action (final field, e.g. add-to-list) */
  DONE: "done" as const,
} as const;

/**
 * HTML Text Direction Values
 * Centralized source of truth for the `dir` attribute on HTML elements.
 * The attribute participates in an i18n direction-detection contract:
 *
 * - **`AUTO`** tells the browser to detect text direction from the content
 *   itself (first strong directional character). A typo'd `"auto"` (e.g.
 *   `"ato"`, `"Aut0"`) is an invalid enumerated value — the browser falls
 *   back to the inherited parent direction, silently rendering RTL text
 *   (Arabic, Hebrew, Persian) in the wrong direction with zero type errors.
 *   Used on user-generated content surfaces (wizard inputs, review summary,
 *   search fields) so mixed-direction input renders correctly.
 * - **`LTR`** / **`RTL`** force a fixed direction for known-locale content.
 *
 * Flexy says: No hardcoded dir="auto"/"ltr"/"rtl" strings in components!
 * Usage: import { HTML_TEXT_DIRECTION } from "@blueprint/shared";
 *        <p dir={HTML_TEXT_DIRECTION.AUTO}>{userContent}</p>
 */
export const HTML_TEXT_DIRECTION = {
  /** Left-to-right text direction (default for Latin/CJK locales) */
  LTR: "ltr" as const,
  /** Right-to-left text direction (Arabic, Hebrew, Persian, Urdu) */
  RTL: "rtl" as const,
  /** Browser auto-detects direction from the text content (i18n contract) */
  AUTO: "auto" as const,
} as const;

/**
 * DOM Attribute Names
 * Centralized source of truth for the attribute-name strings passed to
 * `getAttribute` / `setAttribute` / `removeAttribute` / `hasAttribute`.
 *
 * Pairing contract: a read must use the same name as its paired write. These
 * DOM APIs accept any string, so a bare-literal typo silently no-ops instead of
 * failing to compile — `getAttribute` returns `null`, `setAttribute` creates a
 * *different* attribute, and `removeAttribute` removes nothing, all with zero
 * type errors. Rename one side of a pair and the other keeps operating on the
 * stale name forever.
 *
 * Four entries (ROLE, ARIA_LIVE, ARIA_ATOMIC, ARIA_HIDDEN) complete a
 * partial-constant bypass left behind by Iteration 208: that iteration
 * centralized each attribute's *value* (`ARIA_ROLES`, `ARIA_LIVE_VALUES`,
 * `ARIA_ATOMIC_VALUES`, `ARIA_HIDDEN_VALUES`) while the attribute *name* in the
 * very same `setAttribute(...)` call stayed a bare literal. Both sides are now
 * constant-backed.
 *
 * Flexy says: No bare attribute-name strings in getAttribute/setAttribute/
 * removeAttribute call sites!
 * Usage: import { DOM_ATTRIBUTES } from "@blueprint/shared";
 *        el.setAttribute(DOM_ATTRIBUTES.ARIA_HIDDEN, ARIA_HIDDEN_VALUES.TRUE);
 *        return () => el.removeAttribute(DOM_ATTRIBUTES.TAB_INDEX);
 */
export const DOM_ATTRIBUTES = {
  /** Favicon href — swapped and restored by useFaviconStatus's status pair */
  HREF: "href" as const,
  /** Tab-order membership — read/set/remove triple in the editor focus-restore path */
  TAB_INDEX: "tabindex" as const,
  /** Boolean read-only flag — legacy clipboard fallback's off-screen textarea */
  READ_ONLY: "readonly" as const,
  /** Assistive-technology visibility — value supplied by ARIA_HIDDEN_VALUES */
  ARIA_HIDDEN: "aria-hidden" as const,
  /** Semantic role — value supplied by ARIA_ROLES */
  ROLE: "role" as const,
  /** Live-region announcement politeness — value supplied by ARIA_LIVE_VALUES */
  ARIA_LIVE: "aria-live" as const,
  /** Live-region atomic announcement — value supplied by ARIA_ATOMIC_VALUES */
  ARIA_ATOMIC: "aria-atomic" as const,
  /** Page-visibility flag on <html> — value supplied by DATA_BOOLEAN_VALUES; CSS
   *  pauses decorative animation loops while it reads "true" (issue #3622) */
  PAGE_HIDDEN: "data-page-hidden" as const,
  /** Programmatic focus marker on RippleButton — value supplied by
   *  AUTOFOCUS_VALUES (web); read side composes `[data-autofocus="…"]` selectors */
  AUTOFOCUS: "data-autofocus" as const,
  /** Editor view-mode radio marker — value supplied by VIEW_MODES; read side
   *  composes `[data-view-mode="…"]` selectors for keyboard-nav focus restore */
  VIEW_MODE: "data-view-mode" as const,
} as const;

/**
 * `tabindex` Attribute Values
 * Centralized source of truth for the string values written to the `tabindex`
 * content attribute.
 *
 * Pairing contract: `NOT_FOCUSABLE` must stay in step with the numeric
 * `element.tabIndex = -1` IDL property that expresses the same intent on the
 * line above it. The content attribute is what legacy engines read, so a typo'd
 * value (e.g. `"--1"`, `"-l"`) is parsed as invalid, the browser falls back to
 * the default tab order, and the element stays focusable — focus can then land
 * on an invisible off-screen node with zero type errors.
 *
 * Flexy says: No bare "-1" tabindex value strings in components!
 * Usage: import { TAB_INDEX_VALUES } from "@blueprint/shared";
 *        el.setAttribute(DOM_ATTRIBUTES.TAB_INDEX, TAB_INDEX_VALUES.NOT_FOCUSABLE);
 */
export const TAB_INDEX_VALUES = {
  /** Leaves the sequential tab order while remaining programmatically focusable */
  NOT_FOCUSABLE: "-1" as const,
} as const;

/**
 * Numeric `tabIndex` IDL Values
 * Centralized source of truth for the numeric `element.tabIndex` IDL property
 * written from JSX (`tabIndex={…}` prop) and imperative assignments
 * (`el.tabIndex = …`).
 *
 * Pairing contract (three legs that must stay in step): (1) this numeric
 * family expresses the same intent as the string content-attribute sibling
 * `TAB_INDEX_VALUES.NOT_FOCUSABLE` — `String(TAB_INDEX_IDL.NOT_FOCUSABLE)`
 * must byte-equal `TAB_INDEX_VALUES.NOT_FOCUSABLE`, because legacy engines
 * and the `FOCUSABLE_SELECTORS` read side consume the content attribute, not
 * the IDL; (2) the read side is the `[tabindex="-1"]` fragment inside
 * `FOCUSABLE_SELECTORS` (`apps/web/src/config/constants/accessibility.ts`),
 * which decides whether programmatically-focusable-only nodes stay out of the
 * focus-trap candidate set. A typo on any leg does not throw: `tabIndex={-2}`
 * or a swapped `0`/`-1` silently adds or drops the element from the
 * sequential tab order (WCAG 2.4.3 Focus Order — focus lands on an invisible
 * off-screen node, or a skip-link/announcer target becomes unreachable), and
 * a drifted selector fragment silently widens or narrows the focusable set,
 * with zero type errors.
 *
 * Flexy says: No bare numeric 0/-1 tabIndex literals in components!
 * Usage: import { TAB_INDEX_IDL } from "@blueprint/shared";
 *        <div tabIndex={TAB_INDEX_IDL.NOT_FOCUSABLE}>
 *        el.tabIndex = TAB_INDEX_IDL.NOT_FOCUSABLE;
 */
export const TAB_INDEX_IDL = {
  /** Element participates in the sequential tab order (default tabbable) */
  TABBABLE: 0 as const,
  /** Leaves the sequential tab order while remaining programmatically focusable */
  NOT_FOCUSABLE: -1 as const,
} as const;

/**
 * HTML Anchor `target` Attribute Values
 * Centralized source of truth for the `target` content attribute on `<a>`
 * elements that open a new browsing context.
 *
 * Pairing contract: every `_blank` target MUST ship alongside the hardening
 * `rel` token list in `HTML_LINK_RELS.NOOPENER_NOREFERRER`. The two attributes
 * are a security pair — a typo'd target (e.g. `"_blnak"`) silently falls back
 * to same-tab navigation (no type error), while a bare `target="_blank"`
 * without `noopener` hands the opened page a live `window.opener` reference
 * (reverse tabnabbing: the new tab can navigate the original tab away) and
 * leaks the referrer. Drift between paired sites means some external links are
 * hardened and some are not, with zero type errors.
 *
 * Flexy says: No bare "_blank" target value strings in components!
 * Usage: import { HTML_LINK_TARGETS, HTML_LINK_RELS } from "@blueprint/shared";
 *        <a target={HTML_LINK_TARGETS.BLANK} rel={HTML_LINK_RELS.NOOPENER_NOREFERRER}>
 */
export const HTML_LINK_TARGETS = {
  /** Open in a new tab/window — requires HTML_LINK_RELS.NOOPENER_NOREFERRER */
  BLANK: "_blank" as const,
} as const;

/**
 * HTML Anchor `rel` Attribute Values (link hardening token list)
 * Centralized source of truth for the space-separated `rel` token list applied
 * to anchors that use `HTML_LINK_TARGETS.BLANK`.
 *
 * Security contract: `noopener` strips the new tab's `window.opener` handle
 * (reverse-tabnabbing defense), `noreferrer` additionally suppresses the
 * Referer header. A typo'd token (e.g. `"noopener "` with a mangled word, or
 * dropping one half of the pair) is simply an unrecognized rel token — the
 * browser silently applies no protection, the external page keeps its opener
 * reference, and nothing fails to compile. The value must stay byte-identical
 * across every `_blank` site (Header, App footer, Markdown-rendered user
 * content) so user-generated links get the same hardening as first-party ones.
 *
 * Flexy says: No bare "noopener noreferrer" rel value strings in components!
 * Usage: import { HTML_LINK_TARGETS, HTML_LINK_RELS } from "@blueprint/shared";
 *        <a target={HTML_LINK_TARGETS.BLANK} rel={HTML_LINK_RELS.NOOPENER_NOREFERRER}>
 */
export const HTML_LINK_RELS = {
  /** Hardening tokens required whenever HTML_LINK_TARGETS.BLANK is used */
  NOOPENER_NOREFERRER: "noopener noreferrer" as const,
} as const;

/**
 * HTML `loading` Attribute Values (image/frame deferred-loading hint)
 * Centralized source of truth for the `loading` content attribute on `<img>`
 * (and `<iframe>`/`<video>`) elements.
 *
 * Pairing contract: the browser parses `loading` as an enumerated attribute —
 * a typo'd `"lazy"` (e.g. `"layz"`, `"Lazy"`) is an invalid value that the
 * browser silently treats as `eager`, so every image on the page loads
 * immediately with zero type errors (a bandwidth/UX regression that only shows
 * up as worse LCP on slow connections). The inverse drift (`LAZY` → forced
 * `EAGER`) defeats intentional deferred loading of user-generated markdown
 * images. All `<img>` sites in the app must resolve to the same token so
 * deferred-loading behavior never drifts per-site.
 *
 * Flexy says: No bare "lazy"/"eager" loading value strings in components!
 * Usage: import { HTML_LOADING_VALUES } from "@blueprint/shared";
 *        <img loading={HTML_LOADING_VALUES.LAZY} decoding={HTML_DECODING_VALUES.ASYNC}>
 */
export const HTML_LOADING_VALUES = {
  /** Defer offscreen fetch until the browser's idle/load heuristic fires */
  LAZY: "lazy" as const,
  /** Fetch immediately regardless of viewport position */
  EAGER: "eager" as const,
} as const;

/**
 * HTML `loading`-sibling `decoding` Attribute Values (image decode hint)
 * Centralized source of truth for the `decoding` content attribute on `<img>`
 * elements.
 *
 * Pairing contract: `decoding` is an enumerated attribute — a typo'd `"async"`
 * (e.g. `"asyc"`, `"Asyn"`) is invalid and the browser falls back to its
 * default decode policy, silently decoding images synchronously on the main
 * thread (input jank during markdown scroll) with zero type errors. The
 * `ASYNC`/`SYNC` branches must stay distinct so the intentional non-blocking
 * decode of user-generated images is observable and never silently becomes
 * the blocking path.
 *
 * Flexy says: No bare "async"/"sync"/"auto" decoding value strings in components!
 * Usage: import { HTML_DECODING_VALUES } from "@blueprint/shared";
 *        <img loading={HTML_LOADING_VALUES.LAZY} decoding={HTML_DECODING_VALUES.ASYNC}>
 */
export const HTML_DECODING_VALUES = {
  /** Decode off the main thread after the image is fetched (preferred) */
  ASYNC: "async" as const,
  /** Decode synchronously on the main thread before presenting */
  SYNC: "sync" as const,
  /** Let the browser choose (spec default when attribute is absent) */
  AUTO: "auto" as const,
} as const;

/**
 * HTML `<link>` Element `rel` IDL-Property Values
 * Centralized source of truth for the `rel` relationship written to
 * `HTMLLinkElement.rel` (IDL property assignment, not a JSX attribute).
 *
 * Pairing contract: `useFaviconStatus` creates its status-swap link with
 * `link.rel = ICON` and the FAVICON_CONFIG.LINK_SELECTOR CSS selector
 * (`link[rel="icon"][type="image/svg+xml"]`) must byte-match that write —
 * a typo on either side means `querySelector` never re-finds the link the
 * hook itself appended, so each status transition stacks a *new* duplicate
 * `<link>` in `<head>` while the original keeps showing the stale favicon.
 * `main.tsx`'s mono-font loader pairs `STYLESHEET` with the `href`/`media`
 * write: a typo'd rel leaves the font CSS fetched-but-never-applied (the
 * stylesheet is inert without the `stylesheet` relationship) with zero type
 * errors. Drift between the favicon and stylesheet sites means one link
 * element works and the other silently no-ops.
 *
 * Flexy says: No bare "icon"/"stylesheet" rel strings on link elements!
 * Usage: import { HTML_LINK_ELEMENT_RELS } from "@blueprint/shared";
 *        link.rel = HTML_LINK_ELEMENT_RELS.ICON;
 *        link.rel = HTML_LINK_ELEMENT_RELS.STYLESHEET;
 */
export const HTML_LINK_ELEMENT_RELS = {
  /** Favicon relationship — pairs with FAVICON_CONFIG.LINK_SELECTOR + HTML_LINK_ELEMENT_TYPES.SVG_XML */
  ICON: "icon" as const,
  /** CSS stylesheet relationship — required before link.href is applied */
  STYLESHEET: "stylesheet" as const,
} as const;

/**
 * HTML `<link>` Element `type` IDL-Property Values
 * Centralized source of truth for the MIME `type` written to
 * `HTMLLinkElement.type` (IDL property assignment).
 *
 * Pairing contract: `useFaviconStatus` writes `link.type = SVG_XML` so its
 * link matches FAVICON_CONFIG.LINK_SELECTOR (`link[rel="icon"][type=
 * "image/svg+xml"]`). A typo'd MIME (e.g. `"image/svg"`, `"image/svg+xml;
 * charset=utf-8"`) breaks the selector match — the hook stacks duplicate
 * links on every generation-status transition while the visible favicon
 * never updates — and some browsers skip applying SVG favicons whose declared
 * type does not match the served Content-Type. Must stay byte-identical to
 * the selector fragment and to the file actually served.
 *
 * Flexy says: No bare "image/svg+xml" type strings on link elements!
 * Usage: import { HTML_LINK_ELEMENT_TYPES } from "@blueprint/shared";
 *        link.type = HTML_LINK_ELEMENT_TYPES.SVG_XML;
 */
export const HTML_LINK_ELEMENT_TYPES = {
  /** SVG favicon MIME type — pairs with HTML_LINK_ELEMENT_RELS.ICON + FAVICON_CONFIG.LINK_SELECTOR */
  SVG_XML: "image/svg+xml" as const,
} as const;

/**
 * HTML `<link>` Element `media` IDL-Property Values (print→all font-swap pair)
 * Centralized source of truth for the `media` query written to
 * `HTMLLinkElement.media` (IDL property assignment).
 *
 * Pairing contract: `main.tsx`'s mono-font loader uses the non-blocking
 * print-media pattern — attach the stylesheet with `media = PRINT` (the CSS
 * downloads but does not apply during initial render), then flip to
 * `media = ALL` inside `onload` so the font only affects layout once parsed.
 * The two writes are a *pair*: a typo on the initial write (e.g. `"pritn"`)
 * makes the browser treat the media query as unmatched and never fetch the
 * font; a typo on the onload flip (e.g. `"a11"`) leaves the stylesheet stuck
 * in print-only mode so the font never applies to screen (only to print
 * previews). Either drift ships a silently broken webfont with zero type
 * errors while the `<link>` element itself looks healthy in DevTools.
 *
 * Flexy says: No bare "print"/"all" media strings on link elements!
 * Usage: import { HTML_LINK_MEDIA_VALUES } from "@blueprint/shared";
 *        link.media = HTML_LINK_MEDIA_VALUES.PRINT;
 *        link.onload = () => { link.media = HTML_LINK_MEDIA_VALUES.ALL; };
 */
export const HTML_LINK_MEDIA_VALUES = {
  /** Initial non-blocking media query — stylesheet fetches but does not apply */
  PRINT: "print" as const,
  /** Post-load flip target — stylesheet applies to all media (screen included) */
  ALL: "all" as const,
} as const;

/**
 * `document.createElement` Tag-Name Literals
 * Centralized source of truth for the tag-name argument passed to
 * `document.createElement(...)` in runtime code.
 *
 * Pairing contract: each tag selects a *typed* DOM interface whose IDL
 * surface the call site immediately depends on. `createElement` accepts
 * any string and returns an element either way, so a typo (e.g. `"textara"`
 * or `"lInk"`) does not throw — it silently constructs an unknown element
 * whose specialized properties and behaviors are missing:
 * - `"a"` → `HTMLAnchorElement`: without a real anchor, `download` + `click()`
 *   never triggers the file save (export appears to run, no download lands).
 * - `"textarea"` → `HTMLTextAreaElement`: without a real textarea, `.value`
 *   / selection APIs used by the clipboard fallback do not engage — copy
 *   silently no-ops on legacy browsers.
 * - `"link"` → `HTMLLinkElement`: without a real link, `rel`/`type`/`href`/
 *   `media` IDL writes are inert — favicon swaps and the mono-font print→all
 *   loader never fetch or apply (Iteration 218's IDL pairing contracts).
 * - `"style"` → `HTMLStyleElement`: without a real style, assigning
 *   `textContent` does not inject CSSOM — keyframe animations never run.
 * - `"div"` → `HTMLDivElement`: generic container; still required so
 *   `className`/ARIA attribute pairing and `offsetWidth` measurement behave
 *   as the live-region and scrollbar-probe call sites expect.
 *
 * Flexy says: No bare tag-name string literals in document.createElement!
 * Usage: import { DOM_ELEMENT_TAGS } from "@blueprint/shared";
 *        const link = document.createElement(DOM_ELEMENT_TAGS.LINK);
 */
export const DOM_ELEMENT_TAGS = {
  /** Anchor element — download/click file-save contract in export.ts */
  A: "a" as const,
  /** Textarea element — clipboard fallback value/selection contract */
  TEXTAREA: "textarea" as const,
  /** Link element — rel/type/href/media IDL contract (favicon + font loader) */
  LINK: "link" as const,
  /** Style element — CSSOM textContent injection contract (keyframes) */
  STYLE: "style" as const,
  /** Generic container — live region + scrollbar width probe */
  DIV: "div" as const,
} as const;

/**
 * HTML Tag-Name Selectors (closest / querySelector)
 * Centralized source of truth for bare tag-name CSS selector fragments passed
 * to `Element.closest()` / `document.querySelector()` in runtime code.
 *
 * Pairing contract (two-way, silent-failure): the write side is the rendered
 * HTML element tree (React JSX tag names — literal-required per Iteration
 * 206/216 precedent) while the read side flows through `closest()` with a
 * string the browser's selector engine parses. A typo does not throw —
 * `closest()` returns `null` and the guard silently takes the wrong branch.
 * Concretely: **`BUTTON`** typo in ConfirmDialog's Enter-key guard →
 * `closest(...)` never matches the focused native button, so Enter re-runs
 * `handleConfirm()` even when a dialog button already has focus (destructive
 * confirm can fire from the keyboard while the dialog looks healthy —
 * WCAG 2.1.1 / UX safety regression).
 *
 * Flexy says: No bare tag-name selector string literals in closest/querySelector!
 * Usage: import { HTML_TAG_SELECTORS } from "@blueprint/shared";
 *        if (e.target instanceof Element && e.target.closest(HTML_TAG_SELECTORS.BUTTON)) …
 */
export const HTML_TAG_SELECTORS = {
  /** Native button — ConfirmDialog Enter-key native-activation bypass guard */
  BUTTON: "button" as const,
} as const;

/**
 * HTML `tagName` IDL Comparison Literals
 * Centralized source of truth for the uppercase tag-name strings compared
 * against `HTMLElement.tagName` (IDL property read) in runtime code.
 *
 * Pairing contract (two-way, silent-failure): the write side is the rendered
 * HTML element tree (React JSX tag names — literal-required per Iteration
 * 206/216 precedent) while the read side flows through `el.tagName === "…"`.
 * The HTML spec requires `tagName` to return the *uppercase* form for HTML
 * elements, which is the opposite case convention of the sibling families
 * `DOM_ELEMENT_TAGS` (lowercase `createElement` argument) and
 * `HTML_TAG_SELECTORS` (lowercase CSS selector fragment) — the three families
 * must never be interchanged. A typo on the comparison side does not throw:
 * the equality check silently returns `false` and the guard takes the wrong
 * branch. Concretely:
 * - **`TEXTAREA`** typo in Wizard's Cmd/Ctrl+Enter handler → the
 *   active-element guard never matches, so the shortcut fires the primary
 *   button click while the user is typing in the description textarea
 *   (interrupts input / double-action mid-keystroke).
 * - **`INPUT`/`TEXTAREA`** typo in `useFocusOnStepChange` → the
 *   select()-on-focus branch never runs, so an already-populated field
 *   receives focus without selecting its value (user must manually select
 *   before overwriting — UX regression with zero type errors).
 *
 * Flexy says: No bare uppercase tagName string literals in === comparisons
 * where a constant family exists!
 * Usage: import { HTML_TAG_NAME_COMPARISONS } from "@blueprint/shared";
 *        if (el.tagName === HTML_TAG_NAME_COMPARISONS.TEXTAREA) …
 */
export const HTML_TAG_NAME_COMPARISONS = {
  /** Text input — useFocusOnStepChange select()-on-focus guard */
  INPUT: "INPUT" as const,
  /** Textarea — Wizard Cmd+Enter guard + useFocusOnStepChange select()-on-focus */
  TEXTAREA: "TEXTAREA" as const,
} as const;

/**
 * HTML Content-Attribute Selectors (non-`data-*`, closest / querySelector)
 * Centralized source of truth for presence-check selectors on HTML content
 * attributes (attributes that are not `data-*` and not ARIA) passed to
 * `Element.closest()`.
 *
 * Pairing contract (two-way, silent-failure): the write side is the rendered
 * HTML content attribute (React `contenteditable={…}` / CodeMirror's injected
 * editable region) while the read side flows through `closest()` with a
 * bracket-enclosed attribute selector. A typo does not throw — `closest()`
 * returns `null` and the editable-region check silently fails. Concretely:
 * **`CONTENTEDITABLE`** typo in `isEditableField` → jsdom's missing
 * `isContentEditable` fallback never matches, so typing `?` inside the
 * CodeMirror markdown editor opens the shortcuts modal and swallows the key
 * (global shortcut hijack while the editor still looks focused).
 * Byte-identity is pinned to the `[contenteditable]` fragment embedded in
 * web `FOCUSABLE_SELECTORS` so focus-trap and shortcut-guard reads stay
 * aligned on the same attribute presence check.
 *
 * Flexy says: No bare "[contenteditable]" selector literals in closest/querySelector!
 * Usage: import { HTML_CONTENT_ATTRIBUTE_SELECTORS } from "@blueprint/shared";
 *        target.closest(HTML_CONTENT_ATTRIBUTE_SELECTORS.CONTENTEDITABLE)
 */
export const HTML_CONTENT_ATTRIBUTE_SELECTORS = {
  /** Editable-region presence check — isEditableField jsdom fallback + FOCUSABLE_SELECTORS fragment */
  CONTENTEDITABLE: "[contenteditable]" as const,
} as const;

/**
 * HTML Boolean-Attribute Selectors (presence-only, `:not(…)` exclusion legs)
 * Centralized source of truth for bracket-enclosed presence-check selectors on
 * HTML boolean attributes — attributes whose mere presence means `true` and
 * which therefore never carry a `="…"` value (the `disabled` family of
 * controls). Distinct from `HTML_CONTENT_ATTRIBUTE_SELECTORS` (valued content
 * attributes read through `closest()`) and from `DOM_ATTRIBUTES` (bare
 * attribute *names* that callers wrap in brackets themselves).
 *
 * Pairing contract (two-way, silent-failure): the write side is the rendered
 * HTML content attribute (React `disabled={…}` JSX prop — the prop *name* is
 * literal-required per Iteration 206/216 precedent) while the read side flows
 * through the `:not([disabled])` exclusion legs inside web
 * `FOCUSABLE_SELECTORS` (`apps/web/src/config/constants/accessibility.ts`),
 * which decide which controls enter focus-trap and roving-tabindex candidate
 * sets. A typo on the selector side does not throw — CSS treats
 * `:not([disbled])` as a *valid* selector that excludes nothing, so the
 * clause silently matches every element and the intended exclusion vanishes:
 * disabled controls re-enter the focusable set, focus traps can land on
 * controls the user cannot operate (WCAG 2.4.3 Focus Order / 2.1.1 Keyboard),
 * while the component still renders and the selector string still "looks"
 * right, with zero type errors. Byte-identity is pinned against the
 * historical bare `[disabled]` fragments by the exact-value tests.
 *
 * Flexy says: No bare "[disabled]" selector literals in FOCUSABLE_SELECTORS
 * or any :not() exclusion leg where a constant family exists!
 * Usage: import { HTML_BOOLEAN_ATTRIBUTE_SELECTORS } from "@blueprint/shared";
 *        `button:not(${HTML_BOOLEAN_ATTRIBUTE_SELECTORS.DISABLED})`
 */
export const HTML_BOOLEAN_ATTRIBUTE_SELECTORS = {
  /** Disabled-control exclusion — FOCUSABLE_SELECTORS button/input/select/textarea/tabindex legs */
  DISABLED: "[disabled]" as const,
} as const;

/**
 * Toast `data-*` Attribute Names
 * Centralized source of truth for the custom data attributes written on toast
 * elements and their dismiss buttons, and for the selector/`getAttribute`/
 * `dataset` call sites that read them back.
 *
 * Pairing contract (three-way, silent-failure): each attribute name is written
 * as a JSX literal (`data-toast-*={...}` — JSX requires literal prop names,
 * Iteration 206/216 precedent) and read back through a *different* surface:
 * (1) `TOAST_SELECTORS.BY_ID` / `TOAST_SELECTORS.DISMISS_BUTTONS` feed
 * `closest()`/`querySelectorAll()`; (2) `getAttribute(TOAST_DATA_ATTRIBUTES.*)`
 * reads the content attribute; (3) `TOAST_DATASET.DISMISS` reads the camelCase
 * IDL form of `data-toast-dismiss`. A typo on any one side does not throw —
 * the selector simply matches nothing (or the wrong nodes), `getAttribute`
 * returns `null`, and the dataset property is `undefined`. Concretely:
 * - `ID` typo → `restoreFocusForDismiss` never finds the active toast's id,
 *   so focus after auto-dismiss falls to `<body>` instead of the neighbor
 *   dismiss button (WCAG 2.4.3 Focus Order regression).
 * - `DISMISS` typo → the neighbor-button lookup returns no target, so focus
 *   parks on the container instead of the next toast's dismiss control.
 * - `TYPE` typo → tests and any future type-scoped styling/selectors silently
 *   stop matching while the toast still renders.
 * The dataset IDL form lives in `TOAST_DATASET` and is derived: strip the
 * `data-` prefix, drop hyphens, capitalize following letters
 * (`data-toast-dismiss` → `toastDismiss`). If a constant is renamed, the
 * matching `TOAST_DATASET` entry must be renamed in lockstep (pinned by the
 * derivation test).
 *
 * Flexy says: No bare "data-toast-*" string literals in selectors, getAttribute
 * calls, or dataset reads where a constant family exists!
 * Usage: import { TOAST_DATA_ATTRIBUTES, TOAST_SELECTORS, TOAST_DATASET } from "@blueprint/shared";
 *        active.closest(TOAST_SELECTORS.BY_ID)?.getAttribute(TOAST_DATA_ATTRIBUTES.ID);
 *        container.querySelectorAll(TOAST_SELECTORS.DISMISS_BUTTONS);
 *        button.dataset[TOAST_DATASET.DISMISS] === neighborId;
 */
export const TOAST_DATA_ATTRIBUTES = {
  /** Toast variant (success/error/warning/info) — test/type-scoped styling key */
  TYPE: "data-toast-type" as const,
  /** Unique toast instance id — focus-restoration lookup key */
  ID: "data-toast-id" as const,
  /** Dismiss-button target id — neighbor-focus hand-off key */
  DISMISS: "data-toast-dismiss" as const,
} as const;

/**
 * Toast CSS Selectors
 * Centralized selector strings built from `TOAST_DATA_ATTRIBUTES` so every
 * `closest()`/`querySelectorAll()` call site stays byte-identical to the
 * attribute names the JSX writes.
 *
 * Pairing contract: these selectors are the read side of the three-way toast
 * data-attribute contract documented on `TOAST_DATA_ATTRIBUTES`. A selector
 * that drifts from its attribute constant matches nothing and the associated
 * focus-restoration path silently no-ops.
 *
 * Flexy says: No bare "[data-toast-*]" selector literals in components!
 * Usage: import { TOAST_SELECTORS } from "@blueprint/shared";
 *        active.closest(TOAST_SELECTORS.BY_ID);
 *        container.querySelectorAll(TOAST_SELECTORS.DISMISS_BUTTONS);
 */
export const TOAST_SELECTORS = {
  /** Nearest toast ancestor of the focused element (`data-toast-id` presence) */
  BY_ID: `[${TOAST_DATA_ATTRIBUTES.ID}]` as const,
  /** All dismiss buttons inside the toast container (`data-toast-dismiss` presence) */
  DISMISS_BUTTONS: `[${TOAST_DATA_ATTRIBUTES.DISMISS}]` as const,
} as const;

/**
 * Toast `dataset` IDL Property Names (camelCase)
 * Centralized source of truth for the camelCase `dataset.*` property names
 * that mirror `TOAST_DATA_ATTRIBUTES` content attributes on toast DOM nodes.
 *
 * Pairing contract (three-way with `TOAST_DATA_ATTRIBUTES` / `TOAST_SELECTORS`,
 * silent-failure): the write side is the JSX literal `data-toast-dismiss={…}`
 * while the read side flows through `HTMLElement.dataset` which exposes the
 * camelCase IDL form. A typo does not throw — the dataset property is
 * `undefined` and the equality check silently fails. Concretely: **`DISMISS`**
 * drift → `restoreFocusForDismiss`'s neighbor-button lookup never matches, so
 * focus after auto-dismiss parks on the toast container instead of the next
 * dismiss control (WCAG 2.4.3 Focus Order regression) while the toast still
 * renders and dismisses normally.
 * Derived from `TOAST_DATA_ATTRIBUTES`: strip the `data-` prefix, drop
 * hyphens, capitalize following letters (`data-toast-dismiss` →
 * `toastDismiss`) — byte-identity pinned by the derivation test.
 *
 * Flexy says: No bare dataset camelCase property literals where a constant family exists!
 * Usage: import { TOAST_DATASET } from "@blueprint/shared";
 *        button.dataset[TOAST_DATASET.DISMISS] === neighborId
 */
export const TOAST_DATASET = {
  /** Dismiss-button target id — camelCase IDL form of `data-toast-dismiss` */
  DISMISS: "toastDismiss" as const,
} as const;

/**
 * CSS Custom Property Names
 * Centralized source of truth for CSS custom-property (CSS variable) names
 * written from TypeScript style objects and read back from stylesheets and
 * Tailwind arbitrary-value utilities.
 *
 * Pairing contract (two-way, silent-failure): each name is written as a React
 * style-object key (`[CSS_CUSTOM_PROPERTIES.*]: value`) and read back through a
 * *different* surface that cannot import TypeScript constants:
 * (1) `index.css` `var(--glow-color)` selectors (CSS files cannot import TS —
 *     Iteration 211 index.html precedent); (2) Tailwind arbitrary utilities
 *     (`group-hover:[box-shadow:var(--tech-glow)]`) whose full contiguous
 *     literal must appear in scanned source for JIT to emit the rule.
 * A typo on the write side does not throw — the custom property is simply never
 * defined, so every `var(...)` read falls back to its fallback/initial value
 * and the styled effect silently disappears while the component looks healthy.
 * Concretely:
 * - `GLOW_COLOR` typo → circular-progress `circular-complete-glow` /
 *   `generate-progress-glow` keyframes in `index.css` lose their stroke-color
 *   binding: the glow stops matching the active progress color (WCAG 1.4.11
 *   non-text contrast / visual-state regression).
 * - `TECH_GLOW` typo → template-card hover box-shadow never applies (the
 *   `group-hover:[box-shadow:var(--tech-glow)]` utility resolves to nothing)
 *   while the card still hovers/scales normally.
 * The read-side literals live in CSS/Tailwind sources that cannot import this
 * module; their byte-identity is pinned by the exact-value tests below and by
 * the centralized `TECH_TAG_HOVER_GLOW` class constant in web `styles.ts`.
 *
 * Flexy says: No bare "--custom-property" string-literal style keys where a
 * constant family exists!
 * Usage: import { CSS_CUSTOM_PROPERTIES } from "@blueprint/shared";
 *        style={{ [CSS_CUSTOM_PROPERTIES.GLOW_COLOR]: color }}
 */
export const CSS_CUSTOM_PROPERTIES = {
  /** Circular-progress glow stroke color — bound by index.css `var(--glow-color)` keyframes */
  GLOW_COLOR: "--glow-color" as const,
  /** Template-card hover glow shadow — bound by Tailwind `var(--tech-glow)` arbitrary utility */
  TECH_GLOW: "--tech-glow" as const,
} as const;

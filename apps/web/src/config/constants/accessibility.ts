/**
 * Accessibility Configuration Constants
 * Source of truth for accessibility-related constants
 *
 * Flexy says: No hardcoded accessibility values - everything configurable!
 */

import {
  ARIA_HIDDEN_VALUES,
  DOM_ATTRIBUTES,
  HTML_BOOLEAN_ATTRIBUTE_SELECTORS,
  HTML_CONTENT_ATTRIBUTE_SELECTORS,
  HTML_CONTROL_TYPES,
  TAB_INDEX_VALUES,
} from "@blueprint/shared/config";

// ============================================================================
// CSS Class Combinations
// ============================================================================

export const CSS_CLASSES = {
  /** Visually-hidden but screen-reader-accessible live region class. */
  SR_ONLY: "sr-only" as const,
  GLASS_CARD: "glass-card",
  BTN_PRIMARY: "btn-primary",
  BTN_SECONDARY: "btn-secondary",
  BTN_GHOST: "btn-ghost",
  TEXT_GRADIENT: "text-gradient",
  /** Error shake animation for invalid input feedback.
   * Flexy says: No hardcoded "shake-animation" in components! */
  SHAKE_ANIMATION: "shake-animation" as const,
  ANIMATED_SPINNER: "animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500",
  EDITOR_FOCUS_HIGHLIGHT: "editor-focus-highlight",
  ARRIVAL_POP: "arrival-pop",
  /** Keyboard shortcut display styling — used in 15+ places across wizard components.
   * Flexy says: No hardcoded kbd class strings! */
  KBD_SHORTCUT:
    "px-1.5 py-0.5 bg-dark-700/80 rounded text-sm-xs font-mono text-dark-200 border border-dark-600/50 shadow-inner leading-none",

  /** Compact keyboard keycap display styling — used in empty-state shortcut lists.
   * Flexy says: No hardcoded kbd keycap class strings! */
  KEYCAP:
    "px-1.5 py-0.5 bg-dark-700 rounded text-2xs font-mono text-dark-300 border border-dark-600/50 leading-none" as const,

  /** Top edge scroll shadow overlay for scrollable panes (editor/wizard).
   * Flexy says: No hardcoded scroll shadow overlay class strings! */
  SCROLL_SHADOW_TOP:
    "absolute top-0 left-0 right-0 z-10 pointer-events-none transition-opacity duration-200" as const,

  /** Bottom edge scroll shadow overlay for scrollable panes (editor/wizard).
   * Flexy says: No hardcoded scroll shadow overlay class strings! */
  SCROLL_SHADOW_BOTTOM:
    "absolute bottom-0 left-0 right-0 z-10 pointer-events-none transition-opacity duration-200" as const,

  /** Icon hover/focus-visible rotate-90 transition used across wizard steps.
   * group-focus-visible mirrors group-hover so keyboard users get the same
   * affordance cue as mouse users (group sits on the focusable control).
   * Flexy says: No hardcoded icon hover rotation class strings! */
  ICON_HOVER_ROTATE_90:
    "w-4 h-4 transition-transform duration-200 motion-safe:group-hover:rotate-90 motion-safe:group-focus-visible:rotate-90" as const,

  /** Icon hover/focus-visible rotate-8 transition used in StepReview chevrons.
   * Flexy says: No hardcoded icon hover rotation class strings! */
  ICON_HOVER_ROTATE_8:
    "w-4 h-4 transition-transform duration-200 motion-safe:group-hover:rotate-8 motion-safe:group-focus-visible:rotate-8" as const,

  /** Icon hover/focus-visible horizontal shift transition used across wizard steps.
   * Flexy says: No hardcoded icon hover shift class strings! */
  ICON_HOVER_SHIFT:
    "w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5 group-focus-visible:translate-x-0.5" as const,

  /** Disabled element visual state — lower opacity and not-allowed cursor.
   * Used in RippleButton (disabled prop), TemplateGrid (unselected templates), and
   * StepFeatures (max-count reached). Single source of truth for disabled styling.
   * Flexy says: No hardcoded "opacity-50 cursor-not-allowed" in components! */
  DISABLED_STATE: "opacity-50 cursor-not-allowed" as const,

  /** Disabled button visual state for components whose base class (btn-ghost)
   * bakes in interactive hover feedback. Uses disabled: variants so the dimmed
   * opacity, not-allowed cursor, and hover suppression always win over the
   * base hover styles regardless of CSS order. Without this, a disabled copy
   * button still lights up on hover — misleading affordance that suggests it
   * is clickable when it is not.
   * Flexy says: No hardcoded "disabled:opacity-50 cursor-not-allowed" in components! */
  DISABLED_BUTTON_STATE:
    "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:text-dark-300 disabled:hover:bg-transparent" as const,

  /** Loading dim state for children content during async operations.
   * Used in RippleButton when isLoading is true — dims button text/icons
   * so the spinner overlay is clearly visible while maintaining layout.
   * Flexy says: No hardcoded "opacity-40 pointer-events-none" in components! */
  LOADING_CHILDREN: "opacity-40 pointer-events-none" as const,

  /** Loading spinner overlay container — covers the entire button area to center
   * the spinner above dimmed children. Uses z-20 to layer above the z-10 children.
   * Flexy says: No hardcoded spinner overlay classes in components! */
  SPINNER_OVERLAY:
    "absolute inset-0 flex items-center justify-center pointer-events-none z-20" as const,

  /** Small inline loading spinner element for button loading states.
   * Uses a minimal border-based spinner (h-4 w-4) distinct from the larger
   * ANIMATED_SPINNER (h-8 w-8, border-b-2) which is used for standalone loading states.
   * Flexy says: No hardcoded spinner Tailwind classes in components! */
  LOADING_SPINNER: "h-4 w-4 border-2 border-primary-500 border-t-transparent rounded-full" as const,

  /**
   * Glow / attention effect class names (Iteration 223).
   *
   * Pairing contract: the write side is a React `className` string in a
   * component, while the read side flows through `index.css` selectors —
   * the base rule, `::before`/`::after` pseudo-element rules, and the
   * `@media (prefers-reduced-motion: reduce)` disable block. CSS cannot
   * import TypeScript constants (Iteration 211 index.html / 222 CSS
   * custom-property precedent), so the two sides are pinned byte-identical
   * by these exact-value tests. A typo on the write side does not throw:
   * the class simply never matches any rule, the glow/animation silently
   * never applies (or the reduced-motion disable never engages, leaving
   * motion running for users who opted out), and the component looks
   * healthy. Multi-site families (ATTENTION_GLOW ×3) must stay identical
   * across every call site or the effect drifts per-site with zero type
   * errors. Flexy says: no bare glow/attention class literals in className
   * strings where a constant family exists!
   */
  /** One-shot header attention glow — pairs with `.attention-glow::before` + reduced-motion disable. */
  ATTENTION_GLOW: "attention-glow" as const,
  /** Floating action button content-ready glow — pairs with `.glow-pulse` + reduced-motion disable. */
  GLOW_PULSE: "glow-pulse" as const,
  /** Progress ring full-completion glow — pairs with `.circular-complete-glow` + reduced-motion disable. */
  CIRCULAR_COMPLETE_GLOW: "circular-complete-glow" as const,
  /** Progress ring active-generation glow — pairs with `.generate-progress-glow` + reduced-motion disable. */
  GENERATE_PROGRESS_GLOW: "generate-progress-glow" as const,
  /** Progress ring 100% celebration burst — pairs with `.circular-complete-celebration` + reduced-motion disable. */
  CIRCULAR_COMPLETE_CELEBRATION: "circular-complete-celebration" as const,
  /** Page-wide ambient background glow — pairs with `.ambient-glow` + reduced-motion disable. */
  AMBIENT_GLOW: "ambient-glow" as const,
  /** Auto-save success checkmark glow — pairs with `.saved-celebration-glow` + reduced-motion disable. */
  SAVED_CELEBRATION_GLOW: "saved-celebration-glow" as const,
  /** Template card hover glow ring — pairs with `.card-glow-hover` / `::before` hover rules. */
  CARD_GLOW_HOVER: "card-glow-hover" as const,

  /**
   * Skeleton loading CSS class names (Iteration 224).
   *
   * Pairing contract: the write side is a React `className` string in a
   * component, while the read side flows through `index.css` selectors —
   * the base layout/shimmer rules (`.skeleton-block`, `.editor-skeleton*`,
   * `.preview-skeleton*`), the `.skeleton-block--static::after` no-shimmer
   * override, and the `@media (prefers-reduced-motion: reduce)` disable
   * block. CSS cannot import TypeScript constants (Iteration 211 index.html
   * / 222 CSS custom-property precedent), so the two sides are pinned
   * byte-identical by these exact-value tests. A typo on the write side does
   * not throw: the class simply never matches any rule, the skeleton renders
   * unstyled (layout collapse, no shimmer), and the component looks healthy.
   * Multi-site families (EDITOR_SKELETON_* ×2 files, SKELETON_BLOCK ×4 files)
   * must stay identical across every call site or one skeleton looks styled
   * while its twin does not, with zero type errors. Flexy says: no bare
   * skeleton class literals in className strings where a constant family
   * exists!
   */
  /** Base shimmer placeholder block — pairs with `.skeleton-block` + reduced-motion disable. */
  SKELETON_BLOCK: "skeleton-block" as const,
  /** Static (non-shimmering) skeleton variant — pairs with `.skeleton-block--static::after`. */
  SKELETON_BLOCK_STATIC: "skeleton-block--static" as const,
  /** Editor skeleton root layout — pairs with `.editor-skeleton` grid rules. */
  EDITOR_SKELETON: "editor-skeleton" as const,
  /** Editor skeleton line-number gutter — pairs with `.editor-skeleton-gutter`. */
  EDITOR_SKELETON_GUTTER: "editor-skeleton-gutter" as const,
  /** Editor skeleton individual line-number cell — pairs with `.editor-skeleton-line-number`. */
  EDITOR_SKELETON_LINE_NUMBER: "editor-skeleton-line-number" as const,
  /** Editor skeleton code column — pairs with `.editor-skeleton-code`. */
  EDITOR_SKELETON_CODE: "editor-skeleton-code" as const,
  /** Editor skeleton individual code-line row — pairs with `.editor-skeleton-code-line`. */
  EDITOR_SKELETON_CODE_LINE: "editor-skeleton-code-line" as const,
  /** Preview skeleton root layout — pairs with `.preview-skeleton`. */
  PREVIEW_SKELETON: "preview-skeleton" as const,
  /** Preview skeleton heading bar — pairs with `.preview-skeleton-heading`. */
  PREVIEW_SKELETON_HEADING: "preview-skeleton-heading" as const,
  /** Preview skeleton paragraph line — pairs with `.preview-skeleton-line`. */
  PREVIEW_SKELETON_LINE: "preview-skeleton-line" as const,
  /** Preview skeleton subheading bar — pairs with `.preview-skeleton-subheading`. */
  PREVIEW_SKELETON_SUBHEADING: "preview-skeleton-subheading" as const,
  /** Preview skeleton code-block placeholder — pairs with `.preview-skeleton-code-block`. */
  PREVIEW_SKELETON_CODE_BLOCK: "preview-skeleton-code-block" as const,

  /**
   * Custom animation / effect CSS class names (Iteration 225).
   *
   * Pairing contract: the write side is a React `className` string in a
   * component, while the read side flows through `index.css` selectors —
   * the base animation/effect rules (`.form-ready-pulse`,
   * `.stack-card-attention`, `.progress-shimmer::after`, `.tech-chip`, …)
   * and the `@media (prefers-reduced-motion: reduce)` disable block. One
   * family member (`STACK_CARD_ATTENTION`) additionally pairs with a
   * runtime-injected `@keyframes` name in StepStack whose template literal
   * must stay byte-identical to the `.stack-card-attention` animation
   * shorthand. CSS cannot import TypeScript constants (Iteration 211
   * index.html / 222 CSS custom-property precedent), so the two sides are
   * pinned byte-identical by these exact-value tests. A typo on the write
   * side does not throw: the class simply never matches any rule, the
   * animation/shimmer/flash silently never applies (or the reduced-motion
   * disable never engages, leaving motion running for users who opted out),
   * and the component looks healthy. Multi-site families (PROGRESS_SHIMMER
   * ×3, INVALID_FIELD_FLASH ×2, TECH_CHIP ×2) must stay identical across
   * every call site or one element animates while its twin does not, with
   * zero type errors. CONTENT_DOT_BREATHE carries its Tailwind
   * `motion-safe:` variant prefix inline (Iteration 222
   * TECH_TAG_HOVER_GLOW / ICON_HOVER_ROTATE_* contiguous-literal
   * precedent — the JIT content scanner must find the full prefixed token
   * in source or the variant is purged). Flexy says: no bare
   * animation/effect class literals in className strings where a constant
   * family exists!
   */
  /** Form-clear ready pulse on the StepInfo card — pairs with `.form-ready-pulse` + reduced-motion disable. */
  FORM_READY_PULSE: "form-ready-pulse" as const,
  /** StepStack card attention ring — pairs with `.stack-card-attention` + reduced-motion disable + StepStack's injected `@keyframes stack-card-attention`. */
  STACK_CARD_ATTENTION: "stack-card-attention" as const,
  /** Progress-bar shimmer sweep — pairs with `.progress-shimmer::after` + reduced-motion disable. */
  PROGRESS_SHIMMER: "progress-shimmer" as const,
  /** Wizard step activation animation — pairs with `.step-activate` + reduced-motion disable. */
  STEP_ACTIVATE: "step-activate" as const,
  /** Completed-step flash animation — pairs with `.step-complete-flash` + reduced-motion disable. */
  STEP_COMPLETE_FLASH: "step-complete-flash" as const,
  /** Step-number milestone pop — pairs with `.step-count-pop` + reduced-motion disable. */
  STEP_COUNT_POP: "step-count-pop" as const,
  /** Completed-step connector line flash — pairs with `.connector-flash` + reduced-motion disable. */
  CONNECTOR_FLASH: "connector-flash" as const,
  /** Character-counter limit celebration pop — pairs with `.counter-celebrate-pop` + reduced-motion disable. */
  COUNTER_CELEBRATE_POP: "counter-celebrate-pop" as const,
  /** Editor header availability dot breathing ring — full literal includes the Tailwind `motion-safe:` variant prefix; the bare token after the prefix pairs with `.content-dot-breathe` + reduced-motion disable. */
  CONTENT_DOT_BREATHE: "motion-safe:content-dot-breathe" as const,
  /** Invalid-field flash on StepInfo inputs — pairs with `.invalid-field-flash` + reduced-motion disable. */
  INVALID_FIELD_FLASH: "invalid-field-flash" as const,
  /** Tech-stack selection chip — pairs with `.tech-chip` / `.tech-chip.selected` index.css rules. */
  TECH_CHIP: "tech-chip" as const,

  /**
   * Tailwind `animate-*` keyframe utility class names (Iteration 226).
   *
   * Pairing contract: the write side is a React `className` string in a
   * component, while the read side flows through `index.css` custom
   * `.animate-*` rules (or `tailwind.config.js` for `animate-banner-*`),
   * each with a matching `@keyframes` definition and — for the custom
   * family — a `@media (prefers-reduced-motion: reduce)` disable block.
   * Tailwind built-ins (`animate-spin`, `animate-ping`, `animate-pulse`)
   * pair with Tailwind's own generated utilities; the JIT content scanner
   * must still find the full token in source or the utility is purged.
   * CSS cannot import TypeScript constants (Iteration 211 index.html /
   * 222 CSS custom-property precedent), so the two sides are pinned
   * byte-identical by these exact-value tests. A typo on the write side
   * does not throw: the class simply never matches any rule, the
   * animation silently never applies (or the reduced-motion disable never
   * engages), and the component looks healthy. Multi-site families
   * (ANIMATE_FADE_IN ×15, ANIMATE_SLIDE_UP ×6, ANIMATE_GLOW ×5,
   * ANIMATE_SPIN ×5, …) must stay identical across every call site or
   * one element animates while its twin does not, with zero type errors.
   * `MOTION_SAFE_ANIMATE_PULSE` carries its Tailwind `motion-safe:`
   * variant prefix inline (Iteration 222 TECH_TAG_HOVER_GLOW /
   * CONTENT_DOT_BREATHE contiguous-literal precedent — the JIT content
   * scanner must find the full prefixed token or the variant is purged).
   * Flexy says: no bare `animate-*` class literals in className strings
   * where a constant family exists!
   */
  /** Fade-in entrance — pairs with `.animate-fade-in` + reduced-motion disable. */
  ANIMATE_FADE_IN: "animate-fade-in" as const,
  /** Left-slide entrance (Header brand) — pairs with `.animate-fade-in-left` + reduced-motion disable. */
  ANIMATE_FADE_IN_LEFT: "animate-fade-in-left" as const,
  /** Offline banner entrance — pairs with tailwind.config.js `banner-enter` keyframes. */
  ANIMATE_BANNER_ENTER: "animate-banner-enter" as const,
  /** Offline banner exit — pairs with tailwind.config.js `banner-exit` keyframes. */
  ANIMATE_BANNER_EXIT: "animate-banner-exit" as const,
  /** Tailwind built-in ping pulse (save-indicator dot). */
  ANIMATE_PING: "animate-ping" as const,
  /** Tailwind built-in continuous spin (loading spinners). */
  ANIMATE_SPIN: "animate-spin" as const,
  /** Button click ripple — pairs with `.animate-ripple` + reduced-motion disable. */
  ANIMATE_RIPPLE: "animate-ripple" as const,
  /** Tooltip entrance — pairs with `.animate-tooltip-in` + reduced-motion disable. */
  ANIMATE_TOOLTIP_IN: "animate-tooltip-in" as const,
  /** Character-counter over-limit pulse — pairs with `.animate-pulse-scale` + reduced-motion disable. */
  ANIMATE_PULSE_SCALE: "animate-pulse-scale" as const,
  /** Character-counter warning icon pop — pairs with `.animate-warning-icon` + reduced-motion disable. */
  ANIMATE_WARNING_ICON: "animate-warning-icon" as const,
  /** Character-counter compact celebration pop — pairs with `.animate-compact-counter-pop` + reduced-motion disable. */
  ANIMATE_COMPACT_COUNTER_POP: "animate-compact-counter-pop" as const,
  /** Template grid card stagger entrance — pairs with `.animate-card-entrance` + reduced-motion disable. */
  ANIMATE_CARD_ENTRANCE: "animate-card-entrance" as const,
  /** Template grid tech-tag stagger entrance — pairs with `.animate-tag-entrance` + reduced-motion disable. */
  ANIMATE_TAG_ENTRANCE: "animate-tag-entrance" as const,
  /** CTA glow pulse — pairs with `.animate-glow` + reduced-motion disable. */
  ANIMATE_GLOW: "animate-glow" as const,
  /** Upward slide entrance — pairs with `.animate-slide-up` + reduced-motion disable. */
  ANIMATE_SLIDE_UP: "animate-slide-up" as const,
  /** Tailwind built-in pulse — bare token (StepReview indicator dot). */
  ANIMATE_PULSE: "animate-pulse" as const,
  /** Availability-dot pulse gated by Tailwind `motion-safe:` variant — full literal includes the prefix; the bare token after the prefix is `animate-pulse`. */
  MOTION_SAFE_ANIMATE_PULSE: "motion-safe:animate-pulse" as const,
  /** Header logo breathe — pairs with `.animate-logo-breathe` + reduced-motion disable + `html[data-page-hidden]` pause. */
  ANIMATE_LOGO_BREATHE: "animate-logo-breathe" as const,
  /** Right-slide entrance — pairs with `.animate-slide-in-right` + reduced-motion disable. */
  ANIMATE_SLIDE_IN_RIGHT: "animate-slide-in-right" as const,
  /** Right-slide exit (editor close) — pairs with `.animate-slide-out-right` + reduced-motion disable. */
  ANIMATE_SLIDE_OUT_RIGHT: "animate-slide-out-right" as const,
  /** Upward slide exit (templates close) — pairs with `.animate-slide-out-up` + reduced-motion disable. */
  ANIMATE_SLIDE_OUT_UP: "animate-slide-out-up" as const,
  /** Active wizard step pulse — pairs with `.animate-step-pulse` + reduced-motion disable. */
  ANIMATE_STEP_PULSE: "animate-step-pulse" as const,
  /** CTA focus ring sweep — pairs with `.animate-cta-ring` / `::before` + reduced-motion disable. */
  ANIMATE_CTA_RING: "animate-cta-ring" as const,
} as const;

// ============================================================================
// Data Attribute Selectors
// ============================================================================

/**
 * Autofocus data attribute values used for programmatic focus management.
 * These pair with RippleButton's data-autofocus prop to enable keyboard-friendly
 * auto-focus on completion/error states without hardcoded selector strings.
 */
export const AUTOFOCUS_VALUES = {
  COMPLETE: "complete",
  ERROR: "error",
} as const;

// ============================================================================
// Focus Management
// ============================================================================

/** Focusable element selectors for accessibility */
const FOCUSABLE_SELECTORS = [
  `button:not(${HTML_BOOLEAN_ATTRIBUTE_SELECTORS.DISABLED}):not([aria-hidden="${ARIA_HIDDEN_VALUES.TRUE}"])`,
  `a[href]:not([aria-hidden="${ARIA_HIDDEN_VALUES.TRUE}"])`,
  `input:not(${HTML_BOOLEAN_ATTRIBUTE_SELECTORS.DISABLED}):not([type="${HTML_CONTROL_TYPES.HIDDEN}"]):not([aria-hidden="${ARIA_HIDDEN_VALUES.TRUE}"])`,
  `select:not(${HTML_BOOLEAN_ATTRIBUTE_SELECTORS.DISABLED}):not([aria-hidden="${ARIA_HIDDEN_VALUES.TRUE}"])`,
  `textarea:not(${HTML_BOOLEAN_ATTRIBUTE_SELECTORS.DISABLED}):not([aria-hidden="${ARIA_HIDDEN_VALUES.TRUE}"])`,
  `[${DOM_ATTRIBUTES.TAB_INDEX}]:not([${DOM_ATTRIBUTES.TAB_INDEX}="${TAB_INDEX_VALUES.NOT_FOCUSABLE}"]):not(${HTML_BOOLEAN_ATTRIBUTE_SELECTORS.DISABLED}):not([aria-hidden="${ARIA_HIDDEN_VALUES.TRUE}"])`,
  `${HTML_CONTENT_ATTRIBUTE_SELECTORS.CONTENTEDITABLE}:not([aria-hidden="${ARIA_HIDDEN_VALUES.TRUE}"])`,
] as const;

/** Combined selector string for querySelector usage */
export const FOCUSABLE_SELECTOR_STRING = FOCUSABLE_SELECTORS.join(", ");

// ============================================================================
// Screen Reader / Accessibility Labels
// ============================================================================

/**
 * Static accessibility label strings for screen readers.
 * Flexy says: No hardcoded accessibility labels in components!
 */
export const ACCESSIBILITY_LABELS_SKIP = {
  SKIP_TO_MAIN_CONTENT: "Skip to main content",
} as const;

// ============================================================================
// DOM Element IDs
// ============================================================================

/**
 * Canonical IDs for DOM elements that participate in ARIA relationships —
 * an element's `id` and every reference to it (`aria-labelledby`,
 * `aria-describedby`, `aria-controls`, `htmlFor`, skip-link `href`/`data-target`)
 * must share this single source so the pair can never drift apart.
 *
 * Dynamic/template IDs (`tab-${activeTab}`, `${step.key}-locked-hint`,
 * `category-${category}`, `${id}-panel`) compose their affixes from
 * `DYNAMIC_ID_AFFIXES` below so write and read sides stay in lockstep.
 * Deliberately excludes `index.html`-paired runtime IDs (`root`,
 * `skeleton-loader`), which cannot import TypeScript constants.
 *
 * Flexy says: No hardcoded DOM element ID literals in components!
 */
export const DOM_ELEMENT_IDS = {
  /** Target of the skip-to-main-content link; matches `<main>` landmark id. */
  MAIN_CONTENT: "main-content",
  /** Collapsible editor panel toggled by ShowEditorButton / App toolbar. */
  EDITOR_PANEL: "editor-panel",
  CONFIRM_DIALOG_TITLE: "confirm-dialog-title",
  CONFIRM_DIALOG_DESCRIPTION: "confirm-dialog-description",
  HEADER_BRAND_SCROLL_HINT: "header-brand-scroll-hint",
  KEYBOARD_SHORTCUTS_TITLE: "keyboard-shortcuts-title",
  KEYBOARD_SHORTCUTS_TIP: "keyboard-shortcuts-tip",
  OFFLINE_BANNER_DESC: "offline-banner-desc",
  FEATURE_INPUT: "feature-input",
  FEATURE_INPUT_HINT: "feature-input-hint",
  FEATURE_INPUT_COUNTER: "feature-input-counter",
  ADDED_FEATURES_LABEL: "added-features-label",
  SUGGESTIONS_LABEL: "suggestions-label",
  SELECTED_TECH_LABEL: "selected-tech-label",
  // StepInfo wizard form fields — each `id` is paired with its `<label
  // htmlFor>` and/or `aria-describedby` live-region so the association can
  // never drift apart (Iteration 211).
  /** `projectName` text input; label uses `htmlFor`. */
  STEP_INFO_PROJECT_NAME: "projectName",
  /** Persistent character-count description for projectName; referenced by `aria-describedby`. */
  STEP_INFO_PROJECT_NAME_COUNTER: "projectName-counter",
  /** Character-limit live-region for projectName; referenced by `aria-describedby`. */
  STEP_INFO_PROJECT_NAME_WARNING: "projectName-warning",
  /** Min-length error live-region for projectName; referenced by `aria-describedby`. */
  STEP_INFO_PROJECT_NAME_ERROR: "projectName-error",
  /** `description` textarea; label uses `htmlFor`. */
  STEP_INFO_DESCRIPTION: "description",
  /** Persistent character-count description for description; referenced by `aria-describedby`. */
  STEP_INFO_DESCRIPTION_COUNTER: "description-counter",
  /** Characters-needed hint live-region for description; referenced by `aria-describedby`. */
  STEP_INFO_DESCRIPTION_HINT: "description-hint",
  /** Character-limit live-region for description; referenced by `aria-describedby`. */
  STEP_INFO_DESCRIPTION_WARNING: "description-warning",
  /** Min-length error live-region for description; referenced by `aria-describedby`. */
  STEP_INFO_DESCRIPTION_ERROR: "description-error",
  /** `targetAudience` text input; label uses `htmlFor`. */
  STEP_INFO_TARGET_AUDIENCE: "targetAudience",
  /** Persistent character-count description for targetAudience; referenced by `aria-describedby`. */
  STEP_INFO_TARGET_AUDIENCE_COUNTER: "targetAudience-counter",
  /** `constraints` textarea; label uses `htmlFor`. */
  STEP_INFO_CONSTRAINTS: "constraints",
  /** Persistent character-count description for constraints; referenced by `aria-describedby`. */
  STEP_INFO_CONSTRAINTS_COUNTER: "constraints-counter",
} as const;

/**
 * Dynamic DOM ID Affixes
 * Centralized source of truth for the prefix/suffix fragments composed into
 * template-literal DOM element IDs and their ARIA pairings. Each affix
 * participates in a silent-failure pairing contract: the write side is an
 * `id={...}` template and the read side is a *different* surface —
 * `getElementById()`, `aria-labelledby`, `aria-describedby`, or
 * `aria-controls`. A typo on either side does not throw — the lookup
 * returns `null` and the ARIA reference dangles, so:
 * - `TAB_PREFIX` typo → editor tab focus after mount/keyboard-nav/generation
 *   silently no-ops (focus falls to `<body>`) and the tabpanel's
 *   `aria-labelledby` dangles (WCAG 1.3.1 / 2.4.3 regression).
 * - `CATEGORY_PREFIX` typo → tech-stack group `aria-labelledby` dangles so
 *   the group's accessible name is lost.
 * - `LOCKED_HINT_SUFFIX` typo → locked-step `aria-describedby` dangles so
 *   the "step locked" explanation is never announced.
 * - `PANEL_SUFFIX` typo → tab `aria-controls` dangles and the
 *   `[id$="-panel"]` scroll target in StepGenerating matches nothing, so
 *   post-generation focus/scroll silently no-ops.
 *
 * Flexy says: No bare "tab-"/"category-"/"-locked-hint"/"-panel" affix
 * literals in id templates or ARIA references where a constant family exists!
 * Usage: import { DYNAMIC_ID_AFFIXES } from "../config/constants";
 *        id={`${DYNAMIC_ID_AFFIXES.TAB_PREFIX}${id}`}
 *        document.getElementById(`${DYNAMIC_ID_AFFIXES.TAB_PREFIX}${tabId}`)
 */
export const DYNAMIC_ID_AFFIXES = {
  /** Prefix for editor tab button IDs (`tab-blueprint`, `tab-tasks`) */
  TAB_PREFIX: "tab-" as const,
  /** Prefix for tech-stack category heading/group IDs (`category-frontend`, …) */
  CATEGORY_PREFIX: "category-" as const,
  /** Suffix for locked-step hint live-region IDs (`info-locked-hint`, …) */
  LOCKED_HINT_SUFFIX: "-locked-hint" as const,
  /** Suffix for editor tabpanel IDs (`blueprint-panel`, `tasks-panel`) */
  PANEL_SUFFIX: "-panel" as const,
} as const;

// ============================================================================
// Last Saved Display Messages
// ============================================================================

/**
 * Relative time message templates for last saved display
 * Flexy says: No hardcoded time strings - everything configurable!
 */
export const LAST_SAVED_MESSAGES = {
  JUST_NOW: "Saved just now",
  SECONDS_AGO: (seconds: number) => `Saved ${seconds}s ago`,
  MINUTES_AGO: (minutes: number) => `Saved ${minutes}m ago`,
  HOURS_AGO: (hours: number) => `Saved ${hours}h ago`,
  DAYS_AGO: (days: number) => `Saved ${days}d ago`,
  LONG_AGO: "Saved a while ago",
  JUST_NOW_THRESHOLD_S: 10,
  DAYS_LONG_AGO_THRESHOLD: 30,
} as const;

// ============================================================================
// Focus Announcer
// ============================================================================

/**
 * Focus announcer templates for screen reader step announcements
 * Flexy says: No hardcoded announcer text - everything configurable!
 */
export const FOCUS_ANNOUNCER = {
  STEP_CHANGE: (stepLabel: string) => `Now on ${stepLabel} step`,
  LIVE_REGION_CLASS: "sr-only",
} as const;

// ============================================================================
// Editor Announcer
// ============================================================================

/**
 * Announcer templates for screen reader editor notifications
 * Flexy says: No hardcoded announcer text - everything configurable!
 */
export const EDITOR_ANNOUNCER = {
  OPENED: "Editor panel opened",
  OPENED_WITH_CONTENT: (tabName: string) =>
    `Editor opened with ${tabName} content ready for review and editing`,
  /** Screen reader label shown while content is being generated via SSE */
  SKELETON_GENERATING: "Content is being generated",
  /** Screen reader label shown on the preview skeleton while content is being generated */
  PREVIEW_SKELETON_GENERATING: "Preview content is being generated",
  /** Screen reader label announced when background generation is actively running while editor is hidden */
  GENERATING_IN_BACKGROUND: "Generation is currently running in the background",
  /** Screen reader label announced when generated content is ready to view */
  CONTENT_READY: "Generated content is ready to view",
} as const;

// ============================================================================
// Accessibility Events
// ============================================================================

/**
 * Custom window event names for cross-component accessibility coordination.
 * Used to notify useReducedMotion hook consumers when the in-app reduced
 * motion override changes (localStorage "storage" events do not fire in the
 * same tab that made the change).
 */
export const ACCESSIBILITY_EVENTS = {
  REDUCED_MOTION_CHANGE: "blueprintify:reduced-motion-change",
} as const;

// ============================================================================
// Runtime Test IDs
// ============================================================================

/**
 * Runtime `data-testid` values for screen-reader announcer live regions
 * (Iteration 227).
 *
 * Pairing contract: the write side is a React `data-testid={...}` value in a
 * component, while the read side flows through Testing Library's
 * `getByTestId`/`findByTestId` in co-located test files. JSX requires a
 * literal attribute *name* (`data-testid=` — Iteration 206/216 precedent),
 * but the attribute *value* composes from this family. A typo on either side
 * does not throw: the query returns null and the assertion fails only when
 * the test runs — while the live region still renders and announces
 * correctly at runtime, masking the drift. Multi-site families
 * (`PASTE_TRUNCATION_ANNOUNCER` ×2 across StepInfo + StepFeatures) must stay
 * identical across every call site or one step's announcer becomes
 * unqueryable while the other still matches, with zero type errors.
 * Flexy says: no bare data-testid value literals in runtime source where a
 * constant family exists!
 *
 * Usage: import { TEST_IDS } from "../config/constants";
 *        <div data-testid={TEST_IDS.FORM_READY_ANNOUNCER} …>
 *        screen.getByTestId(TEST_IDS.FORM_READY_ANNOUNCER)
 */
export const TEST_IDS = {
  /** StepFeatures clear-all assertive announcer live region. */
  CLEAR_FEATURES_ANNOUNCER: "clear-features-announcer" as const,
  /** Paste-truncation polite announcer — multi-site: StepInfo + StepFeatures. */
  PASTE_TRUNCATION_ANNOUNCER: "paste-truncation-announcer" as const,
  /** StepInfo form-ready polite announcer live region. */
  FORM_READY_ANNOUNCER: "form-ready-announcer" as const,
} as const;

// ============================================================================
// Data Attribute Selectors
// ============================================================================

/**
 * Selector strings for runtime `querySelector` reads of `data-*` attributes
 * (Iterations 227 + 228).
 *
 * Pairing contract: the write side is a React JSX attribute name in a
 * component, while the read side flows through `document.querySelector` in
 * runtime source. JSX requires a literal attribute name (Iteration 206/216
 * precedent), so the write side stays a bare literal and is pinned
 * byte-identical to these exact-value tests. A typo on either side does not
 * throw: `querySelector` returns `null` and the optional-chained call
 * silently no-ops — concretely, `EDITOR_TOGGLE` drift means the FAB never
 * regains focus after the editor closes (WCAG 2.4.3 Focus Order regression)
 * while the button still renders and clicks normally; `AUTOFOCUS_COMPLETE`/
 * `AUTOFOCUS_ERROR` drift means post-generation focus falls to `<body>`
 * instead of the "View in Editor" / "Try Again" CTA (WCAG 2.4.3), and
 * `data-view-mode` drift means keyboard arrow navigation through the
 * view-mode radios never restores focus to the next radio. Flexy says: no
 * bare `[data-*]` selector string literals in querySelector/closest calls
 * where a constant family exists!
 *
 * Usage: import { DATA_SELECTORS } from "../config/constants";
 *        document.querySelector(DATA_SELECTORS.EDITOR_TOGGLE)?.focus()
 *        document.querySelector(DATA_SELECTORS.AUTOFOCUS_COMPLETE)?.focus()
 */
export const DATA_SELECTORS = {
  /** ShowEditorButton FAB — pairs with the bare `data-editor-toggle` JSX write side. */
  EDITOR_TOGGLE: "[data-editor-toggle]" as const,
  /** Post-generation "View in Editor" CTA — pairs with the bare `data-autofocus`
   *  JSX write side on StepGenerating's complete-state button. */
  AUTOFOCUS_COMPLETE: `[${DOM_ATTRIBUTES.AUTOFOCUS}="${AUTOFOCUS_VALUES.COMPLETE}"]`,
  /** Post-generation "Try Again" CTA — pairs with the bare `data-autofocus`
   *  JSX write side on StepGenerating's error-state button. */
  AUTOFOCUS_ERROR: `[${DOM_ATTRIBUTES.AUTOFOCUS}="${AUTOFOCUS_VALUES.ERROR}"]`,
} as const;

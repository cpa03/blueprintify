/**
 * Step 3: Feature Selection
 *
 * Third step in the 5-step wizard for selecting project features.
 * Allows users to choose from suggested features or add custom ones.
 *
 * Features:
 * - Pre-defined feature suggestions (auth, API, testing, etc.)
 * - Custom feature input with add button
 * - Add all suggestions with one click for bulk selection
 * - Visual feedback when features are added
 * - Clear all functionality
 * - Feature count display
 *
 * @module components/wizard/StepFeatures
 * @see {@link SUGGESTED_FEATURES} - Available feature suggestions
 * @see {@link useWizardStore} - Wizard state management
 *
 * @example
 * ```tsx
 * <StepFeatures />
 * ```
 */

import {
  ANIMATION_DIRECTIONS,
  ANIMATION_ENTRANCE_DELAYS,
  ARIA_ATOMIC_VALUES,
  ARIA_HIDDEN_VALUES,
  ARIA_LIVE_VALUES,
  ARIA_ROLES,
  DISPLAY_SYMBOLS,
  ENTER_KEY_HINTS,
  FRAMER_TYPE,
  HTML_AUTOCOMPLETE_VALUES,
  HTML_AUTOCAPITALIZE_VALUES,
  HTML_AUTOCORRECT_VALUES,
  HTML_CONTROL_TYPES,
  HTML_TEXT_DIRECTION,
  ICON_PATHS,
  KEYBOARD_EVENT_KEYS,
  MODIFIER_KEYS,
  SHORTCUT_DESCRIPTIONS,
  DATA_BOOLEAN_VALUES,
  DIRECTION,
} from "@blueprint/shared/config";
import { useState, useCallback, useMemo, useRef, useEffect, memo } from "react";
import * as motion from "framer-motion/m";
import { AnimatePresence } from "framer-motion";
import { ANIMATION_SCALE, ANIMATION_OPACITY, ANIMATION_Y_OFFSET } from "@blueprint/shared";
import { useWizardStore } from "../../store";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { usePasteTruncation } from "../../hooks/usePasteTruncation";
import {
  SUGGESTED_FEATURES,
  FORM_LIMITS,
  TIMEOUTS,
  SPRING_CONFIG,
  HOVER_SCALE,
  TAP_SCALE,
  UI_CONTENT,
  ANIMATION,
  EASING,
  STAGGER_CONFIG,
  SCALE_PULSE,
  CSS_CLASSES,
  DOM_ELEMENT_IDS,
  FOCUS_ANNOUNCER,
  TEST_IDS,
} from "../../config/constants";
import { TRANSFORMS } from "../../config/theme";
import { pageTransition, transitions, type AnimationDirection } from "../../utils/motion";
import { RippleButton } from "../RippleButton";
import { KeyboardShortcutTooltip } from "../SmartTooltip";
import { CharacterCounterCompact } from "../CharacterCounter";
import { Icon } from "../Icon";
import {
  getModifierLabel,
  getAltKeyLabel,
  getAriaShortcutKey,
  getWizardNextAriaKeyshortcuts,
} from "../../lib/platform";
import { ACCESSIBILITY_LABELS } from "../../config/constants/content";
import { SVG_ICON_DEFAULTS, TAB_INDEX_IDL } from "@blueprint/shared/config";
import { ANIMATE_PRESENCE_MODES, MOTION_VARIANT_STATES } from "@blueprint/shared/config";

interface StepFeaturesProps {
  direction?: AnimationDirection;
}

export const StepFeatures = memo(function StepFeatures({
  direction = ANIMATION_DIRECTIONS.FORWARD,
}: StepFeaturesProps): JSX.Element {
  const shouldReduceMotion = useReducedMotion();
  const [newFeature, setNewFeature] = useState("");
  const [justAdded, setJustAdded] = useState<string | null>(null);
  const [showAllAddedMsg, setShowAllAddedMsg] = useState(false);
  const [clearAnnouncement, setClearAnnouncement] = useState("");
  const featureInputRef = useRef<HTMLInputElement>(null);
  // Maps each added feature to its remove button so focus can be restored after
  // a suggestion chip is activated. The activated chip unmounts immediately
  // (it's filtered out of `suggestedNotAdded`), which would otherwise silently
  // drop keyboard focus to <body> (WCAG 2.4.3 Focus Order).
  const removeFeatureButtonRefs = useRef(new Map<string, HTMLButtonElement>());
  const features = useWizardStore((s) => s.features);
  const addFeature = useWizardStore((s) => s.addFeature);
  const removeFeature = useWizardStore((s) => s.removeFeature);
  const clearFeatures = useWizardStore((s) => s.clearFeatures);
  const nextStep = useWizardStore((s) => s.nextStep);
  const prevStep = useWizardStore((s) => s.prevStep);
  const modifierKey = getModifierLabel();
  const featurePaste = usePasteTruncation(newFeature, FORM_LIMITS.FEATURE.MAX);

  const isAtMaxCount = features.length >= FORM_LIMITS.FEATURE.MAX_COUNT;

  const handleAddFeature = useCallback(() => {
    if (newFeature.trim() && !isAtMaxCount) {
      const trimmed = newFeature.trim();
      addFeature(trimmed);
      setNewFeature("");
      // Show visual feedback
      setJustAdded(trimmed);
      setTimeout(() => setJustAdded(null), TIMEOUTS.TOAST_NOTIFICATION);
      // Return focus to the input so users can quickly chain-add multiple features
      requestAnimationFrame(() => {
        featureInputRef.current?.focus();
      });
    }
  }, [newFeature, addFeature, isAtMaxCount]);

  const handleSuggestionAdd = useCallback(
    (feature: string) => {
      addFeature(feature);
      setJustAdded(feature);
      setTimeout(() => setJustAdded(null), TIMEOUTS.TOAST_NOTIFICATION);
      // The activated suggestion chip unmounts as soon as the feature is added
      // (it's filtered out of `suggestedNotAdded`), which would silently drop
      // keyboard focus to <body>. Restore focus to the newly-added feature's
      // remove button so keyboard and screen-reader users keep their place
      // (WCAG 2.4.3 Focus Order) and can immediately undo the addition.
      requestAnimationFrame(() => {
        removeFeatureButtonRefs.current.get(feature)?.focus();
      });
    },
    [addFeature]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === KEYBOARD_EVENT_KEYS.ENTER) {
        e.preventDefault();
        handleAddFeature();
      }
    },
    [handleAddFeature]
  );

  const isInFeatures = useCallback(
    (feature: string) => features.some((f: string) => f.toLowerCase() === feature.toLowerCase()),
    [features]
  );

  const prevFeaturesLengthRef = useRef(features.length);
  useEffect(() => {
    if (prevFeaturesLengthRef.current > 0 && features.length === 0) {
      featureInputRef.current?.focus();
    }
    prevFeaturesLengthRef.current = features.length;
  }, [features.length]);

  const handleClearAllFeatures = useCallback(() => {
    clearFeatures();
    // The clear-all button unmounts as soon as the feature list empties
    // (it's rendered under `features.length > 0`), so keyboard and
    // screen-reader users get no confirmation the action landed. Announce
    // it explicitly — mirrors StepInfo's clear-all live region.
    setClearAnnouncement(ACCESSIBILITY_LABELS.WIZARD_FEATURES.CLEAR_ALL_ANNOUNCEMENT);
  }, [clearFeatures]);

  // Clear the announcement after screen readers have had time to announce it,
  // preventing stale text from accumulating in the live region.
  useEffect(() => {
    if (!clearAnnouncement) return;
    const timer = setTimeout(() => setClearAnnouncement(""), TIMEOUTS.LIVE_REGION_CLEAR);
    return () => clearTimeout(timer);
  }, [clearAnnouncement]);

  const suggestedNotAdded = useMemo(
    () => SUGGESTED_FEATURES.filter((f: string) => !isInFeatures(f)),
    [isInFeatures]
  );

  const handleAddAllSuggestions = useCallback(() => {
    // Re-activation guard: the button uses aria-disabled (not native
    // `disabled`) to keep focus after activation (WCAG 2.4.3), so blocking
    // double activation is this handler's job — see the button below.
    if (showAllAddedMsg || isAtMaxCount) return;
    const suggestionsToAdd = suggestedNotAdded;
    if (suggestionsToAdd.length === 0) return;

    suggestionsToAdd.forEach((feature: string) => addFeature(feature));

    // Stagger justAdded animation across chips (120ms apart) so each
    // suggestion gets individual visual feedback instead of disappearing
    // silently — a cascade that confirms every item was added.
    suggestionsToAdd.forEach((feature, index) => {
      setTimeout(() => {
        setJustAdded(feature);
        setTimeout(() => setJustAdded(null), TIMEOUTS.TOAST_NOTIFICATION);
      }, index * 120);
    });

    setShowAllAddedMsg(true);
    setTimeout(() => setShowAllAddedMsg(false), TIMEOUTS.TOAST_NOTIFICATION);
  }, [suggestedNotAdded, addFeature, showAllAddedMsg, isAtMaxCount]);

  return (
    <motion.div
      {...pageTransition(direction)}
      className="space-y-6"
      data-reduced-motion={
        shouldReduceMotion ? DATA_BOOLEAN_VALUES.TRUE : DATA_BOOLEAN_VALUES.FALSE
      }
      data-can-proceed={DATA_BOOLEAN_VALUES.TRUE}
      data-features-count={features.length}
      data-is-max-count={isAtMaxCount ? DATA_BOOLEAN_VALUES.TRUE : DATA_BOOLEAN_VALUES.FALSE}
    >
      <div>
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-2xl font-bold text-white">{UI_CONTENT.WIZARD.STEP_FEATURES.TITLE}</h2>
          <div className="flex items-center gap-2 text-sm">
            <motion.span
              key={features.length}
              className={`tabular-nums ${features.length === 0 ? "text-accent-pink" : "text-dark-400"}`}
              initial={{ scale: ANIMATION_SCALE.POP_IN, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: FRAMER_TYPE.SPRING, ...SPRING_CONFIG.COUNTER_FLIP }}
            >
              {features.length}
            </motion.span>
            <span className="text-dark-500">
              {UI_CONTENT.WIZARD.STEP_FEATURES.FEATURES_COUNT(features.length)}
            </span>
          </div>
        </div>
        <p className="text-dark-400">{UI_CONTENT.WIZARD.STEP_FEATURES.SUBTITLE}</p>
      </div>

      <div className="glass-card p-6 space-y-5">
        {/* Add custom feature */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label htmlFor={DOM_ELEMENT_IDS.FEATURE_INPUT} className="label mb-0">
              {UI_CONTENT.WIZARD.STEP_FEATURES.ADD_FEATURE_LABEL}
            </label>
            <div className="flex items-center gap-3">
              <CharacterCounterCompact
                current={newFeature.length}
                max={FORM_LIMITS.FEATURE.MAX}
                descriptionId={DOM_ELEMENT_IDS.FEATURE_INPUT_COUNTER}
              />
              <span
                id={DOM_ELEMENT_IDS.FEATURE_INPUT_HINT}
                className="text-xs text-dark-500 flex items-center gap-1"
              >
                <kbd className="px-1.5 py-0.5 bg-dark-700 rounded text-dark-400 font-mono text-xs">
                  Enter
                </kbd>
                to add
              </span>
            </div>
          </div>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <input
                ref={featureInputRef}
                id={DOM_ELEMENT_IDS.FEATURE_INPUT}
                type={HTML_CONTROL_TYPES.TEXT}
                autoComplete={HTML_AUTOCOMPLETE_VALUES.OFF}
                // Mobile keyboard hygiene: feature names are short technical
                // tokens ("auth", "SSO", "rate limiting"). Without these,
                // iOS/Android autocapitalize each word and Safari autocorrect
                // rewrites tokens ("auth" -> "author"), mangling the added
                // feature. spellCheck={false} also matches the same inputs:
                // without it the browser red-underlines acronyms and coined
                // terms ("SSO", "OAuth", "rate-limiting") mid-typing.
                // Matches the autoCapitalize/autoCorrect/spellCheck pattern
                // on StepInfo's projectName/targetAudience inputs.
                autoCapitalize={HTML_AUTOCAPITALIZE_VALUES.OFF}
                autoCorrect={HTML_AUTOCORRECT_VALUES.OFF}
                spellCheck={false}
                enterKeyHint={ENTER_KEY_HINTS.DONE}
                dir={HTML_TEXT_DIRECTION.AUTO}
                value={newFeature}
                onPaste={featurePaste.handlePaste}
                onChange={(e) => setNewFeature(e.target.value.slice(0, FORM_LIMITS.FEATURE.MAX))}
                onKeyDown={handleKeyDown}
                placeholder={
                  isAtMaxCount
                    ? UI_CONTENT.WIZARD.STEP_FEATURES.MAX_FEATURES_REACHED
                    : UI_CONTENT.WIZARD.STEP_FEATURES.ADD_FEATURE_PLACEHOLDER
                }
                className={`input-field w-full pr-10 ${isAtMaxCount ? "border-accent-pink focus:border-accent-pink focus:ring-accent-pink/20 opacity-60 cursor-not-allowed" : newFeature.length >= FORM_LIMITS.FEATURE.MAX ? "border-accent-pink focus:border-accent-pink focus:ring-accent-pink/20" : ""}`}
                aria-label={ACCESSIBILITY_LABELS.WIZARD_FEATURES.NEW_FEATURE_NAME}
                aria-describedby={`${DOM_ELEMENT_IDS.FEATURE_INPUT_COUNTER} ${DOM_ELEMENT_IDS.FEATURE_INPUT_HINT}`}
                maxLength={FORM_LIMITS.FEATURE.MAX}
                readOnly={isAtMaxCount}
                tabIndex={isAtMaxCount ? TAB_INDEX_IDL.NOT_FOCUSABLE : TAB_INDEX_IDL.TABBABLE}
              />
              <AnimatePresence>
                {newFeature && (
                  <motion.button
                    type={HTML_CONTROL_TYPES.BUTTON}
                    initial={{ opacity: 0, scale: ANIMATION_SCALE.STANDARD }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: ANIMATION_SCALE.STANDARD }}
                    transition={transitions.fast}
                    onClick={() => setNewFeature("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-500 hover:text-dark-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50 transition-colors p-1 rounded-md hover:bg-dark-700/50"
                    aria-label={ACCESSIBILITY_LABELS.WIZARD_FEATURES.CLEAR_FEATURE_INPUT}
                    title={ACCESSIBILITY_LABELS.WIZARD_FEATURES.CLEAR_FEATURE_INPUT}
                  >
                    <Icon name="close" className="w-4 h-4" />
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
            <RippleButton
              onClick={handleAddFeature}
              disabled={!newFeature.trim() || isAtMaxCount}
              className="btn-primary px-4"
              ariaLabel={ACCESSIBILITY_LABELS.WIZARD_FEATURES.ADD_FEATURE}
            >
              <Icon name="plus" className="w-5 h-5" />
            </RippleButton>
          </div>
          {/* Max count reached warning */}
          <AnimatePresence>
            {isAtMaxCount && (
              <motion.p
                role={ARIA_ROLES.STATUS}
                initial={{ opacity: 0, y: ANIMATION_Y_OFFSET.RISE_TINY }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: ANIMATION_Y_OFFSET.RISE_TINY }}
                transition={{ duration: ANIMATION.NORMAL, ease: EASING.easeOut }}
                className="text-xs text-accent-pink mt-1 flex items-center gap-1"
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
                    strokeWidth={SVG_ICON_DEFAULTS.STROKE_WIDTH_DEFAULT}
                    d={ICON_PATHS.WARNING}
                  />
                </svg>
                {/* Visible terse message. The richer actionable message is
                    announced to screen readers via the sr-only span below,
                    without duplicating the terse prefix. */}
                <span aria-hidden={ARIA_HIDDEN_VALUES.TRUE}>
                  {UI_CONTENT.WIZARD.STEP_FEATURES.MAX_FEATURES_REACHED}
                </span>
                <span className={CSS_CLASSES.SR_ONLY}>
                  {ACCESSIBILITY_LABELS.WIZARD_FEATURES.MAX_FEATURES_REACHED_ARIA}
                </span>
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Added features */}
        {features.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="label mb-0" id={DOM_ELEMENT_IDS.ADDED_FEATURES_LABEL}>
                {UI_CONTENT.WIZARD.STEP_FEATURES.YOUR_FEATURES_LABEL} ({features.length})
              </label>
              <button
                onClick={handleClearAllFeatures}
                // px-2 py-1 grows the button to a 24×24 touch target (WCAG 2.2
                // SC 2.5.8 AA); the previous px-1 with no vertical padding left
                // it ~16px tall. Matches StepInfo's clear-all button, which pads
                // to 24×24 the same way.
                className="text-xs text-accent-pink hover:text-accent-pink/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-pink/50 rounded px-2 py-1 transition-colors flex items-center gap-1"
                aria-label={ACCESSIBILITY_LABELS.WIZARD_FEATURES.CLEAR_ALL_FEATURES}
              >
                <svg
                  className="w-3 h-3"
                  fill={SVG_ICON_DEFAULTS.FILL_NONE}
                  stroke={SVG_ICON_DEFAULTS.STROKE_CURRENT}
                  viewBox={SVG_ICON_DEFAULTS.VIEW_BOX}
                  aria-hidden={ARIA_HIDDEN_VALUES.TRUE}
                >
                  <path
                    strokeLinecap={SVG_ICON_DEFAULTS.STROKE_LINECAP_ROUND}
                    strokeLinejoin={SVG_ICON_DEFAULTS.STROKE_LINEJOIN_ROUND}
                    strokeWidth={SVG_ICON_DEFAULTS.STROKE_WIDTH_DEFAULT}
                    d={ICON_PATHS.TRASH}
                  />
                </svg>
                {UI_CONTENT.BUTTONS.CLEAR_ALL}
              </button>
            </div>
            <div
              className="flex flex-wrap gap-2"
              role={ARIA_ROLES.LIST}
              aria-labelledby={DOM_ELEMENT_IDS.ADDED_FEATURES_LABEL}
            >
              <AnimatePresence mode={ANIMATE_PRESENCE_MODES.POP_LAYOUT}>
                {features.map((feature, index) => {
                  const isJustAdded = feature === justAdded;
                  const staggerDelay = index * STAGGER_CONFIG.FEATURES_CHIP.STAGGER_S;
                  return (
                    <motion.span
                      key={feature}
                      layout
                      initial={{ opacity: 0, scale: ANIMATION_SCALE.STANDARD }}
                      animate={{
                        opacity: 1,
                        scale: isJustAdded ? SCALE_PULSE.GENTLE : 1,
                        transition: isJustAdded
                          ? { duration: ANIMATION.MEDIUM_SLOW, ease: EASING.easeOut }
                          : {
                              type: FRAMER_TYPE.SPRING,
                              ...SPRING_CONFIG.DEFAULT,
                              delay: staggerDelay,
                            },
                      }}
                      exit={{
                        opacity: 0,
                        scale: ANIMATION_SCALE.STANDARD,
                        transition: { duration: ANIMATION.NORMAL, ease: EASING.easeOut },
                      }}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-colors duration-300 ${
                        isJustAdded
                          ? "bg-accent-emerald/20 border border-accent-emerald/50 text-accent-emerald"
                          : "bg-primary-500/20 border border-primary-500/30 text-primary-300"
                      }`}
                      role={ARIA_ROLES.LISTITEM}
                      // dir=auto: feature text is free-typed user input, so an
                      // RTL entry (Arabic, Hebrew, …) must set the chip's base
                      // direction itself — otherwise the ✓ prefix and remove
                      // button render on the wrong side of the text. Matches
                      // the feature input above and StepReview's list item.
                      dir={HTML_TEXT_DIRECTION.AUTO}
                    >
                      <span className="text-accent-emerald" aria-hidden={ARIA_HIDDEN_VALUES.TRUE}>
                        ✓
                      </span>
                      {feature}
                      <button
                        ref={(el) => {
                          if (el) {
                            removeFeatureButtonRefs.current.set(feature, el);
                          } else {
                            removeFeatureButtonRefs.current.delete(feature);
                          }
                        }}
                        onClick={() => removeFeature(feature)}
                        // p-1 grows the bare 16px icon to a 24×24 hit area (WCAG 2.2
                        // SC 2.5.8 AA); -m-1 keeps the chip layout unchanged. Same
                        // pattern as StepInfo clear buttons and StepStack remove chips.
                        className="p-1 -m-1 hover:text-accent-pink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-pink/50 rounded transition-colors group"
                        aria-label={ACCESSIBILITY_LABELS.WIZARD_FEATURES.REMOVE_FEATURE(feature)}
                      >
                        <Icon name="close" className={CSS_CLASSES.ICON_HOVER_ROTATE_90} />
                      </button>
                    </motion.span>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        )}

        {/* Suggestions — hidden when at max count to avoid showing "add" actions that can't be used */}
        {!isAtMaxCount && (suggestedNotAdded.length > 0 || showAllAddedMsg) && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="label mb-0" id={DOM_ELEMENT_IDS.SUGGESTIONS_LABEL}>
                {UI_CONTENT.WIZARD.STEP_FEATURES.QUICK_ADD_LABEL}
              </label>
              <motion.button
                type={HTML_CONTROL_TYPES.BUTTON}
                onClick={handleAddAllSuggestions}
                // aria-disabled (not native disabled): the native attribute
                // drops focus to <body> the instant this button flips to
                // "All added!" on activation, stranding keyboard users
                // (WCAG 2.4.3). handleAddAllSuggestions guards re-activation
                // instead. Mirrors the StepInfo Next / TemplateGrid pattern.
                aria-disabled={showAllAddedMsg || isAtMaxCount}
                whileHover={
                  shouldReduceMotion || showAllAddedMsg || isAtMaxCount ? {} : HOVER_SCALE.GENTLE
                }
                whileTap={
                  shouldReduceMotion || showAllAddedMsg || isAtMaxCount ? {} : TAP_SCALE.GENTLE
                }
                transition={{ type: FRAMER_TYPE.SPRING, ...SPRING_CONFIG.SNAPPY }}
                className={`text-xs rounded px-2 py-1 transition-all duration-300 flex items-center gap-1 ${
                  showAllAddedMsg
                    ? "bg-accent-emerald/15 text-accent-emerald border border-accent-emerald/30"
                    : "text-primary-400 hover:text-primary-300 bg-primary-500/10 hover:bg-primary-500/20"
                } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50`}
                aria-label={
                  showAllAddedMsg
                    ? ACCESSIBILITY_LABELS.WIZARD_FEATURES.ALL_SUGGESTIONS_ADDED
                    : ACCESSIBILITY_LABELS.WIZARD_FEATURES.ADD_ALL_SUGGESTIONS
                }
              >
                <AnimatePresence mode={ANIMATE_PRESENCE_MODES.WAIT}>
                  {showAllAddedMsg ? (
                    <motion.span
                      key="checkmark"
                      className="inline-flex items-center gap-1"
                      initial={{ scale: ANIMATION_SCALE.POP_IN, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: ANIMATION_SCALE.POP_IN, opacity: 0 }}
                      transition={{ type: FRAMER_TYPE.SPRING, ...SPRING_CONFIG.CHECKMARK }}
                    >
                      <svg
                        className="w-3.5 h-3.5"
                        fill={SVG_ICON_DEFAULTS.FILL_NONE}
                        stroke={SVG_ICON_DEFAULTS.STROKE_CURRENT}
                        viewBox={SVG_ICON_DEFAULTS.VIEW_BOX}
                        aria-hidden={ARIA_HIDDEN_VALUES.TRUE}
                      >
                        <path
                          strokeLinecap={SVG_ICON_DEFAULTS.STROKE_LINECAP_ROUND}
                          strokeLinejoin={SVG_ICON_DEFAULTS.STROKE_LINEJOIN_ROUND}
                          strokeWidth={SVG_ICON_DEFAULTS.STROKE_WIDTH_DEFAULT}
                          d={ICON_PATHS.CHECKMARK}
                        />
                      </svg>
                      {UI_CONTENT.WIZARD.STEP_FEATURES.ALL_SUGGESTIONS_ADDED}
                    </motion.span>
                  ) : (
                    <motion.span
                      key="plus"
                      className="inline-flex items-center gap-1"
                      initial={{ scale: ANIMATION_SCALE.POP_IN, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: ANIMATION_SCALE.POP_IN, opacity: 0 }}
                      transition={{ type: FRAMER_TYPE.SPRING, ...SPRING_CONFIG.CHECKMARK }}
                    >
                      <Icon name="plus" className="w-3.5 h-3.5" />
                      {UI_CONTENT.WIZARD.STEP_FEATURES.ADD_ALL_SUGGESTIONS}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
            <motion.div
              className="flex flex-wrap gap-2"
              role={ARIA_ROLES.GROUP}
              aria-labelledby={DOM_ELEMENT_IDS.SUGGESTIONS_LABEL}
              initial={MOTION_VARIANT_STATES.HIDDEN}
              animate={MOTION_VARIANT_STATES.VISIBLE}
              variants={{
                [MOTION_VARIANT_STATES.HIDDEN]: {},
                [MOTION_VARIANT_STATES.VISIBLE]: {
                  transition: {
                    staggerChildren: STAGGER_CONFIG.FEATURES_CHIP.STAGGER_S,
                    delayChildren: ANIMATION.SUBTLE_MOVE,
                  },
                },
              }}
            >
              {suggestedNotAdded.map((feature) => {
                const isJustAdded = justAdded === feature;
                return (
                  <motion.button
                    key={feature}
                    onClick={() => handleSuggestionAdd(feature)}
                    onKeyDown={(e) => {
                      if (
                        e.key === KEYBOARD_EVENT_KEYS.ENTER ||
                        e.key === KEYBOARD_EVENT_KEYS.SPACE
                      ) {
                        e.preventDefault();
                        handleSuggestionAdd(feature);
                      }
                    }}
                    layout
                    variants={{
                      [MOTION_VARIANT_STATES.HIDDEN]: { opacity: 0, scale: ANIMATION_SCALE.CARD },
                      [MOTION_VARIANT_STATES.VISIBLE]: {
                        opacity: 1,
                        scale: 1,
                        transition: {
                          type: FRAMER_TYPE.SPRING,
                          ...SPRING_CONFIG.SUBTLE_BOUNCE,
                        },
                      },
                    }}
                    whileHover={shouldReduceMotion ? {} : HOVER_SCALE.STANDARD}
                    whileTap={shouldReduceMotion ? {} : TAP_SCALE.STANDARD}
                    className={`${CSS_CLASSES.TECH_CHIP} relative overflow-hidden hover:border-accent-emerald/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-dark-950`}
                    aria-label={ACCESSIBILITY_LABELS.WIZARD_FEATURES.ADD_SUGGESTION(feature)}
                    animate={
                      isJustAdded
                        ? {
                            scale: SCALE_PULSE.SECTION_BADGE,
                            transition: { duration: ANIMATION.SEMI_SLOW, ease: EASING.easeOut },
                          }
                        : {}
                    }
                  >
                    <AnimatePresence>
                      {isJustAdded && (
                        <motion.div
                          initial={{ scale: 0, opacity: ANIMATION_OPACITY.SUBTLE }}
                          animate={{ scale: ANIMATION_SCALE.ATTENTION_RING, opacity: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: ANIMATION.SLOW, ease: EASING.easeOut }}
                          className="absolute inset-0 rounded-full bg-accent-emerald/30 pointer-events-none"
                          style={{ transformOrigin: TRANSFORMS.ORIGIN_CENTER }}
                        />
                      )}
                    </AnimatePresence>
                    <AnimatePresence>
                      {isJustAdded && (
                        <motion.div
                          initial={{ scale: ANIMATION_SCALE.STANDARD, opacity: 1 }}
                          animate={{ scale: ANIMATION_SCALE.BADGE_EXPAND, opacity: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: ANIMATION.MEDIUM_SLOW, ease: EASING.easeOut }}
                          className="absolute inset-0 rounded-full border-2 border-accent-emerald pointer-events-none"
                        />
                      )}
                    </AnimatePresence>
                    <span className="relative z-10 flex items-center gap-1.5">
                      <AnimatePresence mode={ANIMATE_PRESENCE_MODES.WAIT}>
                        {isJustAdded ? (
                          <motion.svg
                            key="checkmark"
                            className="w-4 h-4"
                            fill={SVG_ICON_DEFAULTS.FILL_NONE}
                            stroke={SVG_ICON_DEFAULTS.STROKE_CURRENT}
                            viewBox={SVG_ICON_DEFAULTS.VIEW_BOX}
                            aria-hidden={ARIA_HIDDEN_VALUES.TRUE}
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            exit={{ scale: 0, rotate: 180 }}
                            transition={{ type: FRAMER_TYPE.SPRING, ...SPRING_CONFIG.CHECKMARK }}
                          >
                            <motion.path
                              strokeLinecap={SVG_ICON_DEFAULTS.STROKE_LINECAP_ROUND}
                              strokeLinejoin={SVG_ICON_DEFAULTS.STROKE_LINEJOIN_ROUND}
                              strokeWidth={SVG_ICON_DEFAULTS.STROKE_WIDTH_DEFAULT}
                              d={ICON_PATHS.CHECKMARK}
                              initial={{ pathLength: 0 }}
                              animate={{ pathLength: 1 }}
                              transition={{
                                duration: ANIMATION.CHECKMARK_REVEAL,
                                delay: ANIMATION_ENTRANCE_DELAYS.FAST,
                              }}
                            />
                          </motion.svg>
                        ) : (
                          <Icon key="plus" name="plus" className="w-4 h-4" />
                        )}
                      </AnimatePresence>
                      <span>{feature}</span>
                    </span>
                  </motion.button>
                );
              })}
            </motion.div>
          </div>
        )}
      </div>

      {/* Success toast notification */}
      <AnimatePresence>
        {(justAdded || showAllAddedMsg) && (
          <motion.div
            role={ARIA_ROLES.ALERT}
            aria-live={ARIA_LIVE_VALUES.ASSERTIVE}
            initial={{ opacity: 0, y: ANIMATION_Y_OFFSET.DROP_LARGE, scale: ANIMATION_SCALE.MODAL }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: ANIMATION_Y_OFFSET.RISE, scale: ANIMATION_SCALE.MODAL }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50"
          >
            <motion.div
              className="bg-accent-emerald/90 backdrop-blur-sm text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2"
              initial={showAllAddedMsg ? { scale: ANIMATION_SCALE.MODAL } : undefined}
              animate={showAllAddedMsg ? { scale: SCALE_PULSE.GENTLE } : undefined}
              transition={{ duration: ANIMATION.FADE_IN, ease: EASING.easeOut }}
            >
              <svg
                className="w-4 h-4 flex-shrink-0"
                fill={SVG_ICON_DEFAULTS.FILL_NONE}
                stroke={SVG_ICON_DEFAULTS.STROKE_CURRENT}
                viewBox={SVG_ICON_DEFAULTS.VIEW_BOX}
              >
                <path
                  strokeLinecap={SVG_ICON_DEFAULTS.STROKE_LINECAP_ROUND}
                  strokeLinejoin={SVG_ICON_DEFAULTS.STROKE_LINEJOIN_ROUND}
                  strokeWidth={SVG_ICON_DEFAULTS.STROKE_WIDTH_DEFAULT}
                  d={ICON_PATHS.CHECKMARK}
                />
              </svg>
              <span className="text-sm">
                {showAllAddedMsg
                  ? UI_CONTENT.WIZARD.STEP_FEATURES.ADD_ALL_MESSAGE
                  : justAdded
                    ? UI_CONTENT.WIZARD.STEP_FEATURES.ADDED_MESSAGE(justAdded)
                    : ""}
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex justify-between">
        <KeyboardShortcutTooltip
          shortcut={DISPLAY_SYMBOLS.ARROW_LEFT}
          description={SHORTCUT_DESCRIPTIONS.GO_BACK}
          position={DIRECTION.RIGHT}
          modifier={MODIFIER_KEYS.ALT}
        >
          <RippleButton
            onClick={prevStep}
            className="btn-secondary flex items-center gap-2 group"
            aria-keyshortcuts={getAriaShortcutKey(
              KEYBOARD_EVENT_KEYS.ARROW_LEFT,
              MODIFIER_KEYS.ALT
            )}
          >
            <svg
              className="w-5 h-5 transition-transform duration-200 group-hover:-translate-x-0.5 group-focus-visible:-translate-x-0.5"
              fill={SVG_ICON_DEFAULTS.FILL_NONE}
              stroke={SVG_ICON_DEFAULTS.STROKE_CURRENT}
              viewBox={SVG_ICON_DEFAULTS.VIEW_BOX}
              aria-hidden={ARIA_HIDDEN_VALUES.TRUE}
            >
              <path
                strokeLinecap={SVG_ICON_DEFAULTS.STROKE_LINECAP_ROUND}
                strokeLinejoin={SVG_ICON_DEFAULTS.STROKE_LINEJOIN_ROUND}
                strokeWidth={SVG_ICON_DEFAULTS.STROKE_WIDTH_DEFAULT}
                d={ICON_PATHS.CHEVRON_LEFT}
              />
            </svg>
            {UI_CONTENT.BUTTONS.BACK_TO_STACK}
            <kbd className={CSS_CLASSES.KBD_SHORTCUT} aria-hidden={ARIA_HIDDEN_VALUES.TRUE}>
              {getAltKeyLabel()}+{DISPLAY_SYMBOLS.ARROW_LEFT}
            </kbd>
          </RippleButton>
        </KeyboardShortcutTooltip>
        <KeyboardShortcutTooltip
          shortcut={KEYBOARD_EVENT_KEYS.ENTER}
          description={SHORTCUT_DESCRIPTIONS.CONTINUE_NEXT_STEP}
          position={DIRECTION.LEFT}
        >
          <RippleButton
            onClick={nextStep}
            className={`btn-primary flex items-center gap-2 group ${CSS_CLASSES.ANIMATE_GLOW}`}
            aria-keyshortcuts={getWizardNextAriaKeyshortcuts()}
          >
            {UI_CONTENT.WIZARD.STEP_FEATURES.NEXT_BUTTON}
            <kbd
              className={`ml-2 ${CSS_CLASSES.KBD_SHORTCUT}`}
              aria-hidden={ARIA_HIDDEN_VALUES.TRUE}
            >
              {modifierKey}+{DISPLAY_SYMBOLS.ENTER_KEY}
            </kbd>
            <svg
              className={CSS_CLASSES.ICON_HOVER_SHIFT}
              fill={SVG_ICON_DEFAULTS.FILL_NONE}
              stroke={SVG_ICON_DEFAULTS.STROKE_CURRENT}
              viewBox={SVG_ICON_DEFAULTS.VIEW_BOX}
            >
              <path
                strokeLinecap={SVG_ICON_DEFAULTS.STROKE_LINECAP_ROUND}
                strokeLinejoin={SVG_ICON_DEFAULTS.STROKE_LINEJOIN_ROUND}
                strokeWidth={SVG_ICON_DEFAULTS.STROKE_WIDTH_DEFAULT}
                d={ICON_PATHS.CHEVRON_RIGHT}
              />
            </svg>
          </RippleButton>
        </KeyboardShortcutTooltip>
      </div>
      {/* Screen reader announcement for clear-all — the clear-all button
          unmounts from the DOM when the list empties, so without this the
          action is silent for screen-reader users. Assertive: matches
          StepInfo's clear-all announcement (urgent, destructive feedback). */}
      <div
        className={FOCUS_ANNOUNCER.LIVE_REGION_CLASS}
        role={ARIA_ROLES.STATUS}
        aria-live={ARIA_LIVE_VALUES.ASSERTIVE}
        aria-atomic={ARIA_ATOMIC_VALUES.TRUE}
        data-testid={TEST_IDS.CLEAR_FEATURES_ANNOUNCER}
      >
        {clearAnnouncement}
      </div>
      <div
        className={FOCUS_ANNOUNCER.LIVE_REGION_CLASS}
        role={ARIA_ROLES.STATUS}
        aria-live={ARIA_LIVE_VALUES.POLITE}
        aria-atomic={ARIA_ATOMIC_VALUES.TRUE}
        data-testid={TEST_IDS.PASTE_TRUNCATION_ANNOUNCER}
      >
        {featurePaste.announcement}
      </div>
    </motion.div>
  );
});

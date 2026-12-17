/**
 * Step 4: Review Configuration
 *
 * Fourth step in the 5-step wizard for reviewing all selections
 * before generating the blueprint. Displays summary of project info,
 * tech stack, and features with edit buttons for each section.
 *
 * Features:
 * - Summary display of all wizard selections
 * - Edit buttons to jump back to any step
 * - Generation estimate display
 * - Start generation button
 *
 * @module components/wizard/StepReview
 * @see {@link useWizardStore} - Wizard state management
 * @see {@link useBlueprintStream} - Blueprint generation hook
 *
 * @example
 * ```tsx
 * <StepReview />
 * ```
 */

import {
  ANIMATION_DIRECTIONS,
  ANIMATION_DEFAULTS,
  ANIMATION_ENTRANCE_DELAYS,
  ARIA_ATOMIC_VALUES,
  ARIA_HIDDEN_VALUES,
  ARIA_LIVE_VALUES,
  ARIA_ROLES,
  DISPLAY_SYMBOLS,
  ENTRANCE_STAGGER_DEFAULTS,
  FRAMER_TYPE,
  HTML_TEXT_DIRECTION,
  KEYBOARD_EVENT_KEYS,
  MODIFIER_KEYS,
  REVIEW_STATE_VALUES,
  WIZARD_STEP_KEYS,
  DATA_BOOLEAN_VALUES,
  DIRECTION,
} from "@blueprint/shared/config";
import { DOM_EVENTS } from "@blueprint/shared/config";
import * as motion from "framer-motion/m";
import { ANIMATION_SCALE, ANIMATION_X_OFFSET, ANIMATION_Y_OFFSET } from "@blueprint/shared";
import { memo, useCallback, useEffect } from "react";
import { useWizardStore } from "../../store";
import { useBlueprintStream } from "../../hooks/useBlueprintStream";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import {
  ANIMATION,
  GENERATION_ESTIMATES,
  HOVER_SCALE,
  TAP_SCALE,
  SPRING_CONFIG,
  ACCESSIBILITY_LABELS,
  UI_CONTENT,
  WIZARD_REVIEW_DESCRIPTIONS,
  WIZARD_REVIEW_EDIT_SHORTCUTS,
  STAGGER_CONFIG,
  CSS_CLASSES,
} from "../../config/constants";
import { pageTransition, fadeInUp, type AnimationDirection } from "../../utils/motion";
import { RippleButton } from "../RippleButton";
import { SmartTooltip, KeyboardShortcutTooltip } from "../SmartTooltip";
import { Icon } from "../Icon";
import { getModifierLabel, getAltKeyLabel, getAriaShortcutKey } from "../../lib/platform";
import { SVG_ICON_DEFAULTS, ICON_PATHS } from "@blueprint/shared/config";
import { MOTION_VARIANT_STATES } from "@blueprint/shared/config";

interface StepReviewProps {
  direction?: AnimationDirection;
}

export const StepReview = memo(function StepReview({
  direction = ANIMATION_DIRECTIONS.FORWARD,
}: StepReviewProps): JSX.Element {
  // Use specific selectors to avoid re-rendering on unrelated state changes
  const projectName = useWizardStore((s) => s.projectName);
  const description = useWizardStore((s) => s.description);
  const targetAudience = useWizardStore((s) => s.targetAudience);
  const constraints = useWizardStore((s) => s.constraints);
  const techStack = useWizardStore((s) => s.techStack);
  const features = useWizardStore((s) => s.features);
  const setStep = useWizardStore((s) => s.setStep);
  const { startGeneration, isGenerating, progress } = useBlueprintStream();
  const shouldReduceMotion = useReducedMotion();

  const handleEditInfo = useCallback(() => setStep(WIZARD_STEP_KEYS.INFO), [setStep]);
  const handleEditStack = useCallback(() => setStep(WIZARD_STEP_KEYS.STACK), [setStep]);
  const handleEditFeatures = useCallback(() => setStep(WIZARD_STEP_KEYS.FEATURES), [setStep]);

  // aria-disabled (not native disabled) so the Generate button stays in the
  // tab order and screen readers can announce WHY it is unavailable (WCAG
  // 2.4.3 / 4.1.2). Native `disabled` removes the control from the tab
  // order and silently drops focus to <body>. Mirrors the StepInfo Next /
  // StepStack Continue pattern — handleGenerate guards re-activation.
  const generateBlocked = isGenerating || !projectName || !description;
  const handleGenerate = useCallback(() => {
    if (isGenerating || !projectName || !description) return;
    startGeneration();
  }, [isGenerating, projectName, description, startGeneration]);

  // Back stays focusable while generation runs for the same reason; the
  // Alt+ArrowLeft shortcut is separately blocked by isGenerating guards.
  const handleBack = useCallback(() => {
    if (isGenerating) return;
    handleEditFeatures();
  }, [isGenerating, handleEditFeatures]);

  const modifierKey = getModifierLabel();

  // Alt+1/2/3 keyboard shortcuts for edit buttons
  // These shortcuts are displayed in the KeyboardShortcutTooltip on each edit
  // button — making them functional gives power users fast keyboard-driven
  // navigation back to specific wizard steps without reaching for the mouse.
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (e.key === WIZARD_REVIEW_EDIT_SHORTCUTS.INFO) {
        e.preventDefault();
        handleEditInfo();
      } else if (e.key === WIZARD_REVIEW_EDIT_SHORTCUTS.STACK) {
        e.preventDefault();
        handleEditStack();
      } else if (e.key === WIZARD_REVIEW_EDIT_SHORTCUTS.FEATURES) {
        e.preventDefault();
        handleEditFeatures();
      }
    };
    window.addEventListener(DOM_EVENTS.KEYDOWN, handleKeyDown);
    return () => window.removeEventListener(DOM_EVENTS.KEYDOWN, handleKeyDown);
  }, [handleEditInfo, handleEditStack, handleEditFeatures]);

  return (
    <motion.div
      {...(shouldReduceMotion
        ? {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0 },
            transition: ANIMATION_DEFAULTS.ZERO_DURATION,
          }
        : pageTransition(direction))}
      className="space-y-6"
      data-state={isGenerating ? REVIEW_STATE_VALUES.GENERATING : REVIEW_STATE_VALUES.IDLE}
      data-reduced-motion={
        shouldReduceMotion ? DATA_BOOLEAN_VALUES.TRUE : DATA_BOOLEAN_VALUES.FALSE
      }
    >
      {/* Heading - guides attention first */}
      <motion.div
        initial={shouldReduceMotion ? undefined : MOTION_VARIANT_STATES.HIDDEN}
        animate={shouldReduceMotion ? undefined : MOTION_VARIANT_STATES.VISIBLE}
        variants={shouldReduceMotion ? undefined : fadeInUp}
        transition={shouldReduceMotion ? undefined : { delay: ANIMATION.SUBTLE_MOVE }}
      >
        <h2 className="text-2xl font-bold text-white mb-2">Review your project</h2>
        <p className="text-dark-400">
          Make sure everything looks good before generating your blueprint.
        </p>
      </motion.div>

      {/* Main review card with project details - appears second */}
      <motion.div
        initial={shouldReduceMotion ? undefined : MOTION_VARIANT_STATES.HIDDEN}
        animate={shouldReduceMotion ? undefined : MOTION_VARIANT_STATES.VISIBLE}
        variants={shouldReduceMotion ? undefined : fadeInUp}
        transition={shouldReduceMotion ? undefined : { delay: ANIMATION.SUBTLE_MOVE + 0.08 }}
      >
        <div className="glass-card p-6 space-y-6">
          {/* Project Info */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                <span
                  className="w-8 h-8 rounded-lg bg-primary-500/20 flex items-center justify-center text-primary-400"
                  aria-hidden={ARIA_HIDDEN_VALUES.TRUE}
                >
                  📝
                </span>
                Project Information
              </h3>
              <KeyboardShortcutTooltip
                shortcut={WIZARD_REVIEW_EDIT_SHORTCUTS.INFO}
                description={WIZARD_REVIEW_DESCRIPTIONS.EDIT_INFO}
                position={DIRECTION.LEFT}
                modifier={MODIFIER_KEYS.ALT}
              >
                <button
                  onClick={handleEditInfo}
                  className="btn-ghost btn-sm flex items-center gap-1 text-primary-400 hover:text-primary-300 group"
                  aria-label={ACCESSIBILITY_LABELS.WIZARD_REVIEW.EDIT_INFO}
                  aria-keyshortcuts={getAriaShortcutKey(
                    WIZARD_REVIEW_EDIT_SHORTCUTS.INFO,
                    MODIFIER_KEYS.ALT
                  )}
                >
                  <svg
                    className={CSS_CLASSES.ICON_HOVER_ROTATE_8}
                    fill={SVG_ICON_DEFAULTS.FILL_NONE}
                    stroke={SVG_ICON_DEFAULTS.STROKE_CURRENT}
                    viewBox={SVG_ICON_DEFAULTS.VIEW_BOX}
                  >
                    <path
                      strokeLinecap={SVG_ICON_DEFAULTS.STROKE_LINECAP_ROUND}
                      strokeLinejoin={SVG_ICON_DEFAULTS.STROKE_LINEJOIN_ROUND}
                      strokeWidth={SVG_ICON_DEFAULTS.STROKE_WIDTH_DEFAULT}
                      d={ICON_PATHS.EDIT}
                    />
                  </svg>
                  Edit
                  <kbd
                    className={`ml-1.5 ${CSS_CLASSES.KBD_SHORTCUT}`}
                    aria-hidden={ARIA_HIDDEN_VALUES.TRUE}
                  >
                    {getAltKeyLabel()}+{WIZARD_REVIEW_EDIT_SHORTCUTS.INFO}
                  </kbd>
                </button>
              </KeyboardShortcutTooltip>
            </div>
            <div className="bg-dark-800/50 rounded-xl p-4 space-y-3">
              <div>
                <span className="text-sm text-dark-400">Name:</span>
                <p className="text-white font-medium" dir={HTML_TEXT_DIRECTION.AUTO}>
                  {projectName}
                </p>
              </div>
              <div>
                <span className="text-sm text-dark-400">Description:</span>
                <p className="text-dark-200" dir={HTML_TEXT_DIRECTION.AUTO}>
                  {description}
                </p>
              </div>
              {targetAudience && (
                <div>
                  <span className="text-sm text-dark-400">Target Audience:</span>
                  <p className="text-dark-200" dir={HTML_TEXT_DIRECTION.AUTO}>
                    {targetAudience}
                  </p>
                </div>
              )}
              {constraints && (
                <div>
                  <span className="text-sm text-dark-400">Constraints:</span>
                  <p className="text-dark-200" dir={HTML_TEXT_DIRECTION.AUTO}>
                    {constraints}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                <span
                  className="w-8 h-8 rounded-lg bg-accent-cyan/20 flex items-center justify-center text-accent-cyan"
                  aria-hidden={ARIA_HIDDEN_VALUES.TRUE}
                >
                  ⚙️
                </span>
                Tech Stack ({techStack.length})
              </h3>
              <KeyboardShortcutTooltip
                shortcut={WIZARD_REVIEW_EDIT_SHORTCUTS.STACK}
                description={WIZARD_REVIEW_DESCRIPTIONS.EDIT_STACK}
                position={DIRECTION.LEFT}
                modifier={MODIFIER_KEYS.ALT}
              >
                <button
                  onClick={handleEditStack}
                  className="btn-ghost btn-sm flex items-center gap-1 text-accent-cyan hover:text-accent-cyan/80 group"
                  aria-label={ACCESSIBILITY_LABELS.WIZARD_REVIEW.EDIT_STACK}
                  aria-keyshortcuts={getAriaShortcutKey(
                    WIZARD_REVIEW_EDIT_SHORTCUTS.STACK,
                    MODIFIER_KEYS.ALT
                  )}
                >
                  <svg
                    className={CSS_CLASSES.ICON_HOVER_ROTATE_8}
                    fill={SVG_ICON_DEFAULTS.FILL_NONE}
                    stroke={SVG_ICON_DEFAULTS.STROKE_CURRENT}
                    viewBox={SVG_ICON_DEFAULTS.VIEW_BOX}
                  >
                    <path
                      strokeLinecap={SVG_ICON_DEFAULTS.STROKE_LINECAP_ROUND}
                      strokeLinejoin={SVG_ICON_DEFAULTS.STROKE_LINEJOIN_ROUND}
                      strokeWidth={SVG_ICON_DEFAULTS.STROKE_WIDTH_DEFAULT}
                      d={ICON_PATHS.EDIT}
                    />
                  </svg>
                  Edit
                  <kbd
                    className={`ml-1.5 ${CSS_CLASSES.KBD_SHORTCUT}`}
                    aria-hidden={ARIA_HIDDEN_VALUES.TRUE}
                  >
                    {getAltKeyLabel()}+{WIZARD_REVIEW_EDIT_SHORTCUTS.STACK}
                  </kbd>
                </button>
              </KeyboardShortcutTooltip>
            </div>
            <motion.div
              className="flex flex-wrap gap-2"
              initial={shouldReduceMotion ? undefined : MOTION_VARIANT_STATES.HIDDEN}
              animate={shouldReduceMotion ? undefined : MOTION_VARIANT_STATES.VISIBLE}
              variants={
                shouldReduceMotion
                  ? undefined
                  : {
                      [MOTION_VARIANT_STATES.HIDDEN]: {},
                      [MOTION_VARIANT_STATES.VISIBLE]: {
                        transition: {
                          staggerChildren: STAGGER_CONFIG.REVIEW_SECTION.STAGGER_S,
                          delayChildren: ANIMATION.SUBTLE_MOVE + 0.12,
                        },
                      },
                    }
              }
            >
              {techStack.map((tech) => (
                <motion.span
                  key={tech.name}
                  variants={
                    shouldReduceMotion
                      ? undefined
                      : {
                          [MOTION_VARIANT_STATES.HIDDEN]: {
                            opacity: 0,
                            scale: ANIMATION_SCALE.MODAL,
                          },
                          [MOTION_VARIANT_STATES.VISIBLE]: {
                            opacity: 1,
                            scale: 1,
                            transition: { type: FRAMER_TYPE.SPRING, ...SPRING_CONFIG.SNAPPY },
                          },
                        }
                  }
                  className="px-3 py-1.5 bg-dark-800 border border-dark-600 rounded-lg text-sm text-dark-200"
                >
                  {tech.name}
                  <span className="text-dark-500 ml-1.5 text-xs">({tech.category})</span>
                </motion.span>
              ))}
            </motion.div>
          </div>

          {/* Features */}
          {features.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                  <span
                    className="w-8 h-8 rounded-lg bg-accent-emerald/20 flex items-center justify-center text-accent-emerald"
                    aria-hidden={ARIA_HIDDEN_VALUES.TRUE}
                  >
                    ✨
                  </span>
                  Features ({features.length})
                </h3>
                <KeyboardShortcutTooltip
                  shortcut={WIZARD_REVIEW_EDIT_SHORTCUTS.FEATURES}
                  description={WIZARD_REVIEW_DESCRIPTIONS.EDIT_FEATURES}
                  position={DIRECTION.LEFT}
                  modifier={MODIFIER_KEYS.ALT}
                >
                  <button
                    onClick={handleEditFeatures}
                    className="btn-ghost btn-sm flex items-center gap-1 text-accent-emerald hover:text-accent-emerald/80 group"
                    aria-label={ACCESSIBILITY_LABELS.WIZARD_REVIEW.EDIT_FEATURES}
                    aria-keyshortcuts={getAriaShortcutKey(
                      WIZARD_REVIEW_EDIT_SHORTCUTS.FEATURES,
                      MODIFIER_KEYS.ALT
                    )}
                  >
                    <svg
                      className={CSS_CLASSES.ICON_HOVER_ROTATE_8}
                      fill={SVG_ICON_DEFAULTS.FILL_NONE}
                      stroke={SVG_ICON_DEFAULTS.STROKE_CURRENT}
                      viewBox={SVG_ICON_DEFAULTS.VIEW_BOX}
                    >
                      <path
                        strokeLinecap={SVG_ICON_DEFAULTS.STROKE_LINECAP_ROUND}
                        strokeLinejoin={SVG_ICON_DEFAULTS.STROKE_LINEJOIN_ROUND}
                        strokeWidth={SVG_ICON_DEFAULTS.STROKE_WIDTH_DEFAULT}
                        d={ICON_PATHS.EDIT}
                      />
                    </svg>
                    Edit
                    <kbd
                      className={`ml-1.5 ${CSS_CLASSES.KBD_SHORTCUT}`}
                      aria-hidden={ARIA_HIDDEN_VALUES.TRUE}
                    >
                      {getAltKeyLabel()}+{WIZARD_REVIEW_EDIT_SHORTCUTS.FEATURES}
                    </kbd>
                  </button>
                </KeyboardShortcutTooltip>
              </div>
              <motion.ul
                className="space-y-2"
                initial={shouldReduceMotion ? undefined : MOTION_VARIANT_STATES.HIDDEN}
                animate={shouldReduceMotion ? undefined : MOTION_VARIANT_STATES.VISIBLE}
                variants={
                  shouldReduceMotion
                    ? undefined
                    : {
                        [MOTION_VARIANT_STATES.HIDDEN]: {},
                        [MOTION_VARIANT_STATES.VISIBLE]: {
                          transition: {
                            staggerChildren: STAGGER_CONFIG.REVIEW_GROUP.STAGGER_S,
                            delayChildren: ANIMATION.SUBTLE_MOVE + 0.14,
                          },
                        },
                      }
                }
              >
                {features.map((feature) => (
                  <motion.li
                    key={feature}
                    variants={
                      shouldReduceMotion
                        ? undefined
                        : {
                            [MOTION_VARIANT_STATES.HIDDEN]: {
                              opacity: 0,
                              x: ANIMATION_X_OFFSET.SLIDE_LEFT_FAR,
                            },
                            [MOTION_VARIANT_STATES.VISIBLE]: {
                              opacity: 1,
                              x: 0,
                              transition: { type: FRAMER_TYPE.SPRING, ...SPRING_CONFIG.SNAPPY },
                            },
                          }
                    }
                    className="flex items-center gap-2 text-dark-200"
                    dir={HTML_TEXT_DIRECTION.AUTO}
                  >
                    <svg
                      className="w-4 h-4 text-accent-emerald"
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
                    {feature}
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          )}
        </div>
      </motion.div>

      {/* "What happens next?" info card - appears third */}
      <motion.div
        initial={shouldReduceMotion ? undefined : MOTION_VARIANT_STATES.HIDDEN}
        animate={shouldReduceMotion ? undefined : MOTION_VARIANT_STATES.VISIBLE}
        variants={shouldReduceMotion ? undefined : fadeInUp}
        transition={shouldReduceMotion ? undefined : { delay: ANIMATION.SUBTLE_MOVE + 0.16 }}
      >
        <div className="bg-gradient-to-r from-primary-500/10 to-accent-purple/10 border border-primary-500/20 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-primary-500/20 flex items-center justify-center flex-shrink-0">
              <Icon name="helpCircleOutline" className="w-5 h-5 text-primary-400" />
            </div>
            <div>
              <h4 className="font-medium text-white">
                {WIZARD_REVIEW_DESCRIPTIONS.WHAT_HAPPENS_NEXT}
              </h4>
              <p className="text-sm text-dark-300 mt-1">
                Clicking &quot;Generate Blueprint&quot; will use AI to create a comprehensive{" "}
                <code className="text-primary-300">blueprint.md</code> and{" "}
                <code className="text-primary-300">task.md</code> for your project. This usually
                takes {GENERATION_ESTIMATES.TYPICAL_DURATION_SECONDS} seconds.
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Action buttons - appear last to cap the visual hierarchy */}
      <motion.div
        initial={shouldReduceMotion ? undefined : MOTION_VARIANT_STATES.HIDDEN}
        animate={shouldReduceMotion ? undefined : MOTION_VARIANT_STATES.VISIBLE}
        variants={shouldReduceMotion ? undefined : fadeInUp}
        transition={shouldReduceMotion ? undefined : { delay: ANIMATION.SUBTLE_MOVE + 0.24 }}
      >
        <div className="flex justify-between">
          <KeyboardShortcutTooltip
            shortcut={DISPLAY_SYMBOLS.ARROW_LEFT}
            description={WIZARD_REVIEW_DESCRIPTIONS.GO_BACK}
            position={DIRECTION.RIGHT}
            modifier={MODIFIER_KEYS.ALT}
          >
            <RippleButton
              onClick={handleBack}
              className={`btn-secondary flex items-center gap-2 ${
                isGenerating ? CSS_CLASSES.DISABLED_STATE : ""
              }`}
              aria-disabled={isGenerating}
              aria-keyshortcuts={getAriaShortcutKey(
                KEYBOARD_EVENT_KEYS.ARROW_LEFT,
                MODIFIER_KEYS.ALT
              )}
            >
              <svg
                className="w-5 h-5"
                fill={SVG_ICON_DEFAULTS.FILL_NONE}
                stroke={SVG_ICON_DEFAULTS.STROKE_CURRENT}
                viewBox={SVG_ICON_DEFAULTS.VIEW_BOX}
              >
                <path
                  strokeLinecap={SVG_ICON_DEFAULTS.STROKE_LINECAP_ROUND}
                  strokeLinejoin={SVG_ICON_DEFAULTS.STROKE_LINEJOIN_ROUND}
                  strokeWidth={SVG_ICON_DEFAULTS.STROKE_WIDTH_DEFAULT}
                  d={ICON_PATHS.CHEVRON_LEFT}
                />
              </svg>
              {UI_CONTENT.BUTTONS.BACK_TO_FEATURES}
              <kbd
                className={
                  shouldReduceMotion
                    ? `${CSS_CLASSES.KBD_SHORTCUT}`
                    : `${CSS_CLASSES.KBD_SHORTCUT} ${CSS_CLASSES.ANIMATE_FADE_IN}`
                }
                style={
                  shouldReduceMotion
                    ? undefined
                    : {
                        animationDelay: `${ANIMATION_ENTRANCE_DELAYS.TWO_THIRDS}s`,
                        animationFillMode: ENTRANCE_STAGGER_DEFAULTS.FILL_MODE,
                      }
                }
                aria-hidden={ARIA_HIDDEN_VALUES.TRUE}
              >
                {getAltKeyLabel()}+{DISPLAY_SYMBOLS.ARROW_LEFT}
              </kbd>
            </RippleButton>
          </KeyboardShortcutTooltip>
          <div className="flex flex-col items-end gap-2">
            {/* Single Generate control: aria-disabled keeps focus in the tab
                order while the form is incomplete or generation is running, so
                the SmartTooltip explanation stays reachable on focus (WCAG
                1.3.1 / 4.1.2). The previous native `disabled` branch dropped
                focus to <body> and made the tooltip unreachable for keyboard
                users — same fix StepInfo/StepStack applied to their Next. */}
            {generateBlocked ? (
              <SmartTooltip
                content={
                  isGenerating
                    ? WIZARD_REVIEW_DESCRIPTIONS.GENERATION_IN_PROGRESS
                    : ACCESSIBILITY_LABELS.REVIEW.GENERATE_DISABLED_TOOLTIP
                }
                position={DIRECTION.LEFT}
                delay={0}
              >
                <RippleButton
                  onClick={handleGenerate}
                  aria-disabled={generateBlocked}
                  isLoading={isGenerating}
                  whileHover={undefined}
                  whileTap={undefined}
                  className={`btn-primary flex items-center gap-2 ${CSS_CLASSES.DISABLED_STATE}`}
                  aria-label={
                    isGenerating
                      ? ACCESSIBILITY_LABELS.REVIEW.GENERATING_IN_PROGRESS_ARIA
                      : ACCESSIBILITY_LABELS.REVIEW.GENERATE_DISABLED_ARIA
                  }
                  aria-keyshortcuts={getAriaShortcutKey(
                    KEYBOARD_EVENT_KEYS.ENTER,
                    MODIFIER_KEYS.CMD
                  )}
                >
                  {isGenerating ? (
                    <>
                      <div
                        className={
                          shouldReduceMotion
                            ? "w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                            : `w-5 h-5 border-2 border-white/30 border-t-white rounded-full ${CSS_CLASSES.ANIMATE_SPIN}`
                        }
                      ></div>
                      Generating...
                    </>
                  ) : (
                    <>
                      <svg
                        className="w-5 h-5"
                        fill={SVG_ICON_DEFAULTS.FILL_NONE}
                        stroke={SVG_ICON_DEFAULTS.STROKE_CURRENT}
                        viewBox={SVG_ICON_DEFAULTS.VIEW_BOX}
                      >
                        <path
                          strokeLinecap={SVG_ICON_DEFAULTS.STROKE_LINECAP_ROUND}
                          strokeLinejoin={SVG_ICON_DEFAULTS.STROKE_LINEJOIN_ROUND}
                          strokeWidth={SVG_ICON_DEFAULTS.STROKE_WIDTH_DEFAULT}
                          d={ICON_PATHS.ZAP}
                        />
                      </svg>
                      Generate Blueprint
                    </>
                  )}
                </RippleButton>
              </SmartTooltip>
            ) : (
              <KeyboardShortcutTooltip
                shortcut={KEYBOARD_EVENT_KEYS.ENTER}
                description={WIZARD_REVIEW_DESCRIPTIONS.GENERATE_BLUEPRINT}
                position={DIRECTION.LEFT}
              >
                <RippleButton
                  onClick={handleGenerate}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : { ...HOVER_SCALE.STANDARD, filter: "brightness(1.1)" }
                  }
                  whileTap={shouldReduceMotion ? undefined : TAP_SCALE.STANDARD}
                  className={
                    shouldReduceMotion
                      ? "btn-primary flex items-center gap-2"
                      : `btn-primary flex items-center gap-2 ${CSS_CLASSES.ANIMATE_GLOW} ${CSS_CLASSES.ANIMATE_CTA_RING}`
                  }
                  aria-keyshortcuts={getAriaShortcutKey(
                    KEYBOARD_EVENT_KEYS.ENTER,
                    MODIFIER_KEYS.CMD
                  )}
                >
                  <svg
                    className="w-5 h-5"
                    fill={SVG_ICON_DEFAULTS.FILL_NONE}
                    stroke={SVG_ICON_DEFAULTS.STROKE_CURRENT}
                    viewBox={SVG_ICON_DEFAULTS.VIEW_BOX}
                  >
                    <path
                      strokeLinecap={SVG_ICON_DEFAULTS.STROKE_LINECAP_ROUND}
                      strokeLinejoin={SVG_ICON_DEFAULTS.STROKE_LINEJOIN_ROUND}
                      strokeWidth={SVG_ICON_DEFAULTS.STROKE_WIDTH_DEFAULT}
                      d={ICON_PATHS.ZAP}
                    />
                  </svg>
                  Generate Blueprint
                  <kbd
                    className={
                      shouldReduceMotion
                        ? `ml-2 ${CSS_CLASSES.KBD_SHORTCUT}`
                        : `ml-2 ${CSS_CLASSES.KBD_SHORTCUT} ${CSS_CLASSES.ANIMATE_FADE_IN}`
                    }
                    style={
                      shouldReduceMotion
                        ? undefined
                        : {
                            animationDelay: `${ANIMATION_ENTRANCE_DELAYS.SEVEN_TENTHS}s`,
                            animationFillMode: ENTRANCE_STAGGER_DEFAULTS.FILL_MODE,
                          }
                    }
                    aria-hidden={ARIA_HIDDEN_VALUES.TRUE}
                  >
                    {modifierKey}+{DISPLAY_SYMBOLS.ENTER_KEY}
                  </kbd>
                </RippleButton>
              </KeyboardShortcutTooltip>
            )}
            {isGenerating && progress && (
              <motion.span
                initial={
                  shouldReduceMotion ? undefined : { opacity: 0, y: ANIMATION_Y_OFFSET.RISE_MICRO }
                }
                animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                className="text-xs text-primary-400 flex items-center gap-1.5"
                role={ARIA_ROLES.STATUS}
                aria-live={ARIA_LIVE_VALUES.POLITE}
                aria-atomic={ARIA_ATOMIC_VALUES.TRUE}
              >
                <span
                  className={
                    shouldReduceMotion
                      ? "w-1.5 h-1.5 bg-primary-400 rounded-full"
                      : `w-1.5 h-1.5 bg-primary-400 rounded-full ${CSS_CLASSES.ANIMATE_PULSE}`
                  }
                />
                {progress}
              </motion.span>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
});

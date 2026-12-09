/**
 * ConfirmDialog Component
 *
 * An animated confirmation dialog for destructive actions.
 * Uses Framer Motion for enter/exit animations, matching the
 * same pattern as KeyboardShortcutsModal for consistency.
 *
 * Features:
 * - Escape key to cancel
 * - Spring animations matching the app's design language
 * - Focus trap within dialog
 * - Glassmorphism design
 * - Accessible ARIA attributes (role="dialog", aria-modal)
 * - Backdrop blur overlay
 *
 * @module components/ConfirmDialog
 *
 * @example
 * ```tsx
 * const [showDialog, setShowDialog] = useState(false);
 *
 * <ConfirmDialog
 *   isOpen={showDialog}
 *   onClose={() => setShowDialog(false)}
 *   onConfirm={() => {
 *     resetAllStores();
 *     setShowDialog(false);
 *   }}
 *   title="Start New Project?"
 *   description="This will clear all your current content. This action cannot be undone."
 *   confirmLabel="Start New"
 *   cancelLabel="Cancel"
 * />
 * ```
 */

import { useEffect, useRef, useCallback, memo } from "react";
import { DOM_EVENTS, DIRECTION, HTML_TAG_SELECTORS } from "@blueprint/shared/config";
import * as motion from "framer-motion/m";
import { AnimatePresence } from "framer-motion";
import {
  ANIMATION_DEFAULTS,
  ANIMATION_SCALE,
  ARIA_HIDDEN_VALUES,
  ARIA_MODAL_VALUES,
  ARIA_ROLES,
  DIALOG_STATE_VALUES,
  FRAMER_TYPE,
  KEYBOARD_EVENT_KEYS,
  MODIFIER_KEYS,
  SHORTCUT_DESCRIPTIONS,
  ANIMATION_Y_OFFSET,
  DATA_BOOLEAN_VALUES,
} from "@blueprint/shared";
import {
  EASING,
  SPRING_CONFIG,
  ANIMATION,
  HOVER_SCALE,
  TAP_SCALE,
  CONFIRM_DIALOG_HINTS,
  DOM_ELEMENT_IDS,
} from "../config/constants";
import { useFocusTrap, useScrollLock } from "../hooks";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { KeyboardShortcutTooltip } from "./SmartTooltip";
import { Icon, type IconName } from "./Icon";

/**
 * Props for the ConfirmDialog component.
 */
interface ConfirmDialogProps {
  /** Whether the dialog is visible */
  isOpen: boolean;
  /** Called when the dialog should close (cancel/overlay click/Escape) */
  onClose: () => void;
  /** Called when the user confirms the action */
  onConfirm: () => void;
  /** Dialog title */
  title: string;
  /** Dialog description/message */
  description: string;
  /** Label for the confirm button (default: "Confirm") */
  confirmLabel?: string;
  /** Label for the cancel button (default: "Cancel") */
  cancelLabel?: string;
  /** Icon name from the design system to display (default: "warning") */
  icon?: IconName;
}

/**
 * Animated confirmation dialog for destructive or important actions.
 *
 * @param props - Component props
 * @returns The rendered dialog or null when closed
 */
export const ConfirmDialog = memo(function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  icon = "warning",
}: ConfirmDialogProps): JSX.Element {
  const confirmButtonRef = useRef<HTMLButtonElement>(null);
  const cancelButtonRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { containerRef } = useFocusTrap({
    isActive: isOpen,
    autoFocus: false,
  });

  const handleConfirm = useCallback(() => {
    onConfirm();
    onClose();
  }, [onConfirm, onClose]);

  // Destructive confirmation (clears project content): initial focus lands
  // on the safe Cancel action so an accidental Enter/Space can't trigger it.
  useEffect(() => {
    if (isOpen) {
      cancelButtonRef.current?.focus();
    }
  }, [isOpen]);

  useScrollLock({ isLocked: isOpen });

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === KEYBOARD_EVENT_KEYS.ESCAPE) {
        onClose();
      } else if (
        e.key === KEYBOARD_EVENT_KEYS.ENTER &&
        !e.shiftKey &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey
      ) {
        // If a dialog button already has focus (e.g. the user tabbed to
        // "Cancel"), let the browser's native Enter activation fire that
        // button's click handler. Intercepting here would override the
        // focused button and run the destructive confirm action instead —
        // a surprising and dangerous outcome for keyboard users.
        if (e.target instanceof Element && e.target.closest(HTML_TAG_SELECTORS.BUTTON)) {
          return;
        }
        e.preventDefault();
        handleConfirm();
      }
    };

    document.addEventListener(DOM_EVENTS.KEYDOWN, handleKeyDown);

    return () => {
      document.removeEventListener(DOM_EVENTS.KEYDOWN, handleKeyDown);
    };
  }, [isOpen, onClose, handleConfirm]);

  const handleOverlayClick = useCallback(() => {
    onClose();
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: ANIMATION.MODAL_FADE }}
            className="fixed inset-0 bg-dark-950/80 backdrop-blur-sm z-50"
            onClick={handleOverlayClick}
            aria-hidden={ARIA_HIDDEN_VALUES.TRUE}
          />

          {/* Dialog */}
          <motion.div
            ref={containerRef as React.RefObject<HTMLDivElement>}
            initial={{
              opacity: 0,
              scale: ANIMATION_SCALE.SUBTLE,
              y: ANIMATION_Y_OFFSET.DROP_LARGE,
            }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: ANIMATION_SCALE.SUBTLE, y: ANIMATION_Y_OFFSET.DROP_LARGE }}
            transition={{
              type: FRAMER_TYPE.SPRING,
              ...SPRING_CONFIG.GENTLE,
            }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
            role={ARIA_ROLES.DIALOG}
            aria-modal={ARIA_MODAL_VALUES.TRUE}
            aria-labelledby={DOM_ELEMENT_IDS.CONFIRM_DIALOG_TITLE}
            aria-describedby={DOM_ELEMENT_IDS.CONFIRM_DIALOG_DESCRIPTION}
            data-state={isOpen ? DIALOG_STATE_VALUES.OPEN : DIALOG_STATE_VALUES.CLOSED}
            data-icon={icon}
            data-reduced-motion={
              shouldReduceMotion ? DATA_BOOLEAN_VALUES.TRUE : DATA_BOOLEAN_VALUES.FALSE
            }
          >
            <div
              className="glass-card w-full max-w-md p-6 shadow-2xl shadow-dark-950/50 pointer-events-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent-pink/20 flex items-center justify-center flex-shrink-0">
                  <motion.span
                    className="text-accent-pink"
                    aria-hidden={ARIA_HIDDEN_VALUES.TRUE}
                    initial={shouldReduceMotion ? {} : { scale: 0, rotate: -15 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={
                      shouldReduceMotion
                        ? ANIMATION_DEFAULTS.ZERO_DURATION
                        : {
                            type: FRAMER_TYPE.SPRING,
                            ...SPRING_CONFIG.WARNING,
                          }
                    }
                  >
                    <Icon name={icon} className="w-6 h-6" />
                  </motion.span>
                </div>
                <div className="flex-1 min-w-0">
                  <motion.div
                    initial={shouldReduceMotion ? {} : { opacity: 0, y: ANIMATION_Y_OFFSET.DROP }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={
                      shouldReduceMotion
                        ? ANIMATION_DEFAULTS.ZERO_DURATION
                        : {
                            duration: ANIMATION.MODAL_FADE,
                            delay: ANIMATION.STAGGER,
                            ease: EASING.easeOut,
                          }
                    }
                  >
                    <h2
                      id={DOM_ELEMENT_IDS.CONFIRM_DIALOG_TITLE}
                      className="text-lg font-bold text-white mb-1"
                    >
                      {title}
                    </h2>
                  </motion.div>
                  <motion.div
                    initial={shouldReduceMotion ? {} : { opacity: 0, y: ANIMATION_Y_OFFSET.DROP }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={
                      shouldReduceMotion
                        ? ANIMATION_DEFAULTS.ZERO_DURATION
                        : {
                            duration: ANIMATION.MODAL_FADE,
                            delay: ANIMATION.STAGGER * 2,
                            ease: EASING.easeOut,
                          }
                    }
                  >
                    <p
                      id={DOM_ELEMENT_IDS.CONFIRM_DIALOG_DESCRIPTION}
                      className="text-sm text-dark-400 leading-relaxed"
                    >
                      {description}
                    </p>
                  </motion.div>
                </div>
              </div>

              <motion.div
                initial={
                  shouldReduceMotion ? {} : { opacity: 0, y: ANIMATION_Y_OFFSET.DROP_SUBTLE }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={
                  shouldReduceMotion
                    ? ANIMATION_DEFAULTS.ZERO_DURATION
                    : {
                        duration: ANIMATION.MODAL_FADE,
                        delay: ANIMATION.STAGGER * 3,
                        ease: EASING.easeOut,
                      }
                }
                className="flex justify-end gap-3 mt-6"
              >
                {/* Action buttons skip hover/tap scale micro-animations when
                    reduced motion is preferred (WCAG 2.3.3) — the buttons stay
                    fully functional, just static. */}
                <motion.button
                  ref={cancelButtonRef}
                  whileHover={shouldReduceMotion ? undefined : HOVER_SCALE.MICRO}
                  whileTap={shouldReduceMotion ? undefined : TAP_SCALE.MICRO}
                  onClick={onClose}
                  className="btn-ghost px-4 py-2 rounded-lg text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-dark-950"
                  aria-keyshortcuts={KEYBOARD_EVENT_KEYS.ESCAPE}
                >
                  {cancelLabel}
                </motion.button>
                <KeyboardShortcutTooltip
                  shortcut={KEYBOARD_EVENT_KEYS.ENTER}
                  description={SHORTCUT_DESCRIPTIONS.CONFIRM_ACTION}
                  position={DIRECTION.LEFT}
                  modifier={MODIFIER_KEYS.NONE}
                >
                  <motion.button
                    ref={confirmButtonRef}
                    whileHover={shouldReduceMotion ? undefined : HOVER_SCALE.MICRO}
                    whileTap={shouldReduceMotion ? undefined : TAP_SCALE.MICRO}
                    onClick={handleConfirm}
                    className="bg-accent-pink hover:bg-accent-pink/80 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-pink/50 focus-visible:ring-offset-2 focus-visible:ring-offset-dark-950"
                    aria-keyshortcuts={KEYBOARD_EVENT_KEYS.ENTER}
                  >
                    {confirmLabel}
                  </motion.button>
                </KeyboardShortcutTooltip>
              </motion.div>

              {/* Keyboard shortcut hints */}
              <motion.div
                initial={shouldReduceMotion ? {} : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={
                  shouldReduceMotion
                    ? ANIMATION_DEFAULTS.ZERO_DURATION
                    : {
                        duration: ANIMATION.MODAL_FADE,
                        delay: ANIMATION.STAGGER * 4,
                        ease: EASING.easeOut,
                      }
                }
                className="flex items-center justify-center gap-4 mt-4 pt-3 border-t border-dark-700/50"
              >
                <span className="flex items-center gap-1.5 text-sm-xs text-dark-500">
                  <kbd className="px-1.5 py-0.5 bg-dark-700 rounded text-2xs font-mono text-dark-400 border border-dark-600/50 leading-none">
                    {CONFIRM_DIALOG_HINTS.ENTER_KEY}
                  </kbd>
                  <span>{CONFIRM_DIALOG_HINTS.TO_CONFIRM}</span>
                </span>
                <span className="flex items-center gap-1.5 text-sm-xs text-dark-500">
                  <kbd className="px-1.5 py-0.5 bg-dark-700 rounded text-2xs font-mono text-dark-400 border border-dark-600/50 leading-none">
                    {CONFIRM_DIALOG_HINTS.ESC_KEY}
                  </kbd>
                  <span>{CONFIRM_DIALOG_HINTS.TO_CANCEL}</span>
                </span>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
});

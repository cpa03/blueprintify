/**
 * @fileoverview Modal dialog displaying available keyboard shortcuts.
 *
 * This component provides:
 * - Modal overlay with keyboard shortcut reference
 * - Platform-aware shortcut display (Mac vs Windows/Linux)
 * - Category-based organization (general, editor, navigation, generation)
 * - Focus trap for accessibility
 * - Escape key to close
 * - Respects prefers-reduced-motion for entrance/list animations
 *
 * @module components/KeyboardShortcutsModal
 */

import { useEffect, useCallback, useRef, useState, useMemo, memo } from "react";
import { DOM_EVENTS } from "@blueprint/shared/config";
import * as motion from "framer-motion/m";
import { AnimatePresence } from "framer-motion";
import {
  KEYBOARD_SHORTCUTS,
  SHORTCUT_CATEGORIES,
  SHORTCUT_CATEGORY_LABELS,
  SHORTCUT_CATEGORY_ICONS,
  WIZARD_STEPS,
  EDITOR_LABELS,
  DOM_ELEMENT_IDS,
  SPRING_CONFIG,
  ANIMATION,
} from "../config/constants";
import {
  ANIMATION_DEFAULTS,
  ANIMATION_SCALE,
  KEYBOARD_EVENT_KEYS,
  MODIFIER_KEYS,
  FRAMER_TYPE,
  DISPLAY_SYMBOLS,
  DIALOG_STATE_VALUES,
  ANIMATION_X_OFFSET,
  ANIMATION_Y_OFFSET,
  DATA_BOOLEAN_VALUES,
} from "@blueprint/shared";
import { useFocusTrap, useScrollLock } from "../hooks";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { Icon, type IconName } from "./Icon";
import { getModifierLabel, getAltKeyLabel, isMacOS, getAriaShortcutKey } from "../lib/platform";
import { isEditableField } from "../lib/dom";
import { ACCESSIBILITY_LABELS, KEY_DISPLAY } from "../config/constants/content";
import {
  ARIA_ATOMIC_VALUES,
  ARIA_HIDDEN_VALUES,
  ARIA_LIVE_VALUES,
  ARIA_MODAL_VALUES,
  ARIA_ROLES,
  ENTER_KEY_HINTS,
  HTML_AUTOCOMPLETE_VALUES,
  HTML_AUTOCAPITALIZE_VALUES,
  HTML_AUTOCORRECT_VALUES,
  HTML_CONTROL_TYPES,
  HTML_TEXT_DIRECTION,
  ICON_PATHS,
  SVG_ICON_DEFAULTS,
  getPlatformShortcutLabel,
} from "@blueprint/shared/config";
import { ANIMATE_PRESENCE_MODES, TAB_INDEX_IDL } from "@blueprint/shared/config";

/**
 * Props for the KeyboardShortcutsModal component.
 */

interface KeyboardShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ShortcutItem {
  keys: string[];
  description: string;
  category: (typeof SHORTCUT_CATEGORIES)[keyof typeof SHORTCUT_CATEGORIES];
}

const getShortcutItems = (): ShortcutItem[] => {
  const modifier = getModifierLabel();
  const altKey = getAltKeyLabel();

  return [
    {
      keys: [KEYBOARD_EVENT_KEYS.QUESTION_MARK],
      description: "Show/hide keyboard shortcuts",
      category: SHORTCUT_CATEGORIES.GENERAL,
    },
    {
      keys: [modifier, KEYBOARD_SHORTCUTS.SEARCH_SHORTCUTS.KEY.toUpperCase()],
      description: KEYBOARD_SHORTCUTS.SEARCH_SHORTCUTS.DESCRIPTION,
      category: SHORTCUT_CATEGORIES.GENERAL,
    },
    {
      keys: [modifier, "E"],
      description: KEYBOARD_SHORTCUTS.TOGGLE_EDITOR.DESCRIPTION,
      category: SHORTCUT_CATEGORIES.EDITOR,
    },
    {
      keys: [DISPLAY_SYMBOLS.ARROW_LEFT, DISPLAY_SYMBOLS.ARROW_RIGHT],
      description: EDITOR_LABELS.TAB_NAVIGATION.SWITCH_TABS,
      category: SHORTCUT_CATEGORIES.EDITOR,
    },
    {
      keys: [KEYBOARD_EVENT_KEYS.HOME, KEYBOARD_EVENT_KEYS.END],
      description: "Jump to first/last editor tab",
      category: SHORTCUT_CATEGORIES.EDITOR,
    },
    {
      keys: [modifier, "1"],
      description: KEYBOARD_SHORTCUTS.VIEW_MODE_EDIT.DESCRIPTION,
      category: SHORTCUT_CATEGORIES.EDITOR,
    },
    {
      keys: [modifier, "2"],
      description: KEYBOARD_SHORTCUTS.VIEW_MODE_SPLIT.DESCRIPTION,
      category: SHORTCUT_CATEGORIES.EDITOR,
    },
    {
      keys: [modifier, "3"],
      description: KEYBOARD_SHORTCUTS.VIEW_MODE_PREVIEW.DESCRIPTION,
      category: SHORTCUT_CATEGORIES.EDITOR,
    },
    {
      keys: [modifier, KEY_DISPLAY.SHIFT, "E"],
      description: KEYBOARD_SHORTCUTS.EXPORT_PROJECT.DESCRIPTION,
      category: SHORTCUT_CATEGORIES.EDITOR,
    },
    {
      keys: [modifier, "S"],
      description: KEYBOARD_SHORTCUTS.SAVE_NOW.DESCRIPTION,
      category: SHORTCUT_CATEGORIES.EDITOR,
    },
    {
      keys: [modifier, "Enter"],
      description: KEYBOARD_SHORTCUTS.SUBMIT_WIZARD.DESCRIPTION,
      category: SHORTCUT_CATEGORIES.GENERAL,
    },
    {
      keys: [KEY_DISPLAY.ESC],
      description: KEYBOARD_SHORTCUTS.CANCEL_GENERATION.DESCRIPTION,
      category: SHORTCUT_CATEGORIES.GENERATION,
    },
    {
      keys: getPlatformShortcutLabel("NEW_PROJECT", isMacOS()).split("+"),
      description: KEYBOARD_SHORTCUTS.NEW_PROJECT.DESCRIPTION,
      category: SHORTCUT_CATEGORIES.GENERAL,
    },
    {
      keys: ["Home"],
      description: KEYBOARD_SHORTCUTS.SCROLL_TO_TOP.DESCRIPTION,
      category: SHORTCUT_CATEGORIES.NAVIGATION,
    },
    {
      keys: ["End"],
      description: KEYBOARD_SHORTCUTS.SCROLL_TO_BOTTOM.DESCRIPTION,
      category: SHORTCUT_CATEGORIES.NAVIGATION,
    },
    {
      keys: [altKey, DISPLAY_SYMBOLS.ARROW_LEFT],
      description: "Go to previous wizard step",
      category: SHORTCUT_CATEGORIES.NAVIGATION,
    },
    {
      keys: [altKey, DISPLAY_SYMBOLS.ARROW_RIGHT],
      description: "Go to next wizard step",
      category: SHORTCUT_CATEGORIES.NAVIGATION,
    },
    ...WIZARD_STEPS.map((step) => ({
      keys: [altKey, step.shortcut],
      description: `Go to ${step.label}`,
      category: SHORTCUT_CATEGORIES.NAVIGATION,
    })),
  ];
};

const categoryLabels: Record<string, string> = SHORTCUT_CATEGORY_LABELS;
const categoryIcons: Record<string, IconName> = SHORTCUT_CATEGORY_ICONS as Record<string, IconName>;

/**
 * Modal dialog displaying available keyboard shortcuts.
 * Shows all application keyboard shortcuts organized by category.
 *
 * @param props - Component props
 * @param props.isOpen - Whether the modal is visible
 * @param props.onClose - Callback fired when modal should close
 * @returns The rendered keyboard shortcuts modal
 *
 * @example
 * // Basic usage
 * <KeyboardShortcutsModal isOpen={showModal} onClose={() => setShowModal(false)} />
 */

const modifierKey = getModifierLabel();

/** Lowercases and joins shortcut keys into a single searchable string */
function shortcutKeysText(keys: string[]): string {
  return keys.join(" ").toLowerCase();
}

function matchesQuery(shortcut: ShortcutItem, query: string): boolean {
  const q = query.toLowerCase().trim();
  if (!q) return true;
  return (
    shortcut.description.toLowerCase().includes(q) ||
    shortcutKeysText(shortcut.keys).includes(q) ||
    shortcut.category.toLowerCase().includes(q)
  );
}

function KeyboardShortcutsModalComponent({ isOpen, onClose }: KeyboardShortcutsModalProps) {
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [searchQuery, setSearchQuery] = useState("");
  // Respect prefers-reduced-motion (WCAG 2.3.3): the modal's spring entrance,
  // staggered list cascade, slide-in rows, and count-flip pop are decorative —
  // vestibular-sensitive users get a static fade (or instant mount) instead.
  // Mirrors ConfirmDialog's gating pattern so both dialogs behave identically.
  const shouldReduceMotion = useReducedMotion();
  // No returnFocusTo: the default (previousFocusRef) restores focus to the
  // element that opened this modal — the Header "?" button or the empty-state
  // shortcuts badge. Pointing returnFocusTo at the modal's own close button
  // (the original #427 wiring) sent focus into a node that unmounts with the
  // dialog, dropping keyboard users to <body> on every close (WCAG 2.4.3).
  const { containerRef } = useFocusTrap({
    isActive: isOpen,
    autoFocus: false,
  });

  // Focus the search input on open so users can start typing immediately —
  // the primary action when opening this modal (VS Code / DevTools pattern).
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        searchInputRef.current?.focus();
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      const isTypingInField = isEditableField(e.target);

      if (e.key === KEYBOARD_EVENT_KEYS.QUESTION_MARK && !isTypingInField) {
        onClose();
        return;
      }

      if (e.key === KEYBOARD_EVENT_KEYS.ESCAPE) {
        if (searchQuery) {
          // Clear search first, then close on second Escape
          setSearchQuery("");
          searchInputRef.current?.focus();
          e.preventDefault();
          return;
        }
        onClose();
        return;
      }

      // Ctrl/Cmd+F to focus search
      if ((e.metaKey || e.ctrlKey) && e.key === KEYBOARD_EVENT_KEYS.F) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    },
    [onClose, searchQuery]
  );

  useScrollLock({ isLocked: isOpen });

  useEffect(() => {
    if (isOpen) {
      document.addEventListener(DOM_EVENTS.KEYDOWN, handleKeyDown);
    }

    return () => {
      document.removeEventListener(DOM_EVENTS.KEYDOWN, handleKeyDown);
    };
  }, [isOpen, handleKeyDown]);

  const shortcuts = useMemo(() => getShortcutItems(), []);

  const filteredShortcuts = useMemo(
    () => shortcuts.filter((s) => matchesQuery(s, searchQuery)),
    [shortcuts, searchQuery]
  );

  const groupedShortcuts = useMemo(
    () =>
      filteredShortcuts.reduce(
        (acc, shortcut) => {
          if (!acc[shortcut.category]) {
            acc[shortcut.category] = [];
          }
          acc[shortcut.category]!.push(shortcut);
          return acc;
        },
        {} as Record<string, ShortcutItem[]>
      ),
    [filteredShortcuts]
  );

  const hasResults = filteredShortcuts.length > 0;
  const entries = Object.entries(groupedShortcuts);

  const handleClearSearch = useCallback(() => {
    setSearchQuery("");
    searchInputRef.current?.focus();
  }, []);

  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  }, []);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? {} : { opacity: 0 }}
            transition={
              shouldReduceMotion
                ? ANIMATION_DEFAULTS.ZERO_DURATION
                : { duration: ANIMATION.MODAL_FADE }
            }
            className="fixed inset-0 bg-dark-950/80 backdrop-blur-sm z-50"
            onClick={onClose}
            aria-hidden={ARIA_HIDDEN_VALUES.TRUE}
          />

          <motion.div
            initial={
              shouldReduceMotion
                ? {}
                : {
                    opacity: 0,
                    scale: ANIMATION_SCALE.SUBTLE,
                    y: ANIMATION_Y_OFFSET.DROP_LARGE,
                  }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              shouldReduceMotion
                ? {}
                : { opacity: 0, scale: ANIMATION_SCALE.SUBTLE, y: ANIMATION_Y_OFFSET.DROP_LARGE }
            }
            transition={
              shouldReduceMotion
                ? ANIMATION_DEFAULTS.ZERO_DURATION
                : {
                    type: FRAMER_TYPE.SPRING,
                    ...SPRING_CONFIG.GENTLE,
                  }
            }
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
            role={ARIA_ROLES.DIALOG}
            aria-modal={ARIA_MODAL_VALUES.TRUE}
            aria-labelledby={DOM_ELEMENT_IDS.KEYBOARD_SHORTCUTS_TITLE}
            aria-describedby={DOM_ELEMENT_IDS.KEYBOARD_SHORTCUTS_TIP}
            data-state={isOpen ? DIALOG_STATE_VALUES.OPEN : DIALOG_STATE_VALUES.CLOSED}
            data-has-query={Boolean(searchQuery)}
            data-results-count={filteredShortcuts.length}
            data-category-count={entries.length}
            data-reduced-motion={
              shouldReduceMotion ? DATA_BOOLEAN_VALUES.TRUE : DATA_BOOLEAN_VALUES.FALSE
            }
          >
            <div
              ref={containerRef as React.RefObject<HTMLDivElement>}
              className="glass-card w-full max-w-2xl max-h-85vh overflow-hidden pointer-events-auto shadow-2xl shadow-dark-950/50"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-dark-700/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-purple/20 flex items-center justify-center">
                    <Icon name="keyboard" className="w-5 h-5 text-primary-400" />
                  </div>
                  <div>
                    <h2
                      id={DOM_ELEMENT_IDS.KEYBOARD_SHORTCUTS_TITLE}
                      className="text-xl font-bold text-white"
                    >
                      Keyboard Shortcuts
                    </h2>
                    <p className="text-sm text-dark-400">
                      Press{" "}
                      <kbd className="px-1.5 py-0.5 bg-dark-700 rounded text-xs font-mono">?</kbd>{" "}
                      anytime to show this help
                    </p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 text-dark-400 hover:text-white hover:bg-dark-700/50 rounded-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50"
                  aria-label={ACCESSIBILITY_LABELS.KEYBOARD_SHORTCUTS.CLOSE}
                >
                  <Icon name="close" className="w-5 h-5" />
                </button>
              </div>

              <div className="px-6 pt-4 pb-2">
                <div className="relative">
                  <svg
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-400 pointer-events-none"
                    fill={SVG_ICON_DEFAULTS.FILL_NONE}
                    stroke={SVG_ICON_DEFAULTS.STROKE_CURRENT}
                    viewBox={SVG_ICON_DEFAULTS.VIEW_BOX}
                    aria-hidden={ARIA_HIDDEN_VALUES.TRUE}
                  >
                    <path
                      strokeLinecap={SVG_ICON_DEFAULTS.STROKE_LINECAP_ROUND}
                      strokeLinejoin={SVG_ICON_DEFAULTS.STROKE_LINEJOIN_ROUND}
                      strokeWidth={SVG_ICON_DEFAULTS.STROKE_WIDTH_DEFAULT}
                      d={ICON_PATHS.SEARCH}
                    />
                  </svg>
                  <input
                    ref={searchInputRef}
                    type={HTML_CONTROL_TYPES.TEXT}
                    dir={HTML_TEXT_DIRECTION.AUTO}
                    value={searchQuery}
                    onChange={handleSearchChange}
                    placeholder={ACCESSIBILITY_LABELS.KEYBOARD_SHORTCUTS.SEARCH_PLACEHOLDER}
                    className="w-full pl-10 pr-10 py-2.5 bg-dark-800/80 border border-dark-700/50 rounded-lg
                               text-sm text-white placeholder-dark-400
                               focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500/50
                               transition-all duration-200"
                    aria-label={ACCESSIBILITY_LABELS.KEYBOARD_SHORTCUTS.SEARCH}
                    aria-keyshortcuts={getAriaShortcutKey(KEYBOARD_EVENT_KEYS.F, MODIFIER_KEYS.CMD)}
                    // Announce the live result count / tip when the field receives
                    // focus. The tip region is role="status" and only speaks on
                    // change, so first focus (and refocus with a steady query)
                    // would otherwise leave screen-reader users with no idea how
                    // many shortcuts match until they retype.
                    aria-describedby={DOM_ELEMENT_IDS.KEYBOARD_SHORTCUTS_TIP}
                    role={ARIA_ROLES.SEARCHBOX}
                    autoComplete={HTML_AUTOCOMPLETE_VALUES.OFF}
                    enterKeyHint={ENTER_KEY_HINTS.SEARCH}
                    // Mobile keyboard hygiene: shortcut queries are short
                    // technical tokens ("esc", "cmd", "home"). Without these,
                    // iOS/Android autocapitalize each word and Safari
                    // autocorrect rewrites tokens ("cmd" -> "Cmd"), returning
                    // zero results for a valid query. Matches the
                    // autoCapitalize/autoCorrect pattern on StepInfo inputs.
                    autoCapitalize={HTML_AUTOCAPITALIZE_VALUES.OFF}
                    autoCorrect={HTML_AUTOCORRECT_VALUES.OFF}
                    spellCheck={false}
                  />
                  {/* Clear button */}
                  <AnimatePresence>
                    {searchQuery && (
                      <motion.button
                        initial={
                          shouldReduceMotion ? {} : { opacity: 0, scale: ANIMATION_SCALE.STANDARD }
                        }
                        animate={{ opacity: 1, scale: 1 }}
                        exit={
                          shouldReduceMotion ? {} : { opacity: 0, scale: ANIMATION_SCALE.STANDARD }
                        }
                        transition={
                          shouldReduceMotion
                            ? ANIMATION_DEFAULTS.ZERO_DURATION
                            : { duration: ANIMATION.FAST }
                        }
                        onClick={handleClearSearch}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-400 hover:text-white
                                   hover:bg-dark-700/50 rounded-md p-1 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50"
                        aria-label={ACCESSIBILITY_LABELS.KEYBOARD_SHORTCUTS.CLEAR_SEARCH}
                      >
                        <Icon name="close" className="w-4 h-4" />
                      </motion.button>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <div
                className="p-6 overflow-y-auto overscroll-contain max-h-50vh space-y-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-500/50"
                role={ARIA_ROLES.REGION}
                aria-label={ACCESSIBILITY_LABELS.KEYBOARD_SHORTCUTS.LIST_REGION}
                // The shortcut rows contain no focusable elements, so Tab never
                // enters this scroll container on its own: when the list
                // overflows (long list / 200% zoom, WCAG 1.4.4) keyboard users
                // had no way to scroll it (WCAG 2.1.1). tabIndex=0 makes the
                // region itself a tab stop so arrow keys scroll it; removed when
                // no search matches, where the empty state's own "clear search"
                // button keeps the container reachable instead of adding an
                // inert stop with nothing to scroll.
                tabIndex={hasResults ? TAB_INDEX_IDL.TABBABLE : TAB_INDEX_IDL.NOT_FOCUSABLE}
              >
                {hasResults ? (
                  entries.map(([category, categoryShortcuts], categoryIndex) => (
                    <motion.div
                      key={category}
                      initial={
                        shouldReduceMotion
                          ? {}
                          : { opacity: 0, y: ANIMATION_Y_OFFSET.DROP_STANDARD }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={
                        shouldReduceMotion
                          ? ANIMATION_DEFAULTS.ZERO_DURATION
                          : {
                              delay: categoryIndex * ANIMATION.STAGGER,
                              duration: ANIMATION.SUBTLE_MOVE,
                            }
                      }
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <span
                          className="text-lg flex items-center"
                          aria-hidden={ARIA_HIDDEN_VALUES.TRUE}
                        >
                          <Icon name={categoryIcons[category]!} className="w-4 h-4 text-dark-300" />
                        </span>
                        <h3 className="text-sm font-semibold text-dark-300 uppercase tracking-wider">
                          {categoryLabels[category]}
                        </h3>
                        <div className="flex-1 h-px bg-dark-700/50 ml-2" />
                        {searchQuery && (
                          <span className="text-2xs text-dark-500 tabular-nums">
                            {categoryShortcuts.length}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-col">
                        <AnimatePresence mode={ANIMATE_PRESENCE_MODES.POP_LAYOUT}>
                          {categoryShortcuts.map((shortcut, index) => (
                            <motion.div
                              key={shortcut.description}
                              layout={!shouldReduceMotion}
                              initial={
                                shouldReduceMotion
                                  ? {}
                                  : { opacity: 0, x: ANIMATION_X_OFFSET.SLIDE_LEFT_FAR }
                              }
                              animate={{ opacity: 1, x: 0 }}
                              exit={
                                shouldReduceMotion
                                  ? {}
                                  : {
                                      opacity: 0,
                                      x: ANIMATION_X_OFFSET.SLIDE_RIGHT_SMALL,
                                      scale: ANIMATION_SCALE.SUBTLE,
                                    }
                              }
                              transition={
                                shouldReduceMotion
                                  ? ANIMATION_DEFAULTS.ZERO_DURATION
                                  : {
                                      delay:
                                        categoryIndex * ANIMATION.STAGGER +
                                        (index * ANIMATION.STAGGER) / 2,
                                      duration: ANIMATION.NORMAL,
                                    }
                              }
                              className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-dark-800/50 transition-colors duration-200 group"
                            >
                              <span className="text-dark-300 group-hover:text-white transition-colors duration-200">
                                {shortcut.description}
                              </span>
                              <div className="flex items-center gap-1">
                                {shortcut.keys.map((key, keyIndex) => (
                                  <span key={keyIndex} className="flex items-center">
                                    <kbd className="px-2 py-1 bg-dark-700 border border-dark-600 rounded-lg text-xs font-mono text-white shadow-sm min-w-7 text-center">
                                      {key}
                                    </kbd>
                                    {keyIndex < shortcut.keys.length - 1 && (
                                      <span className="mx-1.5 text-dark-500 text-xs">+</span>
                                    )}
                                  </span>
                                ))}
                              </div>
                            </motion.div>
                          ))}
                        </AnimatePresence>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <motion.div
                    initial={
                      shouldReduceMotion ? {} : { opacity: 0, y: ANIMATION_Y_OFFSET.DROP_STANDARD }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-center justify-center py-16 text-dark-400"
                  >
                    <svg
                      className="w-12 h-12 mb-4 text-dark-600"
                      fill={SVG_ICON_DEFAULTS.FILL_NONE}
                      stroke={SVG_ICON_DEFAULTS.STROKE_CURRENT}
                      viewBox={SVG_ICON_DEFAULTS.VIEW_BOX}
                      aria-hidden={ARIA_HIDDEN_VALUES.TRUE}
                    >
                      <path
                        strokeLinecap={SVG_ICON_DEFAULTS.STROKE_LINECAP_ROUND}
                        strokeLinejoin={SVG_ICON_DEFAULTS.STROKE_LINEJOIN_ROUND}
                        strokeWidth={SVG_ICON_DEFAULTS.STROKE_WIDTH_LIGHT}
                        d={ICON_PATHS.SEARCH}
                      />
                    </svg>
                    <p className="text-sm font-medium text-dark-300">
                      {ACCESSIBILITY_LABELS.KEYBOARD_SHORTCUTS.NO_RESULTS(searchQuery)}
                    </p>
                    <p className="text-xs text-dark-500 mt-1">
                      Try a different search term, or{" "}
                      <button
                        onClick={handleClearSearch}
                        className="text-primary-400 hover:text-primary-300 underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50 rounded"
                      >
                        clear the search
                      </button>
                    </p>
                  </motion.div>
                )}
              </div>

              <div className="px-6 py-4 border-t border-dark-700/50 bg-dark-800/30">
                <p
                  id={DOM_ELEMENT_IDS.KEYBOARD_SHORTCUTS_TIP}
                  className="text-xs text-dark-500 text-center"
                  role={ARIA_ROLES.STATUS}
                  aria-live={ARIA_LIVE_VALUES.POLITE}
                  aria-atomic={ARIA_ATOMIC_VALUES.TRUE}
                >
                  {searchQuery ? (
                    <>
                      <motion.span
                        key={filteredShortcuts.length}
                        className="tabular-nums inline-block"
                        initial={
                          shouldReduceMotion ? {} : { scale: ANIMATION_SCALE.POP_IN, opacity: 0 }
                        }
                        animate={{ scale: 1, opacity: 1 }}
                        transition={
                          shouldReduceMotion
                            ? ANIMATION_DEFAULTS.ZERO_DURATION
                            : {
                                type: FRAMER_TYPE.SPRING,
                                ...SPRING_CONFIG.COUNTER_FLIP,
                              }
                        }
                      >
                        {filteredShortcuts.length}
                      </motion.span>{" "}
                      shortcut{filteredShortcuts.length !== 1 ? "s" : ""} found
                    </>
                  ) : (
                    `Tip: Press ${modifierKey}+F to search shortcuts. Press ? or Esc to close this dialog.`
                  )}
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export const KeyboardShortcutsModal = memo(KeyboardShortcutsModalComponent);

export default KeyboardShortcutsModal;

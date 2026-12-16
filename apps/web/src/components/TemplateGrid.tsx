/**
 * Template Grid Component
 *
 * Displays a grid of starter templates that users can select
 * to pre-populate the wizard with predefined project configurations.
 * Templates include various tech stacks and feature combinations.
 *
 * Features:
 * - Grid display of available templates
 * - Template preview on hover/focus
 * - Keyboard navigation support (roving tabindex: single tab stop + arrow keys)
 * - Loading state with animation
 * - Toast notification on template selection
 *
 * Performance: Uses CSS animations instead of framer-motion. This component
 * is shown on the initial page render (when templates are visible), so keeping
 * framer-motion out of its import tree prevents the 45 KiB animation chunk
 * from loading before user interaction.
 *
 * @module components/TemplateGrid
 * @see {@link STARTER_TEMPLATES} - Available template definitions
 * @see {@link useWizardStore} - Wizard state management
 *
 * @example
 * ```tsx
 * <TemplateGrid />
 * ```
 */

import { useState, memo, useCallback, useRef, useEffect } from "react";
import { DOM_EVENTS, TAB_INDEX_IDL } from "@blueprint/shared/config";
import {
  STARTER_TEMPLATES,
  KEYBOARD_EVENT_KEYS,
  BREAKPOINT_DEFAULTS,
  TEMPLATE_STATE_VALUES,
  DATA_BOOLEAN_VALUES,
  CSS_CUSTOM_PROPERTIES,
} from "@blueprint/shared";
import { useWizardStore, useToast } from "../store";
import { useReducedMotion } from "../hooks/useReducedMotion";
import {
  ANIMATION,
  TOAST_MESSAGES,
  ACCESSIBILITY_LABELS,
  ENTRANCE_STAGGER,
  STAGGER_CONFIG,
  CSS_CLASSES,
  FOCUS_ANNOUNCER,
} from "../config/constants";
import {
  FORM,
  FOCUS_VISIBLE_RING_CARD,
  ICON,
  SPINNER,
  TECH_TAG_HOVER_GLOW,
} from "../config/styles";
import { TEMPLATE_GLOW_SHADOW } from "../config/theme";
import {
  ARIA_ATOMIC_VALUES,
  ARIA_HIDDEN_VALUES,
  ARIA_LIVE_VALUES,
  ARIA_ROLES,
  ICON_PATHS,
  SVG_ICON_DEFAULTS,
} from "@blueprint/shared/config";

function TemplateGridComponent({ onSelect }: { onSelect?: () => void }): JSX.Element {
  const loadTemplate = useWizardStore((s) => s.loadTemplate);
  const shouldReduceMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  // Roving tabindex: single tab stop (first card by default), arrow keys move
  // focus. Starting at 0 keeps tab order stable instead of every card being
  // tabbable then flipping to roving mode after the first arrow press (ARIA listbox).
  const [focusIndex, setFocusIndex] = useState<number>(0);

  // Column count must track the grid's CSS breakpoints (grid-cols-1 md:grid-cols-2
  // lg:grid-cols-3); a one-time mount computation goes stale on viewport resize
  // and makes ArrowUp/ArrowDown skip cards. 1 is the SSR/no-JS fallback.
  const [gridColumns, setGridColumns] = useState(1);

  useEffect(() => {
    const lgQuery = window.matchMedia(`(min-width: ${BREAKPOINT_DEFAULTS.LG}px)`);
    const mdQuery = window.matchMedia(`(min-width: ${BREAKPOINT_DEFAULTS.MD}px)`);

    const updateColumns = () => {
      setGridColumns(lgQuery.matches ? 3 : mdQuery.matches ? 2 : 1);
    };

    updateColumns();

    // Older Safari only exposes the deprecated addListener pair.
    if (lgQuery.addEventListener) {
      lgQuery.addEventListener(DOM_EVENTS.CHANGE, updateColumns);
      mdQuery.addEventListener(DOM_EVENTS.CHANGE, updateColumns);
      return () => {
        lgQuery.removeEventListener(DOM_EVENTS.CHANGE, updateColumns);
        mdQuery.removeEventListener(DOM_EVENTS.CHANGE, updateColumns);
      };
    }

    lgQuery.addListener(updateColumns);
    mdQuery.addListener(updateColumns);
    return () => {
      lgQuery.removeListener(updateColumns);
      mdQuery.removeListener(updateColumns);
    };
  }, []);

  const handleTemplateClick = useCallback(
    (template: (typeof STARTER_TEMPLATES)[0]) => {
      if (selectedId !== null) return;

      onSelect?.();
      setSelectedId(template.id);
      setIsLoading(true);

      setTimeout(() => {
        loadTemplate(template);
        toast.success(TOAST_MESSAGES.TEMPLATE_LOADED(template.name));
        setIsLoading(false);
      }, ANIMATION.FAST);
    },
    [selectedId, loadTemplate, toast, onSelect]
  );

  const handleCardKeyDown = useCallback(
    (e: React.KeyboardEvent, template: (typeof STARTER_TEMPLATES)[0], index: number) => {
      // Enter/Space to select the template
      if (e.key === KEYBOARD_EVENT_KEYS.ENTER || e.key === KEYBOARD_EVENT_KEYS.SPACE) {
        e.preventDefault();
        if (selectedId === null) {
          handleTemplateClick(template);
        }
        return;
      }

      // Arrow key navigation between template cards
      const totalCards = STARTER_TEMPLATES.length;
      let nextIndex = -1;

      switch (e.key) {
        case KEYBOARD_EVENT_KEYS.ARROW_RIGHT:
          e.preventDefault();
          nextIndex = Math.min(totalCards - 1, index + 1);
          break;
        case KEYBOARD_EVENT_KEYS.ARROW_LEFT:
          e.preventDefault();
          nextIndex = Math.max(0, index - 1);
          break;
        case KEYBOARD_EVENT_KEYS.ARROW_DOWN:
          e.preventDefault();
          nextIndex = Math.min(totalCards - 1, index + gridColumns);
          break;
        case KEYBOARD_EVENT_KEYS.ARROW_UP:
          e.preventDefault();
          nextIndex = Math.max(0, index - gridColumns);
          break;
        case KEYBOARD_EVENT_KEYS.HOME:
          e.preventDefault();
          nextIndex = 0;
          break;
        case KEYBOARD_EVENT_KEYS.END:
          e.preventDefault();
          nextIndex = totalCards - 1;
          break;
        default:
          return;
      }

      if (nextIndex >= 0 && nextIndex < totalCards && nextIndex !== index) {
        setFocusIndex(nextIndex);
        cardRefs.current[nextIndex]?.focus();
      }
    },
    [selectedId, handleTemplateClick, gridColumns]
  );

  return (
    <section className="mb-12">
      <h2 className={FORM.SECTION_TITLE}>Quick Start Templates</h2>
      <p className={FORM.SECTION_SUBTITLE}>
        Choose a template to pre-fill your project configuration
      </p>

      {/* No aria-orientation: this listbox reflows across rows
          (grid-cols-1/2/3) and ArrowUp/ArrowDown move by row, so declaring
          "horizontal" would tell screen-reader users only left/right work. */}
      <div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        role={ARIA_ROLES.LISTBOX}
        aria-label={ACCESSIBILITY_LABELS.TEMPLATES.QUICK_START}
      >
        {STARTER_TEMPLATES.map((template, index) => {
          const isSelected = selectedId === template.id;
          const hiddenTechNames = template.techStack
            .slice(3)
            .map((tech) => tech.name)
            .join(", ");

          return (
            <button
              key={template.id}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              onClick={() => handleTemplateClick(template)}
              onKeyDown={(e) => handleCardKeyDown(e, template, index)}
              // aria-disabled (not the native attribute): the native disabled
              // attribute drops focus to <body> the instant the focused card
              // becomes disabled on selection (WCAG 2.4.3), leaving keyboard
              // users stranded during the load. The click/key guards below
              // already block re-selection, so focus stays put.
              aria-disabled={selectedId !== null}
              aria-busy={isSelected && isLoading}
              aria-selected={isSelected}
              data-state={isSelected ? TEMPLATE_STATE_VALUES.SELECTED : TEMPLATE_STATE_VALUES.IDLE}
              data-template-id={template.id}
              data-loading={
                isSelected && isLoading ? DATA_BOOLEAN_VALUES.TRUE : DATA_BOOLEAN_VALUES.FALSE
              }
              data-reduced-motion={
                shouldReduceMotion ? DATA_BOOLEAN_VALUES.TRUE : DATA_BOOLEAN_VALUES.FALSE
              }
              role={ARIA_ROLES.OPTION}
              tabIndex={focusIndex === index ? TAB_INDEX_IDL.TABBABLE : TAB_INDEX_IDL.NOT_FOCUSABLE}
              style={
                {
                  animationDelay: `${index * ANIMATION.CARD_ENTRANCE_DELAY}s`,
                  animationDuration: `${ANIMATION.CARD_ENTRANCE_DURATION}s`,
                  animationFillMode: ENTRANCE_STAGGER.FILL_MODE,
                  [CSS_CUSTOM_PROPERTIES.TECH_GLOW]: TEMPLATE_GLOW_SHADOW,
                } as React.CSSProperties
              }
              className={`
                glass-card p-5 text-left relative group ${CSS_CLASSES.CARD_GLOW_HOVER}
                will-change-transform
                ${CSS_CLASSES.ANIMATE_CARD_ENTRANCE}
                motion-safe:transition-all motion-safe:duration-200 motion-safe:ease-out
                motion-safe:hover:scale-102 motion-safe:hover:-translate-y-0.5
                motion-safe:active:scale-98
                ${
                  isSelected
                    ? "border-accent-emerald/70 bg-accent-emerald/10 scale-98"
                    : "hover:border-primary-500/50 cursor-pointer"
                }
                ${selectedId !== null && !isSelected ? CSS_CLASSES.DISABLED_STATE : "cursor-pointer"}
                ${FOCUS_VISIBLE_RING_CARD}
              `}
            >
              {/* Selected state overlay elements animated via conditional mount */}
              {isSelected && (
                <>
                  {/* Checkmark badge */}
                  <div
                    className={`absolute top-3 right-3 w-6 h-6 bg-accent-emerald rounded-full flex items-center justify-center z-10 ${CSS_CLASSES.ANIMATE_FADE_IN}`}
                    style={{ animationDuration: `${ANIMATION.CHECKMARK_OVERLAY_S}s` }}
                  >
                    <svg
                      className={`${ICON.MD} text-white`}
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
                  </div>

                  {/* Pulsing border using CSS animation (composited, no forced reflow) */}
                  <div
                    className={`absolute inset-0 rounded-lg border-2 border-accent-emerald/50 pointer-events-none ${CSS_CLASSES.ANIMATE_GLOW}`}
                    aria-hidden={ARIA_HIDDEN_VALUES.TRUE}
                  />
                </>
              )}

              {/* Loading overlay */}
              {isSelected && isLoading && (
                <div
                  className={`absolute inset-0 flex items-center justify-center bg-dark-950/30 backdrop-blur-xs rounded-lg z-20 ${CSS_CLASSES.ANIMATE_FADE_IN}`}
                  style={{ animationDuration: `${ANIMATION.LOADING_OVERLAY_S}s` }}
                >
                  <div className={SPINNER.OVERLAY} />
                </div>
              )}

              <div className="flex items-start gap-4 relative z-10">
                <div
                  className={`text-3xl motion-safe:transition-transform motion-safe:duration-200 ${
                    isSelected ? "scale-110" : ""
                  }`}
                  aria-hidden={ARIA_HIDDEN_VALUES.TRUE}
                >
                  {template.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <h3
                    className={`
                    font-semibold transition-colors duration-200
                    ${isSelected ? "text-accent-emerald" : "text-white group-hover:text-primary-300 group-focus-visible:text-primary-300"}
                  `}
                  >
                    {template.name}
                  </h3>
                  <p className="text-sm text-dark-400 mt-1 line-clamp-2">{template.description}</p>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {template.techStack.slice(0, 3).map((tech, tagIndex) => (
                      <span
                        key={tech.name}
                        style={{
                          animationDelay: `${index * ANIMATION.CARD_ENTRANCE_DELAY + ANIMATION.CARD_ENTRANCE_DURATION + tagIndex * STAGGER_CONFIG.TAG_ENTRANCE.STAGGER_S}s`,
                        }}
                        className={`
                          px-2 py-0.5 text-xs rounded motion-safe:transition-all motion-safe:duration-150
                          motion-safe:hover:scale-105
                          ${CSS_CLASSES.ANIMATE_TAG_ENTRANCE}
                          ${
                            isSelected
                              ? "bg-accent-emerald/20 text-accent-emerald"
                              : `bg-dark-800 text-dark-300 ${TECH_TAG_HOVER_GLOW}`
                          }
                        `}
                      >
                        {tech.name}
                      </span>
                    ))}
                    {template.techStack.length > 3 && (
                      <span
                        style={{
                          animationDelay: `${index * ANIMATION.CARD_ENTRANCE_DELAY + ANIMATION.CARD_ENTRANCE_DURATION + 3 * STAGGER_CONFIG.TAG_ENTRANCE.STAGGER_S}s`,
                        }}
                        className={`
                          group/overflow relative px-2 py-0.5 text-xs rounded
                          motion-safe:transition-all motion-safe:duration-150
                          motion-safe:hover:scale-105
                          ${CSS_CLASSES.ANIMATE_TAG_ENTRANCE}
                          ${
                            isSelected
                              ? "bg-accent-emerald/20 text-accent-emerald"
                              : "bg-dark-800 text-dark-300"
                          }
                        `}
                      >
                        +{template.techStack.length - 3}
                        <span className={CSS_CLASSES.SR_ONLY}>
                          {ACCESSIBILITY_LABELS.TEMPLATES.MORE_TECH(hiddenTechNames)}
                        </span>
                        <span
                          aria-hidden={ARIA_HIDDEN_VALUES.TRUE}
                          className={`absolute bottom-full left-0 mb-2 z-10 hidden group-hover/overflow:block group-focus-within:block ${CSS_CLASSES.ANIMATE_TOOLTIP_IN} glass-card px-3 py-2 text-xs text-dark-300 shadow-xl whitespace-nowrap pointer-events-none`}
                        >
                          {hiddenTechNames}
                        </span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Intentionally blank when idle — live region for loading announcements */}
      <span
        className={FOCUS_ANNOUNCER.LIVE_REGION_CLASS}
        role={ARIA_ROLES.STATUS}
        aria-live={ARIA_LIVE_VALUES.POLITE}
        aria-atomic={ARIA_ATOMIC_VALUES.TRUE}
      >
        {isLoading && selectedId
          ? ACCESSIBILITY_LABELS.TEMPLATES.LOADING(
              STARTER_TEMPLATES.find((template) => template.id === selectedId)?.name ?? ""
            )
          : ""}
      </span>
    </section>
  );
}

export const TemplateGrid = memo(TemplateGridComponent);

import {
  useState,
  useRef,
  useEffect,
  useCallback,
  memo,
  ReactNode,
  useId,
  Children,
  cloneElement,
  isValidElement,
  type ReactElement,
} from "react";
import { DOM_EVENTS } from "@blueprint/shared/config";
import {
  ARIA_ROLES,
  DIRECTION,
  KEYBOARD_EVENT_KEYS,
  MODIFIER_KEYS,
  ARIA_HIDDEN_VALUES,
  DATA_BOOLEAN_VALUES,
  TOOLTIP_STATE_VALUES,
} from "@blueprint/shared";
import { TOOLTIP_CONFIG, CSS_CLASSES } from "../config/constants";
import { formatShortcut } from "../lib/platform";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { Icon } from "./Icon";

type Position = (typeof DIRECTION)[keyof typeof DIRECTION];

interface SmartTooltipProps {
  children: ReactNode;
  content: ReactNode;
  position?: Position;
  delay?: number;
  hideDelay?: number;
  maxWidth?: number;
  dismissOnClickOutside?: boolean;
  dismissOnEscape?: boolean;
  id?: string;
  className?: string;
}

interface PositionStyles {
  container: string;
  arrow: string;
}

const positionClasses: Record<Position, PositionStyles> = {
  [DIRECTION.TOP]: {
    container: "bottom-full left-1/2 -translate-x-1/2 mb-2 origin-bottom",
    arrow:
      "top-full left-1/2 -translate-x-1/2 -mt-1 border-l-transparent border-r-transparent border-b-transparent",
  },
  [DIRECTION.BOTTOM]: {
    container: "top-full left-1/2 -translate-x-1/2 mt-2 origin-top",
    arrow:
      "bottom-full left-1/2 -translate-x-1/2 -mb-1 border-l-transparent border-r-transparent border-t-transparent",
  },
  [DIRECTION.LEFT]: {
    container: "right-full top-1/2 -translate-y-1/2 mr-2 origin-right",
    arrow:
      "left-full top-1/2 -translate-y-1/2 -ml-1 border-t-transparent border-b-transparent border-r-transparent",
  },
  [DIRECTION.RIGHT]: {
    container: "left-full top-1/2 -translate-y-1/2 ml-2 origin-left",
    arrow:
      "right-full top-1/2 -translate-y-1/2 -mr-1 border-t-transparent border-b-transparent border-l-transparent",
  },
};

/**
 * SmartTooltip - An enhanced tooltip component with:
 * - Auto-positioning (adjusts if tooltip goes off-screen)
 * - Better ARIA support for accessibility
 * - Smooth spring animations
 * - Keyboard support (Escape to dismiss)
 * - Click-outside dismissal
 * - Proper focus/blur handling
 */
function SmartTooltipComponent({
  children,
  content,
  position = DIRECTION.TOP,
  delay = TOOLTIP_CONFIG.DEFAULT_SHOW_DELAY,
  hideDelay = TOOLTIP_CONFIG.DEFAULT_HIDE_DELAY,
  maxWidth = TOOLTIP_CONFIG.DEFAULT_MAX_WIDTH,
  dismissOnClickOutside = true,
  dismissOnEscape = true,
  id,
  className = "",
}: SmartTooltipProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [computedPosition, setComputedPosition] = useState<Position>(position);
  const [isPositioned, setIsPositioned] = useState(false);
  const showTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const hideTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const touchAutoHideRef = useRef<NodeJS.Timeout | null>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const generatedId = useId();
  const tooltipId = id || `tooltip-${generatedId}`;

  const prefersReducedMotion = useReducedMotion();
  const effectiveDelay = prefersReducedMotion ? 0 : delay;
  const effectiveHideDelay = prefersReducedMotion ? 0 : hideDelay;

  const isTouchDevice = typeof window !== "undefined" && "ontouchstart" in window;
  // Clear all timeouts
  const clearTimeouts = useCallback(() => {
    if (showTimeoutRef.current) {
      clearTimeout(showTimeoutRef.current);
      showTimeoutRef.current = null;
    }
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current);
      hideTimeoutRef.current = null;
    }
  }, []);

  const calculateOptimalPosition = useCallback((): Position => {
    if (!triggerRef.current) return position;

    const triggerRect = triggerRef.current.getBoundingClientRect();
    const tooltipWidth = Math.min(maxWidth, TOOLTIP_CONFIG.DEFAULT_MAX_WIDTH);
    const tooltipHeight = TOOLTIP_CONFIG.ESTIMATED_HEIGHT;
    const padding = TOOLTIP_CONFIG.VIEWPORT_PADDING;

    const viewport = {
      width: window.innerWidth,
      height: window.innerHeight,
    };

    const fits = {
      [DIRECTION.TOP]: triggerRect.top >= tooltipHeight + padding,
      [DIRECTION.BOTTOM]: viewport.height - triggerRect.bottom >= tooltipHeight + padding,
      [DIRECTION.LEFT]: triggerRect.left >= tooltipWidth + padding,
      [DIRECTION.RIGHT]: viewport.width - triggerRect.right >= tooltipWidth + padding,
    };

    if (fits[position]) return position;

    const positions: Position[] = [
      DIRECTION.TOP,
      DIRECTION.BOTTOM,
      DIRECTION.LEFT,
      DIRECTION.RIGHT,
    ];
    const fittingPosition = positions.find((pos) => fits[pos]);

    return fittingPosition || DIRECTION.TOP;
  }, [position, maxWidth]);

  const showTooltipImmediate = useCallback(() => {
    clearTimeouts();
    const optimalPosition = calculateOptimalPosition();
    setComputedPosition(optimalPosition);
    setIsPositioned(true);
    setIsVisible(true);
  }, [clearTimeouts, calculateOptimalPosition]);

  const showTooltip = useCallback(() => {
    clearTimeouts();

    showTimeoutRef.current = setTimeout(() => {
      const optimalPosition = calculateOptimalPosition();
      setComputedPosition(optimalPosition);
      setIsPositioned(true);
      setIsVisible(true);
    }, effectiveDelay);
  }, [clearTimeouts, calculateOptimalPosition, effectiveDelay]);

  const hideTooltip = useCallback(() => {
    clearTimeouts();
    if (touchAutoHideRef.current) {
      clearTimeout(touchAutoHideRef.current);
      touchAutoHideRef.current = null;
    }

    hideTimeoutRef.current = setTimeout(() => {
      setIsVisible(false);
      setIsPositioned(false);
    }, effectiveHideDelay);
  }, [clearTimeouts, effectiveHideDelay]);

  const handleTriggerClick = useCallback(() => {
    if (!isTouchDevice) return;

    if (isVisible) {
      setIsVisible(false);
      setIsPositioned(false);
      if (touchAutoHideRef.current) {
        clearTimeout(touchAutoHideRef.current);
        touchAutoHideRef.current = null;
      }
    } else {
      showTooltipImmediate();
      touchAutoHideRef.current = setTimeout(() => {
        setIsVisible(false);
        setIsPositioned(false);
      }, TOOLTIP_CONFIG.TOUCH_AUTO_HIDE_DELAY);
    }
  }, [isTouchDevice, isVisible, showTooltipImmediate]);

  const handleMouseEnter = useCallback(() => {
    if (isTouchDevice) return;
    hideTooltip();
    showTooltip();
  }, [hideTooltip, showTooltip, isTouchDevice]);

  const handleMouseLeave = useCallback(() => {
    if (isTouchDevice) return;
    clearTimeouts();
    hideTooltip();
  }, [clearTimeouts, hideTooltip, isTouchDevice]);

  const handleFocus = useCallback(() => {
    if (isTouchDevice) return;
    // Focus is intentional keyboard/AT navigation, not a pointer sweep —
    // show immediately so aria-describedby is present on Tab (WCAG 1.4.13).
    // The show delay exists only to prevent accidental hover tooltips.
    showTooltipImmediate();
  }, [showTooltipImmediate, isTouchDevice]);

  const handleBlur = useCallback(
    (e: React.FocusEvent) => {
      if (isTouchDevice) return;
      if (!triggerRef.current?.contains(e.relatedTarget as Node)) {
        hideTooltip();
      }
    },
    [hideTooltip, isTouchDevice]
  );

  useEffect(() => {
    if (!dismissOnClickOutside || !isVisible) return;

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        triggerRef.current &&
        !triggerRef.current.contains(target) &&
        tooltipRef.current &&
        !tooltipRef.current.contains(target)
      ) {
        setIsVisible(false);
      }
    };

    document.addEventListener(DOM_EVENTS.MOUSE_DOWN, handleClickOutside);
    return () => document.removeEventListener(DOM_EVENTS.MOUSE_DOWN, handleClickOutside);
  }, [dismissOnClickOutside, isVisible]);

  useEffect(() => {
    if (!dismissOnEscape || !isVisible) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === KEYBOARD_EVENT_KEYS.ESCAPE) {
        setIsVisible(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener(DOM_EVENTS.KEYDOWN, handleEscape);
    return () => document.removeEventListener(DOM_EVENTS.KEYDOWN, handleEscape);
  }, [dismissOnEscape, isVisible]);

  useEffect(() => {
    return () => {
      clearTimeouts();
      if (touchAutoHideRef.current) {
        clearTimeout(touchAutoHideRef.current);
      }
    };
  }, [clearTimeouts]);

  // The wrapper div is never focused, so aria-describedby on it is ignored by
  // screen readers — inject the association onto the actual trigger element
  // (WCAG 1.3.1 / 4.1.2) by cloning the single child. Fall back to unmodified
  // children for multi-child or non-element triggers.
  const triggerChildren = Children.toArray(children);
  const singleElementChild =
    triggerChildren.length === 1 && isValidElement(triggerChildren[0])
      ? (triggerChildren[0] as ReactElement<Record<string, unknown>>)
      : null;
  const existingDescribedBy = (singleElementChild?.props as Record<string, unknown>)?.[
    "aria-describedby"
  ] as string | undefined;
  const combinedDescribedBy = [existingDescribedBy, isVisible ? tooltipId : undefined]
    .filter(Boolean)
    .join(" ");

  const triggerWithDescription = singleElementChild
    ? cloneElement(singleElementChild, {
        "aria-describedby": combinedDescribedBy || undefined,
      })
    : children;

  const positionStyle = positionClasses[computedPosition];

  return (
    <div
      ref={triggerRef}
      className="relative inline-flex"
      data-state={isVisible ? TOOLTIP_STATE_VALUES.VISIBLE : TOOLTIP_STATE_VALUES.HIDDEN}
      data-position={computedPosition}
      data-reduced-motion={
        prefersReducedMotion ? DATA_BOOLEAN_VALUES.TRUE : DATA_BOOLEAN_VALUES.FALSE
      }
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onClick={handleTriggerClick}
    >
      {triggerWithDescription}

      {isVisible && isPositioned && (
        <div
          ref={tooltipRef}
          id={tooltipId}
          role={ARIA_ROLES.TOOLTIP}
          data-state={TOOLTIP_STATE_VALUES.VISIBLE}
          data-position={computedPosition}
          data-reduced-motion={
            prefersReducedMotion ? DATA_BOOLEAN_VALUES.TRUE : DATA_BOOLEAN_VALUES.FALSE
          }
          className={`absolute ${positionStyle.container} z-50 pointer-events-none ${CSS_CLASSES.ANIMATE_TOOLTIP_IN} ${className}`}
          style={{ maxWidth }}
        >
          <div
            className="glass-card px-3 py-2 text-sm shadow-xl backdrop-blur-xl"
            style={{ maxWidth }}
          >
            {content}
          </div>
          <div
            className={`absolute w-2 h-2 border-4 border-dark-700/50 ${positionStyle.arrow}`}
            aria-hidden={ARIA_HIDDEN_VALUES.TRUE}
          />
        </div>
      )}
    </div>
  );
}

const SmartTooltip = memo(SmartTooltipComponent);

interface KeyboardShortcutTooltipProps {
  children: ReactNode;
  shortcut: string;
  description?: string;
  position?: Position;
  modifier?: (typeof MODIFIER_KEYS)[keyof typeof MODIFIER_KEYS];
}

/**
 * KeyboardShortcutTooltip - Specialized tooltip for keyboard shortcuts
 * Automatically detects Mac/Windows and shows appropriate modifier key
 */
function KeyboardShortcutTooltipComponent({
  children,
  shortcut,
  description,
  position = DIRECTION.TOP,
  modifier = MODIFIER_KEYS.CMD,
}: KeyboardShortcutTooltipProps) {
  const fullShortcut = formatShortcut(shortcut, modifier);

  const content = (
    <div className="flex items-center gap-2" data-has-shortcut={DATA_BOOLEAN_VALUES.TRUE}>
      {description && <span className="text-dark-300">{description}</span>}
      <kbd className="px-2 py-0.5 bg-dark-700 rounded text-xs font-mono text-white border border-dark-600 shadow-inner">
        {fullShortcut}
      </kbd>
    </div>
  );

  return (
    <SmartTooltip
      content={content}
      position={position}
      delay={TOOLTIP_CONFIG.KEYBOARD_SHORTCUT_DELAY}
      dismissOnEscape={true}
    >
      {children}
    </SmartTooltip>
  );
}

const KeyboardShortcutTooltip = memo(KeyboardShortcutTooltipComponent);

interface InfoTooltipProps {
  children: ReactNode;
  content: ReactNode;
  position?: Position;
  showInfoIcon?: boolean;
}

/**
 * InfoTooltip - Tooltip with an info icon indicator
 * Useful for help text and explanations
 */
function InfoTooltipComponent({
  children,
  content,
  position = DIRECTION.TOP,
  showInfoIcon = true,
}: InfoTooltipProps) {
  return (
    <SmartTooltip
      content={content}
      position={position}
      delay={TOOLTIP_CONFIG.INFO_DELAY}
      maxWidth={TOOLTIP_CONFIG.INFO_MAX_WIDTH}
    >
      <span className="inline-flex items-center gap-1 cursor-help">
        {children}
        {showInfoIcon && (
          <Icon
            name="helpCircleOutline"
            className="w-4 h-4 text-dark-400 hover:text-primary-400 transition-colors"
          />
        )}
      </span>
    </SmartTooltip>
  );
}

const InfoTooltip = memo(InfoTooltipComponent);

export { SmartTooltip, KeyboardShortcutTooltip, InfoTooltip };

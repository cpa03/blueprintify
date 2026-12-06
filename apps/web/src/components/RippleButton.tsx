import {
  useState,
  useCallback,
  memo,
  type ReactNode,
  type MouseEvent,
  type ButtonHTMLAttributes,
} from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { RIPPLE_CONFIG, CSS_CLASSES } from "../config/constants";
import {
  BUTTON_TRANSITION_DEFAULTS,
  ARIA_HIDDEN_VALUES,
  ARIA_BUSY_VALUES,
  DATA_BOOLEAN_VALUES,
} from "@blueprint/shared";

interface Ripple {
  id: number;
  x: number;
  y: number;
}

interface TransformStyle {
  scale?: number;
  y?: number;
  filter?: string;
}

interface RippleButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  | "children"
  | "className"
  | "type"
  | "disabled"
  | "title"
  | "onClick"
  | "aria-label"
  | "data-autofocus"
> {
  children: ReactNode;
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  ariaLabel?: string;
  title?: string;
  whileHover?: TransformStyle;
  whileTap?: TransformStyle;
  "data-autofocus"?: string;
  /** When true, sets aria-busy on the button for screen reader loading announcements */
  isLoading?: boolean;
}

function toTransformString(s?: TransformStyle): string {
  if (!s) return "";
  const parts: string[] = [];
  if (s.scale) parts.push(`scale(${s.scale})`);
  if (s.y) parts.push(`translateY(${s.y}px)`);
  return parts.join(" ");
}

function RippleButtonComponent({
  children,
  onClick,
  className = "",
  disabled = false,
  isLoading = false,
  type = "button",
  ariaLabel,
  title,
  whileHover = { scale: BUTTON_TRANSITION_DEFAULTS.HOVER_SCALE },
  whileTap = { scale: BUTTON_TRANSITION_DEFAULTS.TAP_SCALE },
  "data-autofocus": dataAutofocus,
  ...rest
}: RippleButtonProps): JSX.Element {
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const [hoverTransform, setHoverTransform] = useState("");
  const shouldReduceMotion = useReducedMotion();

  const createRipple = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      if (shouldReduceMotion) return;

      const button = event.currentTarget;
      const rect = button.getBoundingClientRect();
      // Keyboard-triggered clicks (Enter/Space) set clientX/Y to 0,
      // which places the ripple at the button's top-left corner or
      // even outside it. Detect this and center the ripple instead,
      // giving keyboard users the same visual feedback as mouse users.
      const isKeyboardClick = event.clientX === 0 && event.clientY === 0;
      const x = isKeyboardClick ? rect.width / 2 : event.clientX - rect.left;
      const y = isKeyboardClick ? rect.height / 2 : event.clientY - rect.top;

      const newRipple: Ripple = {
        id: Date.now(),
        x,
        y,
      };

      setRipples((prev) => [...prev, newRipple]);

      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
      }, RIPPLE_CONFIG.REMOVAL_DELAY_MS);
    },
    [shouldReduceMotion]
  );

  const handleClick = useCallback(
    (e: MouseEvent<HTMLButtonElement>) => {
      // The children span is pointer-events-none while loading, but the <button>
      // itself still receives clicks — without this guard a double-click fires
      // the action twice. Deliberately not using native `disabled`: it would drop
      // focus to <body> and strand keyboard users (WCAG 2.4.3).
      if (isLoading) return;
      createRipple(e);
      onClick?.(e);
    },
    [createRipple, onClick, isLoading]
  );

  const handleMouseEnter = useCallback(() => {
    if (!disabled && whileHover && !shouldReduceMotion) {
      setHoverTransform(toTransformString(whileHover));
    }
  }, [disabled, whileHover, shouldReduceMotion]);

  const handleMouseLeave = useCallback(() => {
    setHoverTransform("");
  }, []);

  const handleMouseDown = useCallback(() => {
    if (!disabled && whileTap && !shouldReduceMotion) {
      setHoverTransform(toTransformString(whileTap));
    }
  }, [disabled, whileTap, shouldReduceMotion]);

  const handleMouseUp = useCallback(() => {
    if (!disabled && whileHover && !shouldReduceMotion) {
      setHoverTransform(toTransformString(whileHover));
    } else {
      setHoverTransform("");
    }
  }, [disabled, whileHover, shouldReduceMotion]);

  return (
    <button
      type={type}
      onClick={handleClick}
      disabled={disabled}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      className={`relative overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-dark-950 ${disabled ? CSS_CLASSES.DISABLED_STATE : ""} ${className}`}
      style={{
        transform: hoverTransform || undefined,
        transition: hoverTransform
          ? `transform ${BUTTON_TRANSITION_DEFAULTS.TRANSITION_OVERSHOOT_MS}ms ${BUTTON_TRANSITION_DEFAULTS.OVERSHOOT_EASING}`
          : `transform ${BUTTON_TRANSITION_DEFAULTS.TRANSITION_RESTORE_MS}ms ease-out`,
      }}
      aria-label={ariaLabel}
      aria-busy={isLoading ? ARIA_BUSY_VALUES.TRUE : undefined}
      title={title}
      data-loading={isLoading ? DATA_BOOLEAN_VALUES.TRUE : DATA_BOOLEAN_VALUES.FALSE}
      data-disabled={disabled ? DATA_BOOLEAN_VALUES.TRUE : DATA_BOOLEAN_VALUES.FALSE}
      data-reduced-motion={
        shouldReduceMotion ? DATA_BOOLEAN_VALUES.TRUE : DATA_BOOLEAN_VALUES.FALSE
      }
      data-autofocus={dataAutofocus}
      {...rest}
    >
      <span
        className={`relative z-10 inline-flex items-center gap-2 ${isLoading ? CSS_CLASSES.LOADING_CHILDREN : ""}`}
      >
        {children}
      </span>

      {/* Loading spinner overlay — appears when isLoading is true.
          Uses a minimal border-based spinner that matches the app's
          design language. When reduced motion is preferred, the spinner
          is shown statically without the spin animation. */}
      {isLoading && (
        <span className={CSS_CLASSES.SPINNER_OVERLAY} aria-hidden={ARIA_HIDDEN_VALUES.TRUE}>
          <span
            className={`${shouldReduceMotion ? "" : CSS_CLASSES.ANIMATE_SPIN} ${CSS_CLASSES.LOADING_SPINNER}`}
          />
        </span>
      )}

      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className={`absolute pointer-events-none rounded-full bg-white/30 ${CSS_CLASSES.ANIMATE_RIPPLE}`}
          style={{
            width: RIPPLE_CONFIG.SIZE_PX,
            height: RIPPLE_CONFIG.SIZE_PX,
            left: ripple.x,
            top: ripple.y,
            marginLeft: RIPPLE_CONFIG.MARGIN_OFFSET_PX,
            marginTop: RIPPLE_CONFIG.MARGIN_OFFSET_PX,
          }}
        />
      ))}
    </button>
  );
}

export const RippleButton = memo(RippleButtonComponent);

export function useRipple(): {
  createRipple: (event: MouseEvent<HTMLElement>) => void;
  RippleOverlay: () => JSX.Element;
  ripples: Ripple[];
} {
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const shouldReduceMotion = useReducedMotion();

  const createRipple = useCallback(
    (event: MouseEvent<HTMLElement>) => {
      if (shouldReduceMotion) return;

      const element = event.currentTarget;
      const rect = element.getBoundingClientRect();
      // Keyboard-triggered clicks (Enter/Space) set clientX/Y to 0,
      // which places the ripple at the element's top-left corner or
      // even outside it. Detect this and center the ripple instead.
      const isKeyboardClick = event.clientX === 0 && event.clientY === 0;
      const x = isKeyboardClick ? rect.width / 2 : event.clientX - rect.left;
      const y = isKeyboardClick ? rect.height / 2 : event.clientY - rect.top;

      const newRipple: Ripple = {
        id: Date.now(),
        x,
        y,
      };

      setRipples((prev) => [...prev, newRipple]);

      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
      }, RIPPLE_CONFIG.REMOVAL_DELAY_MS);
    },
    [shouldReduceMotion]
  );

  const RippleOverlay = useCallback(
    () => (
      <>
        {ripples.map((ripple) => (
          <span
            key={ripple.id}
            className={`absolute pointer-events-none rounded-full bg-white/30 ${CSS_CLASSES.ANIMATE_RIPPLE}`}
            style={{
              width: RIPPLE_CONFIG.SIZE_PX,
              height: RIPPLE_CONFIG.SIZE_PX,
              marginLeft: RIPPLE_CONFIG.MARGIN_OFFSET_PX,
              marginTop: RIPPLE_CONFIG.MARGIN_OFFSET_PX,
              left: ripple.x,
              top: ripple.y,
            }}
          />
        ))}
      </>
    ),
    [ripples]
  );

  return { createRipple, RippleOverlay, ripples };
}

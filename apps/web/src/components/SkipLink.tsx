import { memo, useState } from "react";
import { CSS_VALUES, DATA_BOOLEAN_VALUES, SKIP_LINK_STATE_VALUES } from "@blueprint/shared";
import {
  SKIP_LINK_ANIMATION,
  ACCESSIBILITY_LABELS_SKIP,
  DOM_ELEMENT_IDS,
} from "../config/constants";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { Z_INDEX } from "../config/theme";
import { SVG_ICON_DEFAULTS, ICON_PATHS } from "@blueprint/shared/config";

export const SkipLink = memo(function SkipLink(): JSX.Element {
  const shouldReduceMotion = useReducedMotion();
  const [isFocused, setIsFocused] = useState(false);

  // The link is sr-only until focused, yet its inline animations keep ticking
  // while hidden — decorative loops nobody can see (issue #3622). Gate them on
  // visibility so they greet keyboard users when shown and cost nothing idle.
  const shouldAnimate = isFocused && !shouldReduceMotion;

  return (
    <a
      href={`#${DOM_ELEMENT_IDS.MAIN_CONTENT}`}
      data-target={DOM_ELEMENT_IDS.MAIN_CONTENT}
      data-state={isFocused ? SKIP_LINK_STATE_VALUES.FOCUSED : SKIP_LINK_STATE_VALUES.IDLE}
      data-visible={isFocused}
      data-reduced-motion={
        shouldReduceMotion ? DATA_BOOLEAN_VALUES.TRUE : DATA_BOOLEAN_VALUES.FALSE
      }
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4
                 focus:px-4 focus:py-2.5 focus:rounded-xl focus:font-medium
                 focus:outline-none focus:ring-2 focus:ring-primary-400/50 focus:ring-offset-2 focus:ring-offset-dark-950
                 group
                 bg-gradient-to-r from-primary-600 to-primary-500
                 text-white shadow-lg shadow-primary-500/25
                 backdrop-blur-sm
                 focus:opacity-100 focus:translate-y-0 focus:scale-100
                 opacity-0 -translate-y-5 scale-90
                  motion-safe:transition-all motion-safe:duration-300 motion-safe:ease-out
                  motion-safe:hover:scale-102"
      style={{
        willChange: shouldReduceMotion ? CSS_VALUES.AUTO : "transform, opacity",
        zIndex: Z_INDEX.max,
      }}
    >
      <span className="flex items-center gap-2">
        <svg
          className="w-4 h-4"
          fill={SVG_ICON_DEFAULTS.FILL_NONE}
          stroke={SVG_ICON_DEFAULTS.STROKE_CURRENT}
          viewBox={SVG_ICON_DEFAULTS.VIEW_BOX}
          style={{
            animation: shouldAnimate ? SKIP_LINK_ANIMATION.ARROW_BOUNCE : CSS_VALUES.NONE,
          }}
        >
          <path
            strokeLinecap={SVG_ICON_DEFAULTS.STROKE_LINECAP_ROUND}
            strokeLinejoin={SVG_ICON_DEFAULTS.STROKE_LINEJOIN_ROUND}
            strokeWidth={SVG_ICON_DEFAULTS.STROKE_WIDTH_MEDIUM}
            d={ICON_PATHS.ARROW_RIGHT}
          />
        </svg>
        <span>{ACCESSIBILITY_LABELS_SKIP.SKIP_TO_MAIN_CONTENT}</span>
      </span>
      <span
        className="absolute inset-0 rounded-xl bg-primary-400/20 blur-md -z-10"
        style={{
          animation: shouldAnimate ? SKIP_LINK_ANIMATION.GLOW_PULSE : CSS_VALUES.NONE,
        }}
      />
      <style>
        {SKIP_LINK_ANIMATION.ARROW_BOUNCE_KEYFRAMES}
        {SKIP_LINK_ANIMATION.GLOW_PULSE_KEYFRAMES}
      </style>
    </a>
  );
});

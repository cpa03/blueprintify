import { describe, it, expect } from "vitest";
import {
  CSS_CLASSES,
  ACCESSIBILITY_LABELS_SKIP,
  DOM_ELEMENT_IDS,
  DYNAMIC_ID_AFFIXES,
  TEST_IDS,
  DATA_SELECTORS,
  AUTOFOCUS_VALUES,
  FOCUSABLE_SELECTOR_STRING,
} from "./accessibility";

describe("CSS_CLASSES — Iteration 185 additions", () => {
  it("defines SCROLL_SHADOW_TOP with the editor/wizard top overlay classes", () => {
    expect(CSS_CLASSES.SCROLL_SHADOW_TOP).toBe(
      "absolute top-0 left-0 right-0 z-10 pointer-events-none transition-opacity duration-200"
    );
  });

  it("defines SCROLL_SHADOW_BOTTOM with the editor/wizard bottom overlay classes", () => {
    expect(CSS_CLASSES.SCROLL_SHADOW_BOTTOM).toBe(
      "absolute bottom-0 left-0 right-0 z-10 pointer-events-none transition-opacity duration-200"
    );
  });

  it("defines KEYCAP for empty-state shortcut keycap styling", () => {
    expect(CSS_CLASSES.KEYCAP).toBe(
      "px-1.5 py-0.5 bg-dark-700 rounded text-2xs font-mono text-dark-300 border border-dark-600/50 leading-none"
    );
  });

  it("defines ICON_HOVER_ROTATE_90 for wizard step chevrons (hover + keyboard focus parity)", () => {
    expect(CSS_CLASSES.ICON_HOVER_ROTATE_90).toBe(
      "w-4 h-4 transition-transform duration-200 motion-safe:group-hover:rotate-90 motion-safe:group-focus-visible:rotate-90"
    );
  });

  it("defines ICON_HOVER_ROTATE_8 for StepReview chevrons (hover + keyboard focus parity)", () => {
    expect(CSS_CLASSES.ICON_HOVER_ROTATE_8).toBe(
      "w-4 h-4 transition-transform duration-200 motion-safe:group-hover:rotate-8 motion-safe:group-focus-visible:rotate-8"
    );
  });

  it("defines ICON_HOVER_SHIFT for wizard step arrow icons (hover + keyboard focus parity)", () => {
    expect(CSS_CLASSES.ICON_HOVER_SHIFT).toBe(
      "w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5 group-focus-visible:translate-x-0.5"
    );
  });

  it("defines SR_ONLY for screen-reader-only live regions", () => {
    expect(CSS_CLASSES.SR_ONLY).toBe("sr-only");
  });
});

describe("CSS_CLASSES glow family — Iteration 223", () => {
  it("defines the 8 glow/attention class names with exact byte values", () => {
    expect(CSS_CLASSES.ATTENTION_GLOW).toBe("attention-glow");
    expect(CSS_CLASSES.GLOW_PULSE).toBe("glow-pulse");
    expect(CSS_CLASSES.CIRCULAR_COMPLETE_GLOW).toBe("circular-complete-glow");
    expect(CSS_CLASSES.GENERATE_PROGRESS_GLOW).toBe("generate-progress-glow");
    expect(CSS_CLASSES.CIRCULAR_COMPLETE_CELEBRATION).toBe("circular-complete-celebration");
    expect(CSS_CLASSES.AMBIENT_GLOW).toBe("ambient-glow");
    expect(CSS_CLASSES.SAVED_CELEBRATION_GLOW).toBe("saved-celebration-glow");
    expect(CSS_CLASSES.CARD_GLOW_HOVER).toBe("card-glow-hover");
  });

  it("keeps every glow class unique so multi-site families never drift into collisions", () => {
    const values = [
      CSS_CLASSES.ATTENTION_GLOW,
      CSS_CLASSES.GLOW_PULSE,
      CSS_CLASSES.CIRCULAR_COMPLETE_GLOW,
      CSS_CLASSES.GENERATE_PROGRESS_GLOW,
      CSS_CLASSES.CIRCULAR_COMPLETE_CELEBRATION,
      CSS_CLASSES.AMBIENT_GLOW,
      CSS_CLASSES.SAVED_CELEBRATION_GLOW,
      CSS_CLASSES.CARD_GLOW_HOVER,
    ];
    expect(values).toHaveLength(8);
    expect(new Set(values).size).toBe(8);
  });

  it("marks every glow class as a lowercase kebab-case class token", () => {
    const values = [
      CSS_CLASSES.ATTENTION_GLOW,
      CSS_CLASSES.GLOW_PULSE,
      CSS_CLASSES.CIRCULAR_COMPLETE_GLOW,
      CSS_CLASSES.GENERATE_PROGRESS_GLOW,
      CSS_CLASSES.CIRCULAR_COMPLETE_CELEBRATION,
      CSS_CLASSES.AMBIENT_GLOW,
      CSS_CLASSES.SAVED_CELEBRATION_GLOW,
      CSS_CLASSES.CARD_GLOW_HOVER,
    ];
    for (const value of values) {
      expect(value).toMatch(/^[a-z][a-z0-9-]*$/);
    }
  });

  it("pins ATTENTION_GLOW byte-identity for the multi-site Header/PreviewEmptyState/StepGenerating family", () => {
    expect(` ${CSS_CLASSES.ATTENTION_GLOW}`).toBe(" attention-glow");
    expect(`btn-primary flex items-center gap-2 ${CSS_CLASSES.ATTENTION_GLOW}`).toBe(
      "btn-primary flex items-center gap-2 attention-glow"
    );
  });

  it("pins CIRCULAR_COMPLETE_* byte-identity to the index.css reduced-motion selector group", () => {
    expect(
      `.${CSS_CLASSES.GLOW_PULSE},\n    .${CSS_CLASSES.CIRCULAR_COMPLETE_GLOW},\n    .${CSS_CLASSES.CIRCULAR_COMPLETE_CELEBRATION},\n    .${CSS_CLASSES.GENERATE_PROGRESS_GLOW}`
    ).toBe(
      ".glow-pulse,\n    .circular-complete-glow,\n    .circular-complete-celebration,\n    .generate-progress-glow"
    );
  });
});

describe("CSS_CLASSES skeleton family — Iteration 224", () => {
  it("defines the 12 skeleton class names with exact byte values", () => {
    expect(CSS_CLASSES.SKELETON_BLOCK).toBe("skeleton-block");
    expect(CSS_CLASSES.SKELETON_BLOCK_STATIC).toBe("skeleton-block--static");
    expect(CSS_CLASSES.EDITOR_SKELETON).toBe("editor-skeleton");
    expect(CSS_CLASSES.EDITOR_SKELETON_GUTTER).toBe("editor-skeleton-gutter");
    expect(CSS_CLASSES.EDITOR_SKELETON_LINE_NUMBER).toBe("editor-skeleton-line-number");
    expect(CSS_CLASSES.EDITOR_SKELETON_CODE).toBe("editor-skeleton-code");
    expect(CSS_CLASSES.EDITOR_SKELETON_CODE_LINE).toBe("editor-skeleton-code-line");
    expect(CSS_CLASSES.PREVIEW_SKELETON).toBe("preview-skeleton");
    expect(CSS_CLASSES.PREVIEW_SKELETON_HEADING).toBe("preview-skeleton-heading");
    expect(CSS_CLASSES.PREVIEW_SKELETON_LINE).toBe("preview-skeleton-line");
    expect(CSS_CLASSES.PREVIEW_SKELETON_SUBHEADING).toBe("preview-skeleton-subheading");
    expect(CSS_CLASSES.PREVIEW_SKELETON_CODE_BLOCK).toBe("preview-skeleton-code-block");
  });

  it("keeps every skeleton class unique so multi-site families never drift into collisions", () => {
    const values = [
      CSS_CLASSES.SKELETON_BLOCK,
      CSS_CLASSES.SKELETON_BLOCK_STATIC,
      CSS_CLASSES.EDITOR_SKELETON,
      CSS_CLASSES.EDITOR_SKELETON_GUTTER,
      CSS_CLASSES.EDITOR_SKELETON_LINE_NUMBER,
      CSS_CLASSES.EDITOR_SKELETON_CODE,
      CSS_CLASSES.EDITOR_SKELETON_CODE_LINE,
      CSS_CLASSES.PREVIEW_SKELETON,
      CSS_CLASSES.PREVIEW_SKELETON_HEADING,
      CSS_CLASSES.PREVIEW_SKELETON_LINE,
      CSS_CLASSES.PREVIEW_SKELETON_SUBHEADING,
      CSS_CLASSES.PREVIEW_SKELETON_CODE_BLOCK,
    ];
    expect(values).toHaveLength(12);
    expect(new Set(values).size).toBe(12);
  });

  it("marks every skeleton class as a lowercase kebab-case class token", () => {
    const values = [
      CSS_CLASSES.SKELETON_BLOCK,
      CSS_CLASSES.SKELETON_BLOCK_STATIC,
      CSS_CLASSES.EDITOR_SKELETON,
      CSS_CLASSES.EDITOR_SKELETON_GUTTER,
      CSS_CLASSES.EDITOR_SKELETON_LINE_NUMBER,
      CSS_CLASSES.EDITOR_SKELETON_CODE,
      CSS_CLASSES.EDITOR_SKELETON_CODE_LINE,
      CSS_CLASSES.PREVIEW_SKELETON,
      CSS_CLASSES.PREVIEW_SKELETON_HEADING,
      CSS_CLASSES.PREVIEW_SKELETON_LINE,
      CSS_CLASSES.PREVIEW_SKELETON_SUBHEADING,
      CSS_CLASSES.PREVIEW_SKELETON_CODE_BLOCK,
    ];
    for (const value of values) {
      expect(value).toMatch(/^[a-z][a-z0-9-]*$/);
    }
  });

  it("pins SKELETON_BLOCK byte-identity for the multi-site Editor/LazyCodeMirror/LazyMarkdownRenderer/App family", () => {
    expect(`${CSS_CLASSES.SKELETON_BLOCK}`).toBe("skeleton-block");
    expect(`${CSS_CLASSES.SKELETON_BLOCK} ${CSS_CLASSES.PREVIEW_SKELETON_HEADING}`).toBe(
      "skeleton-block preview-skeleton-heading"
    );
    expect(`${CSS_CLASSES.SKELETON_BLOCK} ${CSS_CLASSES.PREVIEW_SKELETON_LINE}`).toBe(
      "skeleton-block preview-skeleton-line"
    );
    expect(`${CSS_CLASSES.SKELETON_BLOCK} ${CSS_CLASSES.PREVIEW_SKELETON_SUBHEADING}`).toBe(
      "skeleton-block preview-skeleton-subheading"
    );
    expect(`${CSS_CLASSES.SKELETON_BLOCK} ${CSS_CLASSES.PREVIEW_SKELETON_CODE_BLOCK}`).toBe(
      "skeleton-block preview-skeleton-code-block"
    );
    expect(`${CSS_CLASSES.SKELETON_BLOCK} ${CSS_CLASSES.SKELETON_BLOCK_STATIC} h-5 w-36`).toBe(
      "skeleton-block skeleton-block--static h-5 w-36"
    );
  });

  it("pins EDITOR_SKELETON_* byte-identity to the index.css layout selector group", () => {
    expect(
      `.${CSS_CLASSES.EDITOR_SKELETON},\n  .${CSS_CLASSES.EDITOR_SKELETON_GUTTER},\n  .${CSS_CLASSES.EDITOR_SKELETON_LINE_NUMBER}`
    ).toBe(".editor-skeleton,\n  .editor-skeleton-gutter,\n  .editor-skeleton-line-number");
    expect(
      `.${CSS_CLASSES.EDITOR_SKELETON_CODE},\n  .${CSS_CLASSES.EDITOR_SKELETON_CODE_LINE}`
    ).toBe(".editor-skeleton-code,\n  .editor-skeleton-code-line");
  });

  it("pins PREVIEW_SKELETON_* byte-identity to the index.css preview selector group", () => {
    expect(
      `.${CSS_CLASSES.PREVIEW_SKELETON},\n  .${CSS_CLASSES.PREVIEW_SKELETON_HEADING},\n  .${CSS_CLASSES.PREVIEW_SKELETON_SUBHEADING}`
    ).toBe(".preview-skeleton,\n  .preview-skeleton-heading,\n  .preview-skeleton-subheading");
    expect(
      `.${CSS_CLASSES.PREVIEW_SKELETON_LINE},\n  .${CSS_CLASSES.PREVIEW_SKELETON_CODE_BLOCK}`
    ).toBe(".preview-skeleton-line,\n  .preview-skeleton-code-block");
  });

  it("pins SKELETON_BLOCK byte-identity to the index.css reduced-motion selector", () => {
    expect(`.${CSS_CLASSES.SKELETON_BLOCK} {\n    background:`).toBe(
      ".skeleton-block {\n    background:"
    );
    expect(`.${CSS_CLASSES.SKELETON_BLOCK}::after {\n    animation: none;`).toBe(
      ".skeleton-block::after {\n    animation: none;"
    );
    expect(`.${CSS_CLASSES.SKELETON_BLOCK_STATIC}::after {\n  animation: none;`).toBe(
      ".skeleton-block--static::after {\n  animation: none;"
    );
  });
});

describe("CSS_CLASSES animation/effect family — Iteration 225", () => {
  it("defines the 11 animation/effect class names with exact byte values", () => {
    expect(CSS_CLASSES.FORM_READY_PULSE).toBe("form-ready-pulse");
    expect(CSS_CLASSES.STACK_CARD_ATTENTION).toBe("stack-card-attention");
    expect(CSS_CLASSES.PROGRESS_SHIMMER).toBe("progress-shimmer");
    expect(CSS_CLASSES.STEP_ACTIVATE).toBe("step-activate");
    expect(CSS_CLASSES.STEP_COMPLETE_FLASH).toBe("step-complete-flash");
    expect(CSS_CLASSES.STEP_COUNT_POP).toBe("step-count-pop");
    expect(CSS_CLASSES.CONNECTOR_FLASH).toBe("connector-flash");
    expect(CSS_CLASSES.COUNTER_CELEBRATE_POP).toBe("counter-celebrate-pop");
    expect(CSS_CLASSES.CONTENT_DOT_BREATHE).toBe("motion-safe:content-dot-breathe");
    expect(CSS_CLASSES.INVALID_FIELD_FLASH).toBe("invalid-field-flash");
    expect(CSS_CLASSES.TECH_CHIP).toBe("tech-chip");
  });

  it("keeps every animation/effect class unique so multi-site families never drift into collisions", () => {
    const values = [
      CSS_CLASSES.FORM_READY_PULSE,
      CSS_CLASSES.STACK_CARD_ATTENTION,
      CSS_CLASSES.PROGRESS_SHIMMER,
      CSS_CLASSES.STEP_ACTIVATE,
      CSS_CLASSES.STEP_COMPLETE_FLASH,
      CSS_CLASSES.STEP_COUNT_POP,
      CSS_CLASSES.CONNECTOR_FLASH,
      CSS_CLASSES.COUNTER_CELEBRATE_POP,
      CSS_CLASSES.CONTENT_DOT_BREATHE,
      CSS_CLASSES.INVALID_FIELD_FLASH,
      CSS_CLASSES.TECH_CHIP,
    ];
    expect(values).toHaveLength(11);
    expect(new Set(values).size).toBe(11);
  });

  it("marks every animation/effect class as a lowercase class token (optional motion-safe: variant prefix)", () => {
    const values = [
      CSS_CLASSES.FORM_READY_PULSE,
      CSS_CLASSES.STACK_CARD_ATTENTION,
      CSS_CLASSES.PROGRESS_SHIMMER,
      CSS_CLASSES.STEP_ACTIVATE,
      CSS_CLASSES.STEP_COMPLETE_FLASH,
      CSS_CLASSES.STEP_COUNT_POP,
      CSS_CLASSES.CONNECTOR_FLASH,
      CSS_CLASSES.COUNTER_CELEBRATE_POP,
      CSS_CLASSES.CONTENT_DOT_BREATHE,
      CSS_CLASSES.INVALID_FIELD_FLASH,
      CSS_CLASSES.TECH_CHIP,
    ];
    for (const value of values) {
      expect(value).toMatch(/^(?:motion-safe:)?[a-z][a-z0-9-]*$/);
    }
  });

  it("pins PROGRESS_SHIMMER byte-identity for the multi-site StepInfo/StepStack/StepGenerating family", () => {
    expect(
      `h-full bg-gradient-to-r from-primary-500 to-accent-emerald ${
        CSS_CLASSES.PROGRESS_SHIMMER
      } relative`
    ).toBe("h-full bg-gradient-to-r from-primary-500 to-accent-emerald progress-shimmer relative");
    expect(
      `bg-gradient-to-r from-accent-emerald to-primary-500 ${CSS_CLASSES.PROGRESS_SHIMMER} relative`
    ).toBe("bg-gradient-to-r from-accent-emerald to-primary-500 progress-shimmer relative");
    expect(
      `h-full rounded-full bg-gradient-to-r from-primary-500 via-accent-purple to-accent-pink ${
        CSS_CLASSES.PROGRESS_SHIMMER
      } relative`
    ).toBe(
      "h-full rounded-full bg-gradient-to-r from-primary-500 via-accent-purple to-accent-pink progress-shimmer relative"
    );
    expect(`${CSS_CLASSES.PROGRESS_SHIMMER}::after`).toBe("progress-shimmer::after");
  });

  it("pins INVALID_FIELD_FLASH / TECH_CHIP / remaining ternary byte-identity for their multi-site families", () => {
    expect(`relative ${CSS_CLASSES.INVALID_FIELD_FLASH} rounded-xl`).toBe(
      "relative invalid-field-flash rounded-xl"
    );
    expect(`${CSS_CLASSES.TECH_CHIP} relative overflow-hidden animate-fade-in`).toBe(
      "tech-chip relative overflow-hidden animate-fade-in"
    );
    expect(`${CSS_CLASSES.TECH_CHIP} relative overflow-hidden hover:border-accent-emerald/50`).toBe(
      "tech-chip relative overflow-hidden hover:border-accent-emerald/50"
    );
    expect(`@keyframes ${CSS_CLASSES.STACK_CARD_ATTENTION} {`).toBe(
      "@keyframes stack-card-attention {"
    );
    expect(`${CSS_CLASSES.STACK_CARD_ATTENTION}`).toBe("stack-card-attention");
    expect(`${CSS_CLASSES.FORM_READY_PULSE}`).toBe("form-ready-pulse");
    expect(`text-xs font-semibold ${CSS_CLASSES.STEP_COUNT_POP}`).toBe(
      "text-xs font-semibold step-count-pop"
    );
    expect(`${CSS_CLASSES.COUNTER_CELEBRATE_POP}`).toBe("counter-celebrate-pop");
    expect(`${CSS_CLASSES.STEP_ACTIVATE}`).toBe("step-activate");
    expect(`${CSS_CLASSES.STEP_COMPLETE_FLASH}`).toBe("step-complete-flash");
    expect(`${CSS_CLASSES.CONNECTOR_FLASH}`).toBe("connector-flash");
  });

  it("pins CONTENT_DOT_BREATHE bare-token byte-identity to the index.css .content-dot-breathe selector", () => {
    const variantPrefix = "motion-safe:";
    expect(CSS_CLASSES.CONTENT_DOT_BREATHE.startsWith(variantPrefix)).toBe(true);
    expect(`.${CSS_CLASSES.CONTENT_DOT_BREATHE.slice(variantPrefix.length)}`).toBe(
      ".content-dot-breathe"
    );
    expect(
      `.${CSS_CLASSES.CONTENT_DOT_BREATHE.slice(variantPrefix.length)} {\n    animation:`
    ).toBe(".content-dot-breathe {\n    animation:");
  });

  it("pins the family byte-identity to the index.css base + reduced-motion selector groups", () => {
    expect(
      `.${CSS_CLASSES.STACK_CARD_ATTENTION},\n    .${CSS_CLASSES.PROGRESS_SHIMMER}::after,`
    ).toBe(".stack-card-attention,\n    .progress-shimmer::after,");
    expect(`    .${CSS_CLASSES.STEP_ACTIVATE},\n    .animate-step-pulse,`).toBe(
      "    .step-activate,\n    .animate-step-pulse,"
    );
    expect(`.${CSS_CLASSES.STEP_COUNT_POP},\n    .${CSS_CLASSES.CONNECTOR_FLASH},`).toBe(
      ".step-count-pop,\n    .connector-flash,"
    );
    expect(
      `.${CSS_CLASSES.COUNTER_CELEBRATE_POP},\n    .animate-compact-counter-pop,\n    .${CSS_CLASSES.CONTENT_DOT_BREATHE.slice(
        "motion-safe:".length
      )},\n    .arrival-pop,\n    .${CSS_CLASSES.FORM_READY_PULSE},`
    ).toBe(
      ".counter-celebrate-pop,\n    .animate-compact-counter-pop,\n    .content-dot-breathe,\n    .arrival-pop,\n    .form-ready-pulse,"
    );
    expect(`.${CSS_CLASSES.STEP_COMPLETE_FLASH},\n    .${CSS_CLASSES.INVALID_FIELD_FLASH},`).toBe(
      ".step-complete-flash,\n    .invalid-field-flash,"
    );
    expect(`.${CSS_CLASSES.TECH_CHIP}.selected {`).toBe(".tech-chip.selected {");
    expect(`.${CSS_CLASSES.STACK_CARD_ATTENTION} {\n    animation:`).toBe(
      ".stack-card-attention {\n    animation:"
    );
  });
});

describe("CSS_CLASSES animate-* family — Iteration 226", () => {
  const ANIMATE_FAMILY = [
    CSS_CLASSES.ANIMATE_FADE_IN,
    CSS_CLASSES.ANIMATE_FADE_IN_LEFT,
    CSS_CLASSES.ANIMATE_BANNER_ENTER,
    CSS_CLASSES.ANIMATE_BANNER_EXIT,
    CSS_CLASSES.ANIMATE_PING,
    CSS_CLASSES.ANIMATE_SPIN,
    CSS_CLASSES.ANIMATE_RIPPLE,
    CSS_CLASSES.ANIMATE_TOOLTIP_IN,
    CSS_CLASSES.ANIMATE_PULSE_SCALE,
    CSS_CLASSES.ANIMATE_WARNING_ICON,
    CSS_CLASSES.ANIMATE_COMPACT_COUNTER_POP,
    CSS_CLASSES.ANIMATE_CARD_ENTRANCE,
    CSS_CLASSES.ANIMATE_TAG_ENTRANCE,
    CSS_CLASSES.ANIMATE_GLOW,
    CSS_CLASSES.ANIMATE_SLIDE_UP,
    CSS_CLASSES.ANIMATE_PULSE,
    CSS_CLASSES.MOTION_SAFE_ANIMATE_PULSE,
    CSS_CLASSES.ANIMATE_LOGO_BREATHE,
    CSS_CLASSES.ANIMATE_SLIDE_IN_RIGHT,
    CSS_CLASSES.ANIMATE_SLIDE_OUT_RIGHT,
    CSS_CLASSES.ANIMATE_SLIDE_OUT_UP,
    CSS_CLASSES.ANIMATE_STEP_PULSE,
    CSS_CLASSES.ANIMATE_CTA_RING,
  ];

  it("defines the 23 animate-* class names with exact byte values", () => {
    expect(CSS_CLASSES.ANIMATE_FADE_IN).toBe("animate-fade-in");
    expect(CSS_CLASSES.ANIMATE_FADE_IN_LEFT).toBe("animate-fade-in-left");
    expect(CSS_CLASSES.ANIMATE_BANNER_ENTER).toBe("animate-banner-enter");
    expect(CSS_CLASSES.ANIMATE_BANNER_EXIT).toBe("animate-banner-exit");
    expect(CSS_CLASSES.ANIMATE_PING).toBe("animate-ping");
    expect(CSS_CLASSES.ANIMATE_SPIN).toBe("animate-spin");
    expect(CSS_CLASSES.ANIMATE_RIPPLE).toBe("animate-ripple");
    expect(CSS_CLASSES.ANIMATE_TOOLTIP_IN).toBe("animate-tooltip-in");
    expect(CSS_CLASSES.ANIMATE_PULSE_SCALE).toBe("animate-pulse-scale");
    expect(CSS_CLASSES.ANIMATE_WARNING_ICON).toBe("animate-warning-icon");
    expect(CSS_CLASSES.ANIMATE_COMPACT_COUNTER_POP).toBe("animate-compact-counter-pop");
    expect(CSS_CLASSES.ANIMATE_CARD_ENTRANCE).toBe("animate-card-entrance");
    expect(CSS_CLASSES.ANIMATE_TAG_ENTRANCE).toBe("animate-tag-entrance");
    expect(CSS_CLASSES.ANIMATE_GLOW).toBe("animate-glow");
    expect(CSS_CLASSES.ANIMATE_SLIDE_UP).toBe("animate-slide-up");
    expect(CSS_CLASSES.ANIMATE_PULSE).toBe("animate-pulse");
    expect(CSS_CLASSES.MOTION_SAFE_ANIMATE_PULSE).toBe("motion-safe:animate-pulse");
    expect(CSS_CLASSES.ANIMATE_LOGO_BREATHE).toBe("animate-logo-breathe");
    expect(CSS_CLASSES.ANIMATE_SLIDE_IN_RIGHT).toBe("animate-slide-in-right");
    expect(CSS_CLASSES.ANIMATE_SLIDE_OUT_RIGHT).toBe("animate-slide-out-right");
    expect(CSS_CLASSES.ANIMATE_SLIDE_OUT_UP).toBe("animate-slide-out-up");
    expect(CSS_CLASSES.ANIMATE_STEP_PULSE).toBe("animate-step-pulse");
    expect(CSS_CLASSES.ANIMATE_CTA_RING).toBe("animate-cta-ring");
  });

  it("keeps every animate-* class unique so multi-site families never drift into collisions", () => {
    expect(ANIMATE_FAMILY).toHaveLength(23);
    expect(new Set(ANIMATE_FAMILY).size).toBe(23);
  });

  it("marks every animate-* class as a lowercase class token (optional motion-safe: variant prefix)", () => {
    for (const value of ANIMATE_FAMILY) {
      expect(value).toMatch(/^(?:motion-safe:)?[a-z][a-z0-9-]*$/);
    }
  });

  it("pins ANIMATE_FADE_IN byte-identity for the multi-site App/TemplateGrid/StepIndicator family", () => {
    expect(
      `min-h-screen flex items-center justify-center bg-dark-900 p-4 ${CSS_CLASSES.ANIMATE_FADE_IN}`
    ).toBe("min-h-screen flex items-center justify-center bg-dark-900 p-4 animate-fade-in");
    expect(`relative group ${CSS_CLASSES.ANIMATE_FADE_IN} shrink-0`).toBe(
      "relative group animate-fade-in shrink-0"
    );
    expect(`tabular-nums ${CSS_CLASSES.ANIMATE_FADE_IN}`).toBe("tabular-nums animate-fade-in");
  });

  it("pins ANIMATE_SPIN / ANIMATE_GLOW multi-site byte-identity", () => {
    expect(`rounded-full ${CSS_CLASSES.ANIMATE_SPIN}`).toBe("rounded-full animate-spin");
    expect(`group ${CSS_CLASSES.ANIMATE_GLOW}`).toBe("group animate-glow");
    expect(
      `btn-primary flex items-center gap-2 ${CSS_CLASSES.ANIMATE_GLOW} ${CSS_CLASSES.ANIMATE_CTA_RING}`
    ).toBe("btn-primary flex items-center gap-2 animate-glow animate-cta-ring");
  });

  it("pins MOTION_SAFE_ANIMATE_PULSE bare-token byte-identity to the Tailwind animate-pulse utility", () => {
    const variantPrefix = "motion-safe:";
    expect(CSS_CLASSES.MOTION_SAFE_ANIMATE_PULSE.startsWith(variantPrefix)).toBe(true);
    expect(CSS_CLASSES.MOTION_SAFE_ANIMATE_PULSE.slice(variantPrefix.length)).toBe("animate-pulse");
    expect(`bg-accent-emerald ${CSS_CLASSES.MOTION_SAFE_ANIMATE_PULSE}`).toBe(
      "bg-accent-emerald motion-safe:animate-pulse"
    );
  });

  it("pins ANIMATE_SLIDE_UP / ANIMATE_SLIDE_OUT_* byte-identity for App entrance/exit ternaries", () => {
    expect(`${CSS_CLASSES.ANIMATE_SLIDE_UP}`).toBe("animate-slide-up");
    expect(`hero-subtitle ${CSS_CLASSES.ANIMATE_SLIDE_UP}`).toBe("hero-subtitle animate-slide-up");
    expect(CSS_CLASSES.ANIMATE_SLIDE_OUT_UP).toBe("animate-slide-out-up");
    expect(CSS_CLASSES.ANIMATE_SLIDE_OUT_RIGHT).toBe("animate-slide-out-right");
    expect(CSS_CLASSES.ANIMATE_SLIDE_IN_RIGHT).toBe("animate-slide-in-right");
    expect(CSS_CLASSES.ANIMATE_FADE_IN).toBe("animate-fade-in");
  });

  it("pins the family byte-identity to the index.css reduced-motion disable selector group", () => {
    expect(
      `.${CSS_CLASSES.ANIMATE_GLOW},\n    .${CSS_CLASSES.ANIMATE_CTA_RING},\n    .${CSS_CLASSES.ANIMATE_CTA_RING}::before,\n    .${CSS_CLASSES.ANIMATE_FADE_IN},`
    ).toBe(
      ".animate-glow,\n    .animate-cta-ring,\n    .animate-cta-ring::before,\n    .animate-fade-in,"
    );
    expect(`    .${CSS_CLASSES.ANIMATE_STEP_PULSE},`).toBe("    .animate-step-pulse,");
    expect(`.${CSS_CLASSES.ANIMATE_RIPPLE},`).toBe(".animate-ripple,");
    expect(`.${CSS_CLASSES.ANIMATE_TOOLTIP_IN},`).toBe(".animate-tooltip-in,");
    expect(
      `.${CSS_CLASSES.ANIMATE_CARD_ENTRANCE},\n    .${CSS_CLASSES.ANIMATE_TAG_ENTRANCE},`
    ).toBe(".animate-card-entrance,\n    .animate-tag-entrance,");
    expect(`.${CSS_CLASSES.ANIMATE_PULSE_SCALE},\n    .${CSS_CLASSES.ANIMATE_WARNING_ICON},`).toBe(
      ".animate-pulse-scale,\n    .animate-warning-icon,"
    );
    expect(`.${CSS_CLASSES.ANIMATE_COMPACT_COUNTER_POP},`).toBe(".animate-compact-counter-pop,");
    expect(`.${CSS_CLASSES.ANIMATE_LOGO_BREATHE},`).toBe(".animate-logo-breathe,");
  });

  it("pins ANIMATE_BANNER_* byte-identity to the tailwind.config.js animation keys", () => {
    expect(`${CSS_CLASSES.ANIMATE_BANNER_ENTER}`).toBe("animate-banner-enter");
    expect(`${CSS_CLASSES.ANIMATE_BANNER_EXIT}`).toBe("animate-banner-exit");
  });
});

describe("ACCESSIBILITY_LABELS_SKIP", () => {
  it("defines the skip-to-main-content screen reader label", () => {
    expect(ACCESSIBILITY_LABELS_SKIP.SKIP_TO_MAIN_CONTENT).toBe("Skip to main content");
  });
});

describe("DOM_ELEMENT_IDS — Iterations 197 + 211", () => {
  it("defines all 27 ARIA-relationship DOM element IDs", () => {
    expect(DOM_ELEMENT_IDS.MAIN_CONTENT).toBe("main-content");
    expect(DOM_ELEMENT_IDS.EDITOR_PANEL).toBe("editor-panel");
    expect(DOM_ELEMENT_IDS.CONFIRM_DIALOG_TITLE).toBe("confirm-dialog-title");
    expect(DOM_ELEMENT_IDS.CONFIRM_DIALOG_DESCRIPTION).toBe("confirm-dialog-description");
    expect(DOM_ELEMENT_IDS.HEADER_BRAND_SCROLL_HINT).toBe("header-brand-scroll-hint");
    expect(DOM_ELEMENT_IDS.KEYBOARD_SHORTCUTS_TITLE).toBe("keyboard-shortcuts-title");
    expect(DOM_ELEMENT_IDS.KEYBOARD_SHORTCUTS_TIP).toBe("keyboard-shortcuts-tip");
    expect(DOM_ELEMENT_IDS.OFFLINE_BANNER_DESC).toBe("offline-banner-desc");
    expect(DOM_ELEMENT_IDS.FEATURE_INPUT).toBe("feature-input");
    expect(DOM_ELEMENT_IDS.FEATURE_INPUT_HINT).toBe("feature-input-hint");
    expect(DOM_ELEMENT_IDS.FEATURE_INPUT_COUNTER).toBe("feature-input-counter");
    expect(DOM_ELEMENT_IDS.ADDED_FEATURES_LABEL).toBe("added-features-label");
    expect(DOM_ELEMENT_IDS.SUGGESTIONS_LABEL).toBe("suggestions-label");
    expect(DOM_ELEMENT_IDS.SELECTED_TECH_LABEL).toBe("selected-tech-label");
  });

  it("defines the 14 StepInfo/feature form-field IDs (Iteration 211 + counter descriptions)", () => {
    expect(DOM_ELEMENT_IDS.STEP_INFO_PROJECT_NAME).toBe("projectName");
    expect(DOM_ELEMENT_IDS.STEP_INFO_PROJECT_NAME_COUNTER).toBe("projectName-counter");
    expect(DOM_ELEMENT_IDS.STEP_INFO_PROJECT_NAME_WARNING).toBe("projectName-warning");
    expect(DOM_ELEMENT_IDS.STEP_INFO_PROJECT_NAME_ERROR).toBe("projectName-error");
    expect(DOM_ELEMENT_IDS.STEP_INFO_DESCRIPTION).toBe("description");
    expect(DOM_ELEMENT_IDS.STEP_INFO_DESCRIPTION_COUNTER).toBe("description-counter");
    expect(DOM_ELEMENT_IDS.STEP_INFO_DESCRIPTION_HINT).toBe("description-hint");
    expect(DOM_ELEMENT_IDS.STEP_INFO_DESCRIPTION_WARNING).toBe("description-warning");
    expect(DOM_ELEMENT_IDS.STEP_INFO_DESCRIPTION_ERROR).toBe("description-error");
    expect(DOM_ELEMENT_IDS.STEP_INFO_TARGET_AUDIENCE).toBe("targetAudience");
    expect(DOM_ELEMENT_IDS.STEP_INFO_TARGET_AUDIENCE_COUNTER).toBe("targetAudience-counter");
    expect(DOM_ELEMENT_IDS.STEP_INFO_CONSTRAINTS).toBe("constraints");
    expect(DOM_ELEMENT_IDS.STEP_INFO_CONSTRAINTS_COUNTER).toBe("constraints-counter");
  });

  it("keeps every element ID unique so ARIA references never collide", () => {
    const values = Object.values(DOM_ELEMENT_IDS);
    expect(values).toHaveLength(27);
    expect(new Set(values).size).toBe(27);
  });
});

describe("DYNAMIC_ID_AFFIXES — Iteration 221", () => {
  it("defines the 4 dynamic ID affixes with exact byte values", () => {
    expect(DYNAMIC_ID_AFFIXES.TAB_PREFIX).toBe("tab-");
    expect(DYNAMIC_ID_AFFIXES.CATEGORY_PREFIX).toBe("category-");
    expect(DYNAMIC_ID_AFFIXES.LOCKED_HINT_SUFFIX).toBe("-locked-hint");
    expect(DYNAMIC_ID_AFFIXES.PANEL_SUFFIX).toBe("-panel");
  });

  it("keeps every affix unique so composed IDs never collide", () => {
    const values = Object.values(DYNAMIC_ID_AFFIXES);
    expect(values).toHaveLength(4);
    expect(new Set(values).size).toBe(4);
  });

  it("marks TAB_PREFIX and CATEGORY_PREFIX as prefixes and the other two as suffixes", () => {
    expect(DYNAMIC_ID_AFFIXES.TAB_PREFIX.endsWith("-")).toBe(true);
    expect(DYNAMIC_ID_AFFIXES.CATEGORY_PREFIX.endsWith("-")).toBe(true);
    expect(DYNAMIC_ID_AFFIXES.LOCKED_HINT_SUFFIX.startsWith("-")).toBe(true);
    expect(DYNAMIC_ID_AFFIXES.PANEL_SUFFIX.startsWith("-")).toBe(true);
    expect(DYNAMIC_ID_AFFIXES.TAB_PREFIX.startsWith("-")).toBe(false);
    expect(DYNAMIC_ID_AFFIXES.CATEGORY_PREFIX.startsWith("-")).toBe(false);
    expect(DYNAMIC_ID_AFFIXES.LOCKED_HINT_SUFFIX.endsWith("-")).toBe(false);
    expect(DYNAMIC_ID_AFFIXES.PANEL_SUFFIX.endsWith("-")).toBe(false);
  });

  it("composes byte-identical IDs with the historical bare literals", () => {
    expect(`${DYNAMIC_ID_AFFIXES.TAB_PREFIX}blueprint`).toBe("tab-blueprint");
    expect(`${DYNAMIC_ID_AFFIXES.TAB_PREFIX}tasks`).toBe("tab-tasks");
    expect(`info${DYNAMIC_ID_AFFIXES.LOCKED_HINT_SUFFIX}`).toBe("info-locked-hint");
    expect(`frontend${DYNAMIC_ID_AFFIXES.PANEL_SUFFIX}`).toBe("frontend-panel");
    expect(`${DYNAMIC_ID_AFFIXES.CATEGORY_PREFIX}frontend`).toBe("category-frontend");
    expect(`blueprint${DYNAMIC_ID_AFFIXES.PANEL_SUFFIX}`).toBe("blueprint-panel");
    expect(`tasks${DYNAMIC_ID_AFFIXES.PANEL_SUFFIX}`).toBe("tasks-panel");
  });

  it("keeps PANEL_SUFFIX byte-identical to the StepGenerating [id$=] selector fragment", () => {
    expect(`[id$="${DYNAMIC_ID_AFFIXES.PANEL_SUFFIX}"]`).toBe('[id$="-panel"]');
  });
});

describe("TEST_IDS — Iteration 227", () => {
  it("defines the 3 announcer test IDs with exact byte values", () => {
    expect(TEST_IDS.CLEAR_FEATURES_ANNOUNCER).toBe("clear-features-announcer");
    expect(TEST_IDS.PASTE_TRUNCATION_ANNOUNCER).toBe("paste-truncation-announcer");
    expect(TEST_IDS.FORM_READY_ANNOUNCER).toBe("form-ready-announcer");
  });

  it("keeps every test ID unique so getByTestId never resolves the wrong live region", () => {
    const values = Object.values(TEST_IDS);
    expect(values).toHaveLength(3);
    expect(new Set(values).size).toBe(3);
  });

  it("keeps every test ID lowercase kebab-case so Testing Library queries stay stable", () => {
    for (const value of Object.values(TEST_IDS)) {
      expect(value).toMatch(/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/);
    }
  });

  it("keeps PASTE_TRUNCATION_ANNOUNCER byte-identical across its StepInfo + StepFeatures multi-site writes", () => {
    expect(TEST_IDS.PASTE_TRUNCATION_ANNOUNCER).toBe("paste-truncation-announcer");
    expect(TEST_IDS.PASTE_TRUNCATION_ANNOUNCER).not.toBe(TEST_IDS.CLEAR_FEATURES_ANNOUNCER);
    expect(TEST_IDS.PASTE_TRUNCATION_ANNOUNCER).not.toBe(TEST_IDS.FORM_READY_ANNOUNCER);
  });
});

describe("DATA_SELECTORS — Iterations 227 + 228", () => {
  it("defines EDITOR_TOGGLE with the exact [data-editor-toggle] byte value", () => {
    expect(DATA_SELECTORS.EDITOR_TOGGLE).toBe("[data-editor-toggle]");
  });

  it('defines AUTOFOCUS_COMPLETE with the exact [data-autofocus="complete"] byte value', () => {
    expect(DATA_SELECTORS.AUTOFOCUS_COMPLETE).toBe('[data-autofocus="complete"]');
  });

  it('defines AUTOFOCUS_ERROR with the exact [data-autofocus="error"] byte value', () => {
    expect(DATA_SELECTORS.AUTOFOCUS_ERROR).toBe('[data-autofocus="error"]');
  });

  it("keeps every selector unique so querySelector reads never collide", () => {
    const values = Object.values(DATA_SELECTORS);
    expect(values).toHaveLength(3);
    expect(new Set(values).size).toBe(3);
  });

  it("wraps EDITOR_TOGGLE in an attribute-selector bracket pair", () => {
    expect(DATA_SELECTORS.EDITOR_TOGGLE.startsWith("[")).toBe(true);
    expect(DATA_SELECTORS.EDITOR_TOGGLE.endsWith("]")).toBe(true);
    expect(DATA_SELECTORS.EDITOR_TOGGLE).toMatch(/^\[data-[a-z-]+\]$/);
  });

  it("wraps AUTOFOCUS_COMPLETE and AUTOFOCUS_ERROR in an attribute-selector bracket pair with a quoted value", () => {
    for (const selector of [DATA_SELECTORS.AUTOFOCUS_COMPLETE, DATA_SELECTORS.AUTOFOCUS_ERROR]) {
      expect(selector.startsWith("[data-autofocus=")).toBe(true);
      expect(selector.endsWith('"]')).toBe(true);
      expect(selector).toMatch(/^\[data-autofocus="[a-z]+"\]$/);
    }
  });

  it("keeps AUTOFOCUS_COMPLETE and AUTOFOCUS_ERROR distinct so complete/error focus targets never collide", () => {
    expect(DATA_SELECTORS.AUTOFOCUS_COMPLETE).not.toBe(DATA_SELECTORS.AUTOFOCUS_ERROR);
  });

  it("byte-matches the historical bare literals so existing focus behavior is unchanged", () => {
    expect(DATA_SELECTORS.AUTOFOCUS_COMPLETE).toBe(
      `[data-autofocus="${AUTOFOCUS_VALUES.COMPLETE}"]`
    );
    expect(DATA_SELECTORS.AUTOFOCUS_ERROR).toBe(`[data-autofocus="${AUTOFOCUS_VALUES.ERROR}"]`);
  });
});

describe("FOCUSABLE_SELECTORS tabindex leg — Iteration 234", () => {
  it('byte-matches the historical bare [tabindex]/[tabindex="-1"] fragment so focus-trap membership is unchanged', () => {
    expect(FOCUSABLE_SELECTOR_STRING).toContain(
      '[tabindex]:not([tabindex="-1"]):not([disabled]):not([aria-hidden="true"])'
    );
  });

  it("excludes not-focusable nodes from the focusable set via the TAB_INDEX_VALUES sibling", () => {
    expect(FOCUSABLE_SELECTOR_STRING).toContain(`not([tabindex="-1"])`);
    expect(FOCUSABLE_SELECTOR_STRING).toContain(`[tabindex]:not(`);
  });
});

describe("FOCUSABLE_SELECTORS boolean-attribute leg — Iteration 235", () => {
  it("byte-matches the historical bare :not([disabled]) fragment on all four control legs so focus membership is unchanged", () => {
    expect(FOCUSABLE_SELECTOR_STRING).toContain("button:not([disabled]):not([aria-hidden=");
    expect(FOCUSABLE_SELECTOR_STRING).toContain(
      'input:not([disabled]):not([type="hidden"]):not([aria-hidden="true"])'
    );
    expect(FOCUSABLE_SELECTOR_STRING).toContain("select:not([disabled]):not([aria-hidden=");
    expect(FOCUSABLE_SELECTOR_STRING).toContain("textarea:not([disabled]):not([aria-hidden=");
  });

  it("excludes disabled controls from the tabindex leg via the composed boolean-attribute selector", () => {
    expect(FOCUSABLE_SELECTOR_STRING).toContain(
      '[tabindex]:not([tabindex="-1"]):not([disabled]):not([aria-hidden="true"])'
    );
  });

  it("keeps the disabled exclusion identical across every control leg so no leg silently drifts", () => {
    const legs = FOCUSABLE_SELECTOR_STRING.split(", ");
    const controlLegs = legs.filter(
      (leg) =>
        leg.startsWith("button:") ||
        leg.startsWith("input:") ||
        leg.startsWith("select:") ||
        leg.startsWith("textarea:")
    );
    expect(controlLegs.length).toBeGreaterThanOrEqual(4);
    for (const leg of controlLegs) {
      expect(leg).toContain("not([disabled])");
    }
  });
});

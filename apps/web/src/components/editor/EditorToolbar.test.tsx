import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import * as motion from "framer-motion/m";
import { EditorToolbar } from "./EditorToolbar";
import { EDITOR_TABS } from "@blueprint/shared";

// ---------------------------------------------------------------------------
// Mocks
// ---------------------------------------------------------------------------

// Proxy framer-motion to actual implementations (strips animation props)
vi.mock("framer-motion", async (importOriginal) => {
  const Actual = (await importOriginal()) as Record<string, unknown>;
  const ActualMotion = Actual.motion as Record<string, unknown> | undefined;
  return {
    ...Actual,
    motion: new Proxy(
      {},
      {
        get: (_target, prop) => {
          const c = prop as string;
          if (ActualMotion && typeof ActualMotion[c] === "function") return ActualMotion[c];
          return ActualMotion?.div;
        },
      }
    ),
    AnimatePresence: ({ children }: { children?: React.ReactNode }) => <>{children}</>,
  };
});

vi.mock("framer-motion/m", async () => {
  const { createElement, forwardRef } = await import("react");
  const mkMotion = (tag: string) =>
    forwardRef<HTMLElement, Record<string, unknown>>(
      (
        {
          whileHover: _w1,
          whileTap: _w2,
          animate: _a,
          initial: _i,
          exit: _e,
          layoutId: _l,
          transition: _t,
          style: _s,
          ...props
        },
        ref
      ) => createElement(tag, { ...props, ref })
    );
  return {
    default: {},
    div: mkMotion("div"),
    span: mkMotion("span"),
    button: mkMotion("button"),
    // vi.fn wrapper records prop calls for reduced-motion assertions (mirrors
    // AnimatedCopyButton.test.tsx). No forwardRef needed: motion.svg is never
    // given a ref in EditorToolbar.
    svg: vi.fn(
      ({
        whileHover: _w1,
        whileTap: _w2,
        animate: _a,
        initial: _i,
        exit: _e,
        layoutId: _l,
        transition: _t,
        style: _s,
        ...props
      }: Record<string, unknown>) => createElement("svg", props)
    ),
    path: mkMotion("path"),
    circle: mkMotion("circle"),
  };
});

vi.mock("../SmartTooltip", () => ({
  SmartTooltip: vi.fn(({ children, ...props }: { children: React.ReactNode }) => (
    <div {...props}>{children}</div>
  )),
}));

vi.mock("../Icon", () => ({
  Icon: vi.fn(({ name, className }: { name: string; className?: string }) => (
    <span data-testid={`icon-${name}`} className={className}>
      {name}
    </span>
  )),
}));

vi.mock("../AnimatedCopyButton", () => ({
  AnimatedCopyButton: vi.fn(
    ({
      onCopy,
      isCopied,
      hasContent,
    }: {
      onCopy: () => void;
      isCopied: boolean;
      hasContent: boolean;
    }) => (
      <button
        data-testid="copy-button"
        onClick={onCopy}
        data-copied={isCopied}
        data-has-content={hasContent}
      >
        {isCopied ? "Copied!" : "Copy"}
      </button>
    )
  ),
}));

vi.mock("../../hooks/useReducedMotion", () => ({
  useReducedMotion: vi.fn(() => false),
}));

vi.mock("../../lib/platform", () => ({
  getAriaShortcutKey: vi.fn((key: string, modifier: string) => `${modifier}+${key}`),
  getModifierLabel: vi.fn(() => "⌘"),
  isMacOS: vi.fn(() => true),
}));

vi.mock("../../config/constants", () => ({
  SPRING_CONFIG: {
    SNAPPY: { stiffness: 300, damping: 20 },
    CHECKMARK: { stiffness: 500, damping: 15 },
  },
  EDITOR_LABELS: {
    VIEW_MODES: {
      EDIT: "Edit",
      SPLIT: "Split",
      PREVIEW: "Preview",
      EXPORTED: "Exported!",
    },
    VIEW_MODE_SHORTCUTS: { EDIT: "Ctrl/Cmd+1", SPLIT: "Ctrl/Cmd+2", PREVIEW: "Ctrl/Cmd+3" },
    VIEW_MODES_ARIA_LABEL: "Editor view mode",
    BUTTONS: {
      EXPORT_ZIP: "Export .zip",
      EXPORT_ARIA_LABEL: "Export as ZIP",
      EXPORT_SUCCESS_ARIA: "Export successful",
      EXPORT_NO_CONTENT_ARIA: "Export as ZIP (no content to export)",
      EXPORT_IN_PROGRESS_ARIA: "Exporting ZIP",
      EXPORTING: "Exporting...",
      NEW_PROJECT: "New",
    },
  },
  ANIMATION: { GENTLE_PULSE: 1, SPINNER_ROTATION: 1, NORMAL: 0.2, CHECKMARK_REVEAL: 0.3 },
  EASING: { linear: "linear", easeInOut: "easeInOut" },
  ROTATION: { HALF: { rotate: 180 } },
  VIEW_MODE_SHORTCUT_KEYS: { edit: "1", split: "2", preview: "3" },
  VIEW_MODE_MODIFIER: "cmd",
  OPACITY_PULSE: { HALF_BLINK: 0.5 },
  KEYBOARD_SHORTCUTS: { NEW_PROJECT: { KEY: "N" } },
  ACCESSIBILITY_LABELS: {
    EDITOR: {
      START_NEW_PROJECT: "Start new project",
      VIEW_MODE: (label: string, shortcut: string) => `${label} view (${shortcut})`,
    },
  },
  TOOLTIP_LABELS: {
    EDITOR: {
      COPIED: "Copied!",
      COPY_TO_CLIPBOARD: "Copy to clipboard",
      EXPORTED: "Exported!",
      EXPORT_AS_ZIP: "Export as ZIP",
      NO_CONTENT_TO_EXPORT: "No content to export",
      EXPORTING: "Exporting...",
      START_NEW_PROJECT: "Start new project",
    },
  },
  SHORTCUT_LABELS: { COPY: "⌘C", EXPORT: "⌘E" },
  TOOLTIP_DEFAULTS: { SHOW_DELAY_MS: 500 },
  ANIMATION_ENTRANCE_DELAYS: { VERY_FAST: 0.05, FAST: 0.1 },
  VIEW_MODE_INDICATOR_POSITION: {
    EDIT_LEFT: 0,
    SPLIT_LEFT: 100,
    PREVIEW_LEFT: 200,
    SINGLE_WIDTH: 80,
    SPLIT_WIDTH: 100,
  },
  FRAMER_TYPE: { SPRING: "spring" },
  KEYBOARD_EVENT_KEYS: {
    ARROW_RIGHT: "ArrowRight",
    ARROW_LEFT: "ArrowLeft",
    HOME: "Home",
    END: "End",
  },
  MODIFIER_KEYS: { CMD: "cmd", CTRL: "ctrl", ALT: "alt", NONE: "none" },
  CSS_CLASSES: { DISABLED_STATE: "opacity-50 cursor-not-allowed" },
}));

vi.mock("../../config/theme", () => ({
  COLORS: { primary: { 500: "#6366f1" }, accent: { violet: "#8b5cf6", emerald: "#10b981" } },
  EDITOR_ANIMATION: { VIEW_MODE_INDICATOR: { stiffness: 300, damping: 30 } },
  Z_INDEX: { base: 1 },
}));

// ---------------------------------------------------------------------------
// Helper
// ---------------------------------------------------------------------------

function renderToolbar(props: Partial<Parameters<typeof EditorToolbar>[0]> = {}) {
  return render(
    <EditorToolbar
      activeTab={EDITOR_TABS.BLUEPRINT}
      viewMode="split"
      setViewMode={vi.fn()}
      onCopy={vi.fn()}
      onExport={vi.fn()}
      onNew={vi.fn()}
      hasContent={true}
      copied={null}
      {...props}
    />
  );
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("EditorToolbar", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("View Mode Buttons", () => {
    it("renders all three view mode buttons", () => {
      renderToolbar();
      expect(screen.getByRole("radio", { name: /edit/i })).toBeInTheDocument();
      expect(screen.getByRole("radio", { name: /preview/i })).toBeInTheDocument();
      expect(screen.getByRole("radio", { name: /split/i })).toBeInTheDocument();
    });

    it("marks the active view mode as checked", () => {
      renderToolbar({ viewMode: "preview" });
      expect(screen.getByRole("radio", { name: /preview/i })).toHaveAttribute(
        "aria-checked",
        "true"
      );
      expect(screen.getByRole("radio", { name: /edit/i })).toHaveAttribute("aria-checked", "false");
    });

    it("calls setViewMode when clicked", () => {
      const setViewMode = vi.fn();
      renderToolbar({ setViewMode, viewMode: "edit" });
      fireEvent.click(screen.getByRole("radio", { name: /preview/i }));
      expect(setViewMode).toHaveBeenCalledWith("preview");
    });

    it("has radiogroup role", () => {
      renderToolbar();
      expect(screen.getByRole("radiogroup")).toBeInTheDocument();
    });

    it("keeps only the checked radio in the tab order (roving tabindex)", () => {
      renderToolbar({ viewMode: "split" });
      const edit = screen.getByRole("radio", { name: /edit/i });
      const split = screen.getByRole("radio", { name: /split/i });
      const preview = screen.getByRole("radio", { name: /preview/i });
      expect(split).toHaveAttribute("tabindex", "0");
      expect(edit).toHaveAttribute("tabindex", "-1");
      expect(preview).toHaveAttribute("tabindex", "-1");
    });

    it("moves the tab stop to the newly checked radio after arrow navigation", () => {
      const setViewMode = vi.fn();
      const { rerender } = renderToolbar({ setViewMode, viewMode: "edit" });
      fireEvent.keyDown(screen.getByRole("radiogroup"), { key: "ArrowRight" });
      rerender(
        <EditorToolbar
          activeTab={EDITOR_TABS.BLUEPRINT}
          viewMode="split"
          setViewMode={setViewMode}
          onCopy={vi.fn()}
          onExport={vi.fn()}
          onNew={vi.fn()}
          hasContent={true}
          copied={null}
        />
      );
      expect(screen.getByRole("radio", { name: /split/i })).toHaveAttribute("tabindex", "0");
      expect(screen.getByRole("radio", { name: /edit/i })).toHaveAttribute("tabindex", "-1");
    });
  });

  describe("Keyboard Navigation", () => {
    it("moves to next mode on ArrowRight", () => {
      const setViewMode = vi.fn();
      renderToolbar({ setViewMode, viewMode: "edit" });
      fireEvent.keyDown(screen.getByRole("radiogroup"), { key: "ArrowRight" });
      expect(setViewMode).toHaveBeenCalledWith("split");
    });

    it("moves to previous mode on ArrowLeft", () => {
      const setViewMode = vi.fn();
      renderToolbar({ setViewMode, viewMode: "split" });
      fireEvent.keyDown(screen.getByRole("radiogroup"), { key: "ArrowLeft" });
      expect(setViewMode).toHaveBeenCalledWith("edit");
    });

    it("wraps last to first on ArrowRight", () => {
      const setViewMode = vi.fn();
      renderToolbar({ setViewMode, viewMode: "preview" });
      fireEvent.keyDown(screen.getByRole("radiogroup"), { key: "ArrowRight" });
      expect(setViewMode).toHaveBeenCalledWith("edit");
    });

    it("wraps first to last on ArrowLeft", () => {
      const setViewMode = vi.fn();
      renderToolbar({ setViewMode, viewMode: "edit" });
      fireEvent.keyDown(screen.getByRole("radiogroup"), { key: "ArrowLeft" });
      expect(setViewMode).toHaveBeenCalledWith("preview");
    });

    it("goes to first mode on Home", () => {
      const setViewMode = vi.fn();
      renderToolbar({ setViewMode, viewMode: "preview" });
      fireEvent.keyDown(screen.getByRole("radiogroup"), { key: "Home" });
      expect(setViewMode).toHaveBeenCalledWith("edit");
    });

    it("goes to last mode on End", () => {
      const setViewMode = vi.fn();
      renderToolbar({ setViewMode, viewMode: "edit" });
      fireEvent.keyDown(screen.getByRole("radiogroup"), { key: "End" });
      expect(setViewMode).toHaveBeenCalledWith("preview");
    });
  });

  describe("Copy Button", () => {
    it("renders and calls onCopy", () => {
      const onCopy = vi.fn();
      renderToolbar({ onCopy });
      fireEvent.click(screen.getByTestId("copy-button"));
      expect(onCopy).toHaveBeenCalledOnce();
    });

    it("shows copied state when copied matches activeTab", () => {
      renderToolbar({ copied: EDITOR_TABS.BLUEPRINT, activeTab: EDITOR_TABS.BLUEPRINT });
      expect(screen.getByTestId("copy-button")).toHaveAttribute("data-copied", "true");
    });

    it("shows non-copied state otherwise", () => {
      renderToolbar({ copied: EDITOR_TABS.TASKS, activeTab: EDITOR_TABS.BLUEPRINT });
      expect(screen.getByTestId("copy-button")).toHaveAttribute("data-copied", "false");
    });
  });

  describe("Export Button", () => {
    it("renders and calls onExport", () => {
      const onExport = vi.fn();
      renderToolbar({ onExport });
      fireEvent.click(screen.getByRole("button", { name: /export/i }));
      expect(onExport).toHaveBeenCalledOnce();
    });

    it("disables when hasContent is false", () => {
      renderToolbar({ hasContent: false });
      expect(screen.getByRole("button", { name: /export/i })).toHaveAttribute(
        "aria-disabled",
        "true"
      );
    });

    it("disables when isExporting", () => {
      renderToolbar({ isExporting: true });
      expect(screen.getByRole("button", { name: /export/i })).toHaveAttribute(
        "aria-disabled",
        "true"
      );
    });

    it("enables when hasContent and not exporting", () => {
      renderToolbar({ hasContent: true, isExporting: false });
      expect(screen.getByRole("button", { name: /export/i })).toHaveAttribute(
        "aria-disabled",
        "false"
      );
    });

    it("announces no-content state on the disabled export button", () => {
      renderToolbar({ hasContent: false });
      expect(
        screen.getByRole("button", { name: "Export as ZIP (no content to export)" })
      ).toHaveAttribute("aria-disabled", "true");
    });

    it("announces in-progress state on the disabled export button", () => {
      renderToolbar({ isExporting: true });
      expect(screen.getByRole("button", { name: "Exporting ZIP" })).toHaveAttribute(
        "aria-disabled",
        "true"
      );
    });

    it("sets aria-busy while exporting and omits it otherwise", () => {
      renderToolbar({ isExporting: true });
      expect(screen.getByRole("button", { name: "Exporting ZIP" })).toHaveAttribute(
        "aria-busy",
        "true"
      );
    });

    it("omits aria-busy on the export button when not exporting", () => {
      renderToolbar({ hasContent: true, isExporting: false });
      expect(screen.getByRole("button", { name: "Export as ZIP" })).not.toHaveAttribute(
        "aria-busy"
      );
    });

    it("shows Exporting... (not Generating...) as visible spinner text during export", () => {
      renderToolbar({ isExporting: true });
      expect(screen.getByRole("button", { name: "Exporting ZIP" })).toHaveTextContent(
        "Exporting..."
      );
      expect(screen.getByRole("button", { name: "Exporting ZIP" })).not.toHaveTextContent(
        "Generating..."
      );
    });

    it("uses the default export label when enabled", () => {
      renderToolbar({ hasContent: true, isExporting: false });
      expect(screen.getByRole("button", { name: "Export as ZIP" })).toBeEnabled();
    });

    it("announces success state after export", () => {
      renderToolbar({ exportSuccess: true });
      expect(screen.getByRole("button", { name: "Export successful" })).toBeInTheDocument();
    });
  });

  describe("New Project Button", () => {
    it("renders and calls onNew", () => {
      const onNew = vi.fn();
      renderToolbar({ onNew });
      fireEvent.click(screen.getByText("New"));
      expect(onNew).toHaveBeenCalledOnce();
    });

    it("has aria-keyshortcuts attribute", () => {
      renderToolbar();
      expect(screen.getByLabelText("Start new project")).toHaveAttribute("aria-keyshortcuts");
    });
  });

  describe("DOM State Inspection & Reduced Motion", () => {
    it("sets data-reduced-motion, data-has-content, data-is-exporting, and data-export-success attributes", () => {
      const { container } = renderToolbar({
        hasContent: true,
        isExporting: false,
        exportSuccess: true,
      });
      const toolbarWrapper = container.firstElementChild;
      expect(toolbarWrapper).toHaveAttribute("data-reduced-motion", "false");
      expect(toolbarWrapper).toHaveAttribute("data-has-content", "true");
      expect(toolbarWrapper).toHaveAttribute("data-is-exporting", "false");
      expect(toolbarWrapper).toHaveAttribute("data-export-success", "true");
    });

    it("reflects reduced motion preference in data-reduced-motion attribute", async () => {
      const { useReducedMotion } = await import("../../hooks/useReducedMotion");
      vi.mocked(useReducedMotion).mockReturnValueOnce(true);
      const { container } = renderToolbar();
      const toolbarWrapper = container.firstElementChild;
      expect(toolbarWrapper).toHaveAttribute("data-reduced-motion", "true");
    });

    it("omits New Project refresh icon rotation when reduced motion is preferred", async () => {
      const { useReducedMotion } = await import("../../hooks/useReducedMotion");
      vi.mocked(useReducedMotion).mockReturnValueOnce(true);
      renderToolbar();

      // The refresh icon is the only motion.svg rendered in the default state.
      const refreshIconCall = vi.mocked(motion.svg).mock.calls.at(-1)?.[0];
      expect(refreshIconCall?.whileHover).toBeUndefined();
    });

    it("applies New Project refresh icon rotation by default", () => {
      renderToolbar();

      const refreshIconCall = vi.mocked(motion.svg).mock.calls.at(-1)?.[0];
      expect(refreshIconCall?.whileHover).toEqual({ rotate: 180 });
    });
  });

  describe("Accessibility", () => {
    it("has aria-label on radiogroup", () => {
      renderToolbar();
      expect(screen.getByRole("radiogroup")).toHaveAttribute("aria-label");
    });

    it("announces horizontal orientation on the radiogroup", () => {
      renderToolbar();
      expect(screen.getByRole("radiogroup")).toHaveAttribute("aria-orientation", "horizontal");
    });

    it("renders New button with accessible label", () => {
      renderToolbar();
      expect(screen.getByLabelText("Start new project")).toBeInTheDocument();
    });
  });
});

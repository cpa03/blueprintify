import { render, screen, fireEvent, act } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { ShowEditorButton } from "./ShowEditorButton";
import { UI_CONTENT, EDITOR_ANNOUNCER } from "../config/constants";
import { UI_TIMEOUTS } from "@blueprint/shared/config";

vi.mock("framer-motion", () => ({
  motion: {
    button: vi.fn(({ children, whileHover: _w1, whileTap: _w2, animate: _a, ...props }) => (
      <button {...props}>{children}</button>
    )),
    span: vi.fn(({ children, ...props }) => <span {...props}>{children}</span>),
    div: vi.fn(({ children, ...props }) => <div {...props}>{children}</div>),
    svg: vi.fn(({ children, ...props }) => <svg {...props}>{children}</svg>),
    path: vi.fn(({ children, ...props }) => <path {...props}>{children}</path>),
  },
  AnimatePresence: vi.fn(({ children }) => <>{children}</>),
}));

vi.mock("../lib/platform", () => ({
  getModifierLabel: () => "Ctrl",
  getAriaShortcutKey: () => "Ctrl+E",
  formatShortcut: () => "Ctrl+E",
}));

describe("ShowEditorButton", () => {
  const defaultProps = {
    onClick: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders the show editor button with correct label", () => {
    render(<ShowEditorButton {...defaultProps} />);

    expect(screen.getByText(UI_CONTENT.EDITOR.SHOW_EDITOR_BUTTON)).toBeInTheDocument();
  });

  it("calls onClick when clicked", () => {
    const onClick = vi.fn();
    render(<ShowEditorButton onClick={onClick} />);

    fireEvent.click(screen.getByRole("button"));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("shows keyboard shortcut modifier", () => {
    render(<ShowEditorButton {...defaultProps} />);

    expect(screen.getByText("Ctrl+E")).toBeInTheDocument();
  });

  it("shows pulsing indicator and screen reader polite announcement when isGenerating is true", () => {
    const { container } = render(<ShowEditorButton {...defaultProps} isGenerating={true} />);

    const pulseDot = container.querySelector("span.w-2.h-2");
    expect(pulseDot).toBeInTheDocument();
    expect(pulseDot?.className).toContain("animate-pulse");

    const srAnnouncement = screen.getByText(EDITOR_ANNOUNCER.GENERATING_IN_BACKGROUND);
    expect(srAnnouncement).toBeInTheDocument();
    expect(srAnnouncement).toHaveAttribute("aria-live", "polite");
    expect(srAnnouncement.className).toContain("sr-only");
  });

  it("does not show pulsing indicator when isGenerating is false", () => {
    const { container } = render(<ShowEditorButton {...defaultProps} isGenerating={false} />);

    const pulseDot = container.querySelector("span.w-2.h-2");
    expect(pulseDot).toBeNull();
  });

  it("shows View Blueprint label when hasContent is true", () => {
    render(<ShowEditorButton {...defaultProps} hasContent={true} />);

    expect(screen.getByText(UI_CONTENT.EDITOR.VIEW_BLUEPRINT_BUTTON)).toBeInTheDocument();
    expect(screen.queryByText(UI_CONTENT.EDITOR.SHOW_EDITOR_BUTTON)).not.toBeInTheDocument();
    expect(screen.getByRole("button")).toHaveAttribute("data-has-content", "true");
    expect(screen.getByRole("button")).toHaveAttribute("data-state", "content-ready");

    const srAnnouncement = screen.getByText(EDITOR_ANNOUNCER.CONTENT_READY);
    expect(srAnnouncement).toBeInTheDocument();
    expect(srAnnouncement).toHaveAttribute("aria-live", "polite");
  });

  it("sets data-state to idle when hasContent is false and sets data-is-generating attribute", () => {
    render(<ShowEditorButton {...defaultProps} hasContent={false} isGenerating={true} />);

    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("data-state", "idle");
    expect(button).toHaveAttribute("data-is-generating", "true");
  });

  it("applies glow-pulse class and data-glow-active='true' when hasContent is true", () => {
    render(<ShowEditorButton {...defaultProps} hasContent={true} />);

    const button = screen.getByRole("button");
    expect(button.className).toContain("glow-pulse");
    expect(button).toHaveAttribute("data-glow-active", "true");
  });

  it("does not apply glow-pulse class and sets data-glow-active='false' when hasContent is false and not generating", () => {
    render(<ShowEditorButton {...defaultProps} hasContent={false} isGenerating={false} />);

    const button = screen.getByRole("button");
    expect(button.className).not.toContain("glow-pulse");
    expect(button).toHaveAttribute("data-glow-active", "false");
  });

  it("applies glow-pulse class when isGenerating is true even without content", () => {
    render(<ShowEditorButton {...defaultProps} isGenerating={true} hasContent={false} />);

    const button = screen.getByRole("button");
    expect(button.className).toContain("glow-pulse");
  });

  it("clears glow-pulse and updates data-glow-active to 'false' after GLOW_DURATION_MS when content exists but not generating", () => {
    vi.useFakeTimers();
    render(<ShowEditorButton {...defaultProps} hasContent={true} isGenerating={false} />);

    const button = screen.getByRole("button");
    expect(button.className).toContain("glow-pulse");
    expect(button).toHaveAttribute("data-glow-active", "true");

    act(() => {
      vi.advanceTimersByTime(UI_TIMEOUTS.GLOW_DURATION_MS + 1);
    });

    expect(button.className).not.toContain("glow-pulse");
    expect(button).toHaveAttribute("data-glow-active", "false");
    vi.useRealTimers();
  });

  it("keeps glow-pulse during active generation regardless of timer", () => {
    vi.useFakeTimers();
    render(<ShowEditorButton {...defaultProps} isGenerating={true} hasContent={true} />);

    const button = screen.getByRole("button");
    expect(button.className).toContain("glow-pulse");

    act(() => {
      vi.advanceTimersByTime(UI_TIMEOUTS.GLOW_DURATION_MS * 2);
    });

    expect(button.className).toContain("glow-pulse");
    vi.useRealTimers();
  });

  it("has aria-keyshortcuts and explicit aria-label attributes", () => {
    render(<ShowEditorButton {...defaultProps} />);

    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("aria-keyshortcuts", "Ctrl+E");
    expect(button).toHaveAttribute("aria-label", `${UI_CONTENT.EDITOR.SHOW_EDITOR_BUTTON} Ctrl+E`);
  });

  it("renders SVG icon for the edit action", () => {
    const { container } = render(<ShowEditorButton {...defaultProps} />);

    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveAttribute("aria-hidden", "true");
  });

  it("exposes data-reduced-motion attribute for state inspection", () => {
    render(<ShowEditorButton {...defaultProps} />);

    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("data-reduced-motion", "false");
  });

  it("keeps a persistent polite live region mounted (empty) when idle", () => {
    render(<ShowEditorButton {...defaultProps} hasContent={false} isGenerating={false} />);

    const region = document.querySelector('[data-announcing="idle"]');
    expect(region).toBeInTheDocument();
    expect(region).toHaveAttribute("aria-live", "polite");
    expect(region).toHaveAttribute("role", "status");
    expect(region).toHaveAttribute("aria-atomic", "true");
    expect(region?.textContent).toBe("");
  });

  it("updates the same live-region node's text across idle → generating → ready without remounting", () => {
    const { rerender } = render(
      <ShowEditorButton {...defaultProps} hasContent={false} isGenerating={false} />
    );
    const region = document.querySelector("[data-announcing]");
    expect(region).not.toBeNull();

    rerender(<ShowEditorButton {...defaultProps} hasContent={false} isGenerating={true} />);
    expect(document.querySelector("[data-announcing]")).toBe(region);
    expect(region?.textContent).toBe(EDITOR_ANNOUNCER.GENERATING_IN_BACKGROUND);
    expect(region).toHaveAttribute("data-announcing", "generating");

    rerender(<ShowEditorButton {...defaultProps} hasContent={true} isGenerating={false} />);
    expect(document.querySelector("[data-announcing]")).toBe(region);
    expect(region?.textContent).toBe(EDITOR_ANNOUNCER.CONTENT_READY);
    expect(region).toHaveAttribute("data-announcing", "content-ready");
  });

  it("prefers the generating message over content-ready while both apply", () => {
    render(<ShowEditorButton {...defaultProps} hasContent={true} isGenerating={true} />);

    const region = document.querySelector("[data-announcing]");
    expect(region?.textContent).toBe(EDITOR_ANNOUNCER.GENERATING_IN_BACKGROUND);
    expect(region).toHaveAttribute("data-announcing", "generating");
  });
});

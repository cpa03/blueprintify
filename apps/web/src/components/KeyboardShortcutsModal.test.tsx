import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { KeyboardShortcutsModal } from "./KeyboardShortcutsModal";
import { ACCESSIBILITY_LABELS } from "../config/constants/content";
import { isMacOS } from "../lib/platform";
import { useReducedMotion } from "../hooks/useReducedMotion";

vi.mock("framer-motion", () => ({
  motion: {
    div: vi.fn(({ children, ...props }) => <div {...props}>{children}</div>),
    button: vi.fn(({ children, whileHover: _w1, whileTap: _w2, ...props }) => (
      <button {...props}>{children}</button>
    )),
    span: vi.fn(({ children, ...props }) => <span {...props}>{children}</span>),
  },
  AnimatePresence: vi.fn(({ children }) => <>{children}</>),
}));

vi.mock("../hooks/useReducedMotion", () => ({
  useReducedMotion: vi.fn(() => false),
}));

describe("KeyboardShortcutsModal", () => {
  const defaultProps = {
    isOpen: true,
    onClose: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useReducedMotion).mockReturnValue(false);
  });

  it("renders dialog and search box when isOpen is true", () => {
    render(<KeyboardShortcutsModal {...defaultProps} />);

    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveAttribute("data-state", "open");
    expect(dialog).toHaveAttribute("data-has-query", "false");
    expect(dialog.getAttribute("data-results-count")).not.toBeNull();

    expect(screen.getByRole("searchbox")).toBeInTheDocument();
    expect(
      screen.getByLabelText(ACCESSIBILITY_LABELS.KEYBOARD_SHORTCUTS.CLOSE)
    ).toBeInTheDocument();
  });

  it("disables mobile autocapitalize/autocorrect on the search input", () => {
    render(<KeyboardShortcutsModal {...defaultProps} />);

    const search = screen.getByRole("searchbox");
    expect(search).toHaveAttribute("autocapitalize", "off");
    expect(search).toHaveAttribute("autocorrect", "off");
  });

  it("describes the search input with the live result-count tip region", () => {
    render(<KeyboardShortcutsModal {...defaultProps} />);

    const search = screen.getByRole("searchbox");
    const tip = screen.getByRole("status");
    expect(search).toHaveAttribute("aria-describedby", tip.id);
    expect(tip.id).toBe("keyboard-shortcuts-tip");
  });

  it("updates data-has-query and data-results-count attributes when filtering", () => {
    render(<KeyboardShortcutsModal {...defaultProps} />);

    const dialog = screen.getByRole("dialog");
    const search = screen.getByRole("searchbox");

    fireEvent.change(search, { target: { value: "Save" } });

    expect(dialog).toHaveAttribute("data-has-query", "true");
    expect(Number(dialog.getAttribute("data-results-count"))).toBeGreaterThan(0);
  });

  it("does not render when isOpen is false", () => {
    const { container } = render(<KeyboardShortcutsModal {...defaultProps} isOpen={false} />);

    expect(container.innerHTML).toBe("");
  });

  it("keeps the modal open when typing '?' in the search field", () => {
    const onClose = vi.fn();
    render(<KeyboardShortcutsModal isOpen onClose={onClose} />);

    const search = screen.getByRole("searchbox");
    fireEvent.keyDown(search, { key: "?" });
    fireEvent.change(search, { target: { value: "?" } });

    expect(onClose).not.toHaveBeenCalled();
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(search).toHaveValue("?");
  });

  it("closes the modal when '?' is pressed outside the search field", () => {
    const onClose = vi.fn();
    render(<KeyboardShortcutsModal isOpen onClose={onClose} />);

    fireEvent.keyDown(document, { key: "?" });

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("keeps the modal open when '?' is typed in a contenteditable field", () => {
    const onClose = vi.fn();
    render(<KeyboardShortcutsModal isOpen onClose={onClose} />);

    const contentEditable = document.createElement("div");
    contentEditable.setAttribute("contenteditable", "true");
    document.body.appendChild(contentEditable);
    fireEvent.keyDown(contentEditable, { key: "?" });

    expect(onClose).not.toHaveBeenCalled();
    document.body.removeChild(contentEditable);
  });

  it("filters shortcuts as the query is typed", () => {
    render(<KeyboardShortcutsModal {...defaultProps} />);

    const search = screen.getByRole("searchbox");
    fireEvent.change(search, { target: { value: "zzz-no-match" } });

    expect(
      screen.getByText(ACCESSIBILITY_LABELS.KEYBOARD_SHORTCUTS.NO_RESULTS("zzz-no-match"))
    ).toBeInTheDocument();
  });

  it("clears the search first when Escape is pressed with a query", () => {
    const onClose = vi.fn();
    render(<KeyboardShortcutsModal isOpen onClose={onClose} />);

    const search = screen.getByRole("searchbox");
    fireEvent.change(search, { target: { value: "export" } });
    fireEvent.keyDown(document, { key: "Escape" });

    expect(onClose).not.toHaveBeenCalled();
    expect(search).toHaveValue("");
  });

  it("closes the modal on a second Escape after clearing the search", () => {
    const onClose = vi.fn();
    render(<KeyboardShortcutsModal isOpen onClose={onClose} />);

    const search = screen.getByRole("searchbox");
    fireEvent.change(search, { target: { value: "export" } });
    fireEvent.keyDown(document, { key: "Escape" });
    fireEvent.keyDown(document, { key: "Escape" });

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("closes the modal on Escape when there is no search query", () => {
    const onClose = vi.fn();
    render(<KeyboardShortcutsModal isOpen onClose={onClose} />);

    fireEvent.keyDown(document, { key: "Escape" });

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("focuses the search input on Ctrl+F", () => {
    const onClose = vi.fn();
    render(<KeyboardShortcutsModal isOpen onClose={onClose} />);

    const search = screen.getByRole("searchbox");
    search.blur();
    fireEvent.keyDown(document, { key: "f", ctrlKey: true });

    expect(search).toHaveFocus();
  });

  it("lists the Ctrl/Cmd+S save-now shortcut", () => {
    render(<KeyboardShortcutsModal {...defaultProps} />);

    expect(screen.getByText("Save content now")).toBeInTheDocument();
  });

  it("lists the modal's own Ctrl/Cmd+F search shortcut", () => {
    render(<KeyboardShortcutsModal {...defaultProps} />);

    expect(screen.getByText("Search keyboard shortcuts")).toBeInTheDocument();

    const search = screen.getByRole("searchbox");
    fireEvent.change(search, { target: { value: "search" } });

    expect(screen.getByText("Search keyboard shortcuts")).toBeInTheDocument();
  });

  it("exposes the Ctrl/Cmd+F shortcut on the search input", () => {
    render(<KeyboardShortcutsModal {...defaultProps} />);

    expect(screen.getByRole("searchbox")).toHaveAttribute(
      "aria-keyshortcuts",
      isMacOS() ? "Meta+f" : "Control+f"
    );
  });

  it("makes the scrollable shortcut list a named, keyboard-focusable region", () => {
    render(<KeyboardShortcutsModal {...defaultProps} />);

    const region = screen.getByRole("region", {
      name: ACCESSIBILITY_LABELS.KEYBOARD_SHORTCUTS.LIST_REGION,
    });
    expect(region).toHaveAttribute("tabindex", "0");
    expect(region).toHaveClass("overflow-y-auto");
    expect(region.className).toContain("focus-visible:ring-2");
  });

  it("drops the list region from the tab order when no shortcuts match", () => {
    render(<KeyboardShortcutsModal {...defaultProps} />);

    const search = screen.getByRole("searchbox");
    fireEvent.change(search, { target: { value: "zzz-no-match" } });

    const region = screen.getByRole("region", {
      name: ACCESSIBILITY_LABELS.KEYBOARD_SHORTCUTS.LIST_REGION,
    });
    expect(region).toHaveAttribute("tabindex", "-1");
  });

  it("returns focus to the opening trigger when the modal closes", () => {
    const trigger = document.createElement("button");
    trigger.textContent = "Open shortcuts";
    document.body.appendChild(trigger);
    trigger.focus();
    expect(document.activeElement).toBe(trigger);

    const { rerender } = render(<KeyboardShortcutsModal isOpen onClose={vi.fn()} />);
    rerender(<KeyboardShortcutsModal isOpen={false} onClose={vi.fn()} />);

    // Focus must land back on the trigger, not the modal's unmounting
    // close button or <body> (WCAG 2.4.3 Focus Order).
    expect(document.activeElement).toBe(trigger);
    document.body.removeChild(trigger);
  });

  it("marks data-reduced-motion=false when motion is preferred", () => {
    render(<KeyboardShortcutsModal {...defaultProps} />);

    expect(screen.getByRole("dialog")).toHaveAttribute("data-reduced-motion", "false");
  });

  it("marks data-reduced-motion=true and keeps the modal usable when reduced motion is preferred", () => {
    vi.mocked(useReducedMotion).mockReturnValue(true);
    render(<KeyboardShortcutsModal {...defaultProps} />);

    // whileHover/whileTap are stripped by the framer-motion mock, so assert via
    // data attribute + that filtering and Escape still work with animations gated.
    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveAttribute("data-reduced-motion", "true");

    const search = screen.getByRole("searchbox");
    fireEvent.change(search, { target: { value: "Save" } });
    expect(dialog).toHaveAttribute("data-has-query", "true");
    expect(screen.getByText("Save content now")).toBeInTheDocument();

    fireEvent.keyDown(document, { key: "Escape" });
    expect(search).toHaveValue("");

    fireEvent.keyDown(document, { key: "Escape" });
    expect(defaultProps.onClose).toHaveBeenCalledTimes(1);
  });
});

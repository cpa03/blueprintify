/**
 * Tests for StepStack (Step 2: Technology Stack Selection)
 *
 * Issue #1014 — this component previously had no real tests (only a vi.mock
 * stub inside Wizard.test.tsx). Covers:
 * - Rendering basic structure (title, subtitle, category headings)
 * - Selection counter and minimum requirement enforcement
 * - Adding / removing technologies via chips
 * - Selected summary with per-item removal
 * - Navigation (back / next) with validation
 * - Accessibility (aria-pressed, live region, labels)
 */

import { render, screen, fireEvent, act } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import type { Mock } from "vitest";
import { StepStack } from "./StepStack";
import { useWizardStore } from "../../store";
import type { WizardStore } from "../../store/wizard";
import { TECH_STACK_OPTIONS } from "@blueprint/shared/schema";
import type { TechStackItemType } from "@blueprint/shared/types";
import { WIZARD_STEP_KEYS } from "@blueprint/shared/config";
import {
  UI_CONTENT,
  MIN_REQUIREMENTS,
  VALIDATION_MESSAGES,
  TIMEOUTS,
  CSS_CLASSES,
} from "../../config/constants";
import { ACCESSIBILITY_LABELS } from "../../config/constants/content";

// Mock framer-motion to render plain HTML elements
vi.mock("framer-motion", () => ({
  motion: {
    div: vi.fn(({ children, ...props }) => <div {...props}>{children}</div>),
    span: vi.fn(({ children, ...props }) => <span {...props}>{children}</span>),
    button: vi.fn(
      ({ children, whileHover: _w1, whileTap: _w2, animate: _a, layout: _l, ...props }) => (
        <button {...props}>{children}</button>
      )
    ),
    li: vi.fn(({ children, layout: _l, ...props }) => <li {...props}>{children}</li>),
    svg: vi.fn(({ children, ...props }) => <svg {...props}>{children}</svg>),
    path: vi.fn(({ children, ...props }) => <path {...props}>{children}</path>),
    p: vi.fn(({ children, ...props }) => <p {...props}>{children}</p>),
  },
  AnimatePresence: vi.fn(({ children }) => <>{children}</>),
}));

vi.mock("framer-motion/m", () => ({
  div: vi.fn(({ children, ...props }) => <div {...props}>{children}</div>),
  span: vi.fn(({ children, ...props }) => <span {...props}>{children}</span>),
  button: vi.fn(
    ({ children, whileHover: _w1, whileTap: _w2, animate: _a, layout: _l, ...props }) => (
      <button {...props}>{children}</button>
    )
  ),
  li: vi.fn(({ children, layout: _l, ...props }) => <li {...props}>{children}</li>),
  svg: vi.fn(({ children, ...props }) => <svg {...props}>{children}</svg>),
  path: vi.fn(({ children, ...props }) => <path {...props}>{children}</path>),
  p: vi.fn(({ children, ...props }) => <p {...props}>{children}</p>),
}));

// Mock platform utilities
vi.mock("../../lib/platform", () => ({
  getModifierLabel: () => "Ctrl",
  getAltKeyLabel: () => "Alt",
  getAriaShortcutKey: (_: string, mod: string) => `${mod}+ArrowLeft`,
  getWizardNextAriaKeyshortcuts: () => "Control+Enter Alt+ArrowRight",
}));

// Mock child components
vi.mock("../RippleButton", () => ({
  RippleButton: vi.fn(({ children, onClick, disabled, className, ...props }) => (
    <button onClick={onClick} disabled={disabled} className={className} {...props}>
      {children}
    </button>
  )),
}));

vi.mock("../SmartTooltip", () => ({
  KeyboardShortcutTooltip: vi.fn(
    ({ children, shortcut: _s, description: _d, position: _p, modifier: _m }) => <>{children}</>
  ),
  SmartTooltip: vi.fn(({ children, content }) => (
    <>
      {children}
      <span data-testid="disabled-tooltip">{content}</span>
    </>
  )),
}));

vi.mock("../Icon", () => ({
  Icon: vi.fn(({ name, className }: { name: string; className?: string }) => (
    <span data-testid={`icon-${name}`} className={className}>
      {name}
    </span>
  )),
}));

// Mock the store
vi.mock("../../store", () => ({
  useWizardStore: vi.fn(),
}));

const createMockStore = (overrides: Partial<WizardStore> = {}): WizardStore => {
  const defaultStore: WizardStore = {
    currentStep: WIZARD_STEP_KEYS.STACK,
    projectName: "",
    description: "",
    techStack: [],
    features: [],
    targetAudience: "",
    constraints: "",
    setStep: vi.fn(),
    nextStep: vi.fn(),
    prevStep: vi.fn(),
    setProjectName: vi.fn(),
    setDescription: vi.fn(),
    addTechStack: vi.fn(),
    removeTechStack: vi.fn(),
    setTechStack: vi.fn(),
    addFeature: vi.fn(),
    removeFeature: vi.fn(),
    clearFeatures: vi.fn(),
    clearForm: vi.fn(),
    setTargetAudience: vi.fn(),
    setConstraints: vi.fn(),
    reset: vi.fn(),
    loadTemplate: vi.fn(),
    flushStorage: vi.fn(),
    ...overrides,
  };
  return defaultStore;
};

const TECH_STACK_MOCK: TechStackItemType[] = [
  { name: "React", category: "frontend" },
  { name: "Hono", category: "backend" },
];

let mockStore: WizardStore;

describe("StepStack", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.useFakeTimers();
    mockStore = createMockStore();
    (useWizardStore as unknown as Mock).mockImplementation(
      (selector: (state: WizardStore) => unknown) => selector(mockStore)
    );
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  // ======== Basic Rendering ========

  it("renders the title and subtitle", () => {
    render(<StepStack />);
    expect(screen.getByText(UI_CONTENT.WIZARD.STEP_STACK.TITLE)).toBeInTheDocument();
    expect(screen.getByText(UI_CONTENT.WIZARD.STEP_STACK.SUBTITLE)).toBeInTheDocument();
  });

  it("renders all tech stack category headings", () => {
    render(<StepStack />);
    for (const category of Object.keys(TECH_STACK_OPTIONS)) {
      expect(screen.getByText(category)).toBeInTheDocument();
    }
  });

  it("renders tech chips for each option", () => {
    render(<StepStack />);
    const allOptions = Object.values(TECH_STACK_OPTIONS).flat();
    for (const tech of allOptions) {
      expect(screen.getByText(tech.name)).toBeInTheDocument();
    }
  });

  it("shows the selection counter at 0 initially", () => {
    render(<StepStack />);
    expect(screen.getByText(`0/${MIN_REQUIREMENTS.TECH_STACK}`)).toBeInTheDocument();
    expect(
      screen.getByLabelText(
        ACCESSIBILITY_LABELS.WIZARD_STACK.COUNTER(0, MIN_REQUIREMENTS.TECH_STACK)
      )
    ).toBeInTheDocument();
  });

  it("renders navigation buttons", () => {
    render(<StepStack />);
    expect(screen.getByText(UI_CONTENT.BUTTONS.BACK_TO_INFO)).toBeInTheDocument();
    expect(screen.getByText(UI_CONTENT.WIZARD.STEP_STACK.NEXT_BUTTON)).toBeInTheDocument();
  });

  // ======== Selection Behavior ========

  it("keeps the next button enabled when no tech is selected", () => {
    render(<StepStack />);
    const nextButton = screen.getByText(UI_CONTENT.WIZARD.STEP_STACK.NEXT_BUTTON);
    expect(nextButton).toBeEnabled();
  });

  it("calls addTechStack when an unselected chip is clicked", () => {
    render(<StepStack />);
    fireEvent.click(screen.getByText("React"));
    expect(mockStore.addTechStack).toHaveBeenCalledWith({
      name: "React",
      category: "frontend",
    });
  });

  it("sets aria-pressed on chips based on selection state", () => {
    mockStore.techStack = [{ name: "React", category: "frontend" }];
    render(<StepStack />);
    const selectedChip = screen.getByRole("button", { name: /^React$/ });
    const unselectedChip = screen.getByRole("button", { name: /Vue\.js/ });
    expect(selectedChip).toHaveAttribute("aria-pressed", "true");
    expect(unselectedChip).toHaveAttribute("aria-pressed", "false");
  });

  it("calls removeTechStack when a selected chip is clicked again", () => {
    mockStore.techStack = [{ name: "React", category: "frontend" }];
    render(<StepStack />);
    fireEvent.click(screen.getByRole("button", { name: /^React$/ }));
    expect(mockStore.removeTechStack).toHaveBeenCalledWith("React");
  });

  it("toggles a chip via Enter key", () => {
    render(<StepStack />);
    fireEvent.keyDown(screen.getByRole("button", { name: /Hono/ }), { key: "Enter" });
    expect(mockStore.addTechStack).toHaveBeenCalledWith({
      name: "Hono",
      category: "backend",
    });
  });

  // ======== Selected Summary ========

  it("renders the selected summary with per-item remove buttons", () => {
    mockStore.techStack = TECH_STACK_MOCK;
    render(<StepStack />);
    expect(screen.getByText(/Selected \(2\)/)).toBeInTheDocument();
    for (const tech of TECH_STACK_MOCK) {
      expect(screen.getAllByText(tech.name).length).toBeGreaterThan(0);
      expect(
        screen.getByLabelText(ACCESSIBILITY_LABELS.WIZARD_STACK.REMOVE_TECH(tech.name))
      ).toBeInTheDocument();
    }
  });

  it("removes a tech via the summary remove button", () => {
    mockStore.techStack = TECH_STACK_MOCK;
    render(<StepStack />);
    fireEvent.click(screen.getByLabelText(ACCESSIBILITY_LABELS.WIZARD_STACK.REMOVE_TECH("React")));
    expect(mockStore.removeTechStack).toHaveBeenCalledWith("React");
  });

  it("pads the summary remove button to a 24×24 touch target (WCAG 2.2 SC 2.5.8)", () => {
    mockStore.techStack = TECH_STACK_MOCK;
    render(<StepStack />);
    const removeButton = screen.getByLabelText(
      ACCESSIBILITY_LABELS.WIZARD_STACK.REMOVE_TECH("React")
    );
    expect(removeButton.className).toContain("p-1");
    expect(removeButton.className).toContain("-m-1");
  });

  it("does not render the selected summary when nothing is selected", () => {
    render(<StepStack />);
    expect(
      screen.queryByText(UI_CONTENT.WIZARD.STEP_STACK.SELECTED_LABEL(0))
    ).not.toBeInTheDocument();
  });

  // ======== Validation & Navigation ========

  it("enables the next button once the minimum is met and calls nextStep", () => {
    mockStore.techStack = [{ name: "React", category: "frontend" }];
    render(<StepStack />);
    const nextButton = screen.getByText(UI_CONTENT.WIZARD.STEP_STACK.NEXT_BUTTON);
    expect(nextButton).toBeEnabled();
    fireEvent.click(nextButton);
    expect(mockStore.nextStep).toHaveBeenCalledTimes(1);
  });

  it("does not advance when next is clicked without a selection and shows the validation error", () => {
    render(<StepStack />);
    fireEvent.click(screen.getByText(UI_CONTENT.WIZARD.STEP_STACK.NEXT_BUTTON));
    expect(mockStore.nextStep).not.toHaveBeenCalled();
    expect(screen.getByRole("alert")).toHaveTextContent(
      VALIDATION_MESSAGES.TECH_STACK_MIN(MIN_REQUIREMENTS.TECH_STACK)
    );
  });

  it("persists the validation error until a tech is selected", () => {
    render(<StepStack />);
    fireEvent.click(screen.getByText(UI_CONTENT.WIZARD.STEP_STACK.NEXT_BUTTON));
    expect(screen.getByRole("alert")).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(TIMEOUTS.SHAKE_ANIMATION);
    });
    expect(screen.getByRole("alert")).toBeInTheDocument();
  });

  it("clears the validation error once a tech is selected", () => {
    render(<StepStack />);
    fireEvent.click(screen.getByText(UI_CONTENT.WIZARD.STEP_STACK.NEXT_BUTTON));
    expect(screen.getByRole("alert")).toBeInTheDocument();
    fireEvent.click(screen.getByText("React"));
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("calls prevStep when the back button is clicked", () => {
    render(<StepStack />);
    fireEvent.click(screen.getByText(UI_CONTENT.BUTTONS.BACK_TO_INFO));
    expect(mockStore.prevStep).toHaveBeenCalledTimes(1);
  });

  // ======== DOM State Tracking & Reduced Motion ========

  it("provides state inspection attributes on the root wrapper", () => {
    mockStore.techStack = [{ name: "React", category: "frontend" }];
    const { container } = render(<StepStack />);
    const rootElement = container.firstElementChild;
    expect(rootElement).toHaveAttribute("data-reduced-motion", "false");
    expect(rootElement).toHaveAttribute("data-can-proceed", "true");
    expect(rootElement).toHaveAttribute("data-selected-count", "1");
    expect(rootElement).toHaveAttribute("data-min-required", String(MIN_REQUIREMENTS.TECH_STACK));
  });

  // ======== Accessibility ========

  it("exposes selection progress bar as a progressbar with value semantics", () => {
    render(<StepStack />);
    const progressbar = screen.getByRole("progressbar");
    expect(progressbar).toHaveAttribute("aria-valuemin", "0");
    expect(progressbar).toHaveAttribute("aria-valuemax", String(MIN_REQUIREMENTS.TECH_STACK));
    expect(progressbar).toHaveAttribute("aria-valuenow", "0");
    expect(progressbar).toHaveAttribute(
      "aria-label",
      ACCESSIBILITY_LABELS.WIZARD_STACK.COUNTER(0, MIN_REQUIREMENTS.TECH_STACK)
    );
    // aria-valuetext (WCAG 4.1.2): bare aria-valuenow ("0") is announced as
    // the human-readable count instead of a context-free number.
    expect(progressbar).toHaveAttribute(
      "aria-valuetext",
      ACCESSIBILITY_LABELS.WIZARD_STACK.COUNTER(0, MIN_REQUIREMENTS.TECH_STACK)
    );
  });

  it("updates progressbar aria-valuenow when technologies are selected", () => {
    mockStore.techStack = [{ name: "React", category: "frontend" }];
    render(<StepStack />);
    const progressbar = screen.getByRole("progressbar");
    expect(progressbar).toHaveAttribute("aria-valuenow", "1");
    expect(progressbar).toHaveAttribute(
      "aria-label",
      ACCESSIBILITY_LABELS.WIZARD_STACK.COUNTER(1, MIN_REQUIREMENTS.TECH_STACK)
    );
    expect(progressbar).toHaveAttribute(
      "aria-valuetext",
      ACCESSIBILITY_LABELS.WIZARD_STACK.COUNTER(1, MIN_REQUIREMENTS.TECH_STACK)
    );
  });

  it("announces selection count via a polite live region separate from the bar", () => {
    render(<StepStack />);
    const liveRegion = screen.getByText(
      ACCESSIBILITY_LABELS.WIZARD_STACK.COUNTER(0, MIN_REQUIREMENTS.TECH_STACK)
    );
    expect(liveRegion).toHaveAttribute("role", "status");
    expect(liveRegion).toHaveAttribute("aria-live", "polite");
    expect(liveRegion).toHaveAttribute("aria-atomic", "true");
    // Live region must not be the progressbar itself (progressbars are not live).
    expect(liveRegion).not.toHaveAttribute("role", "progressbar");
  });

  it("announces when the minimum selection is met", () => {
    const { rerender } = render(<StepStack direction="backward" />);
    expect(
      screen.queryByText(ACCESSIBILITY_LABELS.WIZARD_STACK.MINIMUM_MET_ANNOUNCEMENT)
    ).not.toBeInTheDocument();
    mockStore.techStack = [{ name: "React", category: "frontend" }];
    act(() => {
      rerender(<StepStack direction="forward" />);
    });
    expect(
      screen.getByText(ACCESSIBILITY_LABELS.WIZARD_STACK.MINIMUM_MET_ANNOUNCEMENT)
    ).toBeInTheDocument();
  });

  // ======== Continue button aria-disabled (mirrors StepInfo) ========

  it("marks the continue button aria-disabled (not natively disabled) when no tech is selected", () => {
    render(<StepStack />);
    const nextButton = screen.getByText(UI_CONTENT.WIZARD.STEP_STACK.NEXT_BUTTON).closest("button");
    expect(nextButton).toHaveAttribute("aria-disabled", "true");
    // Native `disabled` would remove the button from the tab order and drop
    // keyboard focus to <body> (WCAG 2.4.3).
    expect(nextButton).not.toBeDisabled();
  });

  it("keeps the continue button focusable when no tech is selected", () => {
    render(<StepStack />);
    const nextButton = screen
      .getByText(UI_CONTENT.WIZARD.STEP_STACK.NEXT_BUTTON)
      .closest("button") as HTMLButtonElement;
    nextButton.focus();
    expect(nextButton).toHaveFocus();
  });

  it("applies disabled visual styling while no tech is selected", () => {
    render(<StepStack />);
    const nextButton = screen.getByText(UI_CONTENT.WIZARD.STEP_STACK.NEXT_BUTTON).closest("button");
    expect(nextButton?.className).toContain(CSS_CLASSES.DISABLED_STATE);
  });

  it("explains why the continue button is disabled via aria-label", () => {
    render(<StepStack />);
    const nextButton = screen.getByText(UI_CONTENT.WIZARD.STEP_STACK.NEXT_BUTTON).closest("button");
    expect(nextButton).toHaveAttribute(
      "aria-label",
      ACCESSIBILITY_LABELS.WIZARD_STACK.NEXT_DISABLED_ARIA
    );
  });

  it("advertises both Cmd+Enter and Alt+ArrowRight in aria-keyshortcuts", () => {
    render(<StepStack />);
    const nextButton = screen.getByText(UI_CONTENT.WIZARD.STEP_STACK.NEXT_BUTTON).closest("button");
    expect(nextButton).toHaveAttribute("aria-keyshortcuts", "Control+Enter Alt+ArrowRight");
  });

  it("shows the disabled-explanation tooltip when no tech is selected", () => {
    render(<StepStack />);
    expect(screen.getByTestId("disabled-tooltip")).toHaveTextContent(
      ACCESSIBILITY_LABELS.WIZARD_STACK.NEXT_DISABLED_TOOLTIP
    );
  });

  it("clears aria-disabled, label, styling and tooltip when a tech is selected", () => {
    mockStore.techStack = [{ name: "React", category: "frontend" }];
    render(<StepStack />);
    const nextButton = screen.getByText(UI_CONTENT.WIZARD.STEP_STACK.NEXT_BUTTON).closest("button");
    expect(nextButton).not.toHaveAttribute("aria-disabled", "true");
    expect(nextButton).not.toHaveAttribute("aria-label");
    expect(nextButton?.className).not.toContain(CSS_CLASSES.DISABLED_STATE);
    expect(screen.queryByTestId("disabled-tooltip")).not.toBeInTheDocument();
  });
});

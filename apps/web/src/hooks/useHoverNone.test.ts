import { renderHook, act } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { useHoverNone } from "./useHoverNone";
import { MEDIA_QUERIES } from "@blueprint/shared/config";

interface MatchMediaMock {
  matches: boolean;
  media: string;
  onchange: null;
  addListener: ReturnType<typeof vi.fn>;
  removeListener: ReturnType<typeof vi.fn>;
  addEventListener: ReturnType<typeof vi.fn>;
  removeEventListener: ReturnType<typeof vi.fn>;
  dispatchEvent: ReturnType<typeof vi.fn>;
  _setMatches: (value: boolean) => void;
}

function createMatchMediaMock(initial: boolean): MatchMediaMock {
  let current = initial;
  const listeners: Array<() => void> = [];
  const mock: MatchMediaMock = {
    matches: current,
    media: "",
    onchange: null,
    addListener: vi.fn((cb: () => void) => listeners.push(cb)),
    removeListener: vi.fn((cb: () => void) => {
      const index = listeners.indexOf(cb);
      if (index >= 0) listeners.splice(index, 1);
    }),
    addEventListener: vi.fn((_: string, cb: () => void) => listeners.push(cb)),
    removeEventListener: vi.fn((_: string, cb: () => void) => {
      const index = listeners.indexOf(cb);
      if (index >= 0) listeners.splice(index, 1);
    }),
    dispatchEvent: vi.fn(),
    _setMatches: (value: boolean) => {
      current = value;
      mock.matches = value;
      listeners.forEach((cb) => cb());
    },
  };
  return mock;
}

let matchMediaMock: MatchMediaMock;

describe("useHoverNone", () => {
  beforeEach(() => {
    matchMediaMock = createMatchMediaMock(false);
    vi.spyOn(window, "matchMedia").mockImplementation(
      (query: string) =>
        ({
          ...matchMediaMock,
          media: query,
        }) as unknown as MediaQueryList
    );
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("returns false when the device can hover", () => {
    const { result } = renderHook(() => useHoverNone());
    expect(result.current).toBe(false);
    expect(window.matchMedia).toHaveBeenCalledWith(MEDIA_QUERIES.HOVER_NONE);
  });

  it("returns true when the device cannot hover", () => {
    matchMediaMock = createMatchMediaMock(true);
    const { result } = renderHook(() => useHoverNone());
    expect(result.current).toBe(true);
  });

  it("subscribes to media query change events", () => {
    renderHook(() => useHoverNone());
    expect(matchMediaMock.addEventListener).toHaveBeenCalledWith("change", expect.any(Function));
  });

  it("updates when the hover capability changes", () => {
    const { result } = renderHook(() => useHoverNone());
    expect(result.current).toBe(false);

    act(() => {
      matchMediaMock._setMatches(true);
    });

    expect(result.current).toBe(true);
  });

  it("unsubscribes from media query change events on unmount", () => {
    const { unmount } = renderHook(() => useHoverNone());
    unmount();
    expect(matchMediaMock.removeEventListener).toHaveBeenCalledWith("change", expect.any(Function));
  });
});

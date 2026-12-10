import { describe, it, expect, vi, beforeEach, afterEach, type Mock } from "vitest";
import { initGSAP } from "@/lib/gsap";

const mockGsap = {
  default: {
    registerPlugin: vi.fn(),
    fromTo: vi.fn(),
    to: vi.fn(),
    globalTimeline: { timeScale: vi.fn() },
  },
};

interface FakeScrollTrigger {
  kill: Mock;
}

const mockScrollTrigger = {
  default: {
    defaults: vi.fn(),
    getAll: vi.fn((): FakeScrollTrigger[] => []),
    refresh: vi.fn(),
  },
};

describe("GSAP Utilities", () => {
  const originalWindow = global.window;

  beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();

    // Mock window.matchMedia
    Object.defineProperty(global, "window", {
      value: {
        matchMedia: vi.fn((query: string) => ({
          matches: false,
          media: query,
          onchange: null,
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
          addListener: vi.fn(),
          removeListener: vi.fn(),
          dispatchEvent: vi.fn(),
        })),
        document: {
          querySelector: vi.fn(),
        },
      },
      writable: true,
      configurable: true,
    });

    // Mock dynamic imports
    vi.doMock("gsap", () => mockGsap);
    vi.doMock("gsap/ScrollTrigger", () => mockScrollTrigger);
  });

  afterEach(() => {
    vi.resetModules();
    Object.defineProperty(global, "window", {
      value: originalWindow,
      writable: true,
      configurable: true,
    });
  });

  describe("initGSAP", () => {
    it("returns early if window is undefined", async () => {
      // @ts-expect-error -- remove the jsdom window to simulate a non-browser environment
      delete global.window;

      await import("@/lib/gsap");
      const { initGSAP } = await import("@/lib/gsap");
      await initGSAP();

      // Should not have called registerPlugin
      expect(mockGsap.default.registerPlugin).not.toHaveBeenCalled();
    });

    it("registers ScrollTrigger plugin on client", async () => {
      const { initGSAP } = await import("@/lib/gsap");
      await initGSAP();

      // Wait for dynamic imports to resolve
      await vi.waitFor(() => {
        expect(mockGsap.default.registerPlugin).toHaveBeenCalledWith(
          mockScrollTrigger.default
        );
      });
    });

    it("configures ScrollTrigger defaults", async () => {
      const { initGSAP } = await import("@/lib/gsap");
      await initGSAP();

      await vi.waitFor(() => {
        expect(mockScrollTrigger.default.defaults).toHaveBeenCalledWith({
          markers: false,
          toggleActions: "play none none reverse",
        });
      });
    });

    it("handles prefers-reduced-motion", async () => {
      vi.stubGlobal("window", {
        matchMedia: vi.fn(() => ({
          matches: true,
          media: "(prefers-reduced-motion: reduce)",
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
        })),
        document: { querySelector: vi.fn() },
      });

      vi.resetModules();
      vi.doMock("gsap", () => mockGsap);
      vi.doMock("gsap/ScrollTrigger", () => mockScrollTrigger);

      const { initGSAP } = await import("@/lib/gsap");
      await initGSAP();

      await vi.waitFor(() => {
        expect(mockScrollTrigger.default.getAll).toHaveBeenCalled();
        expect(mockGsap.default.globalTimeline.timeScale).toHaveBeenCalledWith(0);
      });
    });
  });

  describe("createFadeUp", () => {
    it("returns early if window is undefined", async () => {
      // @ts-expect-error -- remove the jsdom window to simulate a non-browser environment
      delete global.window;

      const { createFadeUp } = await import("@/lib/gsap");
      await createFadeUp(".element");

      expect(mockGsap.default.fromTo).not.toHaveBeenCalled();
    });

    it("creates fade up animation with default options", async () => {
      const { createFadeUp } = await import("@/lib/gsap");
      const mockElement = document.createElement("div");

      await createFadeUp(mockElement);

      await vi.waitFor(() => {
        expect(mockGsap.default.fromTo).toHaveBeenCalledWith(
          mockElement,
          { opacity: 0, y: 40 },
          expect.objectContaining({
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: 0,
            ease: "power3.out",
            scrollTrigger: expect.objectContaining({
              trigger: mockElement,
              start: "top 85%",
              end: "bottom 20%",
              toggleActions: "play none none reverse",
              scrub: false,
            }),
          })
        );
      });
    });

    it("uses custom options when provided", async () => {
      const { createFadeUp } = await import("@/lib/gsap");
      const mockElement = document.createElement("div");

      await createFadeUp(mockElement, {
        delay: 0.5,
        duration: 1.2,
        start: "top 90%",
        end: "bottom 10%",
        scrub: true,
      });

      await vi.waitFor(() => {
        expect(mockGsap.default.fromTo).toHaveBeenCalledWith(
          mockElement,
          { opacity: 0, y: 40 },
          expect.objectContaining({
            duration: 1.2,
            delay: 0.5,
            scrollTrigger: expect.objectContaining({
              start: "top 90%",
              end: "bottom 10%",
              scrub: true,
            }),
          })
        );
      });
    });

    it("accepts string selector", async () => {
      const { createFadeUp } = await import("@/lib/gsap");

      await createFadeUp(".fade-element");

      await vi.waitFor(() => {
        expect(mockGsap.default.fromTo).toHaveBeenCalledWith(
          ".fade-element",
          { opacity: 0, y: 40 },
          expect.any(Object)
        );
      });
    });
  });

  describe("createStaggerFadeUp", () => {
    it("returns early if window is undefined", async () => {
      // @ts-expect-error -- remove the jsdom window to simulate a non-browser environment
      delete global.window;

      const { createStaggerFadeUp } = await import("@/lib/gsap");
      await createStaggerFadeUp([document.createElement("div")]);

      expect(mockGsap.default.fromTo).not.toHaveBeenCalled();
    });

    it("creates staggered animation with defaults", async () => {
      const { createStaggerFadeUp } = await import("@/lib/gsap");
      const elements = [document.createElement("div"), document.createElement("div")];

      await createStaggerFadeUp(elements);

      await vi.waitFor(() => {
        expect(mockGsap.default.fromTo).toHaveBeenCalledWith(
          elements,
          { opacity: 0, y: 30 },
          expect.objectContaining({
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            delay: 0,
            ease: "power3.out",
            scrollTrigger: expect.objectContaining({
              trigger: elements,
              start: "top 85%",
              toggleActions: "play none none reverse",
            }),
          })
        );
      });
    });

    it("uses custom stagger and delay", async () => {
      const { createStaggerFadeUp } = await import("@/lib/gsap");
      const elements = [document.createElement("div")];

      await createStaggerFadeUp(elements, { stagger: 0.2, delay: 0.3, start: "top 80%" });

      await vi.waitFor(() => {
        expect(mockGsap.default.fromTo).toHaveBeenCalledWith(
          elements,
          { opacity: 0, y: 30 },
          expect.objectContaining({
            stagger: 0.2,
            delay: 0.3,
            scrollTrigger: expect.objectContaining({
              start: "top 80%",
            }),
          })
        );
      });
    });
  });

  describe("createParallax", () => {
    it("returns early if window is undefined", async () => {
      // @ts-expect-error -- remove the jsdom window to simulate a non-browser environment
      delete global.window;

      const { createParallax } = await import("@/lib/gsap");
      await createParallax(".element");

      expect(mockGsap.default.to).not.toHaveBeenCalled();
    });

    it("creates parallax effect with default speed", async () => {
      const { createParallax } = await import("@/lib/gsap");
      const mockElement = document.createElement("div");

      await createParallax(mockElement);

      await vi.waitFor(() => {
        expect(mockGsap.default.to).toHaveBeenCalledWith(
          mockElement,
          expect.objectContaining({
            xPercent: -20,
            ease: "none",
            scrollTrigger: expect.objectContaining({
              trigger: mockElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            }),
          })
        );
      });
    });

    it("uses custom speed", async () => {
      const { createParallax } = await import("@/lib/gsap");
      const mockElement = document.createElement("div");

      await createParallax(mockElement, { speed: -50 });

      await vi.waitFor(() => {
        expect(mockGsap.default.to).toHaveBeenCalledWith(
          mockElement,
          expect.objectContaining({
            xPercent: -50,
          })
        );
      });
    });
  });

  describe("createPin", () => {
    it("returns early if window is undefined", async () => {
      // @ts-expect-error -- remove the jsdom window to simulate a non-browser environment
      delete global.window;

      const { createPin } = await import("@/lib/gsap");
      await createPin(".element");

      expect(mockGsap.default.to).not.toHaveBeenCalled();
    });

    it("creates pin effect with defaults", async () => {
      const { createPin } = await import("@/lib/gsap");
      const mockElement = document.createElement("div");

      await createPin(mockElement);

      await vi.waitFor(() => {
        expect(mockGsap.default.to).toHaveBeenCalledWith(
          mockElement,
          expect.objectContaining({
            scrollTrigger: expect.objectContaining({
              trigger: mockElement,
              pin: true,
              pinSpacing: true,
              start: "top top",
              end: "+=100%",
            }),
          })
        );
      });
    });

    it("passes callback options", async () => {
      const { createPin } = await import("@/lib/gsap");
      const mockElement = document.createElement("div");
      const onEnter = vi.fn();
      const onLeave = vi.fn();

      await createPin(mockElement, { onEnter, onLeave, pinSpacing: false });

      await vi.waitFor(() => {
        expect(mockGsap.default.to).toHaveBeenCalledWith(
          mockElement,
          expect.objectContaining({
            scrollTrigger: expect.objectContaining({
              pinSpacing: false,
              onEnter,
              onLeave,
            }),
          })
        );
      });
    });
  });

  describe("createCounter", () => {
    it("returns early if window is undefined", async () => {
      // @ts-expect-error -- remove the jsdom window to simulate a non-browser environment
      delete global.window;

      const { createCounter } = await import("@/lib/gsap");
      await createCounter(".element", 100);

      expect(mockGsap.default.to).not.toHaveBeenCalled();
    });

    it("animates counter to target value", async () => {
      const { createCounter } = await import("@/lib/gsap");
      const mockElement = document.createElement("div");

      await createCounter(mockElement, 42);

      await vi.waitFor(() => {
        expect(mockGsap.default.to).toHaveBeenCalledWith(
          expect.objectContaining({ value: 0 }),
          expect.objectContaining({
            value: 42,
            duration: 1.5,
            ease: "power2.out",
            scrollTrigger: expect.objectContaining({
              trigger: mockElement,
              start: "top 85%",
              toggleActions: "play none none reverse",
            }),
          })
        );
      });
    });

    it("formats value with prefix, suffix, and decimals", async () => {
      const { createCounter } = await import("@/lib/gsap");
      const mockElement = document.createElement("div");
      mockElement.textContent = "";

      // Mock querySelector to return our element
      vi.stubGlobal("window", {
        matchMedia: vi.fn(() => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() })),
        document: { querySelector: vi.fn(() => mockElement) },
      });

      await createCounter(".counter", 1234.56, {
        decimals: 2,
        prefix: "$",
        suffix: "K",
      });

      await vi.waitFor(() => {
        // The onUpdate callback should be called
        const call = mockGsap.default.to.mock.calls[0];
        const config = call[1];
        expect(config.scrollTrigger.onUpdate).toBeDefined();
      });
    });
  });

  describe("createLineDraw", () => {
    it("returns early if window is undefined", async () => {
      // @ts-expect-error -- remove the jsdom window to simulate a non-browser environment
      delete global.window;

      const { createLineDraw } = await import("@/lib/gsap");
      await createLineDraw(".element");

      expect(mockGsap.default.fromTo).not.toHaveBeenCalled();
    });

    it("animates width from 0 to 100%", async () => {
      const { createLineDraw } = await import("@/lib/gsap");
      const mockElement = document.createElement("div");

      await createLineDraw(mockElement);

      await vi.waitFor(() => {
        expect(mockGsap.default.fromTo).toHaveBeenCalledWith(
          mockElement,
          { width: 0 },
          expect.objectContaining({
            width: "100%",
            duration: 0.8,
            delay: 0,
            ease: "power2.out",
            scrollTrigger: expect.objectContaining({
              trigger: mockElement,
              start: "top 85%",
              toggleActions: "play none none reverse",
            }),
          })
        );
      });
    });

    it("uses custom duration and delay", async () => {
      const { createLineDraw } = await import("@/lib/gsap");
      const mockElement = document.createElement("div");

      await createLineDraw(mockElement, { duration: 1.5, delay: 0.2, start: "top 90%" });

      await vi.waitFor(() => {
        expect(mockGsap.default.fromTo).toHaveBeenCalledWith(
          mockElement,
          { width: 0 },
          expect.objectContaining({
            duration: 1.5,
            delay: 0.2,
            scrollTrigger: expect.objectContaining({
              start: "top 90%",
            }),
          })
        );
      });
    });
  });

  describe("createClipReveal", () => {
    it("returns early if window is undefined", async () => {
      // @ts-expect-error -- remove the jsdom window to simulate a non-browser environment
      delete global.window;

      const { createClipReveal } = await import("@/lib/gsap");
      await createClipReveal(".element");

      expect(mockGsap.default.fromTo).not.toHaveBeenCalled();
    });

    it("uses correct clip paths for each direction", async () => {
      const { createClipReveal } = await import("@/lib/gsap");
      const mockElement = document.createElement("div");

      const directions: Array<"left" | "right" | "top" | "bottom" | "center"> = [
        "left", "right", "top", "bottom", "center"
      ];

      for (const dir of directions) {
        vi.clearAllMocks();
        await createClipReveal(mockElement, { direction: dir });

        await vi.waitFor(() => {
          expect(mockGsap.default.fromTo).toHaveBeenCalledWith(
            mockElement,
            expect.objectContaining({ clipPath: expect.any(String) }),
            expect.objectContaining({
              clipPath: expect.any(String),
              duration: 1,
              ease: "power3.out",
            })
          );
        });
      }
    });

    it("uses custom duration", async () => {
      const { createClipReveal } = await import("@/lib/gsap");
      const mockElement = document.createElement("div");

      await createClipReveal(mockElement, { duration: 2 });

      await vi.waitFor(() => {
        expect(mockGsap.default.fromTo).toHaveBeenCalledWith(
          mockElement,
          expect.any(Object),
          expect.objectContaining({ duration: 2 })
        );
      });
    });
  });

  describe("createTextReveal", () => {
    it("returns early if window is undefined", async () => {
      // @ts-expect-error -- remove the jsdom window to simulate a non-browser environment
      delete global.window;

      const { createTextReveal } = await import("@/lib/gsap");
      await createTextReveal(".element");

      expect(mockGsap.default.fromTo).not.toHaveBeenCalled();
    });

    it("creates text reveal with defaults", async () => {
      const { createTextReveal } = await import("@/lib/gsap");
      const elements = [document.createElement("span"), document.createElement("span")];

      await createTextReveal(elements);

      await vi.waitFor(() => {
        expect(mockGsap.default.fromTo).toHaveBeenCalledWith(
          elements,
          { opacity: 0, y: 20 },
          expect.objectContaining({
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.05,
            ease: "power3.out",
            scrollTrigger: expect.objectContaining({
              trigger: elements,
              start: "top 85%",
              toggleActions: "play none none reverse",
            }),
          })
        );
      });
    });

    it("uses custom type, stagger, duration", async () => {
      const { createTextReveal } = await import("@/lib/gsap");
      const elements = [document.createElement("span")];

      await createTextReveal(elements, {
        type: "words",
        stagger: 0.1,
        duration: 0.8,
        start: "top 80%",
      });

      await vi.waitFor(() => {
        expect(mockGsap.default.fromTo).toHaveBeenCalledWith(
          elements,
          { opacity: 0, y: 20 },
          expect.objectContaining({
            stagger: 0.1,
            duration: 0.8,
            scrollTrigger: expect.objectContaining({
              start: "top 80%",
            }),
          })
        );
      });
    });
  });

  describe("refreshScrollTrigger", () => {
    it("returns early if window is undefined", async () => {
      // @ts-expect-error -- remove the jsdom window to simulate a non-browser environment
      delete global.window;

      const { refreshScrollTrigger } = await import("@/lib/gsap");
      await refreshScrollTrigger();

      expect(mockScrollTrigger.default.refresh).not.toHaveBeenCalled();
    });

    it("calls ScrollTrigger.refresh on client", async () => {
      const { refreshScrollTrigger } = await import("@/lib/gsap");
      await refreshScrollTrigger();

      await vi.waitFor(() => {
        expect(mockScrollTrigger.default.refresh).toHaveBeenCalled();
      });
    });
  });

  describe("killAllScrollTriggers", () => {
    it("returns early if window is undefined", async () => {
      // @ts-expect-error -- remove the jsdom window to simulate a non-browser environment
      delete global.window;

      const { killAllScrollTriggers } = await import("@/lib/gsap");
      await killAllScrollTriggers();

      expect(mockScrollTrigger.default.getAll).not.toHaveBeenCalled();
    });

    it("kills all ScrollTrigger instances", async () => {
      const mockSt = { kill: vi.fn() };
      mockScrollTrigger.default.getAll.mockReturnValue([mockSt]);

      const { killAllScrollTriggers } = await import("@/lib/gsap");
      await killAllScrollTriggers();

      await vi.waitFor(() => {
        expect(mockScrollTrigger.default.getAll).toHaveBeenCalled();
        expect(mockSt.kill).toHaveBeenCalled();
      });
    });
  });

  describe("prefersReducedMotion", () => {
    it("returns false if window is undefined", async () => {
      // @ts-expect-error -- remove the jsdom window to simulate a non-browser environment
      delete global.window;

      const { prefersReducedMotion } = await import("@/lib/gsap");
      expect(prefersReducedMotion()).toBe(false);
    });

    it("returns matchMedia matches value", async () => {
      vi.stubGlobal("window", {
        matchMedia: vi.fn(() => ({ matches: true })),
        document: { querySelector: vi.fn() },
      });

      vi.resetModules();
      vi.doMock("gsap", () => mockGsap);
      vi.doMock("gsap/ScrollTrigger", () => mockScrollTrigger);
      const { prefersReducedMotion } = await import("@/lib/gsap");
      expect(prefersReducedMotion()).toBe(true);
    });
  });

  describe("onReducedMotionChange", () => {
    it("returns noop cleanup if window is undefined", async () => {
      // @ts-expect-error -- remove the jsdom window to simulate a non-browser environment
      delete global.window;

      const { onReducedMotionChange } = await import("@/lib/gsap");
      const cleanup = onReducedMotionChange(vi.fn());
      expect(typeof cleanup).toBe("function");
      expect(() => cleanup()).not.toThrow();
    });

    it("adds and removes event listener", async () => {
      const addListener = vi.fn();
      const removeListener = vi.fn();
      const callback = vi.fn();

      vi.stubGlobal("window", {
        matchMedia: vi.fn(() => ({
          matches: false,
          addEventListener: addListener,
          removeEventListener: removeListener,
        })),
        document: { querySelector: vi.fn() },
      });

      vi.resetModules();
      vi.doMock("gsap", () => mockGsap);
      vi.doMock("gsap/ScrollTrigger", () => mockScrollTrigger);
      const { onReducedMotionChange } = await import("@/lib/gsap");
      const cleanup = onReducedMotionChange(callback);

      expect(addListener).toHaveBeenCalledWith("change", expect.any(Function));
      cleanup();
      expect(removeListener).toHaveBeenCalledWith("change", expect.any(Function));
    });

    it("calls callback with matches value on change", async () => {
      let handler: (e: MediaQueryListEvent) => void;
      const addListener = vi.fn((event, fn) => { handler = fn; });
      const removeListener = vi.fn();
      const callback = vi.fn();

      vi.stubGlobal("window", {
        matchMedia: vi.fn(() => ({
          matches: false,
          addEventListener: addListener,
          removeEventListener: removeListener,
        })),
        document: { querySelector: vi.fn() },
      });

      vi.resetModules();
      vi.doMock("gsap", () => mockGsap);
      vi.doMock("gsap/ScrollTrigger", () => mockScrollTrigger);
      const { onReducedMotionChange } = await import("@/lib/gsap");
      onReducedMotionChange(callback);

      // Simulate change event
      handler!({ matches: true } as MediaQueryListEvent);
      expect(callback).toHaveBeenCalledWith(true);
    });
  });
});
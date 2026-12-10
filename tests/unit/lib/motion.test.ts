import { describe, it, expect } from "vitest";
import {
  textRevealVariants,
  globeVariants,
  fadeUpVariants,
  staggerFadeUpVariants,
  scaleInVariants,
  slideInVariants,
  counterVariants,
  lineDrawVariants,
  pageVariants,
  modalVariants,
  backdropVariants,
  hoverLiftVariants,
  navLinkVariants,
  buttonVariants,
  spinnerVariants,
  toastVariants,
} from "@/lib/motion";

describe("Motion Variants", () => {
  describe("textRevealVariants", () => {
    it("has container and item variants", () => {
      expect(textRevealVariants).toHaveProperty("container");
      expect(textRevealVariants).toHaveProperty("item");
    });

    it("container has hidden and visible states", () => {
      const container = textRevealVariants.container;
      expect(container.hidden).toEqual({ opacity: 0 });
      expect(container.visible).toHaveProperty("opacity", 1);
      expect(container.visible.transition).toHaveProperty("staggerChildren", 0.08);
      expect(container.visible.transition).toHaveProperty("delayChildren", 0.1);
    });

    it("item has hidden and visible states with y offset", () => {
      const item = textRevealVariants.item;
      expect(item.hidden).toEqual({ opacity: 0, y: 20 });
      expect(item.visible).toHaveProperty("opacity", 1);
      expect(item.visible).toHaveProperty("y", 0);
      expect(item.visible.transition.duration).toBe(0.6);
    });
  });

  describe("globeVariants", () => {
    it("has hidden, visible, and hover states", () => {
      expect(globeVariants).toHaveProperty("hidden");
      expect(globeVariants).toHaveProperty("visible");
      expect(globeVariants).toHaveProperty("hover");
    });

    it("hidden state has opacity 0 and scale 0.9", () => {
      expect(globeVariants.hidden).toEqual({ opacity: 0, scale: 0.9 });
    });

    it("visible state animates to opacity 1 and scale 1", () => {
      expect(globeVariants.visible).toHaveProperty("opacity", 1);
      expect(globeVariants.visible).toHaveProperty("scale", 1);
      expect(globeVariants.visible.transition.duration).toBe(0.8);
    });

    it("hover state scales and rotates", () => {
      expect(globeVariants.hover).toHaveProperty("scale", 1.1);
      expect(globeVariants.hover).toHaveProperty("rotate", 5);
    });
  });

  describe("fadeUpVariants", () => {
    it("has hidden and visible states", () => {
      expect(fadeUpVariants).toHaveProperty("hidden");
      expect(fadeUpVariants).toHaveProperty("visible");
    });

    it("hidden state has y offset 30", () => {
      expect(fadeUpVariants.hidden).toEqual({ opacity: 0, y: 30 });
    });

    it("visible state animates to y 0 with correct duration", () => {
      expect(fadeUpVariants.visible).toHaveProperty("opacity", 1);
      expect(fadeUpVariants.visible).toHaveProperty("y", 0);
      expect(fadeUpVariants.visible.transition.duration).toBe(0.7);
    });
  });

  describe("staggerFadeUpVariants", () => {
    it("has container and item variants", () => {
      expect(staggerFadeUpVariants).toHaveProperty("container");
      expect(staggerFadeUpVariants).toHaveProperty("item");
    });

    it("container staggers children", () => {
      const container = staggerFadeUpVariants.container;
      expect(container.visible.transition).toHaveProperty("staggerChildren", 0.1);
      expect(container.visible.transition).toHaveProperty("delayChildren", 0.1);
    });

    it("item animates from y 24", () => {
      const item = staggerFadeUpVariants.item;
      expect(item.hidden).toEqual({ opacity: 0, y: 24 });
      expect(item.visible).toHaveProperty("y", 0);
    });
  });

  describe("scaleInVariants", () => {
    it("animates from scale 0.95", () => {
      expect(scaleInVariants.hidden).toEqual({ opacity: 0, scale: 0.95 });
      expect(scaleInVariants.visible).toHaveProperty("scale", 1);
      expect(scaleInVariants.visible.transition.duration).toBe(0.5);
    });
  });

  describe("slideInVariants", () => {
    it("has left and right variants", () => {
      expect(slideInVariants).toHaveProperty("left");
      expect(slideInVariants).toHaveProperty("right");
    });

    it("left slides from x -40", () => {
      expect(slideInVariants.left.hidden).toEqual({ opacity: 0, x: -40 });
      expect(slideInVariants.left.visible).toHaveProperty("x", 0);
    });

    it("right slides from x 40", () => {
      expect(slideInVariants.right.hidden).toEqual({ opacity: 0, x: 40 });
      expect(slideInVariants.right.visible).toHaveProperty("x", 0);
    });
  });

  describe("counterVariants", () => {
    it("has hidden and visible (function) states", () => {
      expect(counterVariants).toHaveProperty("hidden");
      expect(counterVariants).toHaveProperty("visible");
      expect(typeof counterVariants.visible).toBe("function");
    });

    it("visible returns the shown counter config", () => {
      const visible = counterVariants.visible();
      expect(visible).toHaveProperty("opacity", 1);
      expect(visible).toHaveProperty("scale", 1);
      expect(visible.transition.duration).toBe(1.2);
    });
  });

  describe("lineDrawVariants", () => {
    it("animates width from 0 to 60px", () => {
      expect(lineDrawVariants.hidden).toEqual({ width: 0 });
      expect(lineDrawVariants.visible).toHaveProperty("width", "60px");
      expect(lineDrawVariants.visible.transition.delay).toBe(0.3);
    });
  });

  describe("pageVariants", () => {
    it("has initial, animate, and exit states", () => {
      expect(pageVariants).toHaveProperty("initial");
      expect(pageVariants).toHaveProperty("animate");
      expect(pageVariants).toHaveProperty("exit");
    });

    it("initial state has y offset 20", () => {
      expect(pageVariants.initial).toEqual({ opacity: 0, y: 20 });
    });

    it("animate state resets position", () => {
      expect(pageVariants.animate).toHaveProperty("opacity", 1);
      expect(pageVariants.animate).toHaveProperty("y", 0);
    });

    it("exit state moves up", () => {
      expect(pageVariants.exit).toHaveProperty("opacity", 0);
      expect(pageVariants.exit).toHaveProperty("y", -20);
    });
  });

  describe("modalVariants", () => {
    it("has hidden, visible, and exit states", () => {
      expect(modalVariants).toHaveProperty("hidden");
      expect(modalVariants).toHaveProperty("visible");
      expect(modalVariants).toHaveProperty("exit");
    });

    it("exit animates faster than visible", () => {
      expect(modalVariants.visible.transition.duration).toBe(0.3);
      expect(modalVariants.exit.transition.duration).toBe(0.2);
    });
  });

  describe("backdropVariants", () => {
    it("has simple opacity transitions", () => {
      expect(backdropVariants.hidden).toEqual({ opacity: 0 });
      expect(backdropVariants.visible).toEqual({ opacity: 1 });
      expect(backdropVariants.exit).toEqual({ opacity: 0 });
    });
  });

  describe("hoverLiftVariants", () => {
    it("has initial, hover, and tap states", () => {
      expect(hoverLiftVariants).toHaveProperty("initial");
      expect(hoverLiftVariants).toHaveProperty("hover");
      expect(hoverLiftVariants).toHaveProperty("tap");
    });

    it("hover lifts element and increases shadow", () => {
      expect(hoverLiftVariants.hover).toHaveProperty("y", -4);
      expect(hoverLiftVariants.hover).toHaveProperty("boxShadow", "var(--shadow-medium)");
    });

    it("tap resets position", () => {
      expect(hoverLiftVariants.tap).toHaveProperty("y", 0);
      expect(hoverLiftVariants.tap.transition.duration).toBe(0.1);
    });
  });

  describe("navLinkVariants", () => {
    it("animates width from 0 to 100%", () => {
      expect(navLinkVariants.initial).toEqual({ width: 0 });
      expect(navLinkVariants.hover).toHaveProperty("width", "100%");
    });
  });

  describe("buttonVariants", () => {
    it("has initial, hover, and tap states", () => {
      expect(buttonVariants).toHaveProperty("initial");
      expect(buttonVariants).toHaveProperty("hover");
      expect(buttonVariants).toHaveProperty("tap");
    });

    it("hover scales up slightly", () => {
      expect(buttonVariants.hover).toHaveProperty("scale", 1.02);
    });

    it("tap scales down", () => {
      expect(buttonVariants.tap).toHaveProperty("scale", 0.98);
    });
  });

  describe("spinnerVariants", () => {
    it("has infinite rotating animation", () => {
      expect(spinnerVariants.animate).toHaveProperty("rotate", 360);
      expect(spinnerVariants.animate.transition.repeat).toBe(Infinity);
      expect(spinnerVariants.animate.transition.ease).toBe("linear");
    });
  });

  describe("toastVariants", () => {
    it("has hidden, visible, and exit states", () => {
      expect(toastVariants).toHaveProperty("hidden");
      expect(toastVariants).toHaveProperty("visible");
      expect(toastVariants).toHaveProperty("exit");
    });

    it("hidden starts off-screen", () => {
      expect(toastVariants.hidden).toHaveProperty("opacity", 0);
      expect(toastVariants.hidden).toHaveProperty("x", 100);
      expect(toastVariants.hidden).toHaveProperty("y", 20);
    });

    it("visible animates to origin", () => {
      expect(toastVariants.visible).toHaveProperty("opacity", 1);
      expect(toastVariants.visible).toHaveProperty("x", 0);
      expect(toastVariants.visible).toHaveProperty("y", 0);
    });
  });
});
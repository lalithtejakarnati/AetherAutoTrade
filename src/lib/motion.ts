/**
 * Aether Auto Trade — Motion Variants
 *
 * Centralized animation definitions using motion (Framer Motion).
 * Respects prefers-reduced-motion via CSS (globals.css) and
 * the useReducedMotion hook for conditional logic.
 */

import { TargetAndTransition, Variants } from "motion/react";

/**
 * Container variants for staggered children animations.
 */
export const textRevealVariants = {
  container: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  },
  item: {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  },
} satisfies Record<string, Variants>;

/**
 * Globe/icon animation variants — subtle continuous motion.
 */
export const globeVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
  hover: {
    scale: 1.1,
    rotate: 5,
    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  },
} satisfies Variants;

/**
 * Fade up animation for sections.
 */
export const fadeUpVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
} satisfies Variants;

/**
 * Staggered fade up for grid items.
 */
export const staggerFadeUpVariants = {
  container: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  },
  item: {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  },
} satisfies Record<string, Variants>;

/**
 * Scale-in animation for cards/images.
 */
export const scaleInVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
} satisfies Variants;

/**
 * Slide in from left/right for alternating layouts.
 */
export const slideInVariants = {
  left: {
    hidden: { opacity: 0, x: -40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.7,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  },
  right: {
    hidden: { opacity: 0, x: 40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.7,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  },
} satisfies Record<string, Variants>;

/**
 * Counter animation for statistics.
 */
export const counterVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: () => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: 1.2,
      ease: "easeOut",
    },
  }),
} satisfies Record<string, TargetAndTransition | ((count: number) => TargetAndTransition)>;

/**
 * Line draw animation for dividers.
 */
export const lineDrawVariants = {
  hidden: { width: 0 },
  visible: {
    width: "60px",
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94],
      delay: 0.3,
    },
  },
} satisfies Variants;

/**
 * Page transition variants.
 */
export const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] } },
} satisfies Variants;

/**
 * Modal/overlay variants.
 */
export const modalVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2, ease: "easeIn" } },
} satisfies Variants;

/**
 * Backdrop variants for modals.
 */
export const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
} satisfies Variants;

/**
 * Hover lift effect for interactive cards.
 */
export const hoverLiftVariants = {
  initial: { y: 0, boxShadow: "var(--shadow-soft)" },
  hover: {
    y: -4,
    boxShadow: "var(--shadow-medium)",
    transition: {
      duration: 0.2,
      ease: "easeOut",
    },
  },
  tap: {
    y: 0,
    boxShadow: "var(--shadow-soft)",
    transition: {
      duration: 0.1,
    },
  },
} satisfies Variants;

/**
 * Navigation link underline animation.
 */
export const navLinkVariants = {
  initial: { width: 0 },
  hover: {
    width: "100%",
    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  },
} satisfies Variants;

/**
 * Button press/hover variants.
 */
export const buttonVariants = {
  initial: { scale: 1 },
  hover: {
    scale: 1.02,
    transition: { duration: 0.15, ease: "easeOut" },
  },
  tap: {
    scale: 0.98,
    transition: { duration: 0.1, ease: "easeIn" },
  },
} satisfies Variants;

/**
 * Loading spinner variants.
 */
export const spinnerVariants = {
  animate: {
    rotate: 360,
    transition: {
      duration: 1,
      repeat: Infinity,
      ease: "linear",
    },
  },
} satisfies Variants;

/**
 * Toast/notification slide in.
 */
export const toastVariants = {
  hidden: { opacity: 0, x: 100, y: 20 },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
  exit: { opacity: 0, x: 100, transition: { duration: 0.3, ease: "easeIn" } },
} satisfies Variants;

/**
 * Aether Auto Trade — Motion Variants
 *
 * Centralized animation definitions using motion (Framer Motion).
 * Respects prefers-reduced-motion via CSS (globals.css) and
 * the useReducedMotion hook for conditional logic.
 */

import { Variants } from "motion/react";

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
export const globeVariants: Variants = {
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
};

/**
 * Fade up animation for sections.
 */
export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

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
export const scaleInVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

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
export const counterVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: (count: number) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: 1.2,
      ease: "easeOut",
    },
  }),
};

/**
 * Line draw animation for dividers.
 */
export const lineDrawVariants: Variants = {
  hidden: { width: 0 },
  visible: {
    width: "60px",
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94],
      delay: 0.3,
    },
  },
};

/**
 * Page transition variants.
 */
export const pageVariants: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] } },
};

/**
 * Modal/overlay variants.
 */
export const modalVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.3,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: {
      duration: 0.2,
      ease: "easeIn",
    },
  },
};

/**
 * Backdrop variants for modals.
 */
export const backdropVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};

/**
 * Hover lift effect for interactive cards.
 */
export const hoverLiftVariants: Variants = {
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
};

/**
 * Navigation link underline animation.
 */
export const navLinkVariants: Variants = {
  initial: { width: 0 },
  hover: {
    width: "100%",
    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  },
};

/**
 * Button press/hover variants.
 */
export const buttonVariants: Variants = {
  initial: { scale: 1 },
  hover: {
    scale: 1.02,
    transition: { duration: 0.15, ease: "easeOut" },
  },
  tap: {
    scale: 0.98,
    transition: { duration: 0.1, ease: "easeIn" },
  },
};

/**
 * Loading spinner variants.
 */
export const spinnerVariants: Variants = {
  animate: {
    rotate: 360,
    transition: {
      duration: 1,
      repeat: Infinity,
      ease: "linear",
    },
  },
};

/**
 * Toast/notification slide in.
 */
export const toastVariants: Variants = {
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
  exit: {
    opacity: 0,
    x: 100,
    transition: {
      duration: 0.3,
      ease: "easeIn",
    },
  },
};
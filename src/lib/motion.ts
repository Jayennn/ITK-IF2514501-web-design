// Shared motion-v tokens: one place for the easing, springs and variants that
// every list, card and swap animation reuses.

/** Matches the `--ease-snappy` CSS token. */
export const EASE_SNAPPY: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Entrance of a section or page heading. */
export const enterTransition = { duration: 0.45, ease: EASE_SNAPPY };

/** Quick fade/scale when one icon is swapped for another. */
export const swapTransition = { duration: 0.15, ease: EASE_SNAPPY };

export const swapVariants = {
  hidden: { opacity: 0, scale: 0.75 },
  visible: { opacity: 1, scale: 1 },
};

/** Parent of a staggered list: hands each child its delay. */
export const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.045 } },
};

/** Child of a staggered list. */
export const staggerItem = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: enterTransition },
};

/** Hover elevation for cards that have no rest shadow. */
export const cardHover = {
  y: -4,
  // boxShadow: "0 20px 34px -24px rgb(2 26 29 / 0.45)",
} as const;

/** Hover elevation for cards that already carry a rest shadow. */
export const cardLift = { y: -4 } as const;

export const cardSpring = {
  type: "spring",
  stiffness: 420,
  damping: 32,
} as const;

// ---- Mobile menu (hamburger trigger + full-height overlay) ------------------

/** Precise deceleration: immediate speed, mechanical stop, no overshoot. */
export const EASE_PRECISE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/** The two hamburger bars folding into a centred X. */
export const menuMorphTransition = { duration: 0.28, ease: EASE_PRECISE };

/** Each overlay link rising into place. */
export const menuItemTransition = { duration: 0.24, ease: EASE_PRECISE };

/** The full-height overlay dropping over the page, on enter and exit alike. */
export const menuPanelTransition = { duration: 0.32, ease: EASE_PRECISE };

/**
 * The overlay is `fixed inset-0 h-dvh` and teleported to <body>, so it is out of the
 * header's layout entirely: only opacity and a short y drop are animated, which keeps
 * it off the layout path (no height/clip-path) and leaves the header's white box alone.
 */
export const menuPanelVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0 },
};

/** Parent of the overlay links: 50 ms forward on open, 40 ms reversed on close. */
export const menuListVariants = {
  hidden: { transition: { staggerChildren: 0.04, staggerDirection: -1 } },
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } },
} as const;

export const menuItemVariants = {
  hidden: { opacity: 0, y: 18, transition: menuItemTransition },
  visible: { opacity: 1, y: 0, transition: menuItemTransition },
};

/** Hover nudge for the large overlay links. */
export const menuLinkHover = { x: 6 } as const;

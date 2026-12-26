/*
 * The soft Badge's green and violet, read through the kit's tokens so a theme can
 * restyle them. react-fancy 6.33's `success` and `accent` intents would say the
 * same, but the peer range starts at 6.9, and `success` is emerald, not green.
 */

/** An unlocked achievement: the success scale, green until a theme sets it. */
export const unlockedBadge =
  "bg-[color:var(--fancy-p-success-100,var(--color-green-100))] text-[color:var(--fancy-p-success-700,var(--color-green-700))] dark:bg-[color:var(--fancy-p-success-900,var(--color-green-900))]/30 dark:text-[color:var(--fancy-p-success-300,var(--color-green-300))]";

/** A level reached: the accent scale, violet until a theme sets it. */
export const levelBadge =
  "bg-[color:var(--fancy-p-accent-100,var(--color-violet-100))] text-[color:var(--fancy-p-accent-700,var(--color-violet-700))] dark:bg-[color:var(--fancy-p-accent-900,var(--color-violet-900))]/30 dark:text-[color:var(--fancy-p-accent-300,var(--color-violet-300))]";

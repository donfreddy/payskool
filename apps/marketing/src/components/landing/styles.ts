/** Shared class lists, so every section keeps the same frame, type scale and buttons. */
export const frame = "mx-auto w-full max-w-6xl px-5 sm:px-8";

/** Vertical rhythm: bottom padding slightly larger than top, for optical balance. */
export const section = "scroll-mt-24 pt-20 pb-24 sm:pt-28 sm:pb-32";

const button =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 text-base font-semibold transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

// The brand emerald (#047857) gives 5.5:1 with white text, above AA.
export const primaryButton = `${button} bg-payskool-emerald-solid text-white hover:bg-emerald-800 focus-visible:ring-payskool-emerald`;

export const textLink =
  "inline-flex items-center gap-1.5 text-base font-semibold text-payskool-navy underline decoration-payskool-navy/25 underline-offset-4 transition-colors duration-300 hover:decoration-payskool-navy focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-payskool-emerald";

export const eyebrow = "text-sm font-semibold tracking-wide text-payskool-emerald";

export const sectionTitle =
  "display-heading mt-3 text-4xl text-balance text-payskool-navy sm:text-5xl";

export const lead = "mt-5 max-w-xl text-lg text-pretty text-payskool-navy/75";

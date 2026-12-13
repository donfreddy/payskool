/** Shared class lists, so every section keeps the same frame and buttons. */
export const frame = "mx-auto w-full max-w-6xl px-5 sm:px-8";

const button =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 text-[15px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

// The brand emerald (#047857) gives 5.5:1 with white text, above AA.
export const primaryButton = `${button} bg-payskool-emerald-solid text-white hover:bg-emerald-800 focus-visible:ring-payskool-emerald`;

export const secondaryButton = `${button} border border-payskool-navy/15 bg-white text-payskool-navy hover:border-payskool-navy/30 focus-visible:ring-payskool-navy`;

export const sectionTitle =
  "display-heading text-[2rem] leading-[1.08] text-payskool-navy sm:text-[2.6rem]";

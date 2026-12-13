import * as React from 'react'

// Geometry and colors mirror the master files in packages/ui/brand/.
// Keep both in sync: the favicons and PWA icons are rendered from those SVGs.
const P_PATH = 'M138 108H264A110 110 0 0 1 264 328H210V404H138Z'
const CHECK_PATH = 'M204 222L238 254L298 186'

const NAVY = '#0F172A'
// The mark keeps emerald-600 on purpose: brighter than the UI token (#047857) on the navy tile.
const EMERALD = '#059669'
const WHITE = '#FFFFFF'

/**
 * - `default`: navy tile, for light surfaces.
 * - `inverse`: white tile, for dark surfaces where the navy tile would disappear.
 * - `mono`: tile-less glyph in `currentColor`, check knocked out (print, thermal receipts).
 */
export type LogoVariant = 'default' | 'inverse' | 'mono'

export interface LogoMarkProps extends Omit<React.SVGProps<SVGSVGElement>, 'children'> {
  /** Rendered width and height in px. */
  size?: number
  variant?: LogoVariant
  /** Accessible name. Without it the mark is decorative and hidden from assistive tech. */
  title?: string
}

export function LogoMark({ size = 32, variant = 'default', title, ...props }: LogoMarkProps) {
  const maskId = `payskool-check-${React.useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  const a11y = title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true }

  return (
    <svg
      viewBox="0 0 512 512"
      width={size}
      height={size}
      focusable="false"
      {...a11y}
      {...props}
      style={{ display: 'block', flexShrink: 0, ...props.style }}
    >
      {variant === 'mono' ? (
        <>
          <mask id={maskId}>
            <rect width="512" height="512" fill={WHITE} />
            <path d={CHECK_PATH} {...checkStroke} stroke="#000000" />
          </mask>
          <path d={P_PATH} fill="currentColor" mask={`url(#${maskId})`} />
        </>
      ) : (
        <>
          <rect width="512" height="512" rx="116" fill={variant === 'inverse' ? WHITE : NAVY} />
          <path d={P_PATH} fill={variant === 'inverse' ? NAVY : WHITE} />
          <path d={CHECK_PATH} {...checkStroke} stroke={EMERALD} />
        </>
      )}
    </svg>
  )
}

const checkStroke = {
  fill: 'none',
  strokeWidth: 34,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const

export interface LogoProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Height of the mark in px; the wordmark scales with it. */
  size?: number
  variant?: LogoVariant
}

/**
 * Mark plus the lowercase "payskool" wordmark. Proportions use inline styles so the
 * logo renders the same in apps whose Tailwind build does not scan this package.
 */
export function Logo({ size = 28, variant = 'default', className, style, ...props }: LogoProps) {
  const color = variant === 'inverse' ? WHITE : variant === 'mono' ? 'currentColor' : NAVY

  return (
    <span
      className={className}
      style={{
        // Next.js apps expose Geist as --font-geist-sans (next/font); the parent PWA as --font-sans.
        // With neither defined the declaration is invalid and the font is inherited.
        fontFamily: 'var(--font-geist-sans, var(--font-sans))',
        display: 'inline-flex',
        alignItems: 'center',
        gap: Math.round(size * 0.3),
        color,
        ...style,
      }}
      {...props}
    >
      <LogoMark size={size} variant={variant} />
      <span
        style={{
          fontSize: Math.round(size * 0.8),
          fontWeight: 700,
          letterSpacing: '-0.035em',
          lineHeight: 1,
        }}
      >
        payskool
      </span>
    </span>
  )
}

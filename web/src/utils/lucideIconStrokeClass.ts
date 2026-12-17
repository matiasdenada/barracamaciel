/**
 * Lucide stroke Tailwind utilities — see .cursor/rules/icon-svg-guidelines.mdc
 * Kept in `utils` so atoms and shared components avoid importing page templates.
 *
 * Chrome for Android does not paint CSS `stroke-width: Npx` +
 * `vector-effect: non-scaling-stroke`. Compensate in SVG user units instead:
 * `userUnits = strokePx * 24 / renderedPx` (XS 1.25px at 12px → 2.5;
 * SM 1.25px at 16px → 1.875; MD 1.5px at 20px → 1.8).
 */

/**
 * XS: paints 1.25px at 12px (size-3), the SM width on smaller icons.
 */
export const LUCIDE_STROKE_XS_CLASS = '[&_*]:[stroke-width:2.5]'

/**
 * SM: paints 1.25px at 16px (size-4). Other sizes scale with the viewBox.
 */
export const LUCIDE_STROKE_SM_CLASS = '[&_*]:[stroke-width:1.875]'

/**
 * MD: paints 1.5px at 20px (size-5). Other sizes scale with the viewBox.
 */
export const LUCIDE_STROKE_MD_CLASS = '[&_*]:[stroke-width:1.8]'

/**
 * MD at 24px: paints 1.5px at size-6, where the MD class would paint 1.8px.
 */
export const LUCIDE_STROKE_MD_24_CLASS = '[&_*]:[stroke-width:1.5]'

/**
 * Responsive: 1.25px at size-4, 1.5px when `lg:size-6` (24px) applies
 */
export const LUCIDE_STROKE_SM_TO_MD_LG =
  '[&_*]:[stroke-width:1.875] lg:[&_*]:[stroke-width:1.5]'

/**
 * Responsive: 1.25px at size-4, 1.5px when `md:size-6` (24px) applies
 */
export const LUCIDE_STROKE_SM_TO_MD_MD =
  '[&_*]:[stroke-width:1.875] md:[&_*]:[stroke-width:1.5]'

/**
 * Illustration at 56px (size-14): paints 2px, matching the homepage
 * resource-card icons (2 * 24 / 56 ≈ 0.857).
 */
export const LUCIDE_STROKE_ILLUSTRATION_56_CLASS = '[&_*]:[stroke-width:0.857]'

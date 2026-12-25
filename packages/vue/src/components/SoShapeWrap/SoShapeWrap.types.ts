export interface SoShapeWrapProps {
  /**
   * Image the text wraps around. Its opaque area defines the outline. It must
   * be same-origin or served with CORS headers, or text wraps around its box.
   */
  src?: string
  /** Alternative text of the image. Use an empty string for a decorative image. */
  alt?: string
  /** Logical side of the visual: `start` (default) or `end`. */
  side?: 'start' | 'end'
  /** Opacity above which a pixel belongs to the outline, from 0 to 1. */
  threshold?: number | string
  /** Gap between the outline and the text, as a CSS length. */
  margin?: string
  /** Geometric outline (`circle()`, `ellipse()`, `polygon()`, `inset()`), replacing the image outline. */
  shape?: string
}

export interface SoReadableTextProps {
  /**
   * `blend` (default) adapts to whatever lies behind the text, such as images
   * or scrolling content. `contrast` picks a color contrasting with a known
   * `background`.
   */
  mode?: 'blend' | 'contrast'
  /** Background color used in `contrast` mode. Defaults to the surface token. */
  background?: string
  /** Element to render. */
  as?: string
}

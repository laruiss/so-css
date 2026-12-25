export interface SoTocItem {
  /** Id of the target section, without the `#`. */
  id: string
  /** Text of the link. */
  label: string
  /** Sub-sections, rendered as a nested list. */
  children?: SoTocItem[]
}

export interface SoTocProps {
  /** Entries of the table of contents. */
  items: SoTocItem[]
  /** Accessible name of the navigation. */
  label?: string
}

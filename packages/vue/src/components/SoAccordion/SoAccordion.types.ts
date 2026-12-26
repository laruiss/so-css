export interface SoAccordionProps {
  /** Title of the panel, always visible. The `title` slot replaces it. */
  title?: string
  /** Group name: opening a panel closes the others sharing its name. */
  name?: string
  /** Whether the panel starts open. The browser owns the state afterwards. */
  open?: boolean
}

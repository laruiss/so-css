export interface SoDialogProps {
  /** Id of the dialog, targeted by the controls that open it (`commandfor`). */
  id: string
  /** Title of the dialog, also used as its accessible name. */
  title?: string
  /**
   * How the user can dismiss the dialog:
   * - `closerequest` (default): Escape or the close button;
   * - `any`: also a click outside the dialog;
   * - `none`: only explicit controls.
   */
  closedby?: 'any' | 'closerequest' | 'none'
  /** Accessible name of the close button. */
  closeLabel?: string
}

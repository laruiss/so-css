export interface SoTextareaProps {
  /** Visible label of the field. The `label` slot replaces its content. */
  label: string
  /** Id of the native field. Generated when omitted. */
  id?: string
  /** Help text, always visible. */
  hint?: string
  /** Message shown once the user has left the field with a value breaking its native constraints. */
  error?: string
  /** Minimum visible lines. Defaults to 3. */
  minLines?: number
  /** Lines after which the field scrolls. Defaults to 12. */
  maxLines?: number
}

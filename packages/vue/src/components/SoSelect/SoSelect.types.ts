export interface SoSelectOption {
  /** Value submitted with the form, and bound by `v-model`. */
  value: string
  /** Visible text. */
  label: string
  /** Shows the option without letting users choose it. */
  disabled?: boolean
}

export interface SoSelectGroup {
  /** Visible name of the group. */
  label: string
  /** Options of the group. Groups cannot be nested. */
  options: SoSelectOption[]
  /** Disables every option of the group. */
  disabled?: boolean
}

export interface SoSelectProps {
  /** Visible label of the field. The `label` slot replaces its content. */
  label: string
  /** Options and groups of options, in order. */
  options: (SoSelectOption | SoSelectGroup)[]
  /** Text shown while nothing is chosen. Its value is an empty string. */
  placeholder?: string
  /** Id of the native field. Generated when omitted. */
  id?: string
  /** Help text, always visible. */
  hint?: string
  /** Message shown once the user has left the field with a choice breaking its native constraints. */
  error?: string
}

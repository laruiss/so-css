export interface SoTooltipProps {
  /** Id of the tooltip, targeted by its control (`interestfor` and `aria-describedby`). */
  id: string
  /** Preferred side of the control. The opposite side is used when it lacks space. */
  placement?: 'top' | 'bottom' | 'start' | 'end'
}

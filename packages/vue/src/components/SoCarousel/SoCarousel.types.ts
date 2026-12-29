export interface SoCarouselProps {
  /** Accessible name of the carousel. */
  label: string
  /** Accessible name of the previous button. */
  previousLabel?: string
  /** Accessible name of the next button. */
  nextLabel?: string
  /** Stops slides in the middle of the carousel instead of its start. */
  centered?: boolean
}

export interface SoCarouselSlideProps {
  /** Short name of the slide, used by its navigation dot. */
  label: string
}

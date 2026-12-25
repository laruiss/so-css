/** Helpers shared by browser tests. */

const injected: HTMLElement[] = []

/** Adds a stylesheet to the document. It is removed by `cleanup()`. */
export function injectCss(css: string): HTMLStyleElement {
  const style = document.createElement('style')
  style.textContent = css
  document.head.append(style)
  injected.push(style)
  return style
}

/** Adds markup to the document body. It is removed by `cleanup()`. */
export function mount(html: string): HTMLElement {
  const host = document.createElement('div')
  host.innerHTML = html
  document.body.append(host)
  injected.push(host)
  return host
}

export function cleanup(): void {
  injected.splice(0).forEach(element => element.remove())
  document.documentElement.removeAttribute('style')
}

/** Returns a computed property of the first element matching `selector`. */
export function computed(selector: string, property: string): string {
  const element = document.querySelector(selector)
  if (!element) {
    throw new Error(`No element matches ${selector}`)
  }
  return getComputedStyle(element).getPropertyValue(property)
}

/** Relative luminance (0 to 1) of a color as resolved by the browser. */
export function luminance(color: string): number {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  const context = canvas.getContext('2d', { willReadFrequently: true })!
  context.fillStyle = color
  context.fillRect(0, 0, 1, 1)
  const [r, g, b] = Array.from(context.getImageData(0, 0, 1, 1).data.slice(0, 3), (channel) => {
    const c = channel / 255
    return c <= 0.04045
      ? c / 12.92
      : ((c + 0.055) / 1.055) ** 2.4
  }) as [number, number, number]
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/**
 * Screenshots `element` and returns the rendered color at a point given as
 * fractions of its box (0.5, 0.5 is the center). Needed for effects such as
 * blend modes, which computed styles do not reflect.
 */
export async function renderedColor(element: Element, x = 0.5, y = 0.5): Promise<[number, number, number]> {
  const { page } = await import('vitest/browser')
  // Depending on options, the screenshot resolves to the base64 string or to { path, base64 }.
  const result = await page.screenshot({ element, base64: true, save: false }) as unknown as string | { base64: string }
  const base64 = typeof result === 'string'
    ? result
    : result.base64
  const image = new Image()
  image.src = `data:image/png;base64,${base64}`
  await image.decode()
  const canvas = document.createElement('canvas')
  canvas.width = image.naturalWidth
  canvas.height = image.naturalHeight
  const context = canvas.getContext('2d', { willReadFrequently: true })!
  context.drawImage(image, 0, 0)
  const data = context.getImageData(Math.floor(image.naturalWidth * x), Math.floor(image.naturalHeight * y), 1, 1).data
  return [data[0]!, data[1]!, data[2]!]
}

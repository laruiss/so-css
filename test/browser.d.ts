/// <reference types="vite/client" />
import 'vitest/browser'

declare module 'vitest/browser' {
  interface BrowserCommands {
    emulateColorScheme: (colorScheme: 'light' | 'dark' | 'no-preference') => Promise<void>
    emulateReducedMotion: (reducedMotion: 'reduce' | 'no-preference') => Promise<void>
    accessibleProperties: (selector: string) => Promise<{ role?: string, name?: string, description?: string, properties: Record<string, unknown> }>
    mouseClickAt: (x: number, y: number) => Promise<void>
    mouseWheel: (deltaY: number) => Promise<void>
    serveCrossOrigin: (url: string, file: string, contentType: string) => Promise<void>
    isVisibleWithoutJs: (html: string, selector: string) => Promise<boolean>
  }
}

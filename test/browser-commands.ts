import type { BrowserCommand } from 'vitest/node'

/** Emulates the operating system color scheme preference in the tested page. */
export const emulateColorScheme: BrowserCommand<['light' | 'dark' | 'no-preference']> = async (ctx, colorScheme) => {
  if (ctx.provider.name !== 'playwright') {
    throw new Error('emulateColorScheme requires the playwright provider')
  }
  await ctx.page.emulateMedia({ colorScheme })
}

/**
 * Renders `html` in a fresh page with JavaScript disabled and reports whether
 * the element matching `selector` is visible there.
 */
export const isVisibleWithoutJs: BrowserCommand<[html: string, selector: string]> = async (ctx, html, selector) => {
  if (ctx.provider.name !== 'playwright') {
    throw new Error('isVisibleWithoutJs requires the playwright provider')
  }
  const context = await ctx.context.browser()!.newContext({ javaScriptEnabled: false })
  try {
    const page = await context.newPage()
    await page.setContent(html)
    return await page.locator(selector).isVisible()
  }
  finally {
    await context.close()
  }
}

/** Emulates the reduced motion preference in the tested page. */
export const emulateReducedMotion: BrowserCommand<['reduce' | 'no-preference']> = async (ctx, reducedMotion) => {
  if (ctx.provider.name !== 'playwright') {
    throw new Error('emulateReducedMotion requires the playwright provider')
  }
  await ctx.page.emulateMedia({ reducedMotion })
}

/**
 * Accessibility properties Chromium exposes for the element matching
 * `selector` in the tested frame, read through the DevTools protocol.
 */
export const accessibleProperties: BrowserCommand<[selector: string]> = async (ctx, selector) => {
  if (ctx.provider.name !== 'playwright') {
    throw new Error('accessibleProperties requires Chromium with the playwright provider')
  }
  const frame = await ctx.frame()
  const element = await frame.$(selector)
  if (!element) {
    throw new Error(`No element matches ${selector}`)
  }
  const session = await ctx.page.context().newCDPSession(ctx.page)
  try {
    // Resolve the element in the protocol's DOM through a temporary marker attribute.
    await element.evaluate(node => node.setAttribute('data-ax-probe', ''))
    const { root } = await session.send('DOM.getDocument', { depth: -1, pierce: true })
    const { nodeIds } = await session.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: '[data-ax-probe]' }).catch(() => ({ nodeIds: [] as number[] }))
    let backendNodeId: number | undefined
    if (nodeIds.length) {
      backendNodeId = (await session.send('DOM.describeNode', { nodeId: nodeIds[0] })).node.backendNodeId
    }
    else {
      // The element lives in an iframe: search the pierced tree for the marker.
      const stack = [root]
      while (stack.length && !backendNodeId) {
        const node = stack.pop()!
        if (node.attributes?.includes('data-ax-probe')) {
          backendNodeId = node.backendNodeId
        }
        stack.push(...(node.children ?? []), ...(node.contentDocument
          ? [node.contentDocument]
          : []), ...(node.shadowRoots ?? []))
      }
    }
    await element.evaluate(node => node.removeAttribute('data-ax-probe'))
    if (!backendNodeId) {
      throw new Error(`Could not resolve ${selector} through the DevTools protocol`)
    }
    const { nodes } = await session.send('Accessibility.getPartialAXTree', { backendNodeId, fetchRelatives: false })
    const node = nodes[0]!
    return {
      role: node.role?.value,
      name: node.name?.value,
      description: node.description?.value,
      properties: Object.fromEntries((node.properties ?? []).map(p => [p.name, p.value.value])),
    }
  }
  finally {
    await session.detach()
  }
}

/** Clicks at a point given in the tested frame's coordinates, wherever the element under it is. */
export const mouseClickAt: BrowserCommand<[x: number, y: number]> = async (ctx, x, y) => {
  if (ctx.provider.name !== 'playwright') {
    throw new Error('mouseClickAt requires the playwright provider')
  }
  const frame = await ctx.frame()
  const box = await (await frame.frameElement()).boundingBox()
  await ctx.page.mouse.click((box?.x ?? 0) + x, (box?.y ?? 0) + y)
}

/** Scrolls with the mouse wheel over the top left corner of the tested frame. */
export const mouseWheel: BrowserCommand<[deltaY: number]> = async (ctx, deltaY) => {
  if (ctx.provider.name !== 'playwright') {
    throw new Error('mouseWheel requires the playwright provider')
  }
  const frame = await ctx.frame()
  const box = await (await frame.frameElement()).boundingBox()
  await ctx.page.mouse.move((box?.x ?? 0) + 20, (box?.y ?? 0) + 150)
  await ctx.page.mouse.wheel(0, deltaY)
}

/**
 * Serves `file` at `url`, from another origin and without CORS headers, so
 * tests can check behaviors that depend on cross-origin restrictions.
 */
export const serveCrossOrigin: BrowserCommand<[url: string, file: string, contentType: string]> = async (ctx, url, file, contentType) => {
  if (ctx.provider.name !== 'playwright') {
    throw new Error('serveCrossOrigin requires the playwright provider')
  }
  const { readFile } = await import('node:fs/promises')
  const { resolve } = await import('node:path')
  const body = await readFile(resolve(ctx.project.config.root, file))
  // Playwright adds permissive CORS headers to fulfilled responses unless told
  // otherwise: allow another origin only, so the page's CORS check fails.
  await ctx.page.route(url, route => route.fulfill({
    status: 200,
    contentType,
    body,
    headers: { 'access-control-allow-origin': 'https://another-site.invalid' },
  }))
}

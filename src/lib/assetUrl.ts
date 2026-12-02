/**
 * Builds a URL for a file in the public folder. Vite sets BASE_URL from `base` in
 * vite.config.ts (for example '/FurnitureWeb/' on GitHub Pages), so paths work at any base.
 */
export function assetUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
}

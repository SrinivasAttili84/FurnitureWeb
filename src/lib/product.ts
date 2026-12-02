const NEW_ARRIVAL_WINDOW_DAYS = 60
const DAY_MS = 24 * 60 * 60 * 1000

/** A product is "New" for 60 days after its creation date. */
export function isNewArrival(createdAt: string, now: number = Date.now()): boolean {
  const created = new Date(createdAt).getTime()
  return Number.isFinite(created) && now - created <= NEW_ARRIVAL_WINDOW_DAYS * DAY_MS
}

/** Whole-percent saving between list and sale price. Zero when there is no saving. */
export function savingPercent(listPriceMinor: number, salePriceMinor: number): number {
  if (listPriceMinor <= 0 || salePriceMinor >= listPriceMinor) return 0
  return Math.round((1 - salePriceMinor / listPriceMinor) * 100)
}

import { appConfig } from '@/config/app.config'
import type { MinorUnits } from '@/types/domain'

const currencyFormatter = new Intl.NumberFormat(appConfig.locale, {
  style: 'currency',
  currency: appConfig.currency,
  maximumFractionDigits: 0,
})

const dateFormatter = new Intl.DateTimeFormat(appConfig.locale, {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

/** Formats paise (minor units) as an INR string, e.g. 3990000 -> "₹39,900". */
export function formatPrice(amountMinor: MinorUnits): string {
  return currencyFormatter.format(amountMinor / 100)
}

export function formatDate(isoDate: string): string {
  return dateFormatter.format(new Date(isoDate))
}

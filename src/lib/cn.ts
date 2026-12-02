type ClassValue = string | false | null | undefined

/** Joins class names, skipping falsy values. Used with CSS modules. */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(' ')
}

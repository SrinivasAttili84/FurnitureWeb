import { cn } from '@/lib/cn'
import type { ProductOption } from '@/types/domain'
import styles from './OptionGroup.module.css'

interface OptionGroupProps {
  label: string
  options: ProductOption[]
  selectedId: string
  onSelect: (id: string) => void
  variant?: 'swatch' | 'chip'
}

/** Accessible toggle group for colour swatches and size chips. */
export function OptionGroup({ label, options, selectedId, onSelect, variant = 'chip' }: OptionGroupProps) {
  const selected = options.find((option) => option.id === selectedId)

  return (
    <div className={styles.group} role="group" aria-label={label}>
      <p className={styles.label}>
        {label}: <span className={styles.value}>{selected?.label}</span>
      </p>
      <div className={styles.options}>
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={option.id === selectedId}
            aria-label={option.label}
            title={option.label}
            className={cn(
              styles.option,
              variant === 'swatch' ? styles.swatch : styles.chip,
              option.id === selectedId && styles.selected,
            )}
            style={variant === 'swatch' ? { background: option.swatch } : undefined}
            onClick={() => onSelect(option.id)}
          >
            {variant === 'chip' && option.label}
          </button>
        ))}
      </div>
    </div>
  )
}

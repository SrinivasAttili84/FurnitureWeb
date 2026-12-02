import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'
import styles from './Card.module.css'

export type CardTone = 'default' | 'muted' | 'outlined' | 'inverse'
export type CardPadding = 'none' | 'sm' | 'md' | 'lg'

export interface CardProps extends HTMLAttributes<HTMLElement> {
  as?: 'div' | 'section' | 'article' | 'aside'
  tone?: CardTone
  padding?: CardPadding
  interactive?: boolean
  children: ReactNode
}

/**
 * Surface container. `default` is white with a warm border, `muted` sits on ivory,
 * `outlined` has no fill, `inverse` is forest. `interactive` adds a hover lift for links.
 */
export function Card({
  as: Component = 'div',
  tone = 'default',
  padding = 'md',
  interactive = false,
  className,
  children,
  ...rest
}: CardProps) {
  return (
    <Component
      className={cn(
        styles.card,
        styles[tone],
        styles[`pad-${padding}`],
        interactive && styles.interactive,
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  )
}

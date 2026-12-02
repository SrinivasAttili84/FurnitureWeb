import type { RefObject } from 'react'
import type { Product } from '@/types/domain'
import { strings } from '@/constants/strings/en'
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/ui/icons'
import { ProductCard } from './ProductCard'
import styles from './ProductRail.module.css'

export type RailTrackRef = RefObject<HTMLUListElement | null>

function scrollTrack(track: HTMLUListElement | null, direction: 1 | -1) {
  if (!track) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: reduce ? 'auto' : 'smooth' })
}

/**
 * Previous and next buttons for a rail. Render them in the section header, beside the
 * view-all link, so the rail adds no extra row of height below the cards.
 */
export function RailControls({ trackRef }: { trackRef: RailTrackRef }) {
  return (
    <div className={styles.controls}>
      <button
        type="button"
        className={styles.control}
        onClick={() => scrollTrack(trackRef.current, -1)}
        aria-label={strings.sections.scrollPrevious}
      >
        <ChevronLeftIcon />
      </button>
      <button
        type="button"
        className={styles.control}
        onClick={() => scrollTrack(trackRef.current, 1)}
        aria-label={strings.sections.scrollNext}
      >
        <ChevronRightIcon />
      </button>
    </div>
  )
}

/**
 * Horizontal row of product cards. Scrolls natively with touch and trackpad; pair with
 * RailControls, which steps the track by most of a visible width.
 */
export function ProductRail({ products, label, trackRef }: { products: Product[]; label: string; trackRef: RailTrackRef }) {
  return (
    <ul ref={trackRef} className={styles.track} role="list" aria-label={label}>
      {products.map((product) => (
        <li key={product.id} className={styles.item}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  )
}

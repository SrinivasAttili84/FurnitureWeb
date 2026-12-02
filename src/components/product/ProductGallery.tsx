import { useState, type KeyboardEvent, type PointerEvent } from 'react'
import { strings } from '@/constants/strings/en'
import { cn } from '@/lib/cn'
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/ui/icons'
import styles from './ProductGallery.module.css'

interface ProductGalleryProps {
  images: string[]
  alt: string
}

/**
 * Product image gallery. Previous and next controls, arrow-key navigation, a thumbnail strip, and a
 * zoom mode that follows the pointer. Zoom is a button, so it works without a mouse. Escape exits zoom.
 */
export function ProductGallery({ images, alt }: ProductGalleryProps) {
  const [index, setIndex] = useState(0)
  const [zoomed, setZoomed] = useState(false)
  const [origin, setOrigin] = useState({ x: 50, y: 50 })
  const count = images.length
  const current = images[index] ?? images[0]

  const go = (next: number) => setIndex((next + count) % count)

  function handleKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'ArrowRight') go(index + 1)
    if (event.key === 'ArrowLeft') go(index - 1)
    if (event.key === 'Escape') setZoomed(false)
  }

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    setOrigin({
      x: Math.min(100, Math.max(0, ((event.clientX - rect.left) / rect.width) * 100)),
      y: Math.min(100, Math.max(0, ((event.clientY - rect.top) / rect.height) * 100)),
    })
  }

  return (
    <div className={styles.gallery}>
      <div
        className={styles.stage}
        tabIndex={0}
        onKeyDown={handleKey}
        onPointerMove={zoomed ? handleMove : undefined}
        aria-label={`${alt} gallery`}
        role="group"
      >
        {zoomed ? (
          <div
            role="img"
            aria-label={`${alt}, view ${index + 1} of ${count}, zoomed`}
            className={styles.zoomed}
            style={{ backgroundImage: `url("${current}")`, backgroundPosition: `${origin.x}% ${origin.y}%` }}
          />
        ) : (
          <img src={current} alt={`${alt}, view ${index + 1} of ${count}`} className={styles.main} width={960} height={720} />
        )}

        <button
          type="button"
          className={cn(styles.zoomToggle, zoomed && styles.zoomToggleOn)}
          aria-pressed={zoomed}
          onClick={() => setZoomed((value) => !value)}
        >
          {zoomed ? strings.shop.detail.zoomOff : strings.shop.detail.zoom}
        </button>

        {count > 1 && !zoomed && (
          <>
            <button type="button" className={cn(styles.arrow, styles.prev)} onClick={() => go(index - 1)} aria-label="Previous image">
              <ChevronLeftIcon />
            </button>
            <button type="button" className={cn(styles.arrow, styles.next)} onClick={() => go(index + 1)} aria-label="Next image">
              <ChevronRightIcon />
            </button>
            <span className={styles.counter} aria-hidden="true">
              {index + 1} / {count}
            </span>
          </>
        )}
      </div>

      {count > 1 && (
        <ul className={styles.thumbs} role="list">
          {images.map((src, thumbIndex) => (
            <li key={src}>
              <button
                type="button"
                className={cn(styles.thumb, thumbIndex === index && styles.active)}
                aria-label={`Show image ${thumbIndex + 1}`}
                aria-current={thumbIndex === index}
                onClick={() => setIndex(thumbIndex)}
              >
                <img src={src} alt="" width={120} height={90} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

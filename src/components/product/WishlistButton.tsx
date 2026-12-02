import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { selectIsWishlisted } from '@/features/wishlist/selectors'
import { toggleItem } from '@/features/wishlist/wishlistSlice'
import { strings } from '@/constants/strings/en'
import { cn } from '@/lib/cn'
import { HeartIcon } from '@/components/ui/icons'
import type { ProductSummary } from '@/types/domain'
import styles from './WishlistButton.module.css'

export function WishlistButton({ product, className }: { product: ProductSummary; className?: string }) {
  const dispatch = useAppDispatch()
  const isWishlisted = useAppSelector(selectIsWishlisted(product.id))
  const label = `${isWishlisted ? strings.product.wishlistRemove : strings.product.wishlistAdd}: ${product.name}`

  return (
    <button
      type="button"
      className={cn(styles.button, isWishlisted && styles.active, className)}
      aria-pressed={isWishlisted}
      aria-label={label}
      title={label}
      onClick={() => dispatch(toggleItem(product))}
    >
      <HeartIcon width={18} height={18} fill={isWishlisted ? 'currentColor' : 'none'} />
    </button>
  )
}

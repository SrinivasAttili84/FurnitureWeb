import { Link } from 'react-router'
import { useAppDispatch } from '@/app/hooks'
import { removeItem, updateQuantity, type CartLine } from '../cartSlice'
import { ROUTES } from '@/constants/routes'
import { strings } from '@/constants/strings/en'
import { formatPrice } from '@/lib/format'
import { appConfig } from '@/config/app.config'
import styles from './CartLineItem.module.css'

export function CartLineItem({ line }: { line: CartLine }) {
  const dispatch = useAppDispatch()
  const variant = [line.colourLabel, line.sizeLabel].filter(Boolean).join(' · ')

  return (
    <li className={styles.item}>
      <Link to={ROUTES.product(line.slug)} className={styles.image}>
        <img src={line.image} alt="" width={120} height={90} />
      </Link>
      <div className={styles.details}>
        <Link to={ROUTES.product(line.slug)} className={styles.name}>
          {line.name}
        </Link>
        {variant && <p className={styles.variant}>{variant}</p>}
        <div className={styles.controls}>
          <label className="visually-hidden" htmlFor={`qty-${line.key}`}>
            {strings.product.quantity}
          </label>
          <select
            id={`qty-${line.key}`}
            className={styles.select}
            value={line.quantity}
            onChange={(event) => dispatch(updateQuantity({ key: line.key, quantity: Number(event.target.value) }))}
          >
            {Array.from({ length: appConfig.cartMaxQuantity }, (_, index) => index + 1).map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
          <button type="button" className={styles.remove} onClick={() => dispatch(removeItem(line.key))}>
            {strings.cart.remove}
          </button>
        </div>
      </div>
      <p className={styles.price}>{formatPrice(line.unitPriceMinor * line.quantity)}</p>
    </li>
  )
}

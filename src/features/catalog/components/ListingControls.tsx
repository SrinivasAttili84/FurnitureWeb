import { useId, useState } from 'react'
import { SORT_OPTIONS, COLOUR_FAMILIES, MATERIAL_FAMILIES, ROOM_CATEGORIES, VIEW_MODES, type ColourFamily, type MaterialFamily, type RoomCategory, type SortOption, type ViewMode } from '@/constants/enums'
import { PRICE_RANGES } from '@/constants/catalog'
import { NAVIGATION } from '@/constants/navigation'
import { strings } from '@/constants/strings/en'
import { cn } from '@/lib/cn'
import { Select } from '@/components/ui/Select'
import { countActiveFilters, toggleValue, type ListingState } from '../listingParams'
import styles from './ListingControls.module.css'

const COLOUR_SWATCH: Record<ColourFamily, string> = {
  neutral: '#d8c7ae',
  warm: '#b0703a',
  green: '#6b6b3a',
  deep: '#4a2c22',
}

interface ListingControlsProps {
  total: number
  state: ListingState
  /** Room is a filter only on Shop all. Room and collection pages already fix the room. */
  showRoomFilter: boolean
  /** Writes changes to the URL. A null value removes the parameter. */
  onUpdate: (changes: Record<string, string | null>) => void
  onClear: () => void
}

/** Result count, sort, grid or list view, and a filter panel. Every control is reflected in the URL. */
export function ListingControls({ total, state, showRoomFilter, onUpdate, onClear }: ListingControlsProps) {
  const [panelOpen, setPanelOpen] = useState(true)
  const panelId = useId()
  const activeCount = countActiveFilters(state)

  return (
    <section className={styles.bar} aria-label={strings.shop.filters.title}>
      <div className={styles.topRow}>
        <div className={styles.left}>
          <span className={styles.count} aria-live="polite">
            {strings.listing.productsFound(total)}
          </span>
          <button
            type="button"
            className={styles.toggle}
            aria-expanded={panelOpen}
            aria-controls={panelId}
            onClick={() => setPanelOpen((open) => !open)}
          >
            {panelOpen ? strings.shop.filters.hide : strings.shop.filters.toggle(activeCount)}
          </button>
        </div>

        <div className={styles.right}>
          <div className={styles.sort}>
            <Select
              label={strings.listing.sortLabel}
              value={state.sort}
              onChange={(event) => onUpdate({ sort: event.target.value === 'featured' ? null : event.target.value })}
            >
              {SORT_OPTIONS.map((option: SortOption) => (
                <option key={option} value={option}>
                  {strings.shop.sort[option]}
                </option>
              ))}
            </Select>
          </div>
          <ViewToggle view={state.view} page={state.page} onUpdate={onUpdate} />
        </div>
      </div>

      {panelOpen && (
        <div id={panelId} className={styles.panel}>
          <fieldset className={styles.group}>
            <legend>{strings.shop.filters.price}</legend>
            <label className={styles.option}>
              <input type="radio" name="price" checked={!state.priceId} onChange={() => onUpdate({ price: null })} />
              {strings.shop.filters.anyPrice}
            </label>
            {PRICE_RANGES.map((range) => (
              <label key={range.id} className={styles.option}>
                <input
                  type="radio"
                  name="price"
                  checked={state.priceId === range.id}
                  onChange={() => onUpdate({ price: range.id })}
                />
                {range.label}
              </label>
            ))}
          </fieldset>

          <fieldset className={styles.group}>
            <legend>{strings.shop.filters.material}</legend>
            {MATERIAL_FAMILIES.map((material: MaterialFamily) => (
              <label key={material} className={styles.option}>
                <input
                  type="checkbox"
                  checked={state.materials.includes(material)}
                  onChange={() => onUpdate({ material: joinOrNull(toggleValue(state.materials, material)) })}
                />
                {strings.shop.materials[material]}
              </label>
            ))}
          </fieldset>

          <fieldset className={styles.group}>
            <legend>{strings.shop.filters.colour}</legend>
            {COLOUR_FAMILIES.map((family: ColourFamily) => (
              <label key={family} className={styles.option}>
                <input
                  type="checkbox"
                  checked={state.colourFamilies.includes(family)}
                  onChange={() => onUpdate({ colour: joinOrNull(toggleValue(state.colourFamilies, family)) })}
                />
                <span className={styles.swatch} style={{ backgroundColor: COLOUR_SWATCH[family] }} aria-hidden="true" />
                {strings.shop.colours[family]}
              </label>
            ))}
          </fieldset>

          {showRoomFilter && (
            <fieldset className={styles.group}>
              <legend>{strings.shop.filters.room}</legend>
              <label className={styles.option}>
                <input type="radio" name="room" checked={!state.room} onChange={() => onUpdate({ room: null })} />
                {strings.shop.filters.anyRoom}
              </label>
              {ROOM_CATEGORIES.map((room: RoomCategory) => (
                <label key={room} className={styles.option}>
                  <input type="radio" name="room" checked={state.room === room} onChange={() => onUpdate({ room })} />
                  {NAVIGATION[room].label}
                </label>
              ))}
            </fieldset>
          )}

          <fieldset className={styles.group}>
            <legend>{strings.shop.filters.availability}</legend>
            <label className={styles.option}>
              <input
                type="checkbox"
                checked={state.inStockOnly}
                onChange={(event) => onUpdate({ stock: event.target.checked ? '1' : null })}
              />
              {strings.listing.inStockOnly}
            </label>
          </fieldset>

          {activeCount > 0 && (
            <button type="button" className={styles.clear} onClick={onClear}>
              {strings.shop.filters.clearAll}
            </button>
          )}
        </div>
      )}
    </section>
  )
}

function ViewToggle({ view, page, onUpdate }: { view: ViewMode; page: number; onUpdate: (changes: Record<string, string | null>) => void }) {
  return (
    <div className={styles.viewToggle} role="group" aria-label={strings.shop.view.label}>
      {VIEW_MODES.map((mode) => (
        <button
          key={mode}
          type="button"
          aria-pressed={view === mode}
          aria-label={strings.shop.view[mode]}
          className={cn(styles.viewButton, view === mode && styles.viewActive)}
          // Changing view keeps the current page, so the user stays where they were.
          onClick={() => onUpdate({ view: mode === 'grid' ? null : mode, page: String(page) })}
        >
          {mode === 'grid' ? '▦' : '☰'}
        </button>
      ))}
    </div>
  )
}

const joinOrNull = (values: readonly string[]) => (values.length ? values.join(',') : null)

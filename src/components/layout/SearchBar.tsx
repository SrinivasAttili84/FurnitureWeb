import { useState, type FormEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { ROUTES } from '@/constants/routes'
import { strings } from '@/constants/strings/en'
import { SearchIcon } from '@/components/ui/icons'
import styles from './SearchBar.module.css'

export function SearchBar() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [value, setValue] = useState(params.get('q') ?? '')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const query = value.trim()
    if (!query) return
    navigate(`${ROUTES.search}?q=${encodeURIComponent(query)}`)
  }

  return (
    <form role="search" className={styles.form} onSubmit={handleSubmit}>
      <label htmlFor="site-search" className="visually-hidden">
        {strings.header.searchLabel}
      </label>
      <SearchIcon className={styles.icon} />
      <input
        id="site-search"
        type="search"
        className={styles.input}
        placeholder={strings.header.searchLabel}
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
    </form>
  )
}

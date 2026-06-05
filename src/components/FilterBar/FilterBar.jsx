import { Search } from 'lucide-react'
import { genres, types } from '../../data/titles'
import styles from './FilterBar.module.css'

function FilterBar({ filters, onChange }) {
  return (
    <section className={styles.filters} aria-label="Filtros do catalogo">
      <label className={styles.search}>
        <Search size={18} />
        <input
          type="search"
          value={filters.search}
          onChange={(event) => onChange({ search: event.target.value })}
          placeholder="Buscar por titulo ou sinopse"
        />
      </label>

      <div className={styles.group}>
        <span>Tipo</span>
        <div className={styles.buttons}>
          {types.map((type) => (
            <button
              key={type}
              type="button"
              className={filters.type === type ? styles.selected : ''}
              onClick={() => onChange({ type })}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.group}>
        <span>Genero</span>
        <select
          value={filters.genre}
          onChange={(event) => onChange({ genre: event.target.value })}
        >
          {genres.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </div>
    </section>
  )
}

export default FilterBar

import { useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import FilterBar from '../../components/FilterBar/FilterBar.jsx'
import MovieGrid from '../../components/MovieGrid/MovieGrid.jsx'
import RatingBadge from '../../components/RatingBadge/RatingBadge.jsx'
import SectionTitle from '../../components/SectionTitle/SectionTitle.jsx'
import { titles } from '../../data/titles'
import { filterTitles } from '../../utils/catalog'
import styles from './Catalog.module.css'

function Catalog({ favoriteIds, onToggleFavorite }) {
  const location = useLocation()
  const [filters, setFilters] = useState({
    search: '',
    type: 'Todos',
    genre: 'Todos',
  })

  const highlighted = titles.find(
    ({ id }) => id === location.state?.highlightId,
  )

  const filteredTitles = useMemo(() => filterTitles(filters), [filters])

  const updateFilters = (changes) => {
    setFilters((currentFilters) => ({ ...currentFilters, ...changes }))
  }

  return (
    <div className={styles.page}>
      <SectionTitle
        title="Catalogo"
        description="Filtre os dados mockados por tipo, genero ou termo de busca. Os cards sao renderizados dinamicamente a partir do arquivo local de dados."
      />

      {highlighted && (
        <article className={styles.highlight}>
          <img src={highlighted.image} alt={`Poster de ${highlighted.title}`} />
          <div>
            <span>{highlighted.type} selecionado pelo useNavigate</span>
            <h2>{highlighted.title}</h2>
            <RatingBadge rating={highlighted.rating} />
            <p>{highlighted.synopsis}</p>
          </div>
        </article>
      )}

      <FilterBar filters={filters} onChange={updateFilters} />

      <p className={styles.count}>
        {filteredTitles.length === 1
          ? '1 titulo encontrado'
          : `${filteredTitles.length} titulos encontrados`}
      </p>

      <MovieGrid
        items={filteredTitles}
        favoriteIds={favoriteIds}
        onToggleFavorite={onToggleFavorite}
      />
    </div>
  )
}

export default Catalog

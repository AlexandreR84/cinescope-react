import MovieCard from '../MovieCard/MovieCard.jsx'
import styles from './MovieGrid.module.css'

function MovieGrid({ items, favoriteIds, onToggleFavorite, compact = false }) {
  if (items.length === 0) {
    return (
      <div className={styles.empty}>
        <h3>Nenhum titulo encontrado</h3>
        <p>Ajuste os filtros ou pesquise por outro nome.</p>
      </div>
    )
  }

  return (
    <div className={`${styles.grid} ${compact ? styles.compact : ''}`}>
      {items.map((item) => (
        <MovieCard
          key={item.id}
          item={item}
          isFavorite={favoriteIds.includes(item.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  )
}

export default MovieGrid

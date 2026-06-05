import { Heart, Info } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import RatingBadge from '../RatingBadge/RatingBadge.jsx'
import styles from './MovieCard.module.css'

function MovieCard({ item, isFavorite, onToggleFavorite }) {
  const navigate = useNavigate()

  return (
    <article className={styles.card}>
      <button
        type="button"
        className={styles.posterButton}
        onClick={() => navigate('/catalogo', { state: { highlightId: item.id } })}
        aria-label={`Ver ${item.title} no catalogo`}
      >
        <img src={item.image} alt={`Poster de ${item.title}`} />
        <span className={styles.type}>{item.type}</span>
      </button>

      <div className={styles.content}>
        <div>
          <h3>{item.title}</h3>
          <p>
            {item.genre} • {item.year}
          </p>
        </div>
        <RatingBadge rating={item.rating} />
      </div>

      <p className={styles.synopsis}>{item.synopsis}</p>

      <div className={styles.actions}>
        <button
          type="button"
          className={`${styles.iconButton} ${isFavorite ? styles.favorited : ''}`}
          onClick={() => onToggleFavorite(item.id)}
          aria-label={
            isFavorite
              ? `Remover ${item.title} dos favoritos`
              : `Adicionar ${item.title} aos favoritos`
          }
        >
          <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>
        <button
          type="button"
          className={styles.detailsButton}
          onClick={() => navigate('/catalogo', { state: { highlightId: item.id } })}
        >
          <Info size={17} />
          Detalhes
        </button>
      </div>
    </article>
  )
}

export default MovieCard

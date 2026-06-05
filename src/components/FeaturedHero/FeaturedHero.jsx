import { ArrowRight, Heart, Play } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import RatingBadge from '../RatingBadge/RatingBadge.jsx'
import styles from './FeaturedHero.module.css'

function FeaturedHero({ item, isFavorite, onToggleFavorite }) {
  const navigate = useNavigate()

  return (
    <section
      className={styles.hero}
      style={{ '--hero-image': `url(${item.backdrop})` }}
    >
      <div className={styles.copy}>
        <p className={styles.label}>Catalogo de cinema e series</p>
        <h1>Escolha sua proxima sessao sem sair da pagina.</h1>
        <p className={styles.description}>
          Explore filmes e series por genero, avalie sinopses, salve favoritos e
          use a roleta criativa para descobrir uma recomendacao.
        </p>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.primary}
            onClick={() => navigate('/catalogo')}
          >
            <Play size={18} fill="currentColor" />
            Ver catalogo
          </button>
          <button
            type="button"
            className={styles.secondary}
            onClick={() => navigate('/favoritos')}
          >
            Favoritos
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      <article className={styles.featured}>
        <img src={item.image} alt={`Poster de ${item.title}`} />
        <div className={styles.featuredText}>
          <RatingBadge rating={item.rating} />
          <h2>{item.title}</h2>
          <p>{item.synopsis}</p>
          <button type="button" onClick={() => onToggleFavorite(item.id)}>
            <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
            {isFavorite ? 'Salvo nos favoritos' : 'Salvar destaque'}
          </button>
        </div>
      </article>
    </section>
  )
}

export default FeaturedHero

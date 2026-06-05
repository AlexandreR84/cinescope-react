import { useNavigate } from 'react-router-dom'
import MovieGrid from '../../components/MovieGrid/MovieGrid.jsx'
import SectionTitle from '../../components/SectionTitle/SectionTitle.jsx'
import { getFavoriteTitles } from '../../utils/catalog'
import styles from './Favorites.module.css'

function Favorites({ favoriteIds, onToggleFavorite }) {
  const navigate = useNavigate()
  const favorites = getFavoriteTitles(favoriteIds)

  return (
    <div className={styles.page}>
      <SectionTitle
        title="Favoritos"
        description="Os favoritos usam Lift State Up: o estado fica no App e e compartilhado com navbar, catalogo, inicio e esta pagina."
      />

      {favorites.length === 0 ? (
        <section className={styles.empty}>
          <h2>Sua lista ainda esta vazia.</h2>
          <p>
            Salve filmes e series no catalogo para montar uma selecao de
            proximas sessoes.
          </p>
          <button type="button" onClick={() => navigate('/catalogo')}>
            Explorar catalogo
          </button>
        </section>
      ) : (
        <MovieGrid
          compact
          items={favorites}
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </div>
  )
}

export default Favorites

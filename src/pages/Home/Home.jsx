import FeaturedHero from '../../components/FeaturedHero/FeaturedHero.jsx'
import MovieGrid from '../../components/MovieGrid/MovieGrid.jsx'
import SceneRoulette from '../../components/SceneRoulette/SceneRoulette.jsx'
import SectionTitle from '../../components/SectionTitle/SectionTitle.jsx'
import { titles } from '../../data/titles'
import { getFeaturedTitle } from '../../utils/catalog'
import styles from './Home.module.css'

function Home({ favoriteIds, onToggleFavorite }) {
  const featured = getFeaturedTitle()
  const highlights = titles.filter(({ rating }) => rating >= 8.4).slice(0, 4)

  return (
    <div className={styles.page}>
      <FeaturedHero
        item={featured}
        isFavorite={favoriteIds.includes(featured.id)}
        onToggleFavorite={onToggleFavorite}
      />

      <section className={styles.section}>
        <SectionTitle
          title="Destaques da semana"
          description="Uma selecao mockada para demonstrar renderizacao dinamica de cards, imagens, avaliacoes e botoes."
        />
        <MovieGrid
          items={highlights}
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
        />
      </section>

      <section className={styles.section}>
        <SceneRoulette items={titles} />
      </section>
    </div>
  )
}

export default Home

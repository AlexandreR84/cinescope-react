import { Clapperboard, FileText, GitBranch, Sparkles } from 'lucide-react'
import SectionTitle from '../../components/SectionTitle/SectionTitle.jsx'
import styles from './About.module.css'

const requirements = [
  'SPA com React Router DOM',
  'Quatro paginas navegaveis',
  'CSS Modules em paginas e componentes',
  'Dados mockados locais',
  'Lift State Up em favoritos e filtros',
  'Componente criativo: Roleta de Cena',
]

const creativeIdeas = [
  {
    title: 'Roleta de Cena',
    text: 'Roda interativa por clima/genero que muda a recomendacao exibida ao clique.',
  },
  {
    title: 'Mapa de Maratona',
    text: 'Linha do tempo onde o usuario monta a ordem de filmes e series para assistir.',
  },
  {
    title: 'Laboratorio de Humor',
    text: 'Controles de intensidade, suspense e leveza que recalculam sugestoes visuais.',
  },
]

function About() {
  return (
    <div className={styles.page}>
      <SectionTitle
        title="Sobre o projeto"
        description="CineScope e uma SPA academica de catalogo audiovisual, criada para demonstrar conceitos de React em uma interface tematica e interativa."
      />

      <section className={styles.columns}>
        <article className={styles.panel}>
          <Clapperboard size={28} />
          <h2>Proposta</h2>
          <p>
            O usuario navega por filmes e series, aplica filtros, salva favoritos
            e recebe recomendacoes por uma roleta visual autoral.
          </p>
        </article>

        <article className={styles.panel}>
          <GitBranch size={28} />
          <h2>Tecnologias</h2>
          <p>
            React, JavaScript, Vite, React Router DOM, CSS Modules e lucide-react
            para icones.
          </p>
        </article>

        <article className={styles.panel}>
          <FileText size={28} />
          <h2>Entrega</h2>
          <p>
            O projeto deve ser compactado sem a pasta node_modules e publicado em
            um repositorio do GitHub.
          </p>
        </article>
      </section>

      <section className={styles.requirements}>
        <h2>Requisitos contemplados</h2>
        <ul>
          {requirements.map((requirement) => (
            <li key={requirement}>{requirement}</li>
          ))}
        </ul>
      </section>

      <section className={styles.ideas}>
        <h2>
          <Sparkles size={26} />
          Sugestoes de componente criativo
        </h2>
        <div>
          {creativeIdeas.map(({ title, text }) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

export default About

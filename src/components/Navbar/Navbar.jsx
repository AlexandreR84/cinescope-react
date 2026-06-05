import { Film, Heart } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import styles from './Navbar.module.css'

function Navbar({ favoriteCount }) {
  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Navegacao principal">
        <NavLink to="/" className={styles.brand}>
          <span className={styles.brandIcon}>
            <Film size={22} />
          </span>
          CineScope
        </NavLink>

        <div className={styles.links}>
          <NavLink
            to="/"
            className={({ isActive }) =>
              `${styles.link} ${isActive ? styles.active : ''}`
            }
          >
            Inicio
          </NavLink>
          <NavLink
            to="/catalogo"
            className={({ isActive }) =>
              `${styles.link} ${isActive ? styles.active : ''}`
            }
          >
            Catalogo
          </NavLink>
          <NavLink
            to="/favoritos"
            className={({ isActive }) =>
              `${styles.link} ${isActive ? styles.active : ''}`
            }
          >
            <Heart size={16} />
            Favoritos
            <span className={styles.counter}>{favoriteCount}</span>
          </NavLink>
          <NavLink
            to="/sobre"
            className={({ isActive }) =>
              `${styles.link} ${isActive ? styles.active : ''}`
            }
          >
            Sobre
          </NavLink>
        </div>
      </nav>
    </header>
  )
}

export default Navbar

import { useMemo, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar.jsx'
import Footer from './components/Footer/Footer.jsx'
import Home from './pages/Home/Home.jsx'
import Catalog from './pages/Catalog/Catalog.jsx'
import Favorites from './pages/Favorites/Favorites.jsx'
import About from './pages/About/About.jsx'

function App() {
  const [favoriteIds, setFavoriteIds] = useState([])

  const toggleFavorite = (id) => {
    setFavoriteIds((currentIds) =>
      currentIds.includes(id)
        ? currentIds.filter((favoriteId) => favoriteId !== id)
        : [...currentIds, id],
    )
  }

  const favoriteCount = useMemo(() => favoriteIds.length, [favoriteIds])

  return (
    <>
      <Navbar favoriteCount={favoriteCount} />
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <Home favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} />
            }
          />
          <Route
            path="/catalogo"
            element={
              <Catalog favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} />
            }
          />
          <Route
            path="/favoritos"
            element={
              <Favorites
                favoriteIds={favoriteIds}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route path="/sobre" element={<About />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App

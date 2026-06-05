import { titles } from '../data/titles'

export function getFeaturedTitle() {
  return titles.find(({ featured }) => featured) ?? titles[0]
}

export function getFavoriteTitles(favoriteIds) {
  return titles.filter(({ id }) => favoriteIds.includes(id))
}

export function filterTitles({ genre, type, search }) {
  return titles.filter((item) => {
    const matchesGenre = genre === 'Todos' || item.genre === genre
    const matchesType = type === 'Todos' || item.type === type
    const normalizedSearch = search.trim().toLowerCase()
    const matchesSearch =
      normalizedSearch.length === 0 ||
      item.title.toLowerCase().includes(normalizedSearch) ||
      item.synopsis.toLowerCase().includes(normalizedSearch)

    return matchesGenre && matchesType && matchesSearch
  })
}

import type { ReactNode } from 'react'
import { useEffect, useState } from 'react'
import type { Character, CharacterType, Search, SpeciesType } from '../types'
import { useGetCharacters } from '../hooks'
import { AppContext } from './AppContextDef'

interface AppProviderProps {
  children: ReactNode
}

export function AppProvider({ children }: AppProviderProps) {
  const { fetchCharacters, loading } = useGetCharacters()
  const [search, setSearch] = useState<Search | undefined>()
  const [characters, setCharacters] = useState<Character[]>([])
  const [favorites, setFavorites] = useState<Character[]>(() => {
    const storedFavorites = localStorage.getItem('favorites')
    return storedFavorites ? JSON.parse(storedFavorites) : []
  })

  useEffect(() => {
    const fetchData = async () => {
      const result = await fetchCharacters(search)
      setCharacters(result)
    }
    fetchData()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search])

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }, [favorites])

  async function getCharacters() {
    const result = await fetchCharacters(search)
    setCharacters(result)
  }

  const setNameToSearch = (name: string) => {
    setSearch((prev) => ({ ...prev, name }))
  }

  const setSpecieToSearch = (species: SpeciesType) => {
    if (species === 'human' || species === 'alien') {
      setSearch((prev) => ({ ...prev, species }))
    }
  }

  const setCharacterToSearch = (character: CharacterType) => {
    setSearch((prev) => ({ ...prev, character }))
  }

  const toggleFavorite = (character: Character) => {
    setFavorites((prev) => {
      const exists = prev.some((fav) => fav.id === character.id)
      if (exists) {
        return prev.filter((fav) => fav.id !== character.id)
      }
      return [...prev, character]
    })
  }

  const isFavorite = (id: number) => {
    return favorites.some((fav) => fav.id === id)
  }

  const filteredCharacters = characters.filter((character) => {
    if (search?.character) {
      const isStarred = isFavorite(character.id)
      if (search.character === 'starred' && !isStarred) return false
      if (search.character === 'others' && isStarred) return false
    }

    if (search?.species && search.species !== 'all') {
      if (search.species === 'human' && character.species !== 'Human')
        return false
      if (search.species === 'alien' && character.species === 'Human')
        return false
    }

    if (search?.name) {
      return character.name.toLowerCase().includes(search.name.toLowerCase())
    }

    return true
  })

  const value = {
    search,
    loading,
    favorites,
    isFavorite,
    getCharacters,
    toggleFavorite,
    setNameToSearch,
    setSpecieToSearch,
    setCharacterToSearch,
    characters: filteredCharacters,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

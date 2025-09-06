import type { ReactNode } from 'react'
import { useEffect, useState } from 'react'
import type { Character, Search } from '../types'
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

  const setSpecieToSearch = (species: 'all' | 'human' | 'alien') => {
    setSearch((prev) => ({ ...prev, species }))
  }

  const setCharacterToSearch = (character: 'all' | 'starred' | 'others') => {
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

  const value = {
    loading,
    characters,
    favorites,
    isFavorite,
    getCharacters,
    toggleFavorite,
    setNameToSearch,
    setSpecieToSearch,
    setCharacterToSearch,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

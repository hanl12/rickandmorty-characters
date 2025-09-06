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

  useEffect(() => {
    const fetchData = async () => {
      const result = await fetchCharacters(search)
      setCharacters(result)
    }
    fetchData()
  }, [search])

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

  const value = {
    loading,
    characters,
    getCharacters,
    setNameToSearch,
    setSpecieToSearch,
    setCharacterToSearch,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

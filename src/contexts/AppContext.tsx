import type { ReactNode } from 'react'
import { useEffect, useState } from 'react'
import type { Character } from '../types'
import { useGetCharacters } from '../hooks'
import { AppContext } from './AppContextDef'

interface AppProviderProps {
  children: ReactNode
}

export function AppProvider({ children }: AppProviderProps) {
  const [characters, setCharacters] = useState<Character[]>([])
  const [search, setSearch] = useState('')
  const { fetchCharacters, loading } = useGetCharacters()

  useEffect(() => {
    const fetchData = async () => {
      const result = await fetchCharacters()
      setCharacters(result)
    }
    fetchData()
  }, [fetchCharacters])

  const value = {
    search,
    loading,
    setSearch,
    characters,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

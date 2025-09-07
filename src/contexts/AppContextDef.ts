import { createContext } from 'react'
import type { Character, Search } from '../types'

interface AppContextValue {
  search?: Search
  loading: boolean
  characters: Character[]
  favorites: Character[]
  getCharacters: () => Promise<void>
  setNameToSearch: (name: string) => void
  setSpecieToSearch: (species: 'all' | 'human' | 'alien') => void
  setCharacterToSearch: (character: 'all' | 'starred' | 'others') => void
  toggleFavorite: (character: Character) => void
  isFavorite: (id: number) => boolean
}

export const AppContext = createContext<AppContextValue | undefined>(undefined)

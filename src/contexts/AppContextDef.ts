import { createContext } from 'react'
import type { Character } from '../types'

interface AppContextValue {
  loading: boolean
  characters: Character[]
  getCharacters: () => Promise<void>
  setNameToSearch: (name: string) => void
  setSpecieToSearch: (species: 'all' | 'human' | 'alien') => void
  setCharacterToSearch: (character: 'all' | 'starred' | 'others') => void
}

export const AppContext = createContext<AppContextValue | undefined>(undefined)

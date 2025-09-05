import { createContext } from 'react'
import type { Character } from '../types'

interface AppContextValue {
  loading: boolean
  characters: Character[]
  search: string
  setSearch: (value: string) => void
}

export const AppContext = createContext<AppContextValue | undefined>(undefined)

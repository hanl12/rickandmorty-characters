export interface Character {
  id: number
  name: string
  status: string
  species: string
  image: string
}

export type CharacterType = 'all' | 'starred' | 'others'

export type SpeciesType = 'all' | 'human' | 'alien'

export type Search = {
  name?: string
  species?: 'all' | 'human' | 'alien'
  character?: 'all' | 'starred' | 'others'
}

export interface SearchFilters {
  search: string
  species: 'all' | 'human' | 'alien'
  character: 'all' | 'starred' | 'others'
}

export interface QueryResults {
  characters: {
    info: {
      count: number
    }
    results: Character[]
  }
}

export interface QueryVariables {
  page: number
  name?: string
  species?: 'all' | 'human' | 'alien'
  character?: 'all' | 'starred' | 'others'
}

export interface QueryCharacterResults {
  character: Character
}

export interface QueryCharacterVariables {
  id: number
}

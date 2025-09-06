import { client } from '../lib/apollo'
import { GET_CHARACTER, GET_CHARACTERS } from '../graphql'
import type {
  QueryCharacterResults,
  QueryCharacterVariables,
  QueryResults,
  QueryVariables,
  Search,
} from '../types'
import { useState } from 'react'

export function useGetCharacters() {
  const [loading, setLoading] = useState(false)

  async function fetchCharacters(search?: Search) {
    setLoading(true)
    const result = await client.query<QueryResults, QueryVariables>({
      query: GET_CHARACTERS,
      variables: {
        page: 1,
        name: search?.name,
        species:
          search?.species && search.species !== 'all'
            ? search.species
            : undefined,
      },
      fetchPolicy: 'no-cache',
    })
    setLoading(false)
    return result.data?.characters.results || []
  }

  async function fetchCharacter(id: number) {
    setLoading(true)
    const result = await client.query<
      QueryCharacterResults,
      QueryCharacterVariables
    >({
      query: GET_CHARACTER,
      variables: { id },
    })
    setLoading(false)

    return result.data?.character || undefined
  }

  return {
    loading,
    fetchCharacter,
    fetchCharacters,
  }
}

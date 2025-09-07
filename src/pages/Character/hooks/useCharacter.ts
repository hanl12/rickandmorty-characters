import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import { useApp } from '@/contexts'
import type { Character } from '@/types'
import { useGetCharacters } from '@/hooks'

export function useCharacter() {
  const { id } = useParams()
  const { characters, toggleFavorite, isFavorite } = useApp()
  const { fetchCharacter, loading } = useGetCharacters()

  const [character, setCharacter] = useState<Character | undefined>(undefined)

  useEffect(() => {
    const localChar = characters.find((char) => Number(char.id) === Number(id))
    if (localChar) {
      setCharacter(localChar)
    } else if (id) {
      const fetchData = async () => {
        const result = await fetchCharacter(Number(id))
        setCharacter(result)
      }
      fetchData()
    } else {
      setCharacter(undefined)
    }
  }, [id, characters, fetchCharacter])

  const handleToggleFavorite = () => {
    if (character) {
      toggleFavorite(character)
    }
  }

  return {
    loading,
    character,
    isFavorite,
    handleToggleFavorite,
  }
}

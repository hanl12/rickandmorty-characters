import { useNavigate } from 'react-router'
import { useApp } from '../../../../contexts'
import type { Character } from '../../../../types'

export function useCharactersView() {
  const navigate = useNavigate()
  const { characters, loading, toggleFavorite, isFavorite } = useApp()

  const handleClick = (id: number) => {
    navigate(`/character/${id}`)
  }

  const handleToggleFavorite = (e: React.MouseEvent, character: Character) => {
    e.stopPropagation()
    toggleFavorite(character)
  }

  const favoriteCharacters = characters.filter((char) => isFavorite(char.id))
  const regularCharacters = characters.filter((char) => !isFavorite(char.id))

  return {
    loading,
    favoriteCharacters,
    regularCharacters,
    handleClick,
    handleToggleFavorite,
  }
}

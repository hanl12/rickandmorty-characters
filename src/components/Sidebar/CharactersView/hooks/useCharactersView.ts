import { useNavigate } from 'react-router'
import { useApp } from '../../../../contexts'

export function useCharactersView() {
  const navigate = useNavigate()
  const { characters, loading } = useApp()
  const handleClick = (id: number) => {
    navigate(`/character/${id}`)
  }

  return {
    loading,
    characters,
    handleClick,
  }
}

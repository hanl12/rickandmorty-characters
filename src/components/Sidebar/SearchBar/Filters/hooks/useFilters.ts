import { useState, useEffect } from 'react'
import { useApp } from '../../../../../contexts'
import type { CharacterType, SpeciesType } from '../../../../../types'

export function useFilters() {
  const { setCharacterToSearch, setSpecieToSearch, search } = useApp()
  const [selectedSpecies, setSelectedSpecies] = useState<SpeciesType>(
    search?.species || 'all'
  )
  const [selectedCharacterType, setSelectedCharacterType] =
    useState<CharacterType>(search?.character || 'all')

  useEffect(() => {
    setCharacterToSearch(selectedCharacterType)
    setSpecieToSearch(selectedSpecies)

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCharacterType, selectedSpecies])

  const handleCharacterTypeChange = (type: CharacterType) => {
    setSelectedCharacterType(type)
  }

  const handleSpeciesChange = (species: SpeciesType) => {
    setSelectedSpecies(species)
  }

  return {
    selectedCharacterType,
    selectedSpecies,
    handleCharacterTypeChange,
    handleSpeciesChange,
  }
}

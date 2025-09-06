import { useState } from 'react'
import { useApp } from '../../../../contexts'

export function useSearchBar() {
  const { setNameToSearch } = useApp()
  const [searchValue, setSearchValue] = useState('')
  const [showFilters, setShowFilters] = useState(false)

  const handleSearch = async () => {
    setNameToSearch(searchValue)
  }

  const handleKeyDown = async (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      await handleSearch()
    }
  }

  return {
    searchValue,
    setSearchValue,
    showFilters,
    setShowFilters,
    handleSearch,
    handleKeyDown,
  }
}

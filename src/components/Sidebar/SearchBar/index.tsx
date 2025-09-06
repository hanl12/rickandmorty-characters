import { useState } from 'react'
import { useApp } from '../../../contexts'

export function SearchBar() {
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

  return (
    <div className="sticky top-0 bg-white p-4 border-b border-gray-200">
      <div className="relative">
        <button
          tabIndex={0}
          type="button"
          aria-label="Buscar"
          onClick={handleSearch}
          className="absolute inset-y-0 left-0 pl-3 flex items-center hover:bg-gray-100 rounded-l-lg focus:outline-none cursor-pointer"
        >
          <svg
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-7 text-gray-400 hover:text-gray-600"
          >
            <path
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </button>

        <input
          type="text"
          value={searchValue}
          onKeyDown={handleKeyDown}
          placeholder="Search character..."
          onChange={(e) => setSearchValue(e.target.value)}
          className="w-full pl-10 pr-10 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />

        <button
          onClick={() => setShowFilters(!showFilters)}
          className="absolute inset-y-0 right-0 pr-3 flex items-center"
        >
          <svg
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-gray-400 hover:text-gray-600"
          >
            <path
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
            />
          </svg>
        </button>
      </div>

      {showFilters && (
        <div className="mt-2 p-4 bg-white border border-gray-200 rounded-lg shadow-lg"></div>
      )}
    </div>
  )
}

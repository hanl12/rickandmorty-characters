import filterIcon from '../../../assets/filter.svg'
import { Filters } from './Filters'
import { useSearchBar } from './hooks'

export function SearchBar() {
  const searchUtils = useSearchBar()

  return (
    <div className="sticky top-0 p-4 border-b border-primary/20 z-40">
      <div className="relative">
        <button
          tabIndex={0}
          type="button"
          aria-label="Buscar"
          onClick={searchUtils.handleSearch}
          className="absolute inset-y-0 left-0 pl-3 flex items-center hover:bg-primary/10 rounded-l-lg focus:outline-none cursor-pointer"
        >
          <svg
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-7 text-primary hover:text-primary-dark"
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
          value={searchUtils.searchValue}
          onKeyDown={searchUtils.handleKeyDown}
          placeholder="Search character..."
          onChange={(e) => searchUtils.setSearchValue(e.target.value)}
          className="w-full pl-10 pr-10 py-2 rounded-lg border border-primary/20 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
        />

        <button
          onClick={() => searchUtils.setShowFilters(!searchUtils.showFilters)}
          className="absolute inset-y-0 right-0 pr-2.5 flex items-center"
        >
          <img
            src={filterIcon}
            alt="Filter"
            className="h-6 w-6 text-primary hover:text-primary-dark"
          />
        </button>
      </div>

      {searchUtils.showFilters && <Filters />}
    </div>
  )
}

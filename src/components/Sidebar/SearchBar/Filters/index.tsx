import { useFilters } from './hooks'

export function Filters() {
  const {
    selectedCharacterType,
    selectedSpecies,
    handleCharacterTypeChange,
    handleSpeciesChange,
  } = useFilters()

  return (
    <>
      <div className="absolute left-0 right-0 top-full mt-2 p-4 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
        <div className="w-full flex flex-col gap-4">
          <div>
            <h3 className="text-sm font-semibold text-gray-600 mb-2 mb-5">
              Characters
            </h3>
            <div className="flex justify-around">
              <button
                onClick={() => handleCharacterTypeChange('all')}
                className={`px-3 py-1.5 text-sm rounded-md border ${
                  selectedCharacterType === 'all'
                    ? 'bg-primary/20'
                    : 'border-gray-200 hover:border-primary hover:bg-primary/5'
                } transition-colors`}
              >
                All
              </button>
              <button
                onClick={() => handleCharacterTypeChange('starred')}
                className={`px-3 py-1.5 text-sm rounded-md border ${
                  selectedCharacterType === 'starred'
                    ? 'bg-primary/20'
                    : 'border-gray-200 hover:border-primary hover:bg-primary/5'
                } transition-colors`}
              >
                Starred
              </button>
              <button
                onClick={() => handleCharacterTypeChange('others')}
                className={`px-3 py-1.5 text-sm rounded-md border ${
                  selectedCharacterType === 'others'
                    ? 'bg-primary/20'
                    : 'border-gray-200 hover:border-primary hover:bg-primary/5'
                } transition-colors`}
              >
                Others
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-600 mb-5">
              Species
            </h3>
            <div className="flex justify-around">
              <button
                onClick={() => handleSpeciesChange('all')}
                className={`px-3 py-1.5 text-sm rounded-md border ${
                  selectedSpecies === 'all'
                    ? 'bg-primary/20'
                    : 'border-gray-200 hover:border-primary hover:bg-primary/5'
                } transition-colors`}
              >
                All
              </button>
              <button
                onClick={() => handleSpeciesChange('human')}
                className={`px-3 py-1.5 text-sm rounded-md border ${
                  selectedSpecies === 'human'
                    ? 'bg-primary/20'
                    : 'border-gray-200 hover:border-primary hover:bg-primary/5'
                } transition-colors`}
              >
                Human
              </button>
              <button
                onClick={() => handleSpeciesChange('alien')}
                className={`px-3 py-1.5 text-sm rounded-md border ${
                  selectedSpecies === 'alien'
                    ? 'bg-primary/20'
                    : 'border-gray-200 hover:border-primary hover:bg-primary/5'
                } transition-colors`}
              >
                Alien
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

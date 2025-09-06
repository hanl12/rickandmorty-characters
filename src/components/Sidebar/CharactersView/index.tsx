import { useCharactersView } from './hooks'
import { CharacterItem } from './CharacterItem'

export default function CharactersView() {
  const {
    loading,
    favoriteCharacters,
    regularCharacters,
    handleClick,
    handleToggleFavorite,
  } = useCharactersView()

  return (
    <div className="flex-1 h-full overflow-y-auto">
      <div className="divide-y divide-gray-100 overflow-y-auto">
        {loading ? (
          <>
            {[...Array(8)].map((_, index) => (
              <div key={index} className="w-full flex items-center gap-3 p-4">
                <div className="w-12 h-12 rounded-full bg-primary-light animate-pulse" />
                <div className="h-4 bg-primary-light rounded w-32 animate-pulse" />
              </div>
            ))}
          </>
        ) : (
          <>
            {favoriteCharacters.length > 0 && (
              <div>
                <div className="p-4">
                  <h2 className="text-sm font-semibold text-primary-dark">
                    FAVORITE CHARACTERS
                  </h2>
                </div>
                <div className="divide-y divide-gray-100">
                  {favoriteCharacters.map((char) => (
                    <CharacterItem
                      key={char.id}
                      character={char}
                      handleClick={handleClick}
                      handleToggleFavorite={handleToggleFavorite}
                    />
                  ))}
                </div>
              </div>
            )}
            <div>
              <div className="p-4">
                <h2 className="text-sm font-semibold text-primary-dark">
                  CHARACTERS
                </h2>
              </div>
              <div className="divide-y divide-gray-100">
                {regularCharacters.map((char) => (
                  <CharacterItem
                    key={char.id}
                    character={char}
                    handleClick={handleClick}
                    handleToggleFavorite={handleToggleFavorite}
                  />
                ))}
              </div>
            </div>
            {regularCharacters.length === 0 &&
              favoriteCharacters.length === 0 && (
                <div className="p-4 text-center text-sm text-gray-500">
                  No characters found
                </div>
              )}
          </>
        )}
      </div>
    </div>
  )
}

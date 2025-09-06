import { useCharactersView } from './hooks'

export default function CharactersView() {
  const { loading, characters, handleClick } = useCharactersView()

  return (
    <div className="flex-1 h-full overflow-y-auto">
      <div className="divide-y divide-gray-100 overflow-y-auto">
        {loading ? (
          <>
            {[...Array(8)].map((_, index) => (
              <div key={index} className="w-full flex items-center gap-3 p-4">
                <div className="w-12 h-12 rounded-full bg-gray-200 animate-pulse" />
                <div className="h-4 bg-gray-200 rounded w-32 animate-pulse" />
              </div>
            ))}
          </>
        ) : (
          <>
            {characters.map((char) => (
              <button
                key={char.id}
                onClick={() => handleClick(char.id)}
                className="w-full flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors text-left"
              >
                <img
                  src={char.image}
                  alt={char.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <span className="font-medium text-sm">{char.name}</span>
              </button>
            ))}
            {characters.length === 0 && (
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

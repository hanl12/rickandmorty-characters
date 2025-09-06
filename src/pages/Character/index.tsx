import { useCharacter } from './hooks'

export function Character() {
  const { character, loading } = useCharacter()

  if (loading) {
    return (
      <div className="p-4 max-w-xl mx-auto">
        <div className="w-24 h-24 bg-gray-200 rounded-full shadow-lg mb-6 animate-pulse" />

        <div className="h-8 bg-gray-200 rounded w-3/4 mb-4 animate-pulse" />

        <div className="mb-4">
          <div className="h-5 bg-gray-200 rounded w-24 mb-2 animate-pulse" />
          <div className="h-6 bg-gray-200 rounded w-1/2 animate-pulse" />
        </div>

        <hr className="my-4 border-gray-300" />

        <div className="mb-4">
          <div className="h-5 bg-gray-200 rounded w-24 mb-2 animate-pulse" />
          <div className="h-6 bg-gray-200 rounded w-1/3 animate-pulse" />
        </div>
      </div>
    )
  }

  if (!character) {
    return (
      <div className="p-4 max-w-xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Character Not Found</h1>
        <p className="text-gray-600">
          The character you are looking for does not exist.
        </p>
      </div>
    )
  }

  return (
    <div className="p-4 max-w-xl mx-auto">
      <img
        src={character.image}
        alt={character.name}
        className="w-24 h-24 object-cover rounded-full shadow-lg mb-6"
      />

      <h1 className="text-2xl font-bold mb-4">{character.name}</h1>

      <div className="mb-4">
        <div className="text-gray-600 font-medium">Species</div>
        <div className="text-lg">{character.species}</div>
      </div>

      <hr className="my-4 border-gray-300" />

      <div className="mb-4">
        <div className="text-gray-600 font-medium">Status</div>
        <div className="text-lg">{character.status}</div>
      </div>
    </div>
  )
}

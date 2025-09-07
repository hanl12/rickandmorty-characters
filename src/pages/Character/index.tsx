import { useNavigate } from 'react-router-dom'
import { useCharacter } from './hooks'

export function Character() {
  const navigate = useNavigate()
  const { character, loading, handleToggleFavorite, isFavorite } =
    useCharacter()

  if (loading) {
    return (
      <div className="p-4 max-w-xl mx-auto">
        <div className="w-24 h-24 bg-primary/20 rounded-full shadow-lg mb-6 animate-pulse" />

        <div className="h-8 bg-primary/20 rounded w-3/4 mb-4 animate-pulse" />

        <div className="mb-4">
          <div className="h-5 bg-primary/20 rounded w-24 mb-2 animate-pulse" />
          <div className="h-6 bg-primary/20 rounded w-1/2 animate-pulse" />
        </div>

        <hr className="my-4 border-primary/20" />

        <div className="mb-4">
          <div className="h-5 bg-primary/20 rounded w-24 mb-2 animate-pulse" />
          <div className="h-6 bg-primary/20 rounded w-1/3 animate-pulse" />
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
    <div className="px-2 md:px-4 py-4 max-w-xl mx-auto">
      <button
        onClick={() => navigate('/')}
        className="md:hidden mb-4 p-2 -ml-1 hover:bg-primary/10 rounded-lg transition-colors flex items-center text-primary"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="w-5 h-5 mr-1"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
          />
        </svg>
      </button>
      <div className="flex items-start justify-between mb-6">
        <img
          src={character.image}
          alt={character.name}
          className="w-24 h-24 object-cover rounded-full shadow-lg border-4 border-primary"
        />
        <button
          onClick={handleToggleFavorite}
          className="p-2 hover:bg-primary/10 rounded-full transition-colors"
        >
          <svg
            fill={isFavorite(character.id) ? 'currentColor' : 'none'}
            stroke="currentColor"
            className="w-6 h-6 text-success"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
            />
          </svg>
        </button>
      </div>

      <h1 className="text-2xl font-bold mb-4 text-primary-dark">
        {character.name}
      </h1>

      <div className="mb-4">
        <div className="text-primary-dark font-medium">Species</div>
        <div className="text-lg">{character.species}</div>
      </div>

      <hr className="my-4 border-primary/20" />

      <div className="mb-4">
        <div className="text-primary-dark font-medium">Status</div>
        <div className="text-lg">{character.status}</div>
      </div>
    </div>
  )
}

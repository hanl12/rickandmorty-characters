import { useApp } from '../../../../contexts'
import type { Character } from '../../../../types'

interface CharacterItemProps {
  character: Character
  handleClick: (id: number) => void
  handleToggleFavorite: (e: React.MouseEvent, character: Character) => void
}

export function CharacterItem(props: CharacterItemProps) {
  const { isFavorite } = useApp()

  return (
    <div className="w-full flex items-center p-4 hover:bg-primary-light transition-colors">
      <button
        onClick={() => props.handleClick(props.character.id)}
        className="flex items-center gap-3 flex-1 text-left"
      >
        <img
          src={props.character.image}
          alt={props.character.name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <span className="font-medium text-sm">{props.character.name}</span>
      </button>
      <button
        onClick={(e) => props.handleToggleFavorite(e, props.character)}
        className="p-2 hover:bg-primary-light rounded-full transition-colors"
      >
        <svg
          fill={isFavorite(props.character.id) ? 'currentColor' : 'none'}
          stroke="currentColor"
          className="w-5 h-5 text-success"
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
  )
}

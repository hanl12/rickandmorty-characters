import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import CharactersView from '..'
import * as hooks from '../hooks'
import type { Character } from '../../../../types'

vi.mock('../CharacterItem', () => ({
  CharacterItem: ({ character }: { character: Character }) => (
    <div data-testid={`character-${character.id}`}>{character.name}</div>
  ),
}))

vi.mock('../hooks', () => ({
  useCharactersView: vi.fn(),
}))

describe('CharactersView', () => {
  const mockCharacter1 = {
    id: 1,
    name: 'Rick',
    status: 'Alive',
    species: 'Human',
    image: 'rick.jpg',
  }
  const mockCharacter2 = {
    id: 2,
    name: 'Morty',
    status: 'Alive',
    species: 'Human',
    image: 'morty.jpg',
  }
  const mockCharacter3 = {
    id: 3,
    name: 'Summer',
    status: 'Alive',
    species: 'Human',
    image: 'summer.jpg',
  }

  it('shows loading state correctly', () => {
    vi.mocked(hooks.useCharactersView).mockReturnValue({
      loading: true,
      favoriteCharacters: [],
      regularCharacters: [],
      handleClick: vi.fn(),
      handleToggleFavorite: vi.fn(),
    })

    render(<CharactersView />)

    const loadingElements = screen
      .getAllByRole('generic')
      .filter((el) => el.className.includes('animate-pulse'))
    expect(loadingElements).toHaveLength(16)
  })

  it('shows characters in correct sections', () => {
    vi.mocked(hooks.useCharactersView).mockReturnValue({
      loading: false,
      favoriteCharacters: [mockCharacter1],
      regularCharacters: [mockCharacter2, mockCharacter3],
      handleClick: vi.fn(),
      handleToggleFavorite: vi.fn(),
    })

    render(<CharactersView />)

    expect(screen.getByText('FAVORITE CHARACTERS')).toBeInTheDocument()
    expect(screen.getByText('CHARACTERS')).toBeInTheDocument()

    expect(
      screen.getByTestId(`character-${mockCharacter1.id}`)
    ).toBeInTheDocument()
    expect(
      screen.getByTestId(`character-${mockCharacter2.id}`)
    ).toBeInTheDocument()
    expect(
      screen.getByTestId(`character-${mockCharacter3.id}`)
    ).toBeInTheDocument()
  })

  it('shows empty state when no characters', () => {
    vi.mocked(hooks.useCharactersView).mockReturnValue({
      loading: false,
      favoriteCharacters: [],
      regularCharacters: [],
      handleClick: vi.fn(),
      handleToggleFavorite: vi.fn(),
    })

    render(<CharactersView />)

    expect(screen.getByText('No characters found')).toBeInTheDocument()
  })
})

import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { Character } from '..'
import { useCharacter } from '../hooks'

vi.mock('../hooks', () => ({
  useCharacter: vi.fn(),
}))

describe('Character', () => {
  const mockCharacter = {
    id: 1,
    name: 'Rick Sanchez',
    species: 'Human',
    status: 'Alive',
    image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
    type: '',
    gender: 'Male',
    origin: { name: 'Earth', url: '' },
    location: { name: 'Earth', url: '' },
    episode: [],
    url: '',
    created: '',
  }

  it('shows loading state', () => {
    vi.mocked(useCharacter).mockReturnValue({
      loading: true,
      character: undefined,
      isFavorite: vi.fn(),
      handleToggleFavorite: vi.fn(),
    })

    render(<Character />)

    const loadingElements = screen
      .getAllByRole('generic')
      .filter((element) => element.className.includes('animate-pulse'))
    expect(loadingElements.length).toBeGreaterThan(0)
  })

  it('shows not found message when character does not exist', () => {
    vi.mocked(useCharacter).mockReturnValue({
      loading: false,
      character: undefined,
      isFavorite: vi.fn(),
      handleToggleFavorite: vi.fn(),
    })

    render(<Character />)

    expect(screen.getByText('Character Not Found')).toBeInTheDocument()
    expect(
      screen.getByText('The character you are looking for does not exist.')
    ).toBeInTheDocument()
  })

  it('displays character information correctly', () => {
    const mockIsFavorite = vi.fn().mockReturnValue(false)
    const mockHandleToggleFavorite = vi.fn()

    vi.mocked(useCharacter).mockReturnValue({
      loading: false,
      character: mockCharacter,
      isFavorite: mockIsFavorite,
      handleToggleFavorite: mockHandleToggleFavorite,
    })

    render(<Character />)

    expect(screen.getByText(mockCharacter.name)).toBeInTheDocument()
    expect(screen.getByText(mockCharacter.species)).toBeInTheDocument()
    expect(screen.getByText(mockCharacter.status)).toBeInTheDocument()

    const characterImage = screen.getByRole('img', { name: mockCharacter.name })
    expect(characterImage).toBeInTheDocument()
    expect(characterImage).toHaveAttribute('src', mockCharacter.image)
  })

  it('handles favorite toggle correctly', () => {
    const mockIsFavorite = vi.fn().mockReturnValue(false)
    const mockHandleToggleFavorite = vi.fn()

    vi.mocked(useCharacter).mockReturnValue({
      loading: false,
      character: mockCharacter,
      isFavorite: mockIsFavorite,
      handleToggleFavorite: mockHandleToggleFavorite,
    })

    render(<Character />)

    const favoriteButton = screen.getByRole('button')
    fireEvent.click(favoriteButton)

    expect(mockHandleToggleFavorite).toHaveBeenCalled()
  })
})

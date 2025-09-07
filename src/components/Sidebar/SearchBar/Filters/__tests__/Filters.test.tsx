import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { Filters } from '..'
import * as hooks from '../hooks'

vi.mock('../hooks', () => ({
  useFilters: vi.fn(),
}))

describe('Filters', () => {
  const mockHandleCharacterTypeChange = vi.fn()
  const mockHandleSpeciesChange = vi.fn()

  beforeEach(() => {
    vi.mocked(hooks.useFilters).mockReturnValue({
      selectedCharacterType: 'all',
      selectedSpecies: 'all',
      handleCharacterTypeChange: mockHandleCharacterTypeChange,
      handleSpeciesChange: mockHandleSpeciesChange,
    })
  })

  it('renders all character filter buttons', () => {
    render(<Filters />)

    const charactersHeading = screen.getByRole('heading', {
      name: /characters/i,
    })
    const characterSection = charactersHeading.parentElement
    const buttons = characterSection?.querySelectorAll('button')

    expect(buttons).toHaveLength(3)
    expect(buttons?.[0]).toHaveTextContent('All')
    expect(buttons?.[1]).toHaveTextContent('Starred')
    expect(buttons?.[2]).toHaveTextContent('Others')

    expect(buttons?.[0]).toHaveClass('bg-primary/20')
  })

  it('renders all species filter buttons', () => {
    render(<Filters />)

    const speciesHeading = screen.getByRole('heading', { name: /species/i })
    const speciesSection = speciesHeading.parentElement
    const buttons = speciesSection?.querySelectorAll('button')

    expect(buttons).toHaveLength(3)
    expect(buttons?.[0]).toHaveTextContent('All')
    expect(buttons?.[1]).toHaveTextContent('Human')
    expect(buttons?.[2]).toHaveTextContent('Alien')

    expect(buttons?.[0]).toHaveClass('bg-primary/20')
  })

  it('handles character type filter clicks', () => {
    render(<Filters />)

    const charactersHeading = screen.getByRole('heading', {
      name: /characters/i,
    })
    const characterSection = charactersHeading.parentElement
    const buttons = characterSection?.querySelectorAll('button')

    fireEvent.click(buttons?.[1] as HTMLElement)
    expect(mockHandleCharacterTypeChange).toHaveBeenCalledWith('starred')

    fireEvent.click(buttons?.[2] as HTMLElement)
    expect(mockHandleCharacterTypeChange).toHaveBeenCalledWith('others')
  })

  it('handles species filter clicks', () => {
    render(<Filters />)

    const speciesHeading = screen.getByRole('heading', { name: /species/i })
    const speciesSection = speciesHeading.parentElement
    const buttons = speciesSection?.querySelectorAll('button')

    fireEvent.click(buttons?.[1] as HTMLElement)
    expect(mockHandleSpeciesChange).toHaveBeenCalledWith('human')

    fireEvent.click(buttons?.[2] as HTMLElement)
    expect(mockHandleSpeciesChange).toHaveBeenCalledWith('alien')
  })
})

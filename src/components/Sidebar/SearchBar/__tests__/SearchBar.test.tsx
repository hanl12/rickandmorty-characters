import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { SearchBar } from '..'

vi.mock('../Filters', () => ({
  Filters: () => <div data-testid="filters">Filters Mock</div>,
}))

const mockSetSearchValue = vi.fn()
const mockSetShowFilters = vi.fn()
const mockHandleSearch = vi.fn()
const mockHandleKeyDown = vi.fn()

vi.mock('../hooks', () => ({
  useSearchBar: () => ({
    searchValue: '',
    showFilters: false,
    setSearchValue: mockSetSearchValue,
    setShowFilters: mockSetShowFilters,
    handleSearch: mockHandleSearch,
    handleKeyDown: mockHandleKeyDown,
  }),
}))

describe('SearchBar', () => {
  it('renders all basic elements correctly', () => {
    render(<SearchBar />)

    const searchInput = screen.getByPlaceholderText('Search character...')
    expect(searchInput).toBeInTheDocument()

    const searchButton = screen.getByLabelText('Buscar')
    expect(searchButton).toBeInTheDocument()

    const filterButton = screen.getByRole('button', { name: 'Filter' })
    expect(filterButton).toBeInTheDocument()
  })

  it('handles user interactions', () => {
    render(<SearchBar />)

    const searchInput = screen.getByPlaceholderText('Search character...')
    fireEvent.change(searchInput, { target: { value: 'Rick' } })
    expect(mockSetSearchValue).toHaveBeenCalledWith('Rick')

    const searchButton = screen.getByLabelText('Buscar')
    fireEvent.click(searchButton)
    expect(mockHandleSearch).toHaveBeenCalled()

    const filterButton = screen.getByRole('button', { name: 'Filter' })
    fireEvent.click(filterButton)
    expect(mockSetShowFilters).toHaveBeenCalled()
  })
})

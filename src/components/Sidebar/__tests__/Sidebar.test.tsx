import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { Sidebar } from '..'

vi.mock('../SearchBar', () => ({
  SearchBar: () => <div data-testid="search-bar">Search Bar Component</div>,
}))

vi.mock('../CharactersView', () => ({
  default: () => (
    <div data-testid="characters-view">Characters View Component</div>
  ),
}))

describe('Sidebar', () => {
  it('renders correctly with all components', () => {
    render(<Sidebar />)

    const sidebar = screen.getByRole('complementary')
    expect(sidebar).toBeInTheDocument()
    expect(sidebar).toHaveClass('fixed', 'h-full', 'md:w-[320px]')

    expect(screen.getByTestId('search-bar')).toBeInTheDocument()
    expect(screen.getByTestId('characters-view')).toBeInTheDocument()
  })

  it('maintains correct component order', () => {
    render(<Sidebar />)

    const sidebar = screen.getByRole('complementary')
    const children = sidebar.children

    expect(children[0]).toHaveAttribute('data-testid', 'search-bar')
    expect(children[1]).toHaveAttribute('data-testid', 'characters-view')
  })
})

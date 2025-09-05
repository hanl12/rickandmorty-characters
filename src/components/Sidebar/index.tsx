import React, { useState } from 'react'

const CHARACTERS = [
  {
    id: 1,
    name: 'Rick Sanchez',
    image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
  },
  {
    id: 2,
    name: 'Morty Smith',
    image: 'https://rickandmortyapi.com/api/character/avatar/2.jpeg',
  },
  {
    id: 3,
    name: 'Summer Smith',
    image: 'https://rickandmortyapi.com/api/character/avatar/3.jpeg',
  },
  {
    id: 4,
    name: 'Beth Smith',
    image: 'https://rickandmortyapi.com/api/character/avatar/4.jpeg',
  },
]

export function Sidebar() {
  const [search, setSearch] = useState('')

  const filtered = CHARACTERS.filter((char) =>
    char.name.toLowerCase().includes(search.toLowerCase())
  )
  return (
    <aside className="fixed inset-0 md:static w-full md:w-[320px] md:flex-none bg-white border-r border-gray-200 flex flex-col">
      <div className="sticky top-0 bg-white p-4 border-b border-gray-200">
        <input
          type="text"
          placeholder="Search character..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="divide-y divide-gray-100">
          {filtered.map((char) => (
            <button
              key={char.id}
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
          {filtered.length === 0 && (
            <div className="p-4 text-center text-sm text-gray-500">
              No characters found
            </div>
          )}
        </div>
      </div>
    </aside>
  )
}

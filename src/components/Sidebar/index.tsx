import { useState } from 'react'
import { useApp } from '../../contexts'
import { useNavigate } from 'react-router'

export function Sidebar() {
  const navigate = useNavigate()
  const { characters, loading } = useApp()
  const [search, setSearch] = useState('')
  const handleClick = (id: number) => {
    navigate(`/character/${id}`)
  }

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
    </aside>
  )
}

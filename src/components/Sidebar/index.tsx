import { SearchBar } from './SearchBar'
import CharactersView from './CharactersView'

export function Sidebar() {
  return (
    <aside className="fixed h-full overflow-y-auto inset-0 md:static w-full md:w-[320px] md:flex-none bg-white border-r border-gray-200 flex flex-col">
      <SearchBar />
      <CharactersView />
    </aside>
  )
}

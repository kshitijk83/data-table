import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import { useTableStore } from '@/store'

export function SearchBar() {
  const { searchQuery, setSearchQuery } = useTableStore()

  return (
    <div className="relative flex-1 max-w-md">
      <label htmlFor="search-input" className="sr-only">
        Search characters by name or location
      </label>
      <input
        id="search-input"
        type="search"
        className="w-full py-2.5 px-4 pl-11 text-sm border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
        placeholder="Search Characters..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        aria-label="Search characters by name or location"
      />
      <FontAwesomeIcon
        icon={faMagnifyingGlass}
        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 pointer-events-none"
        aria-hidden="true"
      />
    </div>
  )
}

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronUp, faChevronDown, faSort } from '@fortawesome/free-solid-svg-icons'
import { useTableStore } from '@/store'
import { useFilteredData } from '@/hooks'
import { HealthFilterDropdown } from '@/components/HealthFilter'

export function TableHeader() {
  const { selectedIds, toggleSelectAll, sortDirection, toggleSort } = useTableStore()
  const filteredData = useFilteredData()
  
  const filteredIds = filteredData.map(char => char.id)
  const allSelected = filteredIds.length > 0 && filteredIds.every(id => selectedIds.has(id))
  const someSelected = filteredIds.some(id => selectedIds.has(id)) && !allSelected

  const handleSelectAllChange = () => {
    toggleSelectAll(filteredIds)
  }

  const getSortIcon = () => {
    if (sortDirection === 'asc') {
      return <FontAwesomeIcon icon={faChevronUp} className="w-3 h-3 text-blue-500" aria-hidden="true" />
    } else if (sortDirection === 'desc') {
      return <FontAwesomeIcon icon={faChevronDown} className="w-3 h-3 text-blue-500" aria-hidden="true" />
    }
    return <FontAwesomeIcon icon={faSort} className="w-3 h-3 text-slate-400 dark:text-slate-500" aria-hidden="true" />
  }

  return (
    <thead className="bg-slate-50 dark:bg-slate-800 border-b-2 border-slate-200 dark:border-slate-700">
      <tr>
        <th className="py-3.5 px-4 text-center">
          <input
            type="checkbox"
            checked={allSelected}
            ref={(input) => {
              if (input) {
                input.indeterminate = someSelected
              }
            }}
            onChange={handleSelectAllChange}
            aria-label={allSelected ? 'Deselect all' : 'Select all'}
            className="w-4 h-4 cursor-pointer accent-blue-500"
          />
        </th>
        <th className="py-3.5 px-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          Name
        </th>
        <th className="py-3.5 px-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          Location
        </th>
        <th className="py-3.5 px-4 text-left">
          <div className="flex items-center gap-1">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Health</span>
            <HealthFilterDropdown />
          </div>
        </th>
        <th className="py-3.5 px-4 text-right">
          <button
            className={`flex items-center gap-1.5 p-1 px-2 ml-auto bg-transparent border-none rounded text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider cursor-pointer transition-colors hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 ${sortDirection ? 'text-blue-500' : ''}`}
            onClick={toggleSort}
            aria-label={`Sort by power ${sortDirection === 'asc' ? 'descending' : sortDirection === 'desc' ? 'none' : 'ascending'}`}
          >
            Power
            {getSortIcon()}
          </button>
        </th>
      </tr>
    </thead>
  )
}

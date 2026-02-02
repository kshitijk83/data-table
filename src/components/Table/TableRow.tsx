import { memo } from 'react'
import { Character, HealthStatus } from '@/types'
import { useTableStore } from '@/store'

interface TableRowProps {
  character: Character
  style?: React.CSSProperties
}

const statusColors: Record<HealthStatus, string> = {
  Healthy: 'text-green-700 bg-green-100 dark:text-green-400 dark:bg-green-900/30',
  Injured: 'text-orange-700 bg-orange-100 dark:text-orange-400 dark:bg-orange-900/30',
  Critical: 'text-red-700 bg-red-100 dark:text-red-400 dark:bg-red-900/30',
}

export const TableRow = memo(function TableRow({ character, style }: TableRowProps) {
  const { selectedIds, toggleSelection } = useTableStore()
  const isSelected = selectedIds.has(character.id)

  const handleCheckboxChange = () => {
    toggleSelection(character.id)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      toggleSelection(character.id)
    }
  }

  return (
    <tr
      className={`border-b border-slate-200 dark:border-slate-700 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500 ${isSelected ? 'bg-blue-50 dark:bg-blue-900/20' : 'bg-white dark:bg-slate-900'}`}
      style={{ ...style, display: 'table', tableLayout: 'fixed', width: '100%' }}
      aria-selected={isSelected}
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <td className="w-[60px] py-3 px-4 text-center">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={handleCheckboxChange}
          aria-label={`Select ${character.name}`}
          tabIndex={-1}
          className="w-4 h-4 cursor-pointer accent-blue-500"
        />
      </td>
      <td className="w-[25%] py-3 px-4 text-sm font-medium text-slate-900 dark:text-slate-100 truncate overflow-hidden">
        {character.name}
      </td>
      <td className="w-[20%] py-3 px-4 text-sm text-slate-600 dark:text-slate-400 truncate overflow-hidden">
        {character.location}
      </td>
      <td className="w-[20%] py-3 px-4">
        <span className={`inline-block text-xs font-medium py-1 px-2.5 rounded-full ${statusColors[character.health]}`}>
          {character.health}
        </span>
      </td>
      <td className="w-[20%] py-3 px-4 text-sm text-slate-600 dark:text-slate-400 text-right tabular-nums">
        {character.power.toLocaleString()}
      </td>
    </tr>
  )
})

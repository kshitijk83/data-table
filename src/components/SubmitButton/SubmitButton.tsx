import { useTableStore } from '@/store'
import { useFilteredData } from '@/hooks'

export function SubmitButton() {
  const { selectedIds } = useTableStore()
  const filteredData = useFilteredData()

  const handleSubmit = () => {
    // Get IDs that are both selected AND visible in current filtered view
    const filteredIds = new Set(filteredData.map(char => char.id))
    const visibleSelectedIds = Array.from(selectedIds).filter(id => filteredIds.has(id))
    
    console.log('Selected IDs:', visibleSelectedIds)
  }

  const selectedCount = Array.from(selectedIds).filter(id => 
    filteredData.some(char => char.id === id)
  ).length

  return (
    <button
      className="px-6 py-2.5 text-sm font-medium text-white bg-blue-500 hover:bg-blue-600 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900 active:scale-[0.98]"
      onClick={handleSubmit}
      aria-label={`Submit ${selectedCount} selected characters`}
    >
      Submit{selectedCount > 0 && ` (${selectedCount})`}
    </button>
  )
}

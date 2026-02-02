import { useState, useRef, useEffect } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFilter } from '@fortawesome/free-solid-svg-icons'
import { useTableStore } from '@/store'
import { HEALTH_STATUSES, HealthStatus } from '@/types'

const statusColors: Record<HealthStatus, string> = {
  Healthy: 'text-green-700 bg-green-100 dark:text-green-400 dark:bg-green-900/30',
  Injured: 'text-orange-700 bg-orange-100 dark:text-orange-400 dark:bg-orange-900/30',
  Critical: 'text-red-700 bg-red-100 dark:text-red-400 dark:bg-red-900/30',
}

export function HealthFilterDropdown() {
  const { healthFilters, toggleHealthFilter } = useTableStore()
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        setIsOpen(false)
        buttonRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  const handleToggle = () => {
    setIsOpen(!isOpen)
  }

  const handleCheckboxChange = (status: HealthStatus) => {
    toggleHealthFilter(status)
  }

  const activeFilterCount = healthFilters.size

  return (
    <div className="relative inline-flex" ref={dropdownRef}>
      <button
        ref={buttonRef}
        className={`flex items-center gap-1 p-1.5 px-2 bg-transparent border-none rounded cursor-pointer text-slate-500 dark:text-slate-400 transition-colors hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 ${isOpen ? 'text-blue-500 bg-blue-50 dark:bg-blue-900/20' : ''}`}
        onClick={handleToggle}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label={`Filter by health status. ${activeFilterCount} of ${HEALTH_STATUSES.length} selected`}
      >
        <FontAwesomeIcon icon={faFilter} className="w-4 h-4" aria-hidden="true" />
        {activeFilterCount < HEALTH_STATUSES.length && (
          <span className="flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[11px] font-semibold text-white bg-blue-500 rounded-full">
            {activeFilterCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div 
          className="absolute top-full left-1/2 -translate-x-1/2 mt-1 min-w-[160px] p-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg z-50"
          role="listbox"
          aria-label="Health status filter options"
        >
          {HEALTH_STATUSES.map((status) => (
            <label 
              key={status} 
              className="flex items-center gap-2.5 p-2 px-2.5 cursor-pointer rounded transition-colors hover:bg-slate-50 dark:hover:bg-slate-700"
            >
              <input
                type="checkbox"
                checked={healthFilters.has(status)}
                onChange={() => handleCheckboxChange(status)}
                aria-label={`Filter by ${status}`}
                className="w-4 h-4 cursor-pointer accent-blue-500"
              />
              <span className={`text-xs font-medium py-0.5 px-2.5 rounded-full ${statusColors[status]}`}>
                {status}
              </span>
            </label>
          ))}
        </div>
      )}
    </div>
  )
}

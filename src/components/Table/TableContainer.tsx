import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleExclamation } from '@fortawesome/free-solid-svg-icons'
import { useCharacters, useFilteredData } from '@/hooks'
import { SearchBar } from '@/components/SearchBar'
import { SubmitButton } from '@/components/SubmitButton'
import { LoadingSpinner } from '@/components/LoadingSpinner'
import { VirtualizedTable } from './VirtualizedTable'

export function TableContainer() {
  const { isLoading, error } = useCharacters()
  const filteredData = useFilteredData()

  if (error) {
    return (
      <div className="flex flex-col h-screen max-w-5xl mx-auto p-6 gap-4">
        <div className="flex flex-col items-center justify-center p-12 text-center bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg mt-6" role="alert">
          <FontAwesomeIcon 
            icon={faCircleExclamation} 
            className="text-red-500 mb-4 text-5xl"
            aria-hidden="true"
          />
          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-2">Failed to load characters</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">{error}</p>
          <div className="mt-4 p-4 bg-slate-50 dark:bg-slate-900 rounded-lg">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Make sure the JSON server is running on port 3001.
              <br />
              Run: <code className="px-1.5 py-0.5 bg-slate-200 dark:bg-slate-700 rounded text-xs font-mono">npm run server</code>
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-screen max-w-5xl mx-auto p-6 gap-4">
      <header className="flex items-center justify-between gap-4 flex-wrap">
        <SearchBar />
        <SubmitButton />
      </header>
      
      <main className="flex-1 min-h-0 flex flex-col">
        {isLoading ? (
          <LoadingSpinner message="Loading characters..." />
        ) : (
          <VirtualizedTable data={filteredData} />
        )}
      </main>
    </div>
  )
}

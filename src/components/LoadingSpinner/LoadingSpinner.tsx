import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSpinner } from '@fortawesome/free-solid-svg-icons'

interface LoadingSpinnerProps {
  message?: string
}

export function LoadingSpinner({ message = 'Loading...' }: LoadingSpinnerProps) {
  return (
    <div className="flex flex-col items-center justify-center p-12 gap-4" role="status" aria-live="polite">
      <FontAwesomeIcon
        icon={faSpinner}
        className="text-blue-500 text-4xl animate-spin"
        aria-hidden="true"
      />
      <p className="text-sm text-slate-500 dark:text-slate-400 m-0">{message}</p>
    </div>
  )
}

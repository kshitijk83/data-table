export const LOCATIONS = ['Konoha', 'Suna', 'Kiri', 'Iwa', 'Kumo'] as const
export type Location = typeof LOCATIONS[number]

export const HEALTH_STATUSES = ['Healthy', 'Injured', 'Critical'] as const
export type HealthStatus = typeof HEALTH_STATUSES[number]

export interface Character {
  id: string
  name: string
  location: Location
  health: HealthStatus
  power: number
}

export type SortDirection = 'asc' | 'desc' | null

export interface TableState {
  // Data
  characters: Character[]
  isLoading: boolean
  error: string | null
  
  // Filters
  searchQuery: string
  healthFilters: Set<HealthStatus>
  
  // Sorting
  sortDirection: SortDirection
  
  // Selection
  selectedIds: Set<string>
}

export interface TableActions {
  // Data actions
  setCharacters: (characters: Character[]) => void
  setLoading: (isLoading: boolean) => void
  setError: (error: string | null) => void
  
  // Filter actions
  setSearchQuery: (query: string) => void
  toggleHealthFilter: (status: HealthStatus) => void
  setHealthFilters: (filters: Set<HealthStatus>) => void
  
  // Sort actions
  toggleSort: () => void
  
  // Selection actions
  toggleSelection: (id: string) => void
  selectAll: (ids: string[]) => void
  clearSelection: () => void
  toggleSelectAll: (filteredIds: string[]) => void
}

export type TableStore = TableState & TableActions

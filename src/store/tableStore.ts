import { create } from 'zustand'
import { Character, HealthStatus, HEALTH_STATUSES, TableStore } from '@/types'

export const useTableStore = create<TableStore>((set, get) => ({
  // Initial state
  characters: [],
  isLoading: false,
  error: null,
  searchQuery: '',
  healthFilters: new Set<HealthStatus>(HEALTH_STATUSES),
  sortDirection: null,
  selectedIds: new Set<string>(),

  // Data actions
  setCharacters: (characters: Character[]) => set({ characters }),
  setLoading: (isLoading: boolean) => set({ isLoading }),
  setError: (error: string | null) => set({ error }),

  // Filter actions
  setSearchQuery: (query: string) => set({ searchQuery: query.toLowerCase() }),
  
  toggleHealthFilter: (status: HealthStatus) => {
    const { healthFilters } = get()
    const newFilters = new Set(healthFilters)
    
    if (newFilters.has(status)) {
      // Don't allow removing the last filter
      if (newFilters.size > 1) {
        newFilters.delete(status)
      }
    } else {
      newFilters.add(status)
    }
    
    set({ healthFilters: newFilters })
  },
  
  setHealthFilters: (filters: Set<HealthStatus>) => set({ healthFilters: filters }),

  // Sort actions
  toggleSort: () => {
    const { sortDirection } = get()
    let newDirection: 'asc' | 'desc' | null
    
    if (sortDirection === null) {
      newDirection = 'asc'
    } else if (sortDirection === 'asc') {
      newDirection = 'desc'
    } else {
      newDirection = null
    }
    
    set({ sortDirection: newDirection })
  },

  // Selection actions
  toggleSelection: (id: string) => {
    const { selectedIds } = get()
    const newSelectedIds = new Set(selectedIds)
    
    if (newSelectedIds.has(id)) {
      newSelectedIds.delete(id)
    } else {
      newSelectedIds.add(id)
    }
    
    set({ selectedIds: newSelectedIds })
  },
  
  selectAll: (ids: string[]) => {
    set({ selectedIds: new Set(ids) })
  },
  
  clearSelection: () => {
    set({ selectedIds: new Set() })
  },
  
  toggleSelectAll: (filteredIds: string[]) => {
    const { selectedIds } = get()
    const allSelected = filteredIds.every(id => selectedIds.has(id))
    
    if (allSelected) {
      // Deselect all filtered items
      const newSelectedIds = new Set(selectedIds)
      filteredIds.forEach(id => newSelectedIds.delete(id))
      set({ selectedIds: newSelectedIds })
    } else {
      // Select all filtered items
      const newSelectedIds = new Set(selectedIds)
      filteredIds.forEach(id => newSelectedIds.add(id))
      set({ selectedIds: newSelectedIds })
    }
  },
}))

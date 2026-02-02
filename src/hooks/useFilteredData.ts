import { useMemo } from 'react'
import { useTableStore } from '@/store'
import { Character } from '@/types'

export function useFilteredData(): Character[] {
  const { characters, searchQuery, healthFilters, sortDirection } = useTableStore()

  const filteredData = useMemo(() => {
    let result = characters

    // Filter by health status
    result = result.filter(char => healthFilters.has(char.health))

    // Filter by search query (name or location)
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      result = result.filter(
        char =>
          char.name.toLowerCase().includes(query) ||
          char.location.toLowerCase().includes(query)
      )
    }

    // Sort by power
    if (sortDirection) {
      result = [...result].sort((a, b) => {
        if (sortDirection === 'asc') {
          return a.power - b.power
        } else {
          return b.power - a.power
        }
      })
    }

    return result
  }, [characters, searchQuery, healthFilters, sortDirection])

  return filteredData
}

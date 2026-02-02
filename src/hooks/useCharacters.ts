import { useEffect } from 'react'
import { useTableStore } from '@/store'
import { Character } from '@/types'

const API_URL = import.meta.env.VITE_API_URL || '/api/characters'

export function useCharacters() {
  const { setCharacters, setLoading, setError, characters, isLoading, error } = useTableStore()

  useEffect(() => {
    const fetchCharacters = async () => {
      setLoading(true)
      setError(null)

      try {
        const response = await fetch(API_URL)
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }
        
        const data: Character[] = await response.json()
        setCharacters(data)
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to fetch characters'
        setError(message)
        console.error('Error fetching characters:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchCharacters()
  }, [setCharacters, setLoading, setError])

  return { characters, isLoading, error }
}

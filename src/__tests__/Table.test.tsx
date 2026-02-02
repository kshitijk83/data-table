import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TableContainer } from '@/components/Table'
import { useTableStore } from '@/store'

// Mock data
const mockCharacters = [
  { id: '1', name: 'Naruto Uzumaki', location: 'Konoha', health: 'Healthy' as const, power: 9000 },
  { id: '2', name: 'Sasuke Uchiha', location: 'Konoha', health: 'Injured' as const, power: 8500 },
  { id: '3', name: 'Gaara', location: 'Suna', health: 'Critical' as const, power: 7000 },
  { id: '4', name: 'Hinata Hyuga', location: 'Konoha', health: 'Healthy' as const, power: 6000 },
  { id: '5', name: 'Temari', location: 'Suna', health: 'Healthy' as const, power: 5500 },
]

// Mock fetch
global.fetch = vi.fn()

// Mock ResizeObserver for virtualization
class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}
global.ResizeObserver = ResizeObserverMock

// Mock Element.getBoundingClientRect for virtualization
const mockGetBoundingClientRect = vi.fn(() => ({
  width: 800,
  height: 600,
  top: 0,
  left: 0,
  bottom: 600,
  right: 800,
  x: 0,
  y: 0,
  toJSON: () => {},
}))

describe('Character Table', () => {
  beforeEach(() => {
    // Reset store state
    useTableStore.setState({
      characters: [],
      isLoading: false,
      error: null,
      searchQuery: '',
      healthFilters: new Set(['Healthy', 'Injured', 'Critical']),
      sortDirection: null,
      selectedIds: new Set(),
    })

    // Reset fetch mock
    vi.mocked(fetch).mockReset()
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      json: async () => mockCharacters,
    } as Response)

    // Mock getBoundingClientRect for all elements
    Element.prototype.getBoundingClientRect = mockGetBoundingClientRect

    // Mock scrollHeight for virtualization
    Object.defineProperty(HTMLElement.prototype, 'scrollHeight', {
      configurable: true,
      value: 600,
    })
    Object.defineProperty(HTMLElement.prototype, 'clientHeight', {
      configurable: true,
      value: 600,
    })
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Data Loading', () => {
    it('should show loading spinner while fetching data', async () => {
      // Delay the response
      vi.mocked(fetch).mockImplementation(() => 
        new Promise(resolve => 
          setTimeout(() => resolve({
            ok: true,
            json: async () => mockCharacters,
          } as Response), 100)
        )
      )

      render(<TableContainer />)
      
      expect(screen.getByText(/loading/i)).toBeInTheDocument()
    })

    it('should display characters after loading', async () => {
      render(<TableContainer />)

      // Wait for the table to render and verify data loaded
      await waitFor(() => {
        expect(screen.getByText('5 rows')).toBeInTheDocument()
      })
      
      // Verify the table structure is correct
      expect(screen.getByRole('table')).toHaveAttribute('aria-rowcount', '5')
      
      // Verify data is in the store
      const state = useTableStore.getState()
      expect(state.characters.length).toBe(5)
      expect(state.characters[0].name).toBe('Naruto Uzumaki')
    })

    it('should show error state when fetch fails', async () => {
      vi.mocked(fetch).mockRejectedValue(new Error('Network error'))

      render(<TableContainer />)

      await waitFor(() => {
        expect(screen.getByText(/failed to load/i)).toBeInTheDocument()
      })
    })
  })

  describe('Search Functionality', () => {
    it('should filter characters by name when typing in search', async () => {
      const user = userEvent.setup()
      render(<TableContainer />)

      await waitFor(() => {
        expect(screen.getByText('5 rows')).toBeInTheDocument()
      })

      const searchInput = screen.getByPlaceholderText(/search characters/i)
      await user.type(searchInput, 'naruto')

      // Row count should update
      await waitFor(() => {
        expect(screen.getByText('1 rows')).toBeInTheDocument()
      })
    })

    it('should filter characters by location', async () => {
      const user = userEvent.setup()
      render(<TableContainer />)

      await waitFor(() => {
        expect(screen.getByText('5 rows')).toBeInTheDocument()
      })

      const searchInput = screen.getByPlaceholderText(/search characters/i)
      await user.type(searchInput, 'suna')

      await waitFor(() => {
        expect(screen.getByText('2 rows')).toBeInTheDocument()
      })
    })

    it('should be case insensitive', async () => {
      const user = userEvent.setup()
      render(<TableContainer />)

      await waitFor(() => {
        expect(screen.getByText('5 rows')).toBeInTheDocument()
      })

      const searchInput = screen.getByPlaceholderText(/search characters/i)
      await user.type(searchInput, 'KONOHA')

      // Should find 3 Konoha characters
      await waitFor(() => {
        expect(screen.getByText('3 rows')).toBeInTheDocument()
      })
    })

    it('should update row count after filtering', async () => {
      const user = userEvent.setup()
      render(<TableContainer />)

      await waitFor(() => {
        expect(screen.getByText('5 rows')).toBeInTheDocument()
      })

      const searchInput = screen.getByPlaceholderText(/search characters/i)
      await user.type(searchInput, 'suna')

      expect(screen.getByText('2 rows')).toBeInTheDocument()
    })
  })

  describe('Health Filter', () => {
    it('should filter by health status when checkbox is toggled', async () => {
      const user = userEvent.setup()
      render(<TableContainer />)

      await waitFor(() => {
        expect(screen.getByText('5 rows')).toBeInTheDocument()
      })

      // Open filter dropdown
      const filterButton = screen.getByLabelText(/filter by health/i)
      await user.click(filterButton)

      // Uncheck "Healthy" to filter
      const healthyCheckbox = screen.getByLabelText(/filter by healthy/i)
      await user.click(healthyCheckbox)

      // Should show 2 rows (1 Injured + 1 Critical)
      await waitFor(() => {
        expect(screen.getByText('2 rows')).toBeInTheDocument()
      })
    })
  })

  describe('Sorting', () => {
    it('should sort by power ascending when sort button is clicked', async () => {
      const user = userEvent.setup()
      render(<TableContainer />)

      await waitFor(() => {
        expect(screen.getByText('5 rows')).toBeInTheDocument()
      })

      const sortButton = screen.getByRole('button', { name: /sort by power/i })
      await user.click(sortButton)

      // Check that store was updated
      const state = useTableStore.getState()
      expect(state.sortDirection).toBe('asc')
    })

    it('should toggle sort direction on subsequent clicks', async () => {
      const user = userEvent.setup()
      render(<TableContainer />)

      await waitFor(() => {
        expect(screen.getByText('5 rows')).toBeInTheDocument()
      })

      const sortButton = screen.getByRole('button', { name: /sort by power/i })
      
      // First click - ascending
      await user.click(sortButton)
      expect(useTableStore.getState().sortDirection).toBe('asc')
      
      // Second click - descending
      await user.click(sortButton)
      expect(useTableStore.getState().sortDirection).toBe('desc')
      
      // Third click - no sort
      await user.click(sortButton)
      expect(useTableStore.getState().sortDirection).toBe(null)
    })
  })

  describe('Selection', () => {
    it('should select all visible rows when header checkbox is clicked', async () => {
      const user = userEvent.setup()
      render(<TableContainer />)

      await waitFor(() => {
        expect(screen.getByText('5 rows')).toBeInTheDocument()
      })

      const selectAllCheckbox = screen.getByLabelText(/select all/i)
      await user.click(selectAllCheckbox)

      const state = useTableStore.getState()
      expect(state.selectedIds.size).toBe(5)
    })

    it('should log selected IDs when submit is clicked', async () => {
      const consoleSpy = vi.spyOn(console, 'log')
      const user = userEvent.setup()
      render(<TableContainer />)

      await waitFor(() => {
        expect(screen.getByText('5 rows')).toBeInTheDocument()
      })

      // Select all characters
      const selectAllCheckbox = screen.getByLabelText(/select all/i)
      await user.click(selectAllCheckbox)

      // Click submit
      const submitButton = screen.getByRole('button', { name: /submit/i })
      await user.click(submitButton)

      expect(consoleSpy).toHaveBeenCalledWith('Selected IDs:', expect.arrayContaining(['1', '2', '3', '4', '5']))
      consoleSpy.mockRestore()
    })

    it('should only log visible selected IDs when filters are applied', async () => {
      const consoleSpy = vi.spyOn(console, 'log')
      const user = userEvent.setup()
      render(<TableContainer />)

      await waitFor(() => {
        expect(screen.getByText('5 rows')).toBeInTheDocument()
      })

      // Select all characters
      const selectAllCheckbox = screen.getByLabelText(/select all/i)
      await user.click(selectAllCheckbox)

      // Filter to only show Suna characters
      const searchInput = screen.getByPlaceholderText(/search characters/i)
      await user.type(searchInput, 'suna')

      await waitFor(() => {
        expect(screen.getByText('2 rows')).toBeInTheDocument()
      })

      // Click submit - should only log Gaara and Temari's IDs
      const submitButton = screen.getByRole('button', { name: /submit/i })
      await user.click(submitButton)

      expect(consoleSpy).toHaveBeenCalledWith('Selected IDs:', expect.arrayContaining(['3', '5']))
      expect(consoleSpy).toHaveBeenCalledWith('Selected IDs:', expect.not.arrayContaining(['1', '2', '4']))
      consoleSpy.mockRestore()
    })
  })

  describe('Accessibility', () => {
    it('should have proper table role attributes', async () => {
      render(<TableContainer />)

      await waitFor(() => {
        expect(screen.getByRole('table')).toBeInTheDocument()
      })

      expect(screen.getByRole('table')).toHaveAttribute('aria-label', 'Characters table')
    })

    it('should have accessible search input', async () => {
      render(<TableContainer />)

      await waitFor(() => {
        expect(screen.getByText('5 rows')).toBeInTheDocument()
      })

      const searchInput = screen.getByRole('searchbox')
      expect(searchInput).toHaveAttribute('aria-label')
    })

    it('should announce row count changes', async () => {
      render(<TableContainer />)

      await waitFor(() => {
        expect(screen.getByText('5 rows')).toBeInTheDocument()
      })

      const rowCountElement = screen.getByText('5 rows').closest('[role="status"]')
      expect(rowCountElement).toHaveAttribute('aria-live', 'polite')
    })
  })
})

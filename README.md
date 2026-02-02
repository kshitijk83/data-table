# Character Table

A performant React table that renders 1000+ rows efficiently with virtualization, supporting selection, filtering, sorting, and searching.

## Features

- **Virtualized Rendering**: Uses `@tanstack/react-virtual` to efficiently render only visible rows
- **Real-time Search**: Filter characters by name or location as you type
- **Health Status Filter**: Multi-select dropdown to filter by Healthy, Injured, or Critical status
- **Power Sorting**: Sort by power level (ascending/descending) with visual indicators
- **Row Selection**: Select individual rows or all visible rows with checkbox support
- **State Management**: Clean state management with Zustand
- **TypeScript**: Fully typed with well-defined interfaces
- **Accessibility**: ARIA labels, keyboard navigation, and screen reader support
- **Responsive Design**: Works on desktop and adapts to different screen sizes
- **Dark Mode**: Automatic dark mode support based on system preferences

## Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Utility-first CSS framework
- **Zustand** - State management
- **@tanstack/react-virtual** - Virtualization
- **Vitest** - Testing framework
- **Testing Library** - Component testing
- **JSON Server** - Mock API server

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd character-table
```

2. Install dependencies:
```bash
npm install
```

3. Generate sample data (1200 characters):
```bash
npm run generate-data
```

### Running the Application

You need to run both the JSON server and the development server:

1. **Start the JSON Server** (in one terminal):
```bash
npm run server
```
This starts the mock API at `http://localhost:3001`

2. **Start the Development Server** (in another terminal):
```bash
npm run dev
```
This starts the app at `http://localhost:5173`

### Running Tests

```bash
# Run tests in watch mode
npm run test

# Run tests once
npm run test:run
```

## Project Structure

```
src/
├── components/
│   ├── Table/
│   │   ├── TableContainer.tsx      # Main container, data fetching
│   │   ├── VirtualizedTable.tsx    # Virtualized list with @tanstack/react-virtual
│   │   ├── TableHeader.tsx         # Header with sort/filter controls
│   │   └── TableRow.tsx            # Individual row with checkbox
│   ├── SearchBar/
│   │   └── SearchBar.tsx           # Search input component
│   ├── HealthFilter/
│   │   └── HealthFilterDropdown.tsx # Health status filter dropdown
│   ├── SubmitButton/
│   │   └── SubmitButton.tsx        # Submit selected rows button
│   └── LoadingSpinner/
│       └── LoadingSpinner.tsx      # Loading state component
├── store/
│   └── tableStore.ts               # Zustand store for table state
├── hooks/
│   ├── useCharacters.ts            # Data fetching hook
│   └── useFilteredData.ts          # Computed filtered/sorted data
├── types/
│   └── character.ts                # TypeScript interfaces
├── __tests__/
│   └── Table.test.tsx              # Component tests
└── test/
    └── setup.ts                    # Test setup file
```

## Architecture

### State Management

The application uses Zustand for state management with a single store that manages:

- **Data State**: `characters`, `isLoading`, `error`
- **Filter State**: `searchQuery`, `healthFilters` (Set of health statuses)
- **Sort State**: `sortDirection` ('asc' | 'desc' | null)
- **Selection State**: `selectedIds` (Set of character IDs)

### Data Flow

```
API → useCharacters hook → Zustand store → useFilteredData hook → VirtualizedTable
                              ↑
                    User interactions (search, filter, sort, select)
```

### Filtering Pipeline

Filtering, sorting, and searching are implemented in `useFilteredData` hook without any external library:

```typescript
const filteredData = useMemo(() => {
  return characters
    .filter(char => healthFilters.has(char.health))
    .filter(char => 
      char.name.toLowerCase().includes(searchQuery) ||
      char.location.toLowerCase().includes(searchQuery)
    )
    .sort((a, b) => {
      if (!sortDirection) return 0;
      return sortDirection === 'asc' ? a.power - b.power : b.power - a.power;
    });
}, [characters, healthFilters, searchQuery, sortDirection]);
```

## API

### Data Format

```json
{
  "id": "abc123",
  "name": "Naruto Uzumaki",
  "location": "Konoha",
  "health": "Healthy",
  "power": 9000
}
```

### Locations
- Konoha
- Suna
- Kiri
- Iwa
- Kumo

### Health Statuses
- Healthy
- Injured
- Critical

### Power Range
- Minimum: 100
- Maximum: 10,000

## Usage

### Search
Type in the search bar to filter characters by name or location. Search is case-insensitive and updates in real-time.

### Filter by Health
Click the filter icon next to "Health" column header to open the dropdown. Check/uncheck health statuses to filter the table.

### Sort by Power
Click on "Power" column header to cycle through sort states:
1. No sort (default)
2. Ascending (lowest power first)
3. Descending (highest power first)

### Select Rows
- Click individual row checkboxes to select/deselect
- Click the header checkbox to select/deselect all visible (filtered) rows
- Click "Submit" to log selected IDs to console

**Note**: When filters are applied, the Submit button only logs IDs of rows that are currently visible.

## Testing

Tests cover:
- Data loading and error states
- Search functionality (by name and location)
- Health filter dropdown
- Power sorting (ascending/descending toggle)
- Row selection (individual and select all)
- Selection behavior with filters applied
- Accessibility attributes

## Accessibility

- All interactive elements have ARIA labels
- Keyboard navigation support (Tab, Enter, Space)
- Screen reader announcements for dynamic content
- Focus management for dropdown menus
- Proper table semantics with role attributes
- Support for prefers-reduced-motion

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run server` | Start JSON server on port 3001 |
| `npm run generate-data` | Generate 1200 sample characters |
| `npm run test` | Run tests in watch mode |
| `npm run test:run` | Run tests once |
| `npm run lint` | Run ESLint |

## License

MIT

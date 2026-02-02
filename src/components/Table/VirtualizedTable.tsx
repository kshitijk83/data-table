import { useRef } from 'react'
import { useVirtualizer } from '@tanstack/react-virtual'
import { Character } from '@/types'
import { TableRow } from './TableRow'
import { TableHeader } from './TableHeader'

interface VirtualizedTableProps {
  data: Character[]
}

const ROW_HEIGHT = 48
const OVERSCAN = 5

export function VirtualizedTable({ data }: VirtualizedTableProps) {
  const parentRef = useRef<HTMLDivElement>(null)

  const virtualizer = useVirtualizer({
    count: data.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => ROW_HEIGHT,
    overscan: OVERSCAN,
  })

  const virtualItems = virtualizer.getVirtualItems()

  return (
    <div className="flex flex-col h-full border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden bg-white dark:bg-slate-900">
      <table className="w-full border-collapse table-fixed" aria-label="Characters table" aria-rowcount={data.length}>
        <colgroup>
          <col className="w-[60px]" />
          <col className="w-[25%]" />
          <col className="w-[20%]" />
          <col className="w-[20%]" />
          <col className="w-[20%]" />
        </colgroup>
        <TableHeader />
      </table>
      
      <div
        ref={parentRef}
        className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-thin"
      >
        <div
          style={{
            height: `${virtualizer.getTotalSize()}px`,
            width: '100%',
            position: 'relative',
          }}
        >
          <table className="w-full border-collapse table-fixed">
            <tbody>
              {virtualItems.map((virtualItem) => {
                const character = data[virtualItem.index]
                return (
                  <TableRow
                    key={character.id}
                    character={character}
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: `${virtualItem.size}px`,
                      transform: `translateY(${virtualItem.start}px)`,
                    }}
                  />
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="py-3 px-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" role="status" aria-live="polite">
        <span className="text-sm text-slate-500 dark:text-slate-400">{data.length.toLocaleString()} rows</span>
      </div>
    </div>
  )
}

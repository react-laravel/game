import { memo, type MouseEvent } from 'react'
import type { Cell, DifficultyConfig } from '../types'

interface MinesweeperBoardProps {
  board: Cell[][]
  config: DifficultyConfig
  onCellClick: (row: number, col: number) => void
  onCellRightClick: (event: MouseEvent<HTMLButtonElement>, row: number, col: number) => void
  onTouchStart: (row: number, col: number) => void
  onTouchEnd: () => void
}

const NUMBER_COLORS = [
  '',
  'text-blue-700 dark:text-blue-300',
  'text-green-700 dark:text-green-300',
  'text-red-700 dark:text-red-300',
  'text-purple-700 dark:text-purple-300',
  'text-yellow-700 dark:text-yellow-300',
  'text-pink-700 dark:text-pink-300',
  'text-stone-700 dark:text-stone-300',
  'text-foreground',
]

function getCellContent(cell: Cell): string {
  if (cell.state === 'flagged') return '🚩'
  if (cell.state === 'questioned') return '?'
  if (cell.state === 'hidden') return ''
  if (cell.isMine) return '💣'
  return cell.neighborCount === 0 ? '' : cell.neighborCount.toString()
}

function getCellAriaLabel(cell: Cell, rowIndex: number, colIndex: number): string {
  const position = `扫雷格子 ${rowIndex + 1}-${colIndex + 1}`
  if (cell.state === 'flagged') return `${position}，已插旗`
  if (cell.state === 'questioned') return `${position}，问号`
  if (cell.state === 'revealed') {
    if (cell.isMine) return `${position}，地雷`
    if (cell.neighborCount === 0) return `${position}，已翻开`
    return `${position}，周围 ${cell.neighborCount} 颗雷`
  }
  return position
}

function getCellStyle(cell: Cell): string {
  const baseStyle =
    'flex aspect-square w-full cursor-pointer select-none items-center justify-center rounded border border-border text-sm font-bold tabular-nums transition-colors'

  if (cell.state === 'hidden') {
    return `${baseStyle} bg-muted shadow-xs hover:border-primary hover:bg-accent`
  }
  if (cell.state === 'flagged') {
    return `${baseStyle} bg-amber-200 dark:bg-amber-700`
  }
  if (cell.state === 'questioned') {
    return `${baseStyle} bg-muted text-sky-700 dark:text-sky-300`
  }
  if (cell.isMine) {
    return `${baseStyle} bg-red-500 text-white`
  }

  return `${baseStyle} border-transparent bg-card ${NUMBER_COLORS[cell.neighborCount] ?? ''}`
}

const MinesweeperCell = memo(function MinesweeperCell({
  cell,
  rowIndex,
  colIndex,
  onCellClick,
  onCellRightClick,
  onTouchStart,
  onTouchEnd,
}: Omit<MinesweeperBoardProps, 'board' | 'config'> & {
  cell: Cell
  rowIndex: number
  colIndex: number
}) {
  return (
    <button
      type="button"
      aria-label={getCellAriaLabel(cell, rowIndex, colIndex)}
      className={getCellStyle(cell)}
      onClick={() => onCellClick(rowIndex, colIndex)}
      onContextMenu={event => onCellRightClick(event, rowIndex, colIndex)}
      onTouchStart={() => onTouchStart(rowIndex, colIndex)}
      onTouchEnd={onTouchEnd}
      onTouchCancel={onTouchEnd}
      onMouseDown={event => {
        if (event.button === 1 || event.button === 2) event.preventDefault()
      }}
    >
      {getCellContent(cell)}
    </button>
  )
})

export function MinesweeperBoard({
  board,
  config,
  onCellClick,
  onCellRightClick,
  onTouchStart,
  onTouchEnd,
}: MinesweeperBoardProps) {
  if (board.length === 0 || !board[0]?.length) {
    return (
      <div className="text-muted-foreground flex h-32 items-center justify-center">
        正在初始化游戏...
      </div>
    )
  }

  return (
    <div className="w-full overflow-x-auto">
      <div
        data-testid="minesweeper-board"
        className="mx-auto grid w-full gap-0.5 rounded-2xl border border-border bg-card p-2 shadow-sm"
        style={{
          gridTemplateColumns: `repeat(${config.cols}, minmax(0, 1fr))`,
          maxWidth: config.cols * 38 + 16,
          minWidth: config.cols * 24 + 16,
          touchAction: 'manipulation',
        }}
        onContextMenu={event => event.preventDefault()}
      >
        {board.map((row, rowIndex) =>
          row.map((cell, colIndex) => (
            <MinesweeperCell
              key={`${rowIndex}-${colIndex}`}
              cell={cell}
              rowIndex={rowIndex}
              colIndex={colIndex}
              onCellClick={onCellClick}
              onCellRightClick={onCellRightClick}
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
            />
          ))
        )}
      </div>
    </div>
  )
}

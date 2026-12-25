import React, { memo } from 'react'
import { Board, Tetromino } from '../types'
import { createDisplayBoard } from '../utils'

interface GameBoardProps {
  board: Board
  currentPiece: Tetromino | null
}

export const GameBoard = memo<GameBoardProps>(({ board, currentPiece }) => {
  const displayBoard = createDisplayBoard(board, currentPiece)

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-stone-900 p-1.5">
      <div className="relative">
        {displayBoard.map((row, y) => (
          <div key={y} className="flex">
            {row.map((cell, x) => (
              <div
                key={`${y}-${x}`}
                className="aspect-square min-w-0 flex-1 border border-white/[0.045]"
                style={{
                  backgroundColor: cell || '#20211e',
                }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
})

GameBoard.displayName = 'GameBoard'

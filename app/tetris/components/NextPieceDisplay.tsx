import React, { memo } from 'react'
import { Tetromino } from '../types'

interface NextPieceDisplayProps {
  nextPiece: Tetromino | null
  isClient: boolean
}

export const NextPieceDisplay = memo<NextPieceDisplayProps>(({ nextPiece, isClient }) => {
  if (!isClient || !nextPiece) {
    return <div className="text-sm text-muted-foreground">加载中...</div>
  }

  return (
    <div className="rounded-xl bg-muted p-2.5 sm:p-3">
      <div className="mb-2 text-xs font-medium text-muted-foreground">
        下一个
      </div>
      <div className="flex min-h-16 items-center justify-center rounded-lg bg-stone-800">
        <div className="flex flex-col items-center gap-0">
          {nextPiece.shape.map((row, y) => (
            <div key={y} className="flex">
              {row.map((cell, x) => (
                <div
                  key={`${y}-${x}`}
                  className="size-3.5 sm:size-4"
                  style={{
                    backgroundColor: cell ? nextPiece.color : 'transparent',
                  }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
})

NextPieceDisplay.displayName = 'NextPieceDisplay'

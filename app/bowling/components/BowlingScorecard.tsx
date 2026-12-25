'use client'

import type { ReactNode } from 'react'
import { GameHeader } from '@/components/layout/GameHeader'
import { TOTAL_FRAMES } from '../utils/scoring'
import type { FrameScore } from '../utils/scoring'

interface BowlingScorecardProps {
  frames: FrameScore[]
  currentFrame: number
  totalScore: number
  gameFinished: boolean
  actions?: ReactNode
}

export function BowlingScorecard({
  frames,
  currentFrame,
  totalScore,
  gameFinished,
  actions,
}: BowlingScorecardProps) {
  return (
    <div
      className="w-full max-w-3xl overflow-hidden rounded-2xl border border-border bg-card/95 text-foreground shadow-md"
      onKeyDown={event => event.stopPropagation()}
      onKeyUp={event => event.stopPropagation()}
    >
      <GameHeader
        compact
        gameId="bowling"
        className="pt-0 [&_a]:pointer-events-auto [&_button]:pointer-events-auto"
        actions={
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="text-xs text-muted-foreground">
              {gameFinished ? '十局结束' : `第 ${currentFrame} 局`}
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xs text-muted-foreground">总分</span>
              <strong className="text-lg tabular-nums text-primary">{totalScore}</strong>
            </div>
            {actions}
          </div>
        }
      />
      <div className="grid grid-cols-10 border-t border-border text-center">
        {frames.map((frame, index) => {
          const active = !gameFinished && index === currentFrame - 1
          const tenth = index === TOTAL_FRAMES - 1
          return (
            <div
              key={index}
              aria-current={active ? 'step' : undefined}
              className={`min-w-0 border-border ${index > 0 ? 'border-l' : ''} ${
                active ? 'bg-primary/10' : ''
              }`}
            >
              <div className="border-b border-border py-0.5 text-[10px] font-medium text-muted-foreground">
                {index + 1}
              </div>
              <div className={`grid h-5 sm:h-6 ${tenth ? 'grid-cols-3' : 'grid-cols-2'}`}>
                {frame.marks.map((mark, markIndex) => (
                  <div
                    key={`${index}-${markIndex}`}
                    className={`flex items-center justify-center border-border text-[11px] font-medium tabular-nums sm:text-sm ${
                      markIndex > 0 ? 'border-l' : ''
                    }`}
                  >
                    {mark}
                  </div>
                ))}
              </div>
              <div className="min-h-4 border-t border-border text-xs font-bold tabular-nums text-foreground sm:text-sm">
                {frame.cumulative ?? ''}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

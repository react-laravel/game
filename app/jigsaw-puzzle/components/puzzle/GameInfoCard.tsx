import React, { memo } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { GameStat } from '@/components/game'
import { Eye } from 'lucide-react'
import { Timer } from './Timer'
import type { PuzzlePiece } from '@/app/jigsaw-puzzle/utils/puzzleUtils'

interface GameInfoCardProps {
  pieces: PuzzlePiece[]
  startTime: Date
  isComplete: boolean
  showFloatingReference: boolean
  onToggleReference: () => void
  onReset: () => void
}

export const GameInfoCard = memo<GameInfoCardProps>(
  ({ pieces, startTime, isComplete, showFloatingReference, onToggleReference, onReset }) => {
    const placedCount = pieces.filter(p => p.isPlaced).length
    const totalCount = pieces.length
    const progress = totalCount > 0 ? (placedCount / totalCount) * 100 : 0

    return (
      <Card className="w-full max-w-4xl p-3 sm:p-4">
        <div className="flex flex-col space-y-3">
          {/* 主要游戏信息 */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <GameStat label="已完成" value={`${placedCount}/${totalCount}`} />
            <Timer startTime={startTime} isComplete={isComplete} />
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={onToggleReference}
                aria-pressed={showFloatingReference}
                className="flex items-center gap-1"
              >
                <Eye className="h-3 w-3" />
                {showFloatingReference ? '隐藏' : '显示'}参考
              </Button>
              <Button variant="outline" size="sm" onClick={onReset}>
                重新开始
              </Button>
            </div>
          </div>

          {/* 进度条 */}
          <div>
            <div className="mb-1 flex items-center justify-between">
              <span className="text-xs text-muted-foreground">完成进度</span>
              <span className="text-xs font-medium text-foreground">{Math.round(progress)}%</span>
            </div>
            <div role="progressbar" aria-label="完成进度" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100} className="h-2 w-full rounded-full bg-muted">
              <div
                className="h-2 rounded-full bg-gradient-to-r from-primary to-primary/75 transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        </div>
      </Card>
    )
  }
)

GameInfoCard.displayName = 'GameInfoCard'

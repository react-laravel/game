import React, { memo } from 'react'
import { GameResultOverlay } from '@/components/game'
import { Button } from '@/components/ui/button'

interface CompletionMessageProps {
  startTime: Date
  bestTime: number
  onReset: () => void
}

export const CompletionMessage = memo<CompletionMessageProps>(
  ({ startTime, bestTime, onReset }) => {
    const completionTime = Math.floor((new Date().getTime() - startTime.getTime()) / 1000)
    const isNewRecord = bestTime > 0 && bestTime === completionTime

    return (
      <div className="fixed inset-0 z-40">
        <GameResultOverlay open eyebrow="完成" title="恭喜完成！">
          <div className="mt-3 text-sm text-muted-foreground">
            <p>用时 {completionTime} 秒</p>
            {isNewRecord && <p className="mt-1 font-medium text-primary">新的最佳时间记录！</p>}
          </div>
          <Button onClick={onReset} className="mt-5 w-full">再玩一次</Button>
        </GameResultOverlay>
      </div>
    )
  }
)

CompletionMessage.displayName = 'CompletionMessage'

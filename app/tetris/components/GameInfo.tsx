import React, { memo } from 'react'

interface GameInfoProps {
  score: number
  lines: number
  level: number
  bestScore: number
}

export const GameInfo = memo<GameInfoProps>(({ score, lines, level, bestScore }) => {
  return (
    <dl className="grid gap-2 rounded-xl bg-muted p-2.5 text-sm sm:p-3">
      {[
        ['分数', score.toLocaleString()],
        ['消行', lines],
        ['等级', level],
        ['最高分', bestScore.toLocaleString()],
      ].map(([label, value]) => (
        <div key={label} className="flex flex-wrap items-baseline justify-between gap-x-1">
          <dt className="text-xs text-muted-foreground">{label}</dt>
          <dd className="font-bold tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  )
})

GameInfo.displayName = 'GameInfo'

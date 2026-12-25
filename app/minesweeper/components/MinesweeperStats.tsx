interface MinesweeperStatsProps {
  gamesPlayed: number
  gamesWon: number
  bestTime: number
}

export function MinesweeperStats({ gamesPlayed, gamesWon, bestTime }: MinesweeperStatsProps) {
  const winRate = gamesPlayed > 0 ? Math.round((gamesWon / gamesPlayed) * 100) : 0

  return (
    <div className="flex w-full max-w-xl flex-wrap justify-center gap-x-5 gap-y-1 text-xs text-muted-foreground">
      <span>游戏: {gamesPlayed}</span>
      <span>胜利: {gamesWon}</span>
      <span>胜率: {winRate}%</span>
      <span>最佳: {bestTime > 0 ? `${bestTime}s` : '—'}</span>
    </div>
  )
}

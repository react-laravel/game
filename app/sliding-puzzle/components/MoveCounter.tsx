import { GameStat } from '@/components/game'

export function MoveCounter({ moves }: { moves: number }) {
  return <GameStat label="移动次数" value={moves} />
}

import { Button } from '@/components/ui/button'
import { GameHud, GameStat } from '@/components/game'
import { DIFFICULTY_LABELS } from '../config'
import type { Difficulty, MinesweeperGameState } from '../types'

interface MinesweeperHeaderProps {
  difficulty: Difficulty
  timer: number
  mineCount: number
  gameState: MinesweeperGameState
  onDifficultyChange: (difficulty: Difficulty) => void
  onReset: () => void
}

export const MINESWEEPER_RULES = [
  '找出所有地雷位置而不踩雷',
  '数字表示周围8个格子的地雷数量',
  '左键点击揭示格子，右键循环标记：旗帜 → 问号 → 取消',
  '手机端可长按格子进行同样的标记循环',
  '问号格子可以左键翻开，旗帜格子不会被翻开',
  '揭示所有非地雷格子即可获胜',
  '点到地雷就失败了',
]

const STATUS = {
  playing: { label: '进行中', icon: '🙂' },
  won: { label: '胜利', icon: '😎' },
  lost: { label: '失败', icon: '😵' },
} as const

export function MinesweeperHeader({
  difficulty,
  timer,
  mineCount,
  gameState,
  onDifficultyChange,
  onReset,
}: MinesweeperHeaderProps) {
  const status = STATUS[gameState]

  return (
    <GameHud className="w-full max-w-xl">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="难度">
          {(Object.keys(DIFFICULTY_LABELS) as Difficulty[]).map(option => (
            <Button
              key={option}
              variant={difficulty === option ? 'default' : 'outline'}
              aria-pressed={difficulty === option}
              size="sm"
              onClick={() => onDifficultyChange(option)}
            >
              {DIFFICULTY_LABELS[option]}
            </Button>
          ))}
        </div>
        <Button onClick={onReset} variant="outline" size="sm">
          重新开始
        </Button>
      </div>

      <div className="mt-3 grid grid-cols-3 divide-x divide-border border-t border-border pt-3">
        <GameStat label="时间" value={`${timer}s`} />
        <GameStat label="地雷" value={mineCount} />
        <GameStat
          label="状态"
          value={<span role="img" aria-label={status.label} title={status.label}>{status.icon}</span>}
        />
      </div>
    </GameHud>
  )
}

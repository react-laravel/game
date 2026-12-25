'use client'

import React, { useMemo, useState, Suspense } from 'react'
import { Button } from '@/components/ui/button'
import { useRouter, useSearchParams } from 'next/navigation'
import dynamic from 'next/dynamic'
import { GameHud, GameResultOverlay, GameStage } from '@/components/game'

const SlidingPuzzle = dynamic(() => import('./components/SlidingPuzzle'), {
  ssr: false,
  loading: () => <div className="p-4 text-center">加载游戏中...</div>,
})

const GAME_RULES = [
  '将打乱的数字方块移动到正确位置',
  '点击与空白方块相邻的方块可以移动它',
  '按照顺序排列所有数字即可获胜',
  '支持键盘方向键控制',
  '可以选择3×3、4×4、5×5三种难度',
  '移动次数越少分数越高',
]

function SlidingPuzzleGame() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const difficulty = useMemo(() => {
    const diffParam = searchParams.get('difficulty')
    if (!diffParam) return 3 as 3 | 4 | 5
    const level = parseInt(diffParam, 10) as 3 | 4 | 5
    return [3, 4, 5].includes(level) ? level : (3 as 3 | 4 | 5)
  }, [searchParams])
  const [gameKey, setGameKey] = useState(0)
  const [completionMessage, setCompletionMessage] = useState('')

  const updateUrlParams = (level: 3 | 4 | 5) => {
    const params = new URLSearchParams()
    params.set('difficulty', level.toString())
    router.replace(`?${params.toString()}`)
  }

  const startGame = (level: 3 | 4 | 5) => {
    setCompletionMessage('')
    setGameKey(prev => prev + 1)
    updateUrlParams(level)
  }

  const restartGame = () => {
    setCompletionMessage('')
    setGameKey(prev => prev + 1)
  }

  const handleGameComplete = () => {
    setCompletionMessage(`恭喜！你完成了 ${difficulty}×${difficulty} 的拼图！`)
  }

  return (
    <GameStage gameId="sliding-puzzle" title="滑块拼图" rules={GAME_RULES} contentClassName="items-center pt-3 sm:pt-5">
      <div className="mx-auto flex w-full max-w-md flex-col">
        <GameHud className="mb-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-1.5" role="group" aria-label="拼图难度">
              {([3, 4, 5] as const).map(level => (
                <Button key={level} size="sm" variant={difficulty === level ? 'default' : 'outline'}
                  aria-pressed={difficulty === level} onClick={() => startGame(level)}>
                  {level}×{level}
                </Button>
              ))}
            </div>
            <Button variant="outline" size="sm" onClick={restartGame}>重新开始</Button>
          </div>
        </GameHud>

        <div className="relative">
          <div className="rounded-2xl border border-border bg-card p-3 shadow-sm sm:p-4">
            <div key={`game-${difficulty}-${gameKey}`}>
              <SlidingPuzzle size={difficulty} onComplete={handleGameComplete} />
            </div>
          </div>

          <GameResultOverlay open={!!completionMessage} eyebrow="完成" title={completionMessage}>
            <Button
              className="mt-5 w-full"
              onClick={restartGame}
            >
              再玩一次
            </Button>
          </GameResultOverlay>
        </div>
      </div>
    </GameStage>
  )
}

export default function SlidingPuzzlePage() {
  return (
    <Suspense fallback={<div className="p-4 text-center">加载中...</div>}>
      <SlidingPuzzleGame />
    </Suspense>
  )
}

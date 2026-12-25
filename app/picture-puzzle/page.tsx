'use client'

import React, { useState, Suspense } from 'react'
import { Button } from '@/components/ui/button'
import dynamic from 'next/dynamic'
import { GameHud, GameStage } from '@/components/game'
import { defaultPuzzleImage, PuzzleImagePicker } from '@/components/game/PuzzleImagePicker'

const PicturePuzzle = dynamic(() => import('./components/PicturePuzzle'), {
  ssr: false,
  loading: () => <div className="p-4 text-center">加载游戏中...</div>,
})

const GAME_RULES = [
  '将打乱的图片方块移动到正确位置',
  '点击与空白方块相邻的方块可以移动它',
  '重新组合完整图片即可获胜',
  '支持键盘方向键控制',
  '可以选择3×3、4×4、5×5三种难度',
  '支持上传自定义图片进行拼图',
]

function PicturePuzzleGame() {
  const [selectedImage, setSelectedImage] = useState(defaultPuzzleImage)
  const [difficulty, setDifficulty] = useState<3 | 4 | 5>(3)
  const [gameKey, setGameKey] = useState(0)

  const startGame = (imageUrl?: string, level?: 3 | 4 | 5) => {
    if (imageUrl) setSelectedImage(imageUrl)
    if (level) setDifficulty(level)
    setGameKey(prev => prev + 1)
  }

  return (
    <GameStage gameId="picture-puzzle" title="图片拼图" rules={GAME_RULES} contentClassName="items-center pt-3 sm:pt-5">
      <div className="mx-auto flex w-full max-w-xl flex-col gap-4">
        <GameHud>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
            <h2 className="text-sm font-semibold">拼图难度</h2>
            <div className="flex gap-1.5">
              {([3, 4, 5] as const).map(level => (
                <Button key={level} variant={difficulty === level ? 'default' : 'outline'} size="sm"
                  aria-pressed={difficulty === level} onClick={() => startGame(undefined, level)}>
                  {level}×{level}
                </Button>
              ))}
            </div>
          </div>
          <PuzzleImagePicker selectedImage={selectedImage} onSelect={startGame} />
        </GameHud>

        <div className="rounded-2xl border border-border bg-card p-3 shadow-sm sm:p-5">
          <PicturePuzzle key={gameKey} imageUrl={selectedImage} size={difficulty} />
        </div>
      </div>
    </GameStage>
  )
}

export default function PicturePuzzlePage() {
  return (
    <Suspense fallback={<div className="p-4 text-center">加载中...</div>}>
      <PicturePuzzleGame />
    </Suspense>
  )
}

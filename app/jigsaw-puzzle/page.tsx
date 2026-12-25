'use client'

import React, { useState, Suspense } from 'react'
import { Slider } from '@/components/ui/slider'
import dynamic from 'next/dynamic'
import { GameHud, GameStage } from '@/components/game'
import { defaultPuzzleImage, PuzzleImagePicker } from '@/components/game/PuzzleImagePicker'

const JigsawPuzzle = dynamic(() => import('./components/JigsawPuzzle'), {
  ssr: false,
  loading: () => <div className="p-4 text-center">加载游戏中...</div>,
})

const GAME_RULES = [
  '将拼图块拖拽到正确的位置',
  '拼图块会自动吸附到正确位置',
  '完成所有拼图块的放置即可获胜',
  '触屏可先点选拼图块，再点选棋盘上的位置',
]

function JigsawPuzzleGame() {
  const [selectedImage, setSelectedImage] = useState(defaultPuzzleImage)
  const [difficulty, setDifficulty] = useState<number>(3)
  const [gameKey, setGameKey] = useState(0)

  const startGame = (imageUrl?: string, level?: number) => {
    if (imageUrl) setSelectedImage(imageUrl)
    if (level) setDifficulty(level)
    setGameKey(prev => prev + 1)
  }

  return (
    <GameStage gameId="jigsaw-puzzle" title="传统拼图" rules={GAME_RULES} contentClassName="items-center pt-3 sm:pt-5">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-4">
        <div className="grid items-stretch gap-3 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <GameHud className="flex flex-col justify-center">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <h2 className="font-semibold">拼图难度</h2>
                <span className="rounded border px-2 py-1 font-mono text-xs">
                  {difficulty}×{difficulty} ({difficulty * difficulty} 块)
                </span>
              </div>
              <Slider
                aria-label="拼图难度"
                value={[difficulty]}
                onValueChange={value => startGame(undefined, value[0])}
                min={2}
                max={8}
                step={1}
                className="h-5 w-full"
              />
              <div className="text-muted-foreground flex justify-between text-xs">
                <span>简单 (2×2)</span>
                <span>中等 (4×4)</span>
                <span>困难 (8×8)</span>
              </div>
            </div>
          </GameHud>

          <GameHud>
            <PuzzleImagePicker selectedImage={selectedImage} onSelect={startGame} />
          </GameHud>
        </div>

        <JigsawPuzzle key={gameKey} imageUrl={selectedImage} size={difficulty} />
      </div>
    </GameStage>
  )
}

export default function JigsawPuzzlePage() {
  return (
    <Suspense fallback={<div className="p-4 text-center">加载中...</div>}>
      <JigsawPuzzleGame />
    </Suspense>
  )
}

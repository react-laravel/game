'use client'

import React, { useState, useEffect, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { useGameStats } from '../hooks/useGameStats'
import { useGameSounds } from '../hooks/useGameSounds'
import { createBoard } from '../../sliding-puzzle/utils/board'

import { GameResultOverlay } from '@/components/game'
import { MoveCounter } from '../../sliding-puzzle/components/MoveCounter'
import { Timer } from '../../sliding-puzzle/components/Timer'

// 图片拼图组件接口
interface PicturePuzzleProps {
  imageUrl: string
  size: 3 | 4 | 5
  onComplete?: () => void
}

// 拼图块接口
interface PuzzlePiece {
  id: number
  currentIndex: number
  correctIndex: number
  isEmpty: boolean
  imageStyle: React.CSSProperties
}

export default function PicturePuzzle({ imageUrl, size, onComplete }: PicturePuzzleProps) {
  const [pieces, setPieces] = useState<PuzzlePiece[]>([])
  const [moves, setMoves] = useState(0)
  const [startTime, setStartTime] = useState(new Date())
  const [isComplete, setIsComplete] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)
  const [imageFailed, setImageFailed] = useState(false)
  const [completedAt, setCompletedAt] = useState<Date | null>(null)
  const { stats, updateStats } = useGameStats(size)
  const { playMoveSound, playCompleteSound } = useGameSounds()

  // 初始化拼图
  const initializePuzzle = useCallback(() => {
    const totalPieces = size * size

    // Numbered tiles use 0 as the blank; picture pieces use the last ID.
    const shuffledOrder = createBoard(size).map(tile => tile === 0 ? totalPieces - 1 : tile - 1)

    // 创建拼图块
    const newPieces: PuzzlePiece[] = shuffledOrder.map((pieceId, currentIndex) => {
      const isEmpty = pieceId === totalPieces - 1
      const correctRow = Math.floor(pieceId / size)
      const correctCol = pieceId % size

      return {
        id: pieceId,
        currentIndex,
        correctIndex: pieceId,
        isEmpty,
        imageStyle: isEmpty
          ? {}
          : {
              backgroundImage: `url(${imageUrl})`,
              backgroundSize: `${size * 100}% ${size * 100}%`,
              backgroundPosition: `${correctCol * 100 / (size - 1)}% ${correctRow * 100 / (size - 1)}%`,
              backgroundRepeat: 'no-repeat',
            },
      }
    })

    setPieces(newPieces)
    setMoves(0)
    setStartTime(new Date())
    setIsComplete(false)
    setCompletedAt(null)
  }, [imageUrl, size])

  // 图片加载完成后初始化拼图
  useEffect(() => {
    const img = new window.Image()
    img.onload = () => {
      setImageLoaded(true)
      setImageFailed(false)
      initializePuzzle()
    }
    img.onerror = () => {
      setImageLoaded(false)
      setImageFailed(true)
    }
    img.src = imageUrl
    return () => {
      img.onload = null
      img.onerror = null
    }
  }, [imageUrl, initializePuzzle])

  // 移动拼图块
  const movePiece = useCallback(
    (clickedIndex: number) => {
      if (isComplete) return

      const emptyPiece = pieces.find(p => p.isEmpty)
      if (!emptyPiece) return

      const emptyIndex = emptyPiece.currentIndex

      // 检查是否可移动（与空白块相邻）
      const isValidMove =
        // 同一行相邻
        (Math.floor(clickedIndex / size) === Math.floor(emptyIndex / size) &&
          Math.abs(clickedIndex - emptyIndex) === 1) ||
        // 同一列相邻
        (clickedIndex % size === emptyIndex % size && Math.abs(clickedIndex - emptyIndex) === size)

      if (!isValidMove) return

      // 交换位置
      const newPieces = pieces.map(piece => {
        if (piece.currentIndex === clickedIndex) {
          return { ...piece, currentIndex: emptyIndex }
        } else if (piece.currentIndex === emptyIndex) {
          return { ...piece, currentIndex: clickedIndex }
        }
        return piece
      })

      setPieces(newPieces)
      setMoves(prev => prev + 1)

      // 播放移动音效
      playMoveSound()

      // 检查是否完成
      const completed = newPieces.every(piece =>
        piece.isEmpty
          ? piece.currentIndex === size * size - 1
          : piece.currentIndex === piece.correctIndex
      )

      if (completed) {
        setIsComplete(true)
        const end = new Date()
        setCompletedAt(end)
        const completionTime = Math.floor((end.getTime() - startTime.getTime()) / 1000)
        updateStats(completionTime, moves + 1) // +1 因为这是最后一步移动
        playCompleteSound()
        onComplete?.()
      }
    },
    [
      pieces,
      isComplete,
      size,
      onComplete,
      moves,
      playCompleteSound,
      startTime,
      updateStats,
      setPieces,
      setMoves,
      setIsComplete,
      playMoveSound,
    ]
  )

  // 键盘控制
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target instanceof Element ? e.target : null
      if (isComplete || !imageLoaded || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey ||
          (target?.closest('button, input, textarea, select, a, [role="dialog"], [role="menu"], [contenteditable="true"]') &&
            !target.closest('[data-puzzle-tile]'))) return
      if (!e.key.startsWith('Arrow')) return
      e.preventDefault()

      const emptyPiece = pieces.find(p => p.isEmpty)
      if (!emptyPiece) return

      const emptyIndex = emptyPiece.currentIndex
      let targetIndex = -1

      switch (e.key) {
        case 'ArrowUp':
          if (emptyIndex < pieces.length - size) {
            targetIndex = emptyIndex + size
          }
          break
        case 'ArrowDown':
          if (emptyIndex >= size) {
            targetIndex = emptyIndex - size
          }
          break
        case 'ArrowLeft':
          if (emptyIndex % size < size - 1) {
            targetIndex = emptyIndex + 1
          }
          break
        case 'ArrowRight':
          if (emptyIndex % size > 0) {
            targetIndex = emptyIndex - 1
          }
          break
      }

      if (targetIndex !== -1) {
        movePiece(targetIndex)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [pieces, isComplete, imageLoaded, size, movePiece])

  if (!imageLoaded) {
    return (
      <div className="grid min-h-48 place-items-center rounded-xl bg-muted px-4 text-center text-sm text-muted-foreground" role="status">
        {imageFailed ? '无法加载这张图片，请选择其他图片或上传本地图片。' : '加载图片中…'}
      </div>
    )
  }

  const completionTime = completedAt && Math.floor((completedAt.getTime() - startTime.getTime()) / 1000)

  return (
    <div className="relative flex flex-col items-center gap-4">
      <div className="grid w-full grid-cols-[1fr_1fr_auto] items-center gap-2 rounded-xl bg-muted px-3 py-2.5">
        <MoveCounter moves={moves} />
        <Timer startTime={startTime} completedAt={completedAt} />
        <Button variant="outline" size="sm" onClick={initializePuzzle}>重新开始</Button>
      </div>
      <div
        role="group"
        aria-label="图片滑块拼图"
        className="grid aspect-square w-full max-w-[25rem] gap-1 rounded-xl border border-border bg-muted p-1.5"
        style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: size * size }, (_, index) => {
          const piece = pieces.find(p => p.currentIndex === index)
          return (
            <button
              key={index}
              type="button"
              data-puzzle-tile
              aria-label={piece?.isEmpty ? '空位' : `图片块 ${(piece?.id ?? index) + 1}`}
              disabled={isComplete || piece?.isEmpty}
              onClick={() => movePiece(index)}
              className={piece?.isEmpty
                ? 'aspect-square rounded-md border border-dashed border-muted-foreground/50'
                : 'aspect-square cursor-pointer rounded-md shadow-sm hover:ring-2 hover:ring-primary'}
              style={piece?.imageStyle}
            />
          )
        })}
      </div>

      {stats.gamesPlayed > 0 && (
        <div className="w-full border-t border-border pt-3 text-sm">
          <h2 className="mb-2 font-semibold">个人记录</h2>
          <dl className="grid grid-cols-3 gap-2 text-sm">
            <div><dt className="text-muted-foreground">最佳时间</dt><dd className="font-semibold tabular-nums">{stats.bestTime ?? '–'} 秒</dd></div>
            <div><dt className="text-muted-foreground">最少移动</dt><dd className="font-semibold tabular-nums">{stats.bestMoves ?? '–'} 次</dd></div>
            <div><dt className="text-muted-foreground">完成次数</dt><dd className="font-semibold tabular-nums">{stats.gamesPlayed}</dd></div>
          </dl>
        </div>
      )}

      <GameResultOverlay open={isComplete} eyebrow="完成" title={`完成 ${size}×${size} 图片拼图`}>
        <p className="mt-2 text-sm text-muted-foreground">用时 {completionTime} 秒，移动 {moves} 次</p>
        {stats.gamesPlayed > 1 && (
          <div className="mt-2 text-sm font-medium text-primary">
            {stats.bestTime === completionTime && <p>新的最佳时间记录！</p>}
            {stats.bestMoves === moves && <p>新的最少移动记录！</p>}
          </div>
        )}
        <Button className="mt-5 w-full" onClick={initializePuzzle}>再玩一次</Button>
      </GameResultOverlay>
    </div>
  )
}

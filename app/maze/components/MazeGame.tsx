'use client'

import { useEffect, useCallback, useRef } from 'react'
import { Printer } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { GameHud, GameResultOverlay, GameStat } from '@/components/game'
import { Slider } from '@/components/ui/slider'
import { getMazeDimensions, MAX_MAZE_SIZE, MIN_MAZE_SIZE } from '../constants'
import { getMazeRenderLayout } from '../generateMaze'
import { printCurrentMaze } from '../printMaze'
import { useMazeStore } from '../store'
import MazeCanvas from './MazeCanvas'
import MazePrintSheet from './MazePrintSheet'

export default function MazeGame() {
  const {
    moveToPosition,
    gameStarted,
    gameCompleted,
    maze,
    mazeSize,
    mazeShape,
    moves,
    gameTime,
    startGame,
    resetGame,
    setMazeSize,
    setMazeShape,
  } = useMazeStore()
  const dimensions = maze.length > 0 ? { cols: maze[0].length, rows: maze.length } : getMazeDimensions(mazeShape, mazeSize)
  const easySize = getMazeDimensions(mazeShape, MIN_MAZE_SIZE)
  const mediumSize = getMazeDimensions(mazeShape, 15)
  const hardSize = getMazeDimensions(mazeShape, MAX_MAZE_SIZE)

  const canvasRef = useRef<HTMLCanvasElement>(null)

  // 进入页面自动开始游戏
  useEffect(() => {
    if (!gameStarted) {
      startGame()
    }
  }, [gameStarted, startGame])

  useEffect(() => () => useMazeStore.getState().interruptAutoMove(), [])

  // 将屏幕坐标转换为迷宫网格坐标
  const screenToMazeCoordinates = useCallback(
    (clientX: number, clientY: number) => {
      if (!canvasRef.current) return null

      const canvas = canvasRef.current
      const rect = canvas.getBoundingClientRect()

      // 获取canvas内的相对坐标
      const x = clientX - rect.left
      const y = clientY - rect.top

      // 计算实际的迷宫渲染区域（与Canvas绘制逻辑保持一致）
      const canvasWidth = rect.width
      const canvasHeight = rect.height
      const { cols, rows, cellSize, mazeRenderWidth, mazeRenderHeight, offsetX, offsetY } =
        getMazeRenderLayout(maze, canvasWidth, canvasHeight, getMazeDimensions(mazeShape, mazeSize))

      // 调整坐标到迷宫渲染区域
      const adjustedX = x - offsetX
      const adjustedY = y - offsetY

      // 转换为网格坐标
      const mazeX = Math.floor(adjustedX / cellSize)
      const mazeY = Math.floor(adjustedY / cellSize)

      // 如果调整后的坐标为负数，说明点击在迷宫区域外，返回null
      if (
        adjustedX < 0 ||
        adjustedY < 0 ||
        adjustedX >= mazeRenderWidth ||
        adjustedY >= mazeRenderHeight
      ) {
        return null
      }

      // 确保坐标在有效范围内
      const clampedX = Math.max(0, Math.min(cols - 1, mazeX))
      const clampedY = Math.max(0, Math.min(rows - 1, mazeY))

      console.log('🎯 坐标转换:', {
        click: { x: clientX, y: clientY },
        canvas: { x, y },
        canvasSize: { width: rect.width, height: rect.height },
        cellSize,
        mazeRender: { width: mazeRenderWidth, height: mazeRenderHeight },
        offset: { x: offsetX, y: offsetY },
        adjusted: { x: adjustedX, y: adjustedY },
        grid: { x: mazeX, y: mazeY },
        clamped: { x: clampedX, y: clampedY },
        maze: { cols, rows },
      })

      return { x: clampedX, y: clampedY }
    },
    [maze, mazeShape, mazeSize]
  )

  // 处理画布点击
  const handleCanvasClick = useCallback(
    (event: MouseEvent) => {
      console.log('🖱️ 画布点击事件:', { gameStarted, gameCompleted })

      if (!gameStarted) {
        // 如果游戏未开始，点击开始游戏
        console.log('🎮 点击开始游戏')
        startGame()
        return
      }

      if (gameCompleted) {
        return
      }

      const coordinates = screenToMazeCoordinates(event.clientX, event.clientY)
      if (!coordinates) return

      console.log('🎯 点击坐标:', coordinates)
      moveToPosition(coordinates.x, coordinates.y)
    },
    [gameStarted, gameCompleted, screenToMazeCoordinates, moveToPosition, startGame]
  )

  // 处理触摸点击
  const handleTouchEnd = useCallback(
    (event: TouchEvent) => {
      if (!gameStarted) {
        // 如果游戏未开始，点击开始游戏
        startGame()
        return
      }

      if (gameCompleted) {
        return
      }

      event.preventDefault()

      if (event.changedTouches.length > 0) {
        const touch = event.changedTouches[0]
        const coordinates = screenToMazeCoordinates(touch.clientX, touch.clientY)
        if (!coordinates) return

        // console.log('🎯 触摸坐标:', coordinates)
        moveToPosition(coordinates.x, coordinates.y)
      }
    },
    [gameStarted, gameCompleted, screenToMazeCoordinates, moveToPosition, startGame]
  )

  // 绑定事件监听器
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    canvas.addEventListener('click', handleCanvasClick)
    canvas.addEventListener('touchend', handleTouchEnd, { passive: false })

    return () => {
      canvas.removeEventListener('click', handleCanvasClick)
      canvas.removeEventListener('touchend', handleTouchEnd)
    }
  }, [handleCanvasClick, handleTouchEnd])

  // 键盘控制
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey ||
        (event.target instanceof Element && event.target.closest(
          'input, textarea, select, button, a, [contenteditable]:not([contenteditable="false"]), [role="dialog"], [role="alertdialog"], [role="slider"], [role="menu"], [role="listbox"], [role="combobox"]'
        ))
      ) return

      const directions: Record<string, 'up' | 'down' | 'left' | 'right'> = {
        ArrowUp: 'up', w: 'up', W: 'up',
        ArrowDown: 'down', s: 'down', S: 'down',
        ArrowLeft: 'left', a: 'left', A: 'left',
        ArrowRight: 'right', d: 'right', D: 'right',
      }
      const direction = directions[event.key]
      const state = useMazeStore.getState()
      if (!direction || !state.gameStarted || state.gameCompleted) return

      event.preventDefault()
      if (state.isAutoMoving) state.interruptAutoMove()
      state.moveBall(direction)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handlePrint = () => {
    if (maze.length === 0) {
      startGame()
    }
    window.requestAnimationFrame(() => {
      printCurrentMaze()
    })
  }

  return (
    <div className="relative w-full">
      <div className="grid items-start gap-3 md:grid-cols-[minmax(15rem,0.65fr)_minmax(0,1.35fr)] print:hidden">
        <GameHud className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <h2 className="font-semibold">迷宫难度</h2>
              <span className="rounded border px-2 py-1 font-mono text-xs">
                {dimensions.cols}×{dimensions.rows}
              </span>
            </div>
            <div className="flex gap-2">
              <Button
                type="button"
                size="sm"
                variant={mazeShape === 'square' ? 'default' : 'outline'}
                onClick={() => setMazeShape('square')}
                aria-pressed={mazeShape === 'square'}
                data-testid="maze-shape-square"
              >
                正方形
              </Button>
              <Button
                type="button"
                size="sm"
                variant={mazeShape === 'a4' ? 'default' : 'outline'}
                onClick={() => setMazeShape('a4')}
                aria-pressed={mazeShape === 'a4'}
                data-testid="maze-shape-a4"
              >
                A4 纸
              </Button>
            </div>
            <Slider
              value={[mazeSize]}
              onValueChange={value => setMazeSize(value[0] ?? mazeSize)}
              min={MIN_MAZE_SIZE}
              max={MAX_MAZE_SIZE}
              step={1}
              aria-label="迷宫大小"
              data-testid="maze-size-slider"
              className="h-4 w-full"
            />
            <div className="text-muted-foreground flex justify-between text-xs">
              <span>
                简单 ({easySize.cols}×{easySize.rows})
              </span>
              <span>
                中等 ({mediumSize.cols}×{mediumSize.rows})
              </span>
              <span>
                困难 ({hardSize.cols}×{hardSize.rows})
              </span>
            </div>
          </div>

          <div className="space-y-3 border-t border-border pt-3">
            <div className="grid grid-cols-2 divide-x divide-border rounded-xl bg-muted py-2.5">
              <GameStat label="移动次数" value={moves} />
              <GameStat label="用时" value={`${gameTime} 秒`} />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handlePrint}
                data-testid="print-maze-button"
              >
                <Printer className="h-4 w-4" />
                打印迷宫
              </Button>
              <Button type="button" variant="secondary" size="sm" onClick={resetGame}>
                重新开始
              </Button>
            </div>
          </div>
        </GameHud>

        <div className="rounded-2xl border border-border bg-card p-3 shadow-sm">
          <MazeCanvas ref={canvasRef} />
        </div>
      </div>

      <MazePrintSheet maze={maze} />

      {gameCompleted && (
        <div className="fixed inset-0 z-40 print:hidden">
          <GameResultOverlay open eyebrow="完成" title="恭喜通关！">
            <p className="mt-3 text-sm text-muted-foreground">移动 {moves} 次，用时 {gameTime} 秒</p>
            <Button onClick={resetGame} className="mt-5 w-full">再来一局</Button>
          </GameResultOverlay>
        </div>
      )}
    </div>
  )
}

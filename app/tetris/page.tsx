'use client'

import { useEffect } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { GameHud, GameResultOverlay, GameStage } from '@/components/game'
import { useTetrisGame } from './hooks/useTetrisGame'
import { useKeyboardControls } from './hooks/useKeyboardControls'
import { GameBoard } from './components/GameBoard'
import { NextPieceDisplay } from './components/NextPieceDisplay'
import { GameInfo } from './components/GameInfo'
import { MobileControls } from './components/MobileControls'

const TETRIS_RULES = [
  '使用方向键移动和旋转方块',
  '空格键硬降，下方向键软降',
  'P键暂停游戏',
  '填满一行会自动消除并得分',
  '消除多行可获得更高分数',
  '方块堆到顶部游戏结束',
]

export default function TetrisGame() {
  const {
    gameState,
    isSoftDropping,
    movePiece,
    rotatePiece,
    hardDrop,
    startSoftDrop,
    stopSoftDrop,
    resetGame,
    togglePause,
    bestScore,
    soundMuted,
    toggleSound,
  } = useTetrisGame()

  useEffect(() => {
    const gameWindow = window as Window & {
      render_game_to_text?: () => string
    }

    gameWindow.render_game_to_text = () =>
      JSON.stringify({
        mode: gameState.gameOver ? 'gameOver' : gameState.paused ? 'paused' : 'playing',
        coordinateSystem: 'board origin top-left; x increases right; y increases down',
        score: gameState.score,
        lines: gameState.lines,
        level: gameState.level,
        soundMuted,
        activePiece: gameState.currentPiece
          ? {
              type: gameState.currentPiece.type,
              position: gameState.currentPiece.position,
              shape: gameState.currentPiece.shape,
            }
          : null,
        settledRows: gameState.board.map(row => row.map(cell => (cell ? '#' : '.')).join('')),
      })

    return () => {
      delete gameWindow.render_game_to_text
    }
  }, [gameState, soundMuted])

  useKeyboardControls({
    movePiece,
    rotatePiece,
    hardDrop,
    togglePause,
    gameOver: gameState.gameOver,
  })

  return (
    <GameStage
      gameId="tetris"
      title="俄罗斯方块"
      rules={TETRIS_RULES}
      actions={
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={toggleSound}
          aria-label={soundMuted ? '开启音效' : '关闭音效'}
          title={soundMuted ? '开启音效' : '关闭音效'}
        >
          {soundMuted ? <VolumeX /> : <Volume2 />}
        </Button>
      }
    >
      <div className="mx-auto my-auto grid w-full max-w-[28rem] gap-3">
        <div className="relative">
          <GameHud className="grid grid-cols-[minmax(0,1fr)_minmax(6rem,0.62fr)] items-start gap-2 sm:gap-4">
            <GameBoard board={gameState.board} currentPiece={gameState.currentPiece} />
            <div className="grid min-w-0 gap-3">
              <NextPieceDisplay nextPiece={gameState.nextPiece} isClient={gameState.isClient} />
              <GameInfo
                score={gameState.score}
                lines={gameState.lines}
                level={gameState.level}
                bestScore={bestScore}
              />
              {!gameState.gameOver && (
                <Button
                  variant={gameState.paused ? 'default' : 'outline'}
                  aria-pressed={gameState.paused}
                  onClick={togglePause}
                >
                  {gameState.paused ? '继续游戏' : '暂停'}
                </Button>
              )}
            </div>
          </GameHud>
          <GameResultOverlay open={gameState.gameOver} title="游戏结束">
            <p className="mt-3 text-sm text-muted-foreground">得分 {gameState.score.toLocaleString()}</p>
            <Button className="mt-6 w-full" onClick={resetGame}>
              重新开始
            </Button>
          </GameResultOverlay>
        </div>

        <MobileControls
          movePiece={movePiece}
          rotatePiece={rotatePiece}
          hardDrop={hardDrop}
          startSoftDrop={startSoftDrop}
          stopSoftDrop={stopSoftDrop}
          isSoftDropping={isSoftDropping}
        />
      </div>
    </GameStage>
  )
}

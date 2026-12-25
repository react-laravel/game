'use client'

import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { RotateCcw, Users, Bot, Loader2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore } from './stores/game-store'
import { GameStats } from './components/game-stats'
import { GameHud, GameResultOverlay, GameStage } from '@/components/game'

const TIC_TAC_TOE_RULES = [
  '两名玩家轮流在 3×3 的棋盘上放置标记（X 和 O）',
  '率先在横、竖或斜线上连成三个标记的玩家获胜',
  '如果棋盘填满且无人获胜，则为平局',
  '点击"重新开始"可以开始新一轮游戏',
  '人机对战模式下，你是 X，AI 是 O',
  'AI 有三种难度：简单（随机）、中等（混合策略）、困难（最优策略）',
]

const TicTacToe = () => {
  const {
    board,
    currentPlayer,
    winner,
    gameOver,
    gameMode,
    difficulty,
    isAiThinking,
    makeMove,
    resetGame,
    setGameMode,
    setDifficulty,
  } = useGameStore()

  const resultTitle = winner
    ? `${gameMode === 'ai' && winner === 'O' ? 'AI' : `玩家 ${winner}`} 获胜！`
    : '平局！'

  return (
    <GameStage gameId="tic-tac-toe" title="井字棋" rules={TIC_TAC_TOE_RULES}>
      <div className="mx-auto my-auto grid w-full max-w-[28rem] items-start gap-4 md:max-w-[46rem] md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="relative min-w-0">
          <GameHud className="flex flex-col items-center">
            <div className="mb-3 flex flex-wrap justify-center gap-2">
              <Button
                variant={gameMode === 'pvp' ? 'default' : 'outline'}
                aria-pressed={gameMode === 'pvp'}
                onClick={() => setGameMode('pvp')}
                className="flex items-center gap-2"
              >
                <Users className="h-4 w-4" />
                双人对战
              </Button>
              <Button
                variant={gameMode === 'ai' ? 'default' : 'outline'}
                aria-pressed={gameMode === 'ai'}
                onClick={() => setGameMode('ai')}
                className="flex items-center gap-2"
              >
                <Bot className="h-4 w-4" />
                人机对战
              </Button>
            </div>

            {gameMode === 'ai' && (
              <div className="mb-3 flex justify-center">
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground text-sm">AI 难度</span>
                  <Select value={difficulty} onValueChange={setDifficulty}>
                    <SelectTrigger aria-label="AI 难度" className="w-24">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="easy">简单</SelectItem>
                      <SelectItem value="medium">中等</SelectItem>
                      <SelectItem value="hard">困难</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}

            <div className="my-3 text-center" aria-live="polite">
              <AnimatePresence mode="wait">
                {isAiThinking ? (
                  <motion.div
                    key="thinking"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="text-primary flex items-center justify-center gap-2 font-semibold"
                  >
                    <Loader2 className="h-5 w-5 animate-spin" />
                    AI 思考中...
                  </motion.div>
                ) : winner ? (
                  <motion.div
                    key="winner"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="font-bold text-emerald-700 dark:text-emerald-400"
                  >
                    🎉 {gameMode === 'ai' && winner === 'O' ? 'AI' : `玩家 ${winner}`} 获胜！
                  </motion.div>
                ) : gameOver ? (
                  <motion.div
                    key="draw"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="font-bold text-primary"
                  >
                    🤝 平局！
                  </motion.div>
                ) : (
                  <motion.div
                    key="current"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="text-sm text-muted-foreground"
                  >
                    当前玩家{' '}
                    <span className="text-primary font-bold">
                      {gameMode === 'ai' && currentPlayer === 'O' ? 'AI (O)' : `${currentPlayer}`}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="mx-auto mb-4 grid w-full max-w-sm grid-cols-3 gap-2 rounded-2xl border border-border bg-muted p-2">
              {board.map((cell, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: cell ? 1 : 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => makeMove(index)}
                  aria-label={`第 ${Math.floor(index / 3) + 1} 行，第 ${(index % 3) + 1} 列：${cell ?? '空位'}`}
                  className={`aspect-square rounded-xl border border-border bg-card text-4xl font-black transition-colors hover:border-primary ${cell ? 'cursor-default' : 'cursor-pointer'} ${cell === 'X' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'} ${isAiThinking && gameMode === 'ai' ? 'pointer-events-none opacity-50' : ''} `}
                  disabled={!!cell || gameOver || isAiThinking || (gameMode === 'ai' && currentPlayer === 'O')}
                >
                  <AnimatePresence>
                    {cell && (
                      <motion.span
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      >
                        {cell}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              ))}
            </div>

            <div className="flex justify-center gap-4">
              <Button
                onClick={resetGame}
                variant="outline"
                className="flex items-center gap-2"
              >
                <RotateCcw className="h-4 w-4" />
                重新开始
              </Button>
            </div>
          </GameHud>
          <GameResultOverlay
            open={!!winner || (!!gameOver && !winner)}
            title={resultTitle}
          >
            <Button
              className="mt-6 w-full"
              onClick={resetGame}
            >
              重新开始
            </Button>
          </GameResultOverlay>
        </div>

        <GameStats />
      </div>
    </GameStage>
  )
}

export default TicTacToe

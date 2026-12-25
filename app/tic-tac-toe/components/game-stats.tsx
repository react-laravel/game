'use client'

import { CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Trophy, TrendingUp } from 'lucide-react'
import { useGameStore } from '../stores/game-store'
import { useTranslation } from '@/hooks/useTranslation'
import { GameHud } from '@/components/game'

export const GameStats = () => {
  const { t } = useTranslation()
  const { scores, gameMode, resetScores, isAiThinking } = useGameStore()

  const totalGames = scores.X + scores.O + scores.draws
  const winRate = totalGames > 0 ? ((scores.X / totalGames) * 100).toFixed(1) : '0'

  return (
    <GameHud>
      <CardHeader className="p-0 pb-4">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Trophy className="h-5 w-5 text-primary" />
          {t('game.tictactoe.stats.title')}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 p-0">
        {/* 基础统计 */}
        <div className="grid grid-cols-2 divide-x divide-border rounded-xl bg-muted py-3">
          <div className="text-center">
            <div className="text-2xl font-bold tabular-nums">{totalGames}</div>
            <div className="text-muted-foreground text-sm">
              {t('game.tictactoe.stats.total_games')}
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold tabular-nums">{winRate}%</div>
            <div className="text-muted-foreground text-sm">
              {t('game.tictactoe.stats.win_rate_x')}
            </div>
          </div>
        </div>

        {/* 详细分数 */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground text-sm">
              {t('game.tictactoe.stats.player_x_wins')}
            </span>
            <Badge variant="outline" className="text-emerald-700 dark:text-emerald-400">
              {scores.X}
            </Badge>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground text-sm">
              {gameMode === 'ai' ? 'AI' : '玩家'} O {t('game.tictactoe.stats.player_o_wins')}
            </span>
            <Badge variant="outline" className="text-rose-700 dark:text-rose-400">
              {scores.O}
            </Badge>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground text-sm">
              {t('game.tictactoe.stats.draws')}
            </span>
            <Badge variant="outline" className="text-muted-foreground">
              {scores.draws}
            </Badge>
          </div>
        </div>

        <Button
          onClick={resetScores}
          variant="outline"
          size="sm"
          className="w-full"
          disabled={isAiThinking}
        >
          重置分数
        </Button>

        {/* 成就提示 */}
        {totalGames >= 10 && (
          <div className="border-border border-t pt-4">
            <div className="flex items-center gap-2 text-sm text-amber-600 dark:text-amber-400">
              <TrendingUp className="h-4 w-4" />
              <span>
                {t('game.tictactoe.achievement').replace('{count}', totalGames.toString())}
              </span>
            </div>
          </div>
        )}
      </CardContent>
    </GameHud>
  )
}

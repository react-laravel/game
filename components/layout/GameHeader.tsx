import type { ReactNode } from 'react'
import { GAME_BY_ID, GAME_CATEGORIES, type GameId } from '@/lib/gameCatalog'
import { cn } from '@/lib/helpers'
import { GameIcon } from '@/components/game/GameIcon'

type GameHeaderProps = ({ gameId: GameId; title?: string } | { gameId?: GameId; title: string }) & {
  actions?: ReactNode
  compact?: boolean
  className?: string
}

export function GameHeader({ gameId, title, actions, compact = false, className }: GameHeaderProps) {
  const game = gameId ? GAME_BY_ID.get(gameId) : undefined
  const category = GAME_CATEGORIES.find(item => item.id === game?.category)

  return (
    <header className={cn('game-header', compact && 'game-header-compact', className)}>
      <div className="game-header-inner">
        {game && (
          <span className="game-header-icon" data-game-color={game.color}>
            <GameIcon id={game.id} size={32} />
          </span>
        )}
        <div className="min-w-0">
          {category && <p className="game-header-category">{category.name}</p>}
          <h1>{title ?? game?.name}</h1>
        </div>
        {actions && <div className="game-header-actions">{actions}</div>}
      </div>
    </header>
  )
}

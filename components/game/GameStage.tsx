'use client'

import type { MouseEventHandler, ReactNode } from 'react'
import { GameRulesDialog } from '@/components/ui/game-rules-dialog'
import { GameHeader } from '@/components/layout/GameHeader'
import type { GameId } from '@/lib/gameCatalog'
import { cn } from '@/lib/helpers'

interface GameStageProps {
  gameId?: GameId
  title: string
  rules?: string[]
  rulesTitle?: string
  actions?: ReactNode
  children: ReactNode
  fill?: boolean
  className?: string
  contentClassName?: string
  onContextMenu?: MouseEventHandler<HTMLDivElement>
}

export function GameStage({
  gameId,
  title,
  rules,
  rulesTitle,
  actions,
  children,
  fill = false,
  className,
  contentClassName,
  onContextMenu,
}: GameStageProps) {
  return (
    <div
      className={cn(
        'relative flex flex-col overflow-hidden bg-background',
        fill ? 'h-dvh' : 'min-h-dvh',
        className
      )}
      onContextMenu={onContextMenu}
    >
      <GameHeader
        gameId={gameId}
        title={title}
        compact={fill}
        actions={(actions || rules?.length) ? (
          <>
            {actions}
            {rules?.length ? (
              <GameRulesDialog title={rulesTitle ?? `${title}游戏规则`} rules={rules} />
            ) : null}
          </>
        ) : undefined}
      />
      <div
        className={cn(
          'relative z-10 flex min-h-0 flex-1 flex-col px-3 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-4',
          !fill && 'pt-3 sm:pt-4',
          contentClassName
        )}
      >
        {children}
      </div>
    </div>
  )
}

export function GameHud({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'min-w-0 rounded-2xl border border-border bg-card p-3 text-card-foreground shadow-xs',
        className
      )}
    >
      {children}
    </div>
  )
}

export function GameStat({ label, value }: { label: string; value: ReactNode }) {
  return (
    <dl className="min-w-0 text-center">
      <dt className="text-xs font-medium text-muted-foreground">
        {label}
      </dt>
      <dd className="mt-0.5 text-xl font-bold tabular-nums">{value}</dd>
    </dl>
  )
}

export function GameResultOverlay({
  open,
  eyebrow,
  title,
  children,
}: {
  open: boolean
  eyebrow?: string
  title: string
  children?: ReactNode
}) {
  if (!open) return null

  return (
    <div className="absolute inset-0 z-40 flex items-center justify-center bg-black/45 px-4 backdrop-blur-[3px]">
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="w-full max-w-sm rounded-2xl border border-border bg-card p-6 text-center text-card-foreground shadow-xl"
      >
        {eyebrow && <p className="mb-2 text-xs font-semibold tracking-wide text-primary">{eyebrow}</p>}
        <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
        {children}
      </div>
    </div>
  )
}

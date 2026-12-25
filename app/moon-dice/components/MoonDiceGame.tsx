'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { GameHud } from '@/components/game'
import { cn } from '@/lib/helpers'
import { MoonDiceDie } from './MoonDiceDie'
import {
  compareMoonDiceRank,
  getMoonDiceRankMeta,
  type MoonDiceRank,
  type MoonDiceRankMeta,
} from '../utils/moonDiceRules'

type Player = 'A' | 'B'

interface RoundResult {
  round: number
  dice: number[]
  rank: MoonDiceRank
  meta: MoonDiceRankMeta
}

interface PlayerState {
  name: string
  rounds: RoundResult[]
  score: number
}

const DICE_COUNT = 6

const generateDice = () =>
  Array.from({ length: DICE_COUNT }, () => Math.floor(Math.random() * 6) + 1)

interface MoonDiceGameProps {
  showAddPanel?: boolean
  setShowAddPanel?: (v: boolean) => void
  toolView?: string
  setToolView?: (v: string) => void
}

export default function MoonDiceGame(_props: MoonDiceGameProps) {
  const [currentPlayer, setCurrentPlayer] = useState<Player>('A')
  const [playerA, setPlayerA] = useState<PlayerState>({
    name: '玩家一',
    rounds: [],
    score: 0,
  })
  const [playerB, setPlayerB] = useState<PlayerState>({
    name: '玩家二',
    rounds: [],
    score: 0,
  })
  const [dice, setDice] = useState<number[]>([])
  const [rolling, setRolling] = useState(false)
  const [message, setMessage] = useState<string>('点击 “摇骰子” 开始游戏')
  const timeoutsRef = useRef<number[]>([])

  const currentPlayerState = currentPlayer === 'A' ? playerA : playerB

  const currentRoundNumber = useMemo(() => {
    if (currentPlayer === 'A') return playerA.rounds.length + 1
    return Math.max(1, playerA.rounds.length)
  }, [currentPlayer, playerA.rounds.length])

  const clearTimers = () => {
    timeoutsRef.current.forEach(id => window.clearTimeout(id))
    timeoutsRef.current = []
  }

  useEffect(() => {
    return () => {
      clearTimers()
    }
  }, [])

  const schedule = (fn: () => void, delay: number) => {
    const id = window.setTimeout(fn, delay)
    timeoutsRef.current.push(id)
  }

  const handleRoll = useCallback(() => {
    if (rolling) return

    setRolling(true)
    setMessage(`${currentPlayerState.name} 正在摇骰子…`)
    setDice([])
    clearTimers()

    const finalDice = generateDice()

    finalDice.forEach((value, index) => {
      schedule(() => {
        setDice(prev => {
          const next = [...prev]
          next[index] = value
          return next
        })
      }, index * 300)
    })

    schedule(
      () => {
        const meta = getMoonDiceRankMeta(finalDice)
        const roundResult: RoundResult = {
          round: currentRoundNumber,
          dice: finalDice,
          rank: meta.rank,
          meta,
        }

        if (currentPlayer === 'A') {
          setPlayerA(prev => ({
            ...prev,
            rounds: [...prev.rounds, roundResult],
            score: Number((prev.score + meta.money).toFixed(2)),
          }))
          setMessage(`${playerA.name} 本轮：${meta.name}（${meta.money}），轮到 ${playerB.name} 了`)
          setCurrentPlayer('B')
        } else {
          setPlayerB(prev => ({
            ...prev,
            rounds: [...prev.rounds, roundResult],
            score: Number((prev.score + meta.money).toFixed(2)),
          }))

          const lastARound = playerA.rounds[playerA.rounds.length - 1]
          const compareBase = lastARound ?? null
          let roundMsg = `${playerB.name} 本轮：${meta.name}（${meta.money}）`

          if (compareBase != null) {
            const cmp = compareMoonDiceRank(compareBase.rank, meta.rank)
            if (cmp > 0) {
              roundMsg += `，本轮 ${playerB.name} 赢 🎉`
            } else if (cmp < 0) {
              roundMsg += `，本轮 ${playerA.name} 赢 🎉`
            } else {
              roundMsg += '，本轮平局'
            }
          }

          setMessage(roundMsg)
          setCurrentPlayer('A')
        }

        setRolling(false)
      },
      DICE_COUNT * 300 + 400
    )
  }, [
    rolling,
    currentPlayer,
    currentPlayerState.name,
    currentRoundNumber,
    playerA.name,
    playerA.rounds,
    playerB.name,
  ])

  const handleReset = () => {
    clearTimers()
    setRolling(false)
    setDice([])
    setCurrentPlayer('A')
    setPlayerA({ name: '玩家一', rounds: [], score: 0 })
    setPlayerB({ name: '玩家二', rounds: [], score: 0 })
    setMessage('已重置，点击 “摇骰子” 开始新一局')
  }

  const leadingPlayer =
    playerA.score === 0 && playerB.score === 0
      ? null
      : playerA.score > playerB.score
        ? playerA.name
        : playerB.score > playerA.score
          ? playerB.name
          : '平局'

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-3">
      <GameHud className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-baseline gap-3">
          <h2 className="text-lg font-bold tabular-nums">第 {currentRoundNumber} 轮</h2>
          <span className="text-sm text-muted-foreground">{currentPlayerState.name}出手</span>
        </div>
        <Button type="button" size="sm" variant="outline" onClick={handleReset}>重置</Button>
      </GameHud>

      <section aria-label="骰桌" className="rounded-2xl border border-emerald-950/35 bg-[radial-gradient(ellipse_at_top,#2f6955,#153e34_80%)] p-3 text-center text-white shadow-sm sm:p-5">
        <div className="flex flex-col items-center gap-4 rounded-xl border border-amber-200/30 px-3 py-6 sm:py-8">
          <div className="grid grid-cols-3 justify-items-center gap-2 sm:grid-cols-6 sm:gap-4">
            {Array.from({ length: DICE_COUNT }, (_, index) => (
              <MoonDiceDie key={index} value={dice[index]} rolling={rolling} />
            ))}
          </div>
          <p role="status" className="min-h-5 text-sm text-emerald-50">{message}</p>
          <Button type="button" size="lg" onClick={handleRoll} disabled={rolling}
            className="min-w-44 font-semibold shadow-sm">
            {rolling ? '摇骰子中…' : `轮到 ${currentPlayerState.name} 摇骰子`}
          </Button>
        </div>
      </section>

      <div className="grid gap-3 sm:grid-cols-2">
        {[
          { key: 'A' as const, state: playerA },
          { key: 'B' as const, state: playerB },
        ].map(({ key, state }) => (
          <GameHud key={key} className={cn('min-w-0 p-4', currentPlayer === key && 'border-primary/60')}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-sm font-semibold">{state.name}</h3>
                <span className="text-xs text-muted-foreground">累计总分</span>
              </div>
              <strong className="text-2xl font-bold tabular-nums">{state.score}</strong>
            </div>
            <div className="mt-3 max-h-48 space-y-1 overflow-y-auto border-t border-border pt-2 text-xs">
              {state.rounds.length === 0 ? (
                <p className="py-1 text-muted-foreground">暂无摇骰记录</p>
              ) : (
                state.rounds.slice().reverse().map(round => (
                  <div key={round.round} className="grid grid-cols-[auto_1fr_auto] items-center gap-2 rounded-lg bg-muted px-2 py-1.5">
                    <span className="text-muted-foreground">第 {round.round} 轮</span>
                    <span className="font-mono text-foreground">{round.dice.join(' ')}</span>
                    <span className="font-medium">{round.meta.name}</span>
                  </div>
                ))
              )}
            </div>
          </GameHud>
        ))}
      </div>

      {leadingPlayer !== null && (
        <p className="rounded-xl border border-border bg-card px-4 py-2 text-center text-sm">
          {leadingPlayer === '平局' ? '双方总分目前打平。' : `${leadingPlayer} 暂时领先。`}
        </p>
      )}
    </div>
  )
}

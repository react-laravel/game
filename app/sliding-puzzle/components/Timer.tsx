'use client'

import { useEffect, useState } from 'react'
import { GameStat } from '@/components/game'

export function Timer({ startTime, completedAt = null }: { startTime: Date; completedAt?: Date | null }) {
  const [elapsed, setElapsed] = useState(0)

  useEffect(() => {
    const update = () => {
      const end = completedAt ?? new Date()
      setElapsed(Math.floor((end.getTime() - startTime.getTime()) / 1000))
    }
    update()
    if (completedAt) return
    const interval = setInterval(update, 1000)
    return () => clearInterval(interval)
  }, [startTime, completedAt])

  const minutes = Math.floor(elapsed / 60).toString().padStart(2, '0')
  const seconds = (elapsed % 60).toString().padStart(2, '0')
  return <GameStat label="用时" value={`${minutes}:${seconds}`} />
}

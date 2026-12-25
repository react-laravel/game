import { useState, useEffect } from 'react'
import { GameStat } from '@/components/game'

interface TimerProps {
  startTime: Date
  isComplete: boolean
}

/**
 * 计时器组件
 */
export function Timer({ startTime, isComplete }: TimerProps) {
  const [time, setTime] = useState(0)

  useEffect(() => {
    if (isComplete) return

    const interval = setInterval(() => {
      const now = new Date()
      const elapsed = Math.floor((now.getTime() - startTime.getTime()) / 1000)
      setTime(elapsed)
    }, 1000)

    return () => clearInterval(interval)
  }, [startTime, isComplete])

  const minutes = Math.floor(time / 60).toString().padStart(2, '0')
  const seconds = (time % 60).toString().padStart(2, '0')
  return <GameStat label="用时" value={`${minutes}:${seconds}`} />
}

'use client'

interface GameControlsProps {
  canThrow: boolean
  ballThrown: boolean
  isCharging: boolean
  chargePower: number
  currentAimAngle: number
  gyroEnabled: boolean
  onChargeStart: () => void
  onChargeEnd: () => void
}

export function GameControls({
  canThrow,
  ballThrown,
  isCharging,
  chargePower,
  currentAimAngle,
  gyroEnabled,
  onChargeStart,
  onChargeEnd,
}: GameControlsProps) {
  return (
    <>
      {canThrow && !ballThrown && (
        <>
          <div className="pointer-events-none absolute top-1/2 right-4 z-20 flex -translate-y-1/2 flex-col items-center gap-2">
            <div className="rounded-md bg-black/65 px-1.5 py-1 text-[11px] text-white uppercase">力度</div>
            <div className="relative h-40 w-3 overflow-hidden rounded-full bg-white/10">
              <div
                className="absolute inset-x-0 bottom-0 rounded-full"
                style={{
                  height: `${isCharging ? chargePower : 20}%`,
                  background:
                    chargePower < 35
                      ? 'linear-gradient(to top, #34d399, #6ee7b7)'
                      : chargePower < 75
                        ? 'linear-gradient(to top, #fbbf24, #f59e0b)'
                        : 'linear-gradient(to top, #fb7185, #ef4444)',
                }}
              />
            </div>
            <div className="rounded-md bg-black/65 px-1.5 py-1 font-mono text-xs text-white">
              {isCharging ? `${chargePower}` : gyroEnabled ? 'GYRO' : 'AIM'}
            </div>
          </div>

          <div className="pointer-events-none absolute bottom-28 left-1/2 z-20 -translate-x-1/2 text-center">
            <div
              className="mx-auto h-24 w-px origin-bottom bg-gradient-to-t from-amber-300 to-transparent"
              style={{ transform: `rotate(${currentAimAngle}deg)` }}
            />
            <div className="mt-2 rounded-full bg-black/50 px-3 py-1 font-mono text-xs text-amber-100">
              {currentAimAngle.toFixed(0)}°
            </div>
          </div>
        </>
      )}

      {canThrow && !ballThrown && (
        <button
          type="button"
          className="absolute bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-20 -translate-x-1/2 touch-none rounded-xl bg-primary px-8 py-3 text-sm font-bold text-primary-foreground shadow-lg transition-colors hover:bg-primary/90 active:scale-[0.98]"
          onMouseDown={onChargeStart}
          onMouseUp={onChargeEnd}
          onMouseLeave={onChargeEnd}
          onTouchStart={onChargeStart}
          onTouchEnd={onChargeEnd}
          onTouchCancel={onChargeEnd}
        >
          {isCharging ? `蓄力 ${chargePower}%` : '按住投球'}
        </button>
      )}

      {ballThrown && (
        <div className="pointer-events-none absolute top-36 left-1/2 z-20 -translate-x-1/2 rounded-full bg-black/55 px-4 py-2 text-xs tracking-[0.18em] text-white/70 uppercase">
          球在滚动
        </div>
      )}
    </>
  )
}

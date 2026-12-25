import React, { memo } from 'react'
import { Button } from '@/components/ui/button'

interface MobileControlsProps {
  movePiece: (direction: 'left' | 'right' | 'down') => boolean
  rotatePiece: () => void
  hardDrop: () => void
  startSoftDrop: () => void
  stopSoftDrop: () => void
  isSoftDropping: boolean
}

export const MobileControls = memo<MobileControlsProps>(
  ({ movePiece, rotatePiece, hardDrop, startSoftDrop, stopSoftDrop, isSoftDropping }) => {
    const startHold = (e: React.PointerEvent<HTMLButtonElement>) => {
      if (e.button !== 0) return
      e.preventDefault()
      e.currentTarget.setPointerCapture?.(e.pointerId)
      startSoftDrop()
    }

    return (
      <div className="grid w-full grid-cols-6 gap-2 lg:pointer-fine:hidden">
        <Button
          type="button"
          aria-label="旋转方块"
          variant="outline"
          size="lg"
          className="col-span-3 h-11"
          onClick={rotatePiece}
        >
          ↻ 旋转
        </Button>
        <Button
          type="button"
          aria-label="硬降方块"
          variant="outline"
          size="lg"
          className="col-span-3 h-11"
          onClick={hardDrop}
        >
          ↓ 硬降
        </Button>
        <Button
          type="button"
          aria-label="向左移动"
          variant="outline"
          size="lg"
          className="col-span-2 h-11 text-lg"
          onClick={() => movePiece('left')}
        >
          ←
        </Button>
        <Button
          type="button"
          aria-pressed={isSoftDropping}
          variant={isSoftDropping ? 'default' : 'outline'}
          className="col-span-2 h-11 p-1"
          style={{ touchAction: 'none' }}
          onPointerDown={startHold}
          onPointerUp={stopSoftDrop}
          onPointerCancel={stopSoftDrop}
          onLostPointerCapture={stopSoftDrop}
          onBlur={stopSoftDrop}
          onKeyDown={e => {
            if (e.key !== ' ' && e.key !== 'Enter') return
            e.preventDefault()
            if (!e.repeat) startSoftDrop()
          }}
          onKeyUp={e => {
            if (e.key !== ' ' && e.key !== 'Enter') return
            e.preventDefault()
            stopSoftDrop()
          }}
        >
          按住软降 ↓
        </Button>
        <Button
          type="button"
          aria-label="向右移动"
          variant="outline"
          size="lg"
          className="col-span-2 h-11 text-lg"
          onClick={() => movePiece('right')}
        >
          →
        </Button>
      </div>
    )
  }
)

MobileControls.displayName = 'MobileControls'

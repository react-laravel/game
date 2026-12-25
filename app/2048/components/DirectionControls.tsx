/**
 * 2048方向控制组件
 */
import { GameHud } from '@/components/game'
import { Button } from '@/components/ui/button'

type Direction = 'up' | 'down' | 'left' | 'right'

interface DirectionControlsProps {
  onMove: (direction: Direction) => void
  onRandomMove: () => void
  disabled: boolean
  showRandomDirection: Direction | null
}

const DIRECTION_SYMBOLS = {
  up: '↑',
  down: '↓',
  left: '←',
  right: '→',
} as const

export function DirectionControls({
  onMove,
  onRandomMove,
  disabled,
  showRandomDirection,
}: DirectionControlsProps) {
  return (
    <GameHud>
      <h2 className="mb-3 text-sm font-semibold">方向控制</h2>
      <div className="flex flex-col items-center space-y-2">
        <Button
          variant="outline"
          size="lg"
          className="h-11 w-16 rounded-xl p-0 text-xl"
          aria-label="向上移动"
          onClick={() => onMove('up')}
          disabled={disabled}
        >
          {DIRECTION_SYMBOLS.up}
        </Button>

        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="lg"
            className="h-11 w-16 rounded-xl p-0 text-xl"
            aria-label="向左移动"
            onClick={() => onMove('left')}
            disabled={disabled}
          >
            {DIRECTION_SYMBOLS.left}
          </Button>

          <Button
            variant="outline"
            size="lg"
            className="h-11 w-12 rounded-xl p-0 text-lg"
            aria-label="随机移动一步"
            onClick={onRandomMove}
            disabled={disabled}
          >
            {showRandomDirection ? DIRECTION_SYMBOLS[showRandomDirection] : '🎲'}
          </Button>

          <Button
            variant="outline"
            size="lg"
            className="h-11 w-16 rounded-xl p-0 text-xl"
            aria-label="向右移动"
            onClick={() => onMove('right')}
            disabled={disabled}
          >
            {DIRECTION_SYMBOLS.right}
          </Button>
        </div>

        <Button
          variant="outline"
          size="lg"
          className="h-11 w-16 rounded-xl p-0 text-xl"
          aria-label="向下移动"
          onClick={() => onMove('down')}
          disabled={disabled}
        >
          {DIRECTION_SYMBOLS.down}
        </Button>
      </div>
    </GameHud>
  )
}

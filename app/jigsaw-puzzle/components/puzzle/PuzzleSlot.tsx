import React from 'react'
import { PuzzlePiece, PuzzleSlot as PuzzleSlotType } from '../../utils/puzzleUtils'

interface PuzzleSlotProps {
  slot: PuzzleSlotType
  piece: PuzzlePiece | null
  isSelected: boolean
  isWronglyPlaced: boolean
  imageUrl: string
  getBackgroundSize: () => string
  getBackgroundPosition: (row: number, col: number) => string
  onSlotClick: (slotId: number) => void
  onDragOver: (e: React.DragEvent) => void
  onDrop: (e: React.DragEvent, slotId: number) => void
  draggedPiece: number | null
  selectedPlacedPiece: number | null
}

/**
 * 单个拼图槽位组件
 */
export const PuzzleSlot = React.memo(function PuzzleSlot({
  slot,
  piece,
  isSelected,
  isWronglyPlaced,
  imageUrl,
  getBackgroundSize,
  getBackgroundPosition,
  onSlotClick,
  onDragOver,
  onDrop,
  draggedPiece,
  selectedPlacedPiece,
}: PuzzleSlotProps) {
  const slotImageStyle = piece
    ? {
        backgroundImage: `url(${imageUrl})`,
        backgroundSize: getBackgroundSize(),
        backgroundPosition: getBackgroundPosition(piece.row, piece.col),
        backgroundRepeat: 'no-repeat',
      }
    : {}

  return (
    <button
      type="button"
      aria-label={`第 ${slot.row + 1} 行第 ${slot.col + 1} 列，${piece ? `图片块 ${piece.id + 1}` : '空位'}`}
      onClick={() => onSlotClick(slot.id)}
      onDragOver={onDragOver}
      onDrop={e => onDrop(e, slot.id)}
      className={`relative cursor-pointer focus-visible:z-10 ${
        slot.pieceId !== null
          ? isSelected
            ? 'ring-2 ring-primary ring-inset'
            : isWronglyPlaced
              ? 'ring-2 ring-red-400 ring-inset'
              : ''
          : 'border border-dashed border-border bg-muted hover:bg-accent'
      } ${draggedPiece !== null && slot.pieceId === null ? 'border-primary/60 bg-primary/10' : ''} ${selectedPlacedPiece !== null && slot.pieceId === null ? 'border-primary/60 bg-primary/10' : ''} `}
      style={slotImageStyle}
    />
  )
})

import Image from 'next/image'

export function GameIcon({ id, size }: { id: string; size: number }) {
  return (
    <Image
      src={`/game-icons/${id}.png`}
      alt=""
      width={size}
      height={size}
      unoptimized
      className="game-icon"
    />
  )
}

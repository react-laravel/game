import React, { memo, useState } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { EyeOff } from 'lucide-react'

interface FloatingReferenceProps {
  imageUrl: string
  onClose: () => void
}

export const FloatingReference = memo<FloatingReferenceProps>(({ imageUrl, onClose }) => {
  const [magnifierVisible, setMagnifierVisible] = useState(false)
  const [magnifierPosition, setMagnifierPosition] = useState({ x: 0, y: 0 })

  const handleMagnifierStart = (e: React.MouseEvent | React.TouchEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY

    const x = ((clientX - rect.left) / rect.width) * 100
    const y = ((clientY - rect.top) / rect.height) * 100

    setMagnifierPosition({ x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) })
    setMagnifierVisible(true)
  }

  const handleMagnifierMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!magnifierVisible) return

    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY

    const x = ((clientX - rect.left) / rect.width) * 100
    const y = ((clientY - rect.top) / rect.height) * 100

    setMagnifierPosition({ x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) })
  }

  const handleMagnifierEnd = () => {
    setMagnifierVisible(false)
  }

  return (
    <div className="fixed top-[calc(4.5rem+env(safe-area-inset-top))] right-3 z-50">
      <Card className="gap-1 border-border bg-card p-1.5 shadow-lg backdrop-blur-sm">
        <div className="mb-1 flex items-center justify-between">
          <span className="text-xs font-medium text-foreground">原图参考</span>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            aria-label="关闭原图参考"
            className="size-8 p-0 hover:bg-muted"
          >
            <EyeOff className="h-3 w-3" />
          </Button>
        </div>
        <div className="relative h-32 w-32 overflow-hidden rounded border border-border">
          <div
            className="relative h-full w-full touch-none cursor-crosshair"
            onMouseDown={handleMagnifierStart}
            onMouseMove={handleMagnifierMove}
            onMouseUp={handleMagnifierEnd}
            onMouseLeave={handleMagnifierEnd}
            onTouchStart={handleMagnifierStart}
            onTouchMove={handleMagnifierMove}
            onTouchEnd={handleMagnifierEnd}
          >
            <Image src={imageUrl} alt="浮动原图参考" draggable={false} fill className="object-cover" sizes="128px" />

            {/* 放大镜 */}
            {magnifierVisible && (
              <div
                className="pointer-events-none absolute z-50"
                style={{
                  left: `${magnifierPosition.x}%`,
                  top: `${magnifierPosition.y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <div className="relative h-32 w-32 overflow-hidden rounded-full border-4 border-white bg-white shadow-2xl">
                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundImage: `url(${imageUrl})`,
                      backgroundSize: '500%',
                      backgroundPosition: `${magnifierPosition.x}% ${magnifierPosition.y}%`,
                      backgroundRepeat: 'no-repeat',
                    }}
                  />
                  {/* 十字准线 */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="h-0.5 w-full bg-red-500 opacity-50"></div>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="h-full w-0.5 bg-red-500 opacity-50"></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </Card>
    </div>
  )
})

FloatingReference.displayName = 'FloatingReference'

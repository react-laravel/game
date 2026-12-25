'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type ChangeEvent } from 'react'
import { Upload } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/helpers'
import { imageAsset } from '@/lib/helpers/assets'

const puzzleImages = [
  { name: '你的名字', url: imageAsset('/images/backgrounds/君の名は.webp') },
  { name: '荒野之息', url: imageAsset('/images/backgrounds/塞尔达荒野之息.jpg') },
  { name: '游戏界面', url: imageAsset('/images/projects/game.png') },
  { name: '实验室', url: imageAsset('/images/projects/lab.png') },
  { name: '笔记应用', url: imageAsset('/images/projects/note.png') },
]

export const defaultPuzzleImage = puzzleImages[0].url

export function PuzzleImagePicker({
  selectedImage,
  onSelect,
}: {
  selectedImage: string
  onSelect: (url: string) => void
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const readerRef = useRef<FileReader | null>(null)
  const [error, setError] = useState('')
  const images = puzzleImages.some(image => image.url === selectedImage)
    ? puzzleImages
    : [...puzzleImages, { name: '已上传', url: selectedImage }]

  useEffect(() => () => readerRef.current?.abort(), [])

  function handleUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    readerRef.current?.abort()
    if (!file.type.startsWith('image/')) {
      setError('请选择图片文件。')
      return
    }
    setError('')
    const reader = new FileReader()
    readerRef.current = reader
    reader.onload = () => {
      if (typeof reader.result === 'string') onSelect(reader.result)
    }
    reader.onerror = () => setError('读取图片失败，请重新选择。')
    reader.readAsDataURL(file)
  }

  return (
    <section aria-label="拼图图片" className="min-w-0 space-y-2">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-semibold">拼图图片</h2>
        <input ref={inputRef} type="file" accept="image/*" aria-label="选择本地图片" hidden onChange={handleUpload} />
        <Button variant="outline" size="sm" type="button" onClick={() => inputRef.current?.click()}>
          <Upload aria-hidden="true" />上传图片
        </Button>
      </div>
      <div className="flex gap-1.5 overflow-x-auto pb-1 sm:gap-2">
        {images.map(image => (
          <button
            key={image.url}
            type="button"
            aria-pressed={selectedImage === image.url}
            onClick={() => {
              readerRef.current?.abort()
              setError('')
              onSelect(image.url)
            }}
            className={cn(
              'min-w-[3.8rem] flex-1 cursor-pointer rounded-lg border p-1 text-xs whitespace-nowrap transition-colors focus-visible:ring-inset',
              selectedImage === image.url
                ? 'border-primary bg-primary/10 font-semibold text-foreground'
                : 'border-transparent text-muted-foreground hover:border-border hover:bg-muted'
            )}
          >
            <Image
              src={image.url}
              alt=""
              width={96}
              height={54}
              loading={selectedImage === image.url ? 'eager' : 'lazy'}
              className="mb-1 aspect-video w-full rounded object-cover"
            />
            {image.name}
          </button>
        ))}
      </div>
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
    </section>
  )
}
